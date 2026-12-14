export const __rspack_esm_ids = [365122]
export const __webpack_modules__ = {
  HbVK(e, t, a) {
    class n extends Error {}
    class i extends Error {}
    class s extends Error {}
    class l extends s {}
    async function r({ key: e, operationId: t }) {
      null != t &&
        (await navigator.locks
          .request(e, () => {
            localStorage.getItem(e) === t && localStorage.removeItem(e)
          })
          .catch(() => void 0))
    }
    a.d(
      t,
      {},
      {
        Tm: n,
        Ug: function (e, t) {
          if (null == e || "credential_reference_v1" !== t) return null
          let a = JSON.stringify([
            "browser-auth-route",
            e.userId,
            e.accountId,
            e.conversationId,
            e.challengeId,
            e.origin,
          ])
          return { ...e, key: a }
        },
        gi: class {
          #e = !1
          #t
          async submit(e, t, a, o, d) {
            if (null == e || this.#e || !t()) return
            if ((this.#t?.key !== e.key && (this.#t = void 0), null == this.#t)) {
              if (null == a) return
              this.#t = { ...a, key: e.key }
            }
            let c = this.#t
            ;((this.#e = !0), d("busy"))
            let u = c.observe?.(null == a && "credentialId" in c)
            try {
              if ("store" in c) {
                let a = await (async function (e, t, a) {
                  return navigator.locks.request(e.key, async () => {
                    let n
                    if (!a()) return null
                    let i = localStorage.getItem(e.key),
                      s = "store" === i || "fill" === i ? null : i,
                      r = t.approvalOperationId ?? s ?? crypto.randomUUID(),
                      o = () => ((t.operationId = r), localStorage.setItem(e.key, r), t.store(e, r))
                    try {
                      n = await o()
                    } catch (e) {
                      if (!(e instanceof l) || null == s || null != t.approvalOperationId || !a()) throw e
                      ;((r = crypto.randomUUID()), (n = await o()))
                    }
                    if (!n.credential_id?.trim()) throw Error("Sign-in credential unavailable")
                    return { credentialId: n.credential_id, operationId: r, expiresAt: n.expires_at }
                  })
                })(e, c, t)
                if (null == a) {
                  ;((this.#t = void 0), d("ready"), u?.("cancelled"))
                  return
                }
                c = this.#t = { key: e.key, observe: c.observe, ...a }
              }
              if (t()) {
                let e = c.savedSelectionExpiresAt ?? c.expiresAt
                if (null != e && Date.now() >= 1e3 * e) {
                  if (null != c.savedSelectionExpiresAt) throw new i()
                  throw new n()
                }
                let t = await o({
                  credentialId: c.credentialId,
                  operationId: c.operationId,
                  ...(null != c.savedSelectionExpiresAt && { savedSelectionExpiresAt: c.savedSelectionExpiresAt }),
                })
                ;(await r(c), u?.(!1 === t ? "cancelled" : "acknowledged"))
              } else ((this.#t = void 0), await r(c), u?.("cancelled"))
              d("ready")
            } catch (e) {
              ;(u?.("store" in c ? "store_failed" : "acknowledgement_failed"),
                e instanceof n || e instanceof i || e instanceof s
                  ? ((this.#t = void 0),
                    await r(c),
                    e instanceof i ? d("selection_expired") : e instanceof n ? d("expired") : d("rejected"))
                  : d("retry"))
            } finally {
              this.#e = !1
            }
          }
        },
        me: s,
        sx: function (e, t) {
          var a
          let n = e.options?.find(({ id: e }) => e === t),
            i =
              void 0 === (a = e.apiVersion) || 1 === a
                ? "CHATGPT_TPP_BROWSER_AUTH_VERSION_V1"
                : 2 === a
                  ? "CHATGPT_TPP_BROWSER_AUTH_VERSION_V2"
                  : "CHATGPT_TPP_BROWSER_AUTH_VERSION_UNSPECIFIED"
          return {
            authVersion: i,
            v1SubmitRequested:
              "CHATGPT_TPP_BROWSER_AUTH_VERSION_V1" === i && "boolean" == typeof e.submitRequested
                ? e.submitRequested
                : void 0,
            hasPasswordField: e.fields.some(
              (t) =>
                "password" === t.type &&
                !t.inspectedOneTimeCode &&
                !/(?:^|\s)one-time-code(?:\s|$)/i.test(t.autocomplete ?? "") &&
                (!e.options?.length || n?.fieldIds.includes(t.id)),
            ),
          }
        },
        vT: l,
        xi: i,
      },
    )
  },
  SkLA(e, t, a) {
    var n = a("fo2r"),
      i = a("SPnB"),
      s = a("g2p6"),
      l = a("OWtl"),
      r = a("Nwp9")
    let o = "oai/apps/hasSeenSpaceIntroduction",
      d = "space-introduction-pending-seen-v1",
      c = (0, r.m3)(d, {}),
      u = (0, n.un)(l.u, ({ get: e }) => {
        let t = e(i.chatGptAuthenticatedAccountId$),
          a = e(i.o8)
        return null != t && null != a && t === e(s.Sk) ? { accountId: t, userId: a, key: JSON.stringify([t, a]) } : null
      }),
      p = (0, n.bD)(l.u, (e) => !1),
      g = (0, n.un)(l.u, ({ get: e }) => {
        let t = e(u)
        return null != t && e(p, t.key)
      }),
      h = (0, n.un)(l.u, ({ get: e }) => {
        let t = e(u)
        if (null == t) return
        if (e(c)[t.key]) return !0
        let a = e(s.s6)
        return a.isSuccess && !a.isPlaceholderData ? a.data.seenAnnouncements?.[o] != null : void 0
      })
    a.d(t, {}, { Df: u, Ew: d, aJ: h, f_: p, iI: o, tP: g, zw: c })
  },
  p4qq(e, t, a) {
    a.d(t, { t: () => x })
    var n = a("niyd"),
      i = a("fo2r"),
      s = a("l00C"),
      l = a("X6Vn"),
      r = a("wwME"),
      o = a("GaA7"),
      d = a("OWtl")
    a("G5p6")
    var c = a("WFY2"),
      u = a("bIvi"),
      p = a("alUj"),
      g = a("Uokk"),
      h = a("CTWI"),
      m = a("ygO2"),
      f = a("fUne"),
      v = a("mUDD")
    function y(e) {
      let t,
        a,
        i,
        s,
        l,
        r,
        d,
        c,
        u,
        y,
        x,
        b,
        w,
        _ = (0, n.c)(22),
        { onClose: I, clickedAtMs: k } = e
      _[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, p.jsx)(g.A, {
            id: "appHeader.installUpdate.confirmTitle",
            defaultMessage: "Update {appName} now?",
            values: { appName: h.C },
          })),
          (_[0] = t))
        : (t = _[0])
      let S = t
      _[1] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = (0, p.jsx)(g.A, {
            id: "appHeader.installUpdate.confirmSubtitle",
            defaultMessage:
              "{appName} will quit to install the update, which will interrupt active local sessions on this machine",
            values: { appName: h.C },
          })),
          (_[1] = a))
        : (a = _[1])
      let A = a
      return (
        _[2] !== I
          ? ((i = (e) => {
              e || I()
            }),
            (_[2] = I),
            (_[3] = i))
          : (i = _[3]),
        _[4] !== k || _[5] !== I
          ? ((s = (e) => {
              ;(e.preventDefault(), I(), o.appServices.appUpdates?.installUpdate(k))
            }),
            (_[4] = k),
            (_[5] = I),
            (_[6] = s))
          : (s = _[6]),
        _[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, p.jsx)(f.L3, { className: "sr-only", children: S })),
            (r = (0, p.jsx)(f.rr, { className: "sr-only", children: A })),
            (_[7] = l),
            (_[8] = r))
          : ((l = _[7]), (r = _[8])),
        _[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, p.jsx)(v.OO, { children: (0, p.jsx)(v.c7, { title: S, subtitle: A }) })), (_[9] = d))
          : (d = _[9]),
        _[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, p.jsx)(g.A, { id: "appHeader.installUpdate.confirmCancel", defaultMessage: "Cancel" })),
            (_[10] = c))
          : (c = _[10]),
        _[11] !== I
          ? ((u = (0, p.jsx)(m.$, { color: "secondary", onClick: I, children: c })), (_[11] = I), (_[12] = u))
          : (u = _[12]),
        _[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = (0, p.jsx)(m.$, {
              type: "submit",
              children: (0, p.jsx)(g.A, { id: "appHeader.installUpdate.confirmInstall", defaultMessage: "Update" }),
            })),
            (_[13] = y))
          : (y = _[13]),
        _[14] !== u
          ? ((x = (0, p.jsx)(v.OO, { children: (0, p.jsxs)(v.Es, { children: [u, y] }) })), (_[14] = u), (_[15] = x))
          : (x = _[15]),
        _[16] !== x || _[17] !== s
          ? ((b = (0, p.jsxs)(v.R4, { as: "form", onSubmit: s, children: [l, r, d, x] })),
            (_[16] = x),
            (_[17] = s),
            (_[18] = b))
          : (b = _[18]),
        _[19] !== b || _[20] !== i
          ? ((w = (0, p.jsx)(f.lG, { open: !0, onOpenChange: i, showDialogClose: !1, size: "compact", children: b })),
            (_[19] = b),
            (_[20] = i),
            (_[21] = w))
          : (w = _[21]),
        w
      )
    }
    function x(e) {
      let t,
        a,
        c = (0, n.c)(6),
        p = (0, i.gh)(d.u),
        { platform: g } = (0, r.V)()
      c[0] !== g || c[1] !== p
        ? ((t = async function () {
            let e = Date.now()
            if ("windows" !== g) return o.appServices.appUpdates?.installUpdate()
            let t = p.get(s.u$, "local"),
              a = t?.rpc.getHasInProgressLocalConversation().catch(w) ?? Promise.resolve(!0),
              n = await a
            return "windows" === g && n
              ? void (0, l.qf)(p, y, { clickedAtMs: e })
              : o.appServices.appUpdates?.installUpdate(e)
          }),
          (c[0] = g),
          (c[1] = p),
          (c[2] = t))
        : (t = c[2])
      let h = t
      return (
        c[3] !== e || c[4] !== h
          ? ((a = () => {
              ;(e?.(!0),
                h()
                  .catch(b)
                  .finally(() => e?.(!1)))
            }),
            (c[3] = e),
            (c[4] = h),
            (c[5] = a))
          : (a = c[5]),
        (0, u.K)(a)
      )
    }
    function b(e) {
      c.v.error("Failed to request app update installation", { safe: {}, sensitive: { error: e } })
    }
    function w() {
      return !0
    }
  },
  pfTp(e, t, a) {
    var n = a("ASxG")
    let i = "sites-preview-annotations",
      s = /^(?:appgprj_[a-f0-9]{32}~)?appgdep_[a-f0-9]{32}$/,
      l = n.YjP().min(1).max(128),
      r = n.aig().int().positive().max(Number.MAX_SAFE_INTEGER),
      o = n.aig().min(-1e7).max(1e7),
      d = n.aig().nonnegative().max(1e7),
      c = n.k5n(["interact", "annotate", "edit-text"]),
      u = n.Ikc({
        blob: n.IeY((e) => e instanceof Blob && "image/png" === e.type && e.size > 0 && e.size <= 4194304),
        width: n.aig().int().positive().max(1600),
        height: n.aig().int().positive().max(1600),
      }),
      p = n.Ikc({
        url: n.OZ5().max(8192),
        selector: n.YjP().min(1).max(4e3),
        tagName: n.YjP().min(1).max(128),
        text: n.YjP().max(2e3),
        bounds: n.Ikc({ x: o, y: o, width: d, height: d }),
        regionOffset: n.Ikc({ x: o, y: o }).optional(),
        point: n.Ikc({ x: o, y: o }).optional(),
        viewport: n.Ikc({ width: d, height: d, scrollX: o, scrollY: o }),
      }),
      g = n.Ikc({ id: l, revision: r, capture: u.optional() }),
      h = n.KCZ([
        g.extend({ kind: n.euz("text-edit"), text: n.YjP(), replacementText: n.YjP(), target: p }),
        g.extend({
          kind: n
            .YjP()
            .max(128)
            .optional()
            .refine((e) => "text-edit" !== e),
          text: n.YjP().trim().min(1).max(4e3),
          target: p,
        }),
      ]),
      m = n.Ikc({
        channel: n.euz(i),
        version: n.euz(1),
        sessionId: l,
        event: n.gMt("type", [
          n.Ikc({ type: n.euz("text-edit-started") }),
          n.Ikc({ type: n.euz("text-edit-ended") }),
          n.Ikc({
            type: n.euz("state"),
            mode: c,
            capabilities: n.YOg(n.YjP().max(128)).max(100).optional(),
            annotations: n.IeY((e) => Array.isArray(e) && e.length <= 100).pipe(n.YOg(h)),
          }),
          n.Ikc({ type: n.euz("capture-ready"), annotationId: l, revision: r, capture: u }),
          n.Ikc({ type: n.euz("request-mode"), mode: c }),
          n.Ikc({ type: n.euz("navigation-state"), canGoBack: n.zMY(), canGoForward: n.zMY() }),
          n.Ikc({ type: n.euz("deployment-id"), deploymentId: n.YjP().regex(s).nullable() }),
        ]),
      })
    function f(e = []) {
      let t = e.reduce((e, t) => e + t, 0)
      return (e) => !(t + e > 0x1400000) && ((t += e), !0)
    }
    a.d(
      t,
      {},
      {
        Cu: 4194304,
        JU: f,
        e2: function (e) {
          try {
            let t = new URL(e)
            if (
              "https:" !== t.protocol ||
              t.username ||
              t.password ||
              t.port ||
              !/^[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:chatgpt\.site|chatgpt-team\.site|appgardenapps\.dev|appgardenapps\.com)$/.test(
                t.hostname,
              )
            )
              return []
            let a = new URL(t)
            return (
              (a.hostname = t.hostname.replace(/\.chatgpt-team\.site$/, ".chatgpt.site")),
              [...new Set([t.origin, a.origin])]
            )
          } catch {
            return []
          }
        },
        gc: i,
        jL: function (e, t, a, n) {
          if (!e.isTrusted || e.source !== t || !a.includes(e.origin)) return null
          let i = m.safeParse(e.data)
          if (!i.success || i.data.sessionId !== n) return null
          if ("state" !== i.data.event.type) return i.data.event
          let { annotations: s } = i.data.event
          if (new Set(s.map((e) => e.id)).size !== s.length || s.some((t) => new URL(t.target.url).origin !== e.origin))
            return null
          let l = f()
          for (let e of s) e.capture && !l(e.capture.blob.size) && (e.capture = void 0)
          return i.data.event
        },
        n5: async function (e) {
          if (!u.safeParse(e).success) throw Error("Invalid Site annotation capture")
          let t = new DataView(await e.blob.slice(0, 24).arrayBuffer())
          if (
            24 !== t.byteLength ||
            0x89504e47 !== t.getUint32(0) ||
            0xd0a1a0a !== t.getUint32(4) ||
            13 !== t.getUint32(8) ||
            0x49484452 !== t.getUint32(12) ||
            t.getUint32(16) !== e.width ||
            t.getUint32(20) !== e.height
          )
            throw Error("Invalid Site annotation PNG header")
        },
        xe: s,
      },
    )
  },
  fAj4(e, t, a) {
    var n = a("fo2r"),
      i = a("OWtl")
    let s = (0, n.vP)(i.u, []),
      l = (0, n.bD)(i.u, (e) => null, void 0, { key: r })
    function r(e) {
      return `${e.bundleIdentifier}\0${e.imageName ?? ""}`
    }
    a.d(
      t,
      {},
      {
        D: function (e, t, a, n) {
          if (null == n || null == a) return
          let i = { bundleIdentifier: t, imageName: a }
          if (e.get(l, i) === n) return
          e.set(l, i, n)
          let o = r(i),
            d = [...e.get(s).filter((e) => r(e) !== o), i],
            c = d.slice(0, Math.max(0, d.length - 20))
          for (let t of c) e.set(l, t, null)
          e.set(s, d.slice(c.length))
        },
        u: l,
      },
    )
  },
  dKO6(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      s = a("fo2r"),
      l = a("AApV"),
      r = a("Uokk"),
      o = a("HdXD"),
      d = a("V1qQ"),
      c = a("sG8D"),
      u = a("p4qq"),
      p = a("SGsN"),
      g = a("wwME"),
      h = a("GaA7"),
      m = a("OWtl"),
      f = a("hZax"),
      v = a("v2mk"),
      y = a("bIvi")
    ;(r.A,
      r.A,
      r.A,
      r.A,
      a.d(
        t,
        {},
        {
          R: function (e) {
            let t,
              a,
              x,
              b,
              w,
              _ = (0, i.c)(25),
              { documentId: I, errorReport: k, compatibility: S, hasPendingChanges: A, browserAction: j } = e,
              P = (0, s.gh)(m.u),
              M = (0, l.useContext)(d.L),
              T = (0, l.useId)(),
              [C, E] = (0, l.useState)(null),
              U = (0, s.Ul)(c.kl),
              O = (0, s.Ul)(c.td),
              N = (0, s.Ul)(c.uf),
              R = (0, f.Zj)("2958834185"),
              { platform: D } = (0, g.V)(),
              q = (0, u.t)(),
              z
            _[0] !== j ? ((t = (e) => {}), (_[0] = j), (_[1] = t)) : (t = _[1])
            let F = (0, y.K)(t)
            _[2] !== U
              ? ((a = (0, v.E)(U, "checking", "downloading", "installing")), (_[2] = U), (_[3] = a))
              : (a = _[3])
            let L = a,
              Y =
                null != h.appServices.appUpdates &&
                !N &&
                !R &&
                (O || ("linux" === D && ("ready" === U || L))) &&
                (!A || L)
            _[4] !== Y || _[5] !== A || _[6] !== q || _[7] !== U || _[8] !== L
              ? ((x = () => {
                  !Y || A || L || ("ready" === U ? q() : "idle" === U && h.appServices.appUpdates?.checkForUpdates())
                }),
                (_[4] = Y),
                (_[5] = A),
                (_[6] = q),
                (_[7] = U),
                (_[8] = L),
                (_[9] = x))
              : (x = _[9])
            let B = (0, y.K)(x)
            return (
              _[10] !== z ||
              _[11] !== Y ||
              _[12] !== S ||
              _[13] !== C ||
              _[14] !== I ||
              _[15] !== k ||
              _[16] !== M ||
              _[17] !== U ||
              _[18] !== B ||
              _[19] !== F ||
              _[20] !== P ||
              _[21] !== T ||
              _[22] !== L
                ? ((b = () => {
                    let e
                    if ("read-only" === S && C === I) return
                    let t = !0,
                      a = (0, n.jsx)(r.A, { id: "pages.native.schemaUpdateAction", defaultMessage: "Update" })
                    switch (U) {
                      case "checking":
                        a = (0, n.jsx)(r.A, {
                          id: "pages.native.schemaCheckingForUpdates",
                          defaultMessage: "Checking for updates",
                        })
                        break
                      case "downloading":
                        a = (0, n.jsx)(r.A, {
                          id: "pages.native.schemaDownloadingUpdate",
                          defaultMessage: "Downloading update",
                        })
                        break
                      case "installing":
                        a = (0, n.jsx)(r.A, {
                          id: "pages.native.schemaInstallingUpdate",
                          defaultMessage: "Installing update",
                        })
                    }
                    let i =
                      z?.body ??
                      (0, n.jsx)(r.A, {
                        id: "pages.native.schemaUpdateAppNotice",
                        defaultMessage: "The application is out of date. Update the app to continue editing.",
                      })
                    null != z
                      ? (e = { label: z.label, onClick: () => F(() => t) })
                      : Y &&
                        (e = {
                          label: a,
                          loading: L,
                          onClick: () => {
                            t && B()
                          },
                        })
                    let s = P.get(p.Id).warning(
                      (0, n.jsxs)(n.Fragment, {
                        children: [(0, n.jsx)(o.gO, { tracker: M, kind: "unsupported", recoveryUi: "notice" }), k, i],
                      }),
                      {
                        duration: 0,
                        hasCloseButton: "read-only" === S,
                        id: `native-schema-compatibility:${T}:${I}`,
                        onRemove: () => {
                          t && E(I)
                        },
                        primaryAction: e,
                      },
                    )
                    return () => {
                      ;((t = !1), s.close())
                    }
                  }),
                  (w = [z, Y, S, C, k, M, U, B, F, I, P, T, L]),
                  (_[10] = z),
                  (_[11] = Y),
                  (_[12] = S),
                  (_[13] = C),
                  (_[14] = I),
                  (_[15] = k),
                  (_[16] = M),
                  (_[17] = U),
                  (_[18] = B),
                  (_[19] = F),
                  (_[20] = P),
                  (_[21] = T),
                  (_[22] = L),
                  (_[23] = b),
                  (_[24] = w))
                : ((b = _[23]), (w = _[24])),
              (0, l.useEffect)(b, w),
              null
            )
          },
        },
      ))
  },
  jfZL(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      s = a("VsZQ"),
      l = a("Uokk"),
      r = a("dMTK"),
      o = a("KIKs")
    function d(e, t, a) {
      let n = t.getTime() - e.getTime()
      return n < 0 || n >= 864e5
        ? null
        : n < 36e5
          ? a.formatRelativeTime(-Math.max(1, Math.round(n / 6e4)), "minute")
          : a.formatRelativeTime(-Math.max(1, Math.round(n / 36e5)), "hour")
    }
    a.d(
      t,
      {},
      {
        M: function (e) {
          let t,
            a,
            c,
            u,
            p,
            g = (0, i.c)(15),
            { automation: h, footer: m, lastRunFailed: f, showLastRun: v } = e,
            y = void 0 !== m && m,
            x = void 0 !== f && f,
            b = void 0 === v || v,
            w = (0, s.A)(),
            _ = (0, o.wv)(),
            I = "lastRunAt" in h ? h.lastRunAt : h.last_run_time
          if (g[0] !== w || g[1] !== I || g[2] !== x || g[3] !== _ || g[4] !== b) {
            let e = null == I ? null : new Date(I)
            if (((a = "none"), (c = ""), (t = ""), b && null != e && Number.isFinite(e.getTime()))) {
              let n = d(e, _, w)
              if (null != n) ((a = x ? "failedRecent" : "recent"), (c = n))
              else {
                let n = (0, r.f$)(_, e)
                0 === n || 1 === n
                  ? ((a = "at"),
                    (t = w.formatRelativeTime(-n, "day", { numeric: "auto" })),
                    (c = w.formatTime(e, { hour: "numeric", minute: "2-digit" })))
                  : ((a = "on"),
                    (c =
                      n <= 7
                        ? w.formatDate(e, { weekday: "long" })
                        : w.formatDate(e, { month: "short", day: "numeric", year: "numeric" })))
              }
            }
            ;((g[0] = w), (g[1] = I), (g[2] = x), (g[3] = _), (g[4] = b), (g[5] = t), (g[6] = a), (g[7] = c))
          } else ((t = g[5]), (a = g[6]), (c = g[7]))
          if ("none" === a) return null
          g[8] !== t || g[9] !== a || g[10] !== c
            ? ((u = (0, n.jsx)(l.A, {
                id: "automations.scheduled.detailRunTiming",
                defaultMessage:
                  "{lastKind, select, recent {Last ran {lastTime}} failedRecent {{lastTime}} at {Last ran {lastDay} at {lastTime}} on {Last ran on {lastTime}} other {}}{separator}{nextKind, select, running {Running now} next {Next run {nextTime}} other {}}",
                values: { lastKind: a, lastDay: t, lastTime: c, nextKind: "none", nextTime: "", separator: "" },
              })),
              (g[8] = t),
              (g[9] = a),
              (g[10] = c),
              (g[11] = u))
            : (u = g[11])
          let k = u
          return (
            g[12] !== y || g[13] !== k
              ? ((p = y
                  ? (0, n.jsx)("div", {
                      className:
                        "border-t border-default pt-4 text-sm leading-5 whitespace-pre-line text-tertiary select-none",
                      children: k,
                    })
                  : k),
                (g[12] = y),
                (g[13] = k),
                (g[14] = p))
              : (p = g[14]),
            p
          )
        },
        k: function (e) {
          let t,
            a,
            c,
            u,
            p = (0, i.c)(12),
            { value: g } = e,
            h = (0, s.A)(),
            m = (0, o.wv)()
          if (p[0] !== h || p[1] !== m || p[2] !== g) {
            c = Symbol.for("react.early_return_sentinel")
            e: {
              let e = new Date(g)
              if (!Number.isFinite(e.getTime())) {
                c = null
                break e
              }
              ;((t = d(e, m, h)), (a = (0, r.a7)(h, e, m)))
            }
            ;((p[0] = h), (p[1] = m), (p[2] = g), (p[3] = t), (p[4] = a), (p[5] = c))
          } else ((t = p[3]), (a = p[4]), (c = p[5]))
          if (c !== Symbol.for("react.early_return_sentinel")) return c
          let f = a,
            v = null != t ? "yes" : "no",
            y = t ?? "",
            x = f.includeAt ? "yes" : "no"
          return (
            p[6] !== f.date || p[7] !== f.time || p[8] !== v || p[9] !== y || p[10] !== x
              ? ((u = (0, n.jsx)(l.A, {
                  id: "automations.scheduled.detailUpdateTimestampWithLabel",
                  defaultMessage:
                    "{showLastUpdateLabel, select, yes {Last update \xb7 } other {}}{recent, select, yes {{relativeTime}} other {{date}{includeAt, select, yes { at } other { }}{time}}}",
                  values: {
                    showLastUpdateLabel: "no",
                    recent: v,
                    relativeTime: y,
                    date: f.date,
                    time: f.time,
                    includeAt: x,
                  },
                })),
                (p[6] = f.date),
                (p[7] = f.time),
                (p[8] = v),
                (p[9] = y),
                (p[10] = x),
                (p[11] = u))
              : (u = p[11]),
            u
          )
        },
      },
    )
  },
  kpoE(e, t, a) {
    var n = a("ASxG")
    a("fVOX")
    var i = a("WFY2"),
      s = a("eShZ")
    let l = n.Ikc({
      stage: n.k5n([
        "prepare",
        "connection_status",
        "disconnect",
        "recovery_read",
        "recovery_claim",
        "recovery_write",
        "recovery_reconcile",
        "enrollment",
        "enrollment_completion",
        "authorization_navigation",
        "approval_navigation",
        "approval_start",
        "approval_resume",
        "approval_poll",
        "fill",
      ]),
      error_category: n.k5n(["http", "network", "timeout", "client", "invalid_response", "popup_blocked"]),
      http_status: n
        .aig()
        .int()
        .min(400)
        .max(599)
        .optional()
        .catch(void 0),
      operation_id: n
        .uRe()
        .optional()
        .catch(void 0),
    })
    a.d(
      t,
      {},
      {
        z: function (e, t, a, n) {
          if (a instanceof Error && "AbortError" === a.name) return
          let r = "client"
          "invalid_response" === a || "popup_blocked" === a
            ? (r = a)
            : a instanceof Error && "TimeoutError" === a.name
              ? (r = "timeout")
              : a instanceof s.FetchError && (r = "network" === a.errorKind ? "network" : "http")
          let o = l.safeParse({
            stage: t,
            error_category: r,
            http_status: "http" === r && a instanceof s.FetchError ? a.status : void 0,
            operation_id: n,
          }).data
          if (null != o)
            try {
              i.v.error("Browser auth failed", { safe: o })
            } catch {}
        },
      },
    )
  },
  Y8Nq(e, t, a) {
    var n = a("fo2r"),
      i = a("SPnB"),
      s = a("g2p6"),
      l = a("lCk8"),
      r = a("GaA7"),
      o = a("OWtl"),
      d = a("kpoE"),
      c = a("ShnJ")
    let u = (0, n.vU)(o.u, (e, { scope: t }) => ({
      queryKey: ["browser-auth-operation", e],
      enabled: null != e,
      queryFn: async () => {
        if (null == e) return null
        try {
          let t = await m().read(e)
          return null == t ? null : f(t)
        } catch (a) {
          throw (p(t, e) && (0, d.z)(t, "recovery_read", a), a)
        }
      },
      staleTime: 1 / 0,
      gcTime: 0,
      retry: !1,
    }))
    function p(e, t) {
      return e.get(i.chatGptAuthenticatedUserId$) === t.userId && e.get(s.Sk) === t.accountId
    }
    async function g(e, t, a) {
      let n = e.query.getData(u, t),
        i = {
          ...a,
          fill_status:
            "unknown" === a.fill_status && n?.operation_id === a.operation_id ? n.fill_status : a.fill_status,
          save_status:
            "unknown" === a.save_status && n?.operation_id === a.operation_id ? n.save_status : a.save_status,
        }
      return (e.query.setData(u, t, i), await h(e, t, i), i)
    }
    async function h(e, t, a) {
      try {
        await m().settle(t, {
          operationId: a.operation_id,
          fillStatus: a.fill_status,
          saveStatus: a.save_status,
          statusAvailable: !1 !== a.statusAvailable,
          selectionId: a.selectionId,
        })
      } catch (n) {
        p(e, t) && (0, d.z)(e, "recovery_write", n, a.operation_id)
      }
    }
    function m() {
      let e = r.appServices?.browserAuthOperations
      if (null == e) throw Error("Browser sign-in recovery is unavailable")
      return e
    }
    function f(e) {
      return {
        operation_id: e.operationId,
        fill_status: e.fillStatus,
        save_status: e.saveStatus,
        statusAvailable: e.statusAvailable,
        selectionId: e.selectionId,
      }
    }
    a.d(
      t,
      {},
      {
        AM: u,
        O2: p,
        Ve: g,
        lV: async function (e, t, a, n, i) {
          let s = (0, c.qv)(a.choice),
            r = (0, l.m7)({
              attributes: { "browser_auth.phase": "submit", "browser_auth.submission_mode": s },
              name: "codex.browser_auth.submit",
            })
          try {
            let s = await (async () => {
              let s,
                { recheckSave: l, ...o } = a,
                { choice: v } = o
              if (v?.remember && 1) {
                let a = !0,
                  n = await (
                    null != l
                      ? l()
                      : e.queryClient.fetchQuery({
                          queryKey: (0, c.mK)(t.userId, t.accountId, t.conversationId, t.challengeId),
                          queryFn: () => {
                            let e = a ? "explicit_recheck" : "other_refetch"
                            return ((a = !1), (0, c.RS)(t.conversationId, t.challengeId, e, r?.trace))
                          },
                          staleTime: 0,
                          gcTime: 3e5,
                        })
                  ).catch(() => void 0)
                a = !1
                let i = v.saveFields,
                  s = n?.manual_save_fixed_account_fields,
                  o = n?.manual_save_fields,
                  d =
                    n?.available === !0 &&
                    n.save_enabled &&
                    !0 === n.manual_save_supported &&
                    null != i &&
                    (v.saveFixedAccount
                      ? null != s && null == o && null == i.username && s.password === i.password
                      : null == s && null != o && (o.username ?? void 0) === i.username && o.password === i.password)
                v = {
                  ...v,
                  remember: d,
                  trackFillStatus:
                    !0 === v.trackFillStatus && n?.available === !0 && !0 === n.manual_fill_recovery_supported,
                  saveFields: d ? i : void 0,
                }
              }
              if (!n()) return
              let y = {
                operationId: v?.passwordManagerOperationId ?? v?.operationId ?? crypto.randomUUID(),
                fillStatus: "unknown",
                ...(0, c.KF)(v),
              }
              ;(0, c.q3)(e.queryClient, t.userId, t.accountId, t.conversationId, t.challengeId)
              let x = await m()
                  .claim(t, y)
                  .catch(async (a) => {
                    throw (
                      n() && (0, d.z)(e, "recovery_claim", a, y.operationId),
                      await h(e, t, {
                        ...f(y),
                        fill_status: "unavailable",
                        save_status: "not_requested",
                        statusAvailable: !1,
                      }),
                      a
                    )
                  }),
                b = f(x.operation)
              if (!x.created) return (e.query.setData(u, t, b), n() ? b : void 0)
              if (!n())
                return void (await h(e, t, {
                  ...b,
                  fill_status: "cancelled",
                  save_status: "not_requested",
                  statusAvailable: !1,
                }))
              i()
              try {
                s = await (0, c.Nq)({
                  ...o,
                  choice: v,
                  conversationId: t.conversationId,
                  challengeId: t.challengeId,
                  operationId: y.operationId,
                  trace: r?.trace,
                })
              } catch (a) {
                ;(v?.passwordManagerAccess != null && p(e, t) && (0, d.z)(e, "fill", a, y.operationId),
                  (s = (0, c.WC)(a, v)
                    ? { ...b, fill_status: "unavailable", save_status: "not_requested", statusAvailable: !1 }
                    : b))
              }
              return g(e, t, s)
            })()
            return (
              null != s &&
                r?.setAttributes?.({
                  "browser_auth.fill_status": s.fill_status ?? "unknown",
                  "browser_auth.save_status": s.save_status ?? "unknown",
                  "browser_auth.status_available": !1 !== s.statusAvailable,
                }),
              r?.finish(void 0, null == s ? { outcome: "aborted", reason: "cancelled" } : (0, c.JU)(s.fill_status)),
              s
            )
          } catch (e) {
            throw (r?.finish(void 0, { outcome: "failure", reason: "request_failed" }), e)
          }
        },
        n8: function (e, t, a, n, i) {
          return null == e || null == t || null == n
            ? null
            : { userId: e, accountId: t, hostId: a, conversationId: n, challengeId: i }
        },
      },
    )
  },
  ShnJ(e, t, a) {
    var n = a("meUz"),
      i = a("ASxG"),
      s = a("d7QT"),
      l = a("Kwur"),
      r = a("lCk8"),
      o = a("v2mk"),
      d = a("eShZ"),
      c = a("FOvO")
    function u(e, t, a, n) {
      return ["browser-auth-credential-availability", e, t, a, n]
    }
    let p = i.Ikc({
        credential_id: i.YjP(),
        origin: i.YjP(),
        account_label: i.YjP(),
        created_at: i.aig(),
        selection_id: i.YjP(),
        expires_at: i.aig(),
      }),
      g = i.Ikc({
        available: i.zMY(),
        save_enabled: i.zMY(),
        reuse_enabled: i.zMY(),
        manual_save_supported: i.zMY().optional(),
        manual_fill_recovery_supported: i.zMY().optional(),
        manual_save_fields: i.Ikc({ username: i.YjP().nullish(), password: i.YjP() }).nullish(),
        manual_save_fixed_account_fields: i.Ikc({ password: i.YjP() }).nullish(),
        items: i.YOg(p),
        next_cursor: i.YjP().nullish(),
      }),
      h = i.k5n(["not_requested", "saved", "failed", "unknown"]),
      m = i.Ikc({ operation_id: i.YjP(), fill_status: i.KCZ([l.k$.shape.status, i.euz("unknown")]), save_status: h }),
      f = i.gMt("interaction", [
        i.Ikc({
          provider: i.euz("openai_passwords"),
          interaction: i.euz("inline"),
          save_enabled: i.zMY(),
          default_saved_enabled: i.zMY().nullish(),
          manual_save_fields: i.Ikc({ username: i.YjP().nullish(), password: i.YjP() }).nullable(),
          manual_save_fixed_account_fields: i.Ikc({ password: i.YjP() }).nullable().default(null),
          items: i.YOg(p),
          next_cursor: i.YjP().nullable(),
        }),
        i.Ikc({
          provider: i.euz("onepassword"),
          interaction: i.euz("external"),
          state: i.k5n(["disconnected", "connecting", "connected", "failed", "reconnect_required"]),
          enrollment_url: i.YjP().nullable(),
        }),
      ]),
      v = i.Ikc({
        browser_available: i.zMY().nullish(),
        default_password_manager: i.k5n(["openai_passwords", "onepassword"]).nullish().catch(null),
        access_request: i
          .Ikc({
            provider: i.YjP(),
            operation_id: i.YjP(),
            access_handle: i.YjP(),
            state: i.k5n(["waiting", "approved", "denied", "failed", "expired"]),
            expires_at: i.aig(),
            approval_url: i.YjP().nullish(),
          })
          .nullish(),
        manual_fill_recovery_supported: i.zMY(),
        operation_id: i.YjP().nullable(),
        operation: m.nullable(),
        password_managers: i
          .YOg(i.Ikc({ provider: i.YjP() }).loose())
          .transform((e) => e.filter((e) => f.options.some((t) => t.shape.provider.safeParse(e.provider).success)))
          .pipe(i.YOg(f)),
      })
    function y(e) {
      let { remember: t, passwordManagerAccess: a, savedCredentialSelectionId: n, trackFillStatus: i } = e ?? {}
      return {
        saveStatus: t ? "unknown" : "not_requested",
        statusAvailable: !0 === t || null != a || null != n || !0 === i,
        selectionId: n,
      }
    }
    function x(e) {
      return e?.passwordManagerAccess != null
        ? "password_manager"
        : e?.savedCredentialSelectionId != null
          ? "saved"
          : "manual"
    }
    async function b(e, t, a, n) {
      let i = (0, r.m7)({
        attributes: { "browser_auth.phase": e, ...(null == t ? {} : { "browser_auth.trigger": t }) },
        name: "codex.browser_auth.candidates",
        trace: a,
      })
      try {
        let e = await n()
        return (i?.finish(void 0, { outcome: "success", reason: "completed" }), e)
      } catch (e) {
        throw (w(i, e), e)
      }
    }
    function w(e, t) {
      let a = "request_failed"
      ;(t instanceof s.G
        ? (a = "invalid_response")
        : t instanceof Error && "TimeoutError" === t.name
          ? (a = "timeout")
          : t instanceof Error && "AbortError" === t.name && (a = "cancelled"),
        e?.finish(void 0, { outcome: "cancelled" === a ? "aborted" : "failure", reason: a }))
    }
    function _(e) {
      return "submitted" === e
        ? { outcome: "success", reason: e }
        : (0, o.E)(e, "declined", "cancelled")
          ? { outcome: "aborted", reason: e }
          : (0, o.E)(e, "unavailable", "submission_failed", "unknown")
            ? { outcome: "failure", reason: e }
            : { outcome: "expected", reason: e }
    }
    a.d(
      t,
      {},
      {
        GI: async function (e, t, a) {
          return b("candidates", void 0, void 0, async () =>
            g.parse(
              await l.Request.safePost("/flora/browser/credential-candidates", {
                additionalHeaders: { "X-OpenAI-Cloud-Vault-Credential-Fields-Version": "2" },
                requestBody: { conversation_id: e, challenge_id: t, cursor: a },
              }),
            ),
          )
        },
        JU: _,
        KF: y,
        Nq: async function ({
          conversationId: e,
          challengeId: t,
          operationId: a,
          fields: s,
          selectedOption: o,
          choice: c,
          trace: u,
        }) {
          let p,
            g,
            m = c ?? { remember: !1 },
            f = { conversation_id: e, challenge_id: t }
          p =
            null != m.passwordManagerAccess
              ? { ...f, operation_id: a, password_manager_access: m.passwordManagerAccess }
              : null != m.savedCredentialSelectionId
                ? { ...f, operation_id: a, saved_credential_selection_id: m.savedCredentialSelectionId }
                : {
                    ...f,
                    operation_id: m.remember || m.trackFillStatus ? a : void 0,
                    fields: s,
                    selected_option: o,
                    remember: m.remember || void 0,
                    save_fields: m.remember ? m.saveFields : void 0,
                  }
          let v = x(m),
            b = (0, r.m7)({
              attributes: {
                "browser_auth.phase": "form_fill",
                "browser_auth.submission_mode": v,
                "http.request.method": "POST",
              },
              name: "codex.browser_auth.form_fill",
              trace: u,
            })
          try {
            g = l.k$.extend({ save_status: h.nullish(), operation_id: i.YjP().nullish() }).parse(
              await l.Request.safePost(n.d33, {
                additionalHeaders: (function (e) {
                  if (null != e)
                    return {
                      traceparent: e.trace.traceparent,
                      ...(null == e.trace.tracestate ? {} : { tracestate: e.trace.tracestate }),
                    }
                })(b),
                signal: AbortSignal.timeout(null != m.passwordManagerAccess ? 13e4 : 3e4),
                requestBody: p,
              }),
            )
          } catch (e) {
            throw (
              e instanceof d.FetchError &&
                null != e.responseStatus &&
                b?.setAttributes?.({ "http.response.status_code": e.responseStatus }),
              w(b, e),
              e
            )
          }
          if (null != g.operation_id && g.operation_id !== a)
            throw (
              b?.finish(void 0, { outcome: "failure", reason: "invalid_response" }),
              Error("Browser sign-in operation did not match")
            )
          let { saveStatus: I, statusAvailable: k, selectionId: S } = y(m),
            A = {
              operation_id: a,
              fill_status: g.status,
              save_status: g.save_status ?? I,
              statusAvailable: k,
              selectionId: S,
            }
          return (
            b?.setAttributes?.({
              "browser_auth.fill_status": A.fill_status,
              "browser_auth.save_status": A.save_status,
            }),
            b?.finish(void 0, _(A.fill_status)),
            A
          )
        },
        RS: async function (e, t, a, n) {
          return b("availability", a, n, async () =>
            g.parse(
              await l.Request.safeGet("/flora/browser/credential-availability", {
                signal: AbortSignal.timeout(3e3),
                additionalHeaders: {
                  "X-OpenAI-Cloud-Vault-Check-Trigger": a,
                  "X-OpenAI-Cloud-Vault-Credential-Fields-Version": "2",
                },
                parameters: { query: { conversation_id: e, challenge_id: t } },
              }),
            ),
          )
        },
        WC: function (e, t) {
          if (!(e instanceof d.FetchError)) return !1
          let a = e.responseStatus ?? 0
          return (
            [401, 403, 404, 422].includes(a) ||
            (400 === a && t?.savedCredentialSelectionId == null) ||
            (t?.passwordManagerAccess != null && [409, 410].includes(a))
          )
        },
        XC: async function (e, t, a, n) {
          let i = m.parse(
            await l.Request.safePost("/flora/browser/credential-operations/{operation_id}/reconcile", {
              parameters: { path: { operation_id: t } },
              requestBody: { conversation_id: e, challenge_id: a, selection_id: n },
            }),
          )
          if (i.operation_id !== t) throw Error("Browser sign-in operation did not match")
          return i
        },
        cP: async function (e, t, a) {
          let n = AbortSignal.timeout(3e4),
            i = (0, r.m7)({ attributes: { "browser_auth.phase": "prepare" }, name: "codex.browser_auth.prepare" })
          try {
            let s = v.parse(
              await l.Request.safePost("/flora/browser/auth/prepare", {
                signal: null == a ? n : AbortSignal.any([a, n]),
                requestBody: { conversation_id: e, challenge_id: t },
              }),
            )
            return (i?.finish(void 0, { outcome: "success", reason: "completed" }), s)
          } catch (e) {
            throw (w(i, e), e)
          }
        },
        mK: u,
        q3: function (e, t, a, n, i) {
          for (let s of [!1, !0])
            e.removeQueries({
              queryKey: [s ? "messaging-credential-preparation" : "browser-auth-preparation", t, a, n, i],
              exact: !0,
            })
          e.removeQueries({ queryKey: u(t, a, n, i), exact: !0 })
        },
        qv: x,
        xM: function (e, t, a) {
          if (null != a)
            return null != e.accountUsername && null == t && 1 === e.fields.length && e.fields[0]?.id === a.password
              ? { password: a.password }
              : void 0
          if (
            null == t ||
            t.username === t.password ||
            (null != e.accountUsername && (!(0, c.ld)(e) || null != t.username))
          )
            return
          let n = e.fields.filter(({ id: e }) => e === t.password)
          return null == t.username
            ? 1 === e.fields.length && 1 === n.length
              ? { password: t.password }
              : void 0
            : 1 === e.fields.filter(({ id: e }) => e === t.username).length && 1 === n.length
              ? { username: t.username, password: t.password }
              : void 0
        },
      },
    )
  },
  ZbJz(e, t, a) {
    var n = a("HbVK"),
      i = a("LZjH"),
      s = a("Kwur"),
      l = a("eShZ")
    class r extends n.me {}
    a.d(
      t,
      {},
      {
        E: r,
        t: async function (e, t, a, o) {
          let d = URL.parse(e.origin)
          if (d?.protocol !== "https:" || d.origin !== e.origin) throw new n.me()
          let c = (function (e) {
            if ("passwordManagerAccess" in e) return { password_manager_access: e.passwordManagerAccess, remember: !1 }
            let t = (function ({ fields: e, definitions: t }) {
              let a = Object.keys(e),
                s = (0, i.dzw)(
                  t.filter(({ id: t }) => Object.hasOwn(e, t)),
                  !0,
                ),
                l = 1 === a.length ? a[0] : s?.password.id,
                r = null == l ? void 0 : e[l],
                o = s?.username == null ? void 0 : e[s.username.id]
              if (null == r || a.length !== (null == o ? 1 : 2)) throw new n.me()
              return { password: r, ...(null == o ? {} : { username: o }) }
            })(e)
            return e.remember && null != e.savedUsername
              ? { password_only_login: { username: { value: e.savedUsername }, password: t.password }, remember: !0 }
              : { fields: t, remember: e.remember }
          })(t)
          try {
            return await s.Request.safePost("/browser/auth/store-credentials", {
              retry: "never",
              expectedIdentity: { userId: e.userId, accountId: e.accountId },
              assertRequestCurrent: () => {
                if (!o()) throw new DOMException("Sign-in request changed", "AbortError")
              },
              additionalHeaders: { "x-openai-use-sheep": "1" },
              requestBody: { origin: e.origin, operation_id: a, ...c },
            })
          } catch (e) {
            if (e instanceof l.FetchError && "network" !== e.errorKind) {
              if ("password_only_login" in c && 400 === e.explicitResponseStatus) throw new r()
              let t = e.responseStatus
              if (410 === t) throw new n.Tm()
              if (409 === t) throw new n.vT()
              if (null != t && t >= 400 && t < 500 && ![408, 425, 429].includes(t)) throw new n.me()
            }
            throw e
          }
        },
      },
    )
  },
  mt4D(e, t, a) {
    var n = a("LZjH"),
      i = a("HVBu"),
      s = a.n(i),
      l = a("meUz"),
      r = a("guiN"),
      o = a("DD2M"),
      d = a("ASxG"),
      c = a("Dgwo"),
      u = a("C2tN"),
      p = a("kfGJ"),
      g = a("yI91"),
      h = a("bnxy")
    let m = new WeakMap(),
      f = d.rej({
        error: d
          .YjP()
          .optional()
          .transform((e) => e ?? "Unknown error"),
        ok: d.euz(!1),
      }),
      v = d.gMt("ok", [d.rej({ assetId: d.YjP(), ok: d.euz(!0), path: d.YjP() }), f]),
      y = d.gMt("ok", [d.rej({ ok: d.euz(!0) }), f])
    async function x(e, t, a = {}) {
      return Promise.all(
        e.map(async (e) => {
          var i
          let o = e.name.trim() || "attachment",
            d =
              null == a.createAttachmentFromLocalFile
                ? await t({ contents: e.slice(0, e.size, e.type), label: o })
                : await (async function ({ createAttachmentFromLocalFile: e, file: t, fileName: a, label: i }) {
                    let s = (function (e) {
                      let t = v.safeParse(e)
                      if (t.success) return t.data
                      throw Error("Unable to create browser file attachment asset.")
                    })(await (0, u.ML)({ fileName: a, type: n.rlj }))
                    if (!s.ok) throw Error(s.error)
                    let l = !1
                    try {
                      for (let e = 0; e < t.size; e += 18432) {
                        let a = await b(t.slice(e, e + 18432)),
                          i = (function (e) {
                            let t = y.safeParse(e)
                            if (t.success) return t.data
                            throw Error("Unable to update browser file attachment asset.")
                          })(await (0, u.ML)({ assetId: s.assetId, dataBase64: (0, g.i)(a), type: n.$Sx }))
                        if (!i.ok) throw Error(i.error)
                      }
                      let a = (function (e) {
                        let t = v.safeParse(e)
                        if (t.success) return t.data
                        throw Error("Unable to finish browser file attachment asset.")
                      })(await (0, u.ML)({ assetId: s.assetId, type: n._GO }))
                      if (!a.ok) throw Error(a.error)
                      return ((l = !0), await e({ label: i, sourcePath: a.path }))
                    } catch (e) {
                      throw (l || (await (0, u.ML)({ assetId: s.assetId, type: n.zY4 }).catch(() => void 0)), e)
                    } finally {
                      l && (await (0, u.ML)({ assetId: s.assetId, type: n.tUl }).catch(() => void 0))
                    }
                  })({
                    createAttachmentFromLocalFile: a.createAttachmentFromLocalFile,
                    file: e,
                    fileName: o,
                    label: o,
                  }),
            c = (0, r._O)(d, e.size)
          return (
            ((i = e).type.startsWith("image/") || (0, l.DEu)(i.name)) &&
              m.set(
                c,
                s()(async () => {
                  try {
                    return { bytes: await b(e), mimeType: e.type || null }
                  } catch {
                    return null
                  }
                }),
              ),
            c
          )
        }),
      )
    }
    async function b(e) {
      return "function" == typeof e.arrayBuffer
        ? new Uint8Array(await e.arrayBuffer())
        : new Promise((t, a) => {
            let n = new FileReader()
            ;((n.onerror = () => {
              a(n.error ?? Error("Unable to read file"))
            }),
              (n.onload = () => {
                let { result: e } = n
                e instanceof ArrayBuffer ? t(new Uint8Array(e)) : a(Error("Unable to read file"))
              }),
              n.readAsArrayBuffer(e))
          })
    }
    a.d(
      t,
      {},
      {
        Br: async function (e, t) {
          let [a] = await t([e])
          return a?.fsPath ?? null
        },
        Ge: function (e) {
          return m.get(e)?.() ?? Promise.resolve(null)
        },
        HJ: async function (e, { scope: t, hostConfig: a, hostId: n }) {
          let [i] = await (0, c.V)(t, n).uploadLocalFileAttachments({
            attachments: [{ label: (0, h.Q0)(e), path: e, fsPath: e }],
            allowSftpUpload: (0, l.Tim)(a),
          })
          return i?.fsPath ?? null
        },
        createBrowserFileAttachmentDescriptors: x,
        lB: function ({ accept: e, allowMultiple: t = !0, imagesOnly: a } = {}) {
          return new Promise((n) => {
            let i = document.createElement("input")
            ;((i.type = "file"),
              (i.multiple = t),
              (null != e || a) && (i.accept = e?.join(",") ?? "image/*"),
              (i.style.position = "fixed"),
              (i.style.opacity = "0"),
              (i.style.pointerEvents = "none"),
              (i.style.width = "1px"),
              (i.style.height = "1px"))
            let s = (e) => {
              ;(i.remove(), n(e))
            }
            ;(i.addEventListener(
              "change",
              () => {
                s(null == i.files ? [] : Array.from(i.files))
              },
              { once: !0 },
            ),
              i.addEventListener(
                "cancel",
                () => {
                  s([])
                },
                { once: !0 },
              ),
              (document.body ?? document.documentElement).append(i),
              i.click())
          })
        },
        x1: function (e, t, { copyFromLocalFile: a }) {
          return x(
            t,
            (t) => (0, c.V)(e, p.fI).createFileAttachment(t),
            a ? { createAttachmentFromLocalFile: (t) => (0, c.V)(e, p.fI).copyLocalFileAttachment(t) } : void 0,
          )
        },
        xE: function (e) {
          let t
          if (e.name.trim().length > 0) return e.name
          let a = "jpeg" === (t = (e.type || "image/png").split("/")[1] || "png") ? "jpg" : t
          return `pasted-image-${(0, o.A)().slice(0, 8)}.${a}`
        },
      },
    )
  },
  vyos(e, t, a) {
    var n = a("fo2r"),
      i = a("ASxG"),
      s = a("Biv6"),
      l = a("Bl6U"),
      r = a("ZU27"),
      o = a("B0Wx"),
      d = a("Kktf"),
      c = a("hx97"),
      u = a("OWtl"),
      p = a("tSEg"),
      g = a("V3rO"),
      h = a("gF7J")
    let m = i.Ikc({
        accountId: i.YjP().nullable(),
        chat: h.I,
        page: i.Ikc({ accountId: i.YjP(), pageId: i.YjP() }).nullable(),
      }),
      f = (0, n.i1)(u.u, (e, { get: t }) => {
        if (null != e)
          return "local-draft" === e.kind
            ? null
            : "local" === e.kind
              ? t(s.HX, { hostId: e.hostId, threadId: e.conversationId })
              : t(o.T7, e.conversationId)?.trim() || ("chatgpt" === e.kind ? e.title : null)
      }),
      v = (0, n.i1)(u.u, (e, { get: t }) => {
        if ("local-draft" === e.kind) {
          let a = t(g.Tl, e.clientThreadId)
          return null == a ? e : { kind: "local", conversationId: a, hostId: t(l.qX, a) ?? e.hostId }
        }
        if ("local" === e.kind) return e
        let a = "chatgpt-draft" === e.kind ? t(d.jS, e.conversationId) : e.conversationId
        if (null == a) return e
        let n = t(d.fl, a),
          i = n ? !(0, c.Hx)(t(d.uh, a)) : (0, h.X)(e.conversationOrigin)
        return "chatgpt-draft" === e.kind
          ? { kind: "chatgpt", conversationId: a, title: "", ...(i ? { conversationOrigin: null } : {}) }
          : n
            ? { ...e, conversationOrigin: i ? null : "tpp" }
            : e
      }),
      y = (0, n.un)(p.GD, ({ get: e }) =>
        e(r.It.tabs$)
          .filter(({ tabType: e }) => "workspace-chat" === e.kind || "content-chat" === e.kind)
          .map(({ tabId: t, title: a, tabType: n, durableRoute: i }) => {
            let s = "content-chat" === n.kind ? m.safeParse(i?.params).data : null
            return { tabId: t, title: a, chat: s && e(v, s.chat) }
          }),
      )
    a.d(t, {}, { Eh: y, I6: f, kU: v, lq: m })
  },
  oaG4(e, t, a) {
    a.r(t)
    var n = a("alUj"),
      i = a("meUz"),
      s = a("z5kY"),
      l = a("QcW8"),
      r = a("ZU27"),
      o = a("EpL9"),
      d = a("SPnB"),
      c = a("OtLV"),
      u = a("OOaz"),
      p = a("Kktf"),
      g = a("rPIX"),
      h = a("fwnP"),
      m = a("bVeK"),
      f = a("Bbed"),
      v = a("svjy"),
      y = a("sjCL"),
      x = a("YF6h")
    a("G5p6")
    var b = a("YNMW"),
      w = a("VbOM"),
      _ = a("vyos"),
      I = a("gF7J")
    let k = (0, f._)(
        async () =>
          (
            await Promise.all([
              a.e(222773),
              a.e(292738),
              a.e(177162),
              a.e(490057),
              a.e(648165),
              a.e(854102),
              a.e(207991),
              a.e(906567),
              a.e(984404),
              a.e(868961),
              a.e(442291),
              a.e(753841),
              a.e(281477),
              a.e(348103),
              a.e(923712),
              a.e(863972),
              a.e(773276),
              a.e(757833),
              a.e(304156),
              a.e(652500),
              a.e(358012),
              a.e(877652),
              a.e(164460),
              a.e(464686),
              a.e(389238),
              a.e(480801),
              a.e(374757),
              a.e(807829),
              a.e(901368),
              a.e(48995),
              a.e(461556),
              a.e(876224),
              a.e(990214),
              a.e(376195),
              a.e(901175),
              a.e(310215),
              a.e(383002),
              a.e(491653),
              a.e(160267),
              a.e(133510),
              a.e(304076),
              a.e(464366),
              a.e(780533),
              a.e(869590),
              a.e(74219),
              a.e(55286),
              a.e(819786),
              a.e(756731),
              a.e(688167),
              a.e(58851),
              a.e(440541),
              a.e(515970),
              a.e(530030),
              a.e(679632),
              a.e(219272),
              a.e(418752),
              a.e(658881),
              a.e(666398),
              a.e(72271),
              a.e(815163),
              a.e(301030),
              a.e(434505),
              a.e(991488),
              a.e(700756),
              a.e(212894),
              a.e(822815),
              a.e(676334),
              a.e(807336),
              a.e(667577),
              a.e(293628),
              a.e(426774),
              a.e(163309),
              a.e(119966),
              a.e(587936),
              a.e(150734),
              a.e(372023),
              a.e(452048),
              a.e(848904),
              a.e(664734),
              a.e(6085),
              a.e(612928),
              a.e(992177),
              a.e(73627),
              a.e(847740),
              a.e(841255),
              a.e(957440),
              a.e(428069),
              a.e(835890),
              a.e(183204),
              a.e(571962),
              a.e(18172),
              a.e(90304),
              a.e(210371),
              a.e(390843),
              a.e(352772),
              a.e(980572),
              a.e(5636),
              a.e(944947),
              a.e(555365),
              a.e(809801),
              a.e(465238),
              a.e(456011),
              a.e(34134),
              a.e(42596),
              a.e(710512),
              a.e(98869),
              a.e(827769),
              a.e(963703),
              a.e(252316),
              a.e(963028),
              a.e(311293),
              a.e(586229),
              a.e(183046),
              a.e(7625),
              a.e(596411),
              a.e(243305),
              a.e(520755),
              a.e(460412),
              a.e(756304),
              a.e(865206),
              a.e(355475),
              a.e(24666),
              a.e(644390),
              a.e(295540),
              a.e(119439),
              a.e(656205),
              a.e(880847),
              a.e(352167),
              a.e(387215),
              a.e(663776),
              a.e(173051),
              a.e(172601),
              a.e(263740),
              a.e(231920),
              a.e(969408),
              a.e(841092),
              a.e(64992),
              a.e(601264),
              a.e(336604),
              a.e(241608),
              a.e(550799),
              a.e(285155),
              a.e(52774),
              a.e(874918),
              a.e(814243),
              a.e(535208),
              a.e(483412),
              a.e(34937),
              a.e(51586),
              a.e(654138),
              a.e(639035),
              a.e(403127),
              a.e(410966),
              a.e(436644),
              a.e(298096),
              a.e(233836),
              a.e(126753),
              a.e(596870),
              a.e(252450),
              a.e(662859),
              a.e(79032),
              a.e(408819),
              a.e(514917),
              a.e(127523),
              a.e(910880),
              a.e(542902),
              a.e(584808),
              a.e(458447),
              a.e(291039),
            ]).then(() => a("ROzU"))
          ).WorkspaceChatInstance,
      ),
      S = (0, f._)(async () => (await a.e(652391).then(() => a("UaNf"))).WorkspaceChatThumbnail),
      A = (0, o.v)(w.c.kind, k, {
        ...w.c,
        open: j,
        getContextMenuItems: (e, { onNewChat: t }) => [{ id: "new-chat", message: c.D.newChat, onSelect: t }],
        durableRoute: {
          ...w.c.durableRoute,
          serialize: (e, { params: t }) => ({
            kind: "content-chat",
            payloadVersion: 1,
            params: { ...t, chat: e.get(_.kU, t.chat) },
          }),
          restore: ({ scope: e, descriptor: t, revealAndFocus: a, isDisconnected: n, insertPosition: i }) => {
            let s = _.lq.safeParse(t.params)
            return (
              1 === t.payloadVersion &&
              !n() &&
              s.success &&
              s.data.accountId === e.get(d.chatGptAuthenticatedAccountId$) &&
              null != P(e, s.data, { tabId: t.tabId, insertPosition: i, revealAndFocus: a })
            )
          },
        },
        isVisible: w.c.isAvailable,
        hasUnreadChat: (e, { params: t }) => {
          let a = e(_.kU, t.chat)
          return "local" === a.kind
            ? (0, s._W)(e, a.conversationId, a.hostId)
            : "local-draft" !== a.kind && e(h.oZ, a.conversationId)
        },
        getTitle: (e, { params: t }) => M(e, e.get(_.kU, t.chat)),
        getIcon: () => (0, n.jsx)(m.OHc, {}),
        retainWhileInactive: () => !0,
        showComposerInFullWidth: () => !1,
        renderThumbnail: (e, t) => (0, n.jsx)(S, { title: t.title }),
        sync: (e, { params: t }, a) =>
          e.watch((n) => {
            let i = n.get(_.kU, t.chat)
            r.It.updateTab(e, a.tabId, {
              title: M(n, i),
              durableRoute: { kind: "content-chat", payloadVersion: 1, params: { ...t, chat: i } },
            })
          }),
      })
    function j(e, t = {}) {
      let a = e.get(g.Px),
        n = a?.kind === "codex" ? a : a?.page,
        s = t.work ?? (null != n && e.get(y.Oh, n)),
        l =
          a?.kind === "chatgpt" &&
          null != a.page &&
          null == a.conversationOrigin &&
          e.get(g.Mg)?.conversationId != null &&
          e.get(x.vo, { accountId: a.page.accountId, pageId: a.page.pageId, conversationOrigin: null })
            .conversationId === e.get(g.Mg)?.conversationId,
        r =
          s || l
            ? { kind: "chatgpt-draft", conversationId: (0, u.co)(), conversationOrigin: l ? null : "tpp" }
            : {
                kind: "local-draft",
                clientThreadId: (0, i.xa2)(),
                hostId: e.value.persistentWorkspace?.session.hostId ?? "local",
              }
      return P(
        e,
        {
          accountId: e.get(d.chatGptAuthenticatedAccountId$),
          chat: r,
          page: null == n ? null : { accountId: n.accountId, pageId: n.pageId },
        },
        t,
      )
    }
    function P(
      e,
      t,
      {
        tabId: a = `workspace-chat:${crypto.randomUUID()}`,
        replaceTabId: n,
        insertPosition: i,
        revealAndFocus: s = !0,
      } = {},
    ) {
      return w.c.isAvailable(e)
        ? ("chatgpt-draft" === t.chat.kind &&
            (0, u.YA)(t.chat.conversationId) &&
            (0, p.dL)(e, t.chat.conversationId, (0, I.X)(t.chat.conversationOrigin) ? null : "tpp"),
          r.It.openTab(e, A, {
            id: a,
            props: {
              params: t,
              onNewChat: () => {
                j(e)
              },
              onDeleteConversation: () => {
                r.It.closeTab(e, a, { recordCloseUndo: !1 })
              },
            },
            replaceTabId: n,
            insertPosition: i,
            revealAndFocus: s,
            allowDuringThreadCreation: !0,
            requiresWorkspaceReady: !1,
            workspaceKey: e.value.persistentWorkspace?.key,
          }),
          null == e.get(r.It.tabById$, a))
          ? null
          : (s && (e.set(l.ab, !1), (0, b.tH)(e)), a)
        : null
    }
    function M(e, t) {
      return (
        e.get(_.I6, t)?.trim() || e.get(v.g).formatMessage({ id: "threadWorkspace.tab.chat", defaultMessage: "Chat" })
      )
    }
    a.d(
      t,
      {},
      {
        getWorkspaceChatLauncherAction: function (e, t) {
          return {
            tabType: A,
            id: "workspace-chat",
            icon: (0, n.jsx)(m.TmP, {}),
            title: t.formatMessage({ id: "threadWorkspace.newTab.chat", defaultMessage: "Chat" }),
            onSelect: (t) => {
              j(e, { replaceTabId: t })
            },
          }
        },
        openNewWorkspaceChat: j,
        openWorkspaceChatInstance: P,
      },
    )
  },
  gF7J(e, t, a) {
    var n = a("meUz"),
      i = a("ASxG"),
      s = a("OOaz"),
      l = a("C9uP")
    let r = i.KCZ([
      l.D,
      i.Ikc({ kind: i.euz("local-draft"), clientThreadId: i.YjP().refine(n.L$F), hostId: i.YjP() }),
      i.Ikc({
        kind: i.euz("chatgpt-draft"),
        conversationId: i.YjP().transform(s.createChatGptThreadId),
        conversationOrigin: i.euz("tpp").nullable().optional(),
      }),
    ])
    a.d(
      t,
      {},
      {
        I: r,
        X: function (e) {
          return Object.is(e, null)
        },
      },
    )
  },
  zjpG(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      s = a("on57"),
      l = a("Uokk")
    a.d(
      t,
      {},
      {
        a: function (e) {
          let t,
            a,
            r,
            o = (0, i.c)(5),
            { className: d } = e
          return (
            o[0] !== d ? ((t = (0, s.A)("last:hidden", d)), (o[0] = d), (o[1] = t)) : (t = o[1]),
            o[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, n.jsx)(l.A, { id: "codex.ui.bulletSeparator", defaultMessage: "\xb7" })), (o[2] = a))
              : (a = o[2]),
            o[3] !== t
              ? ((r = (0, n.jsx)("span", { "aria-hidden": !0, className: t, children: a })), (o[3] = t), (o[4] = r))
              : (r = o[4]),
            r
          )
        },
      },
    )
  },
  ZEpF(e, t, a) {
    var n = a("fo2r"),
      i = a("OWtl"),
      s = a("OMIV")
    let l = (0, n.un)(i.u, ({ get: e }) => e(s.JW, "3292594718")),
      r = (0, n.un)(i.u, ({ get: e }) => e(s.JW, "2557480670"))
    a.d(t, {}, { F: r, H: l })
  },
  pjkD(e, t, a) {
    var n = a("fo2r"),
      i = a("ASxG"),
      s = a("TjnS"),
      l = a("OWtl")
    a("OMIV")
    let r = i.k5n(["appearance", "contact", "plugins", "devices"]),
      o = (0, n.un)(l.u, ({ get: e }) => !1)
    a.d(
      t,
      {},
      {
        IY: function (e) {
          if ("customize" !== e.get("view")) return null
          if (!e.has("section")) return {}
          let t = r.safeParse(e.get("section")).data
          return null == t ? null : { section: t }
        },
        Ri: function (e, t, a, n, i) {
          return (
            e?.messaging_room_id === n &&
            [e, t].every(
              (e) =>
                (0, s.nI)(e, a, i) &&
                "active" === e.status &&
                !e.isSafetyFlagged &&
                null == e.safety_flag &&
                (null == e.messaging_room_id || e.messaging_room_id === n),
            )
          )
        },
        TG: r,
        rw: "340705438",
        x8: o,
      },
    )
  },
  KMKJ(e, t, a) {
    var n = a("LH8k"),
      i = a("eShZ")
    let s = "dot_resource_access_denied"
    a.d(
      t,
      {},
      {
        O: s,
        x: function (e) {
          let t = e instanceof i.FetchError ? (0, n.d)(e) : null
          return t?.type === s ? t.message : null
        },
      },
    )
  },
  opxc(e, t, a) {
    a.d(t, { C: () => _ })
    var n = a("SZCv"),
      i = a.n(n),
      s = a("SPnB"),
      l = a("v9CB"),
      r = a("Yp9l"),
      o = a("gE5T"),
      d = a("uQmz"),
      c = a("CguJ"),
      u = a("x74N"),
      p = a("ASxG"),
      g = a("YAwS")
    let h = p.Ikc({
        uploadId: p.YjP(),
        contentSha256: p.YjP(),
        name: p.YjP(),
        mime: p.YjP(),
        size: p.aig(),
        fileId: p.YjP().nullable(),
        expiresAt: p.YjP().nullable(),
        ready: p.zMY(),
        ownerId: p.YjP(),
        createdAt: p.aig(),
      }),
      m = p.Ikc({
        roomId: p.YjP(),
        requestId: p.YjP(),
        text: p.YjP(),
        attachmentIds: p.YOg(p.YjP()).optional(),
        replyToMessageId: p.YjP().optional(),
        replyToPart: p.Ikc({ attachmentId: p.YjP(), attachmentPartId: p.YjP() }).optional(),
        messageMetadata: p.g1P(p.YjP(), p.L5J()).optional(),
        pageContext: p.Ikc({ page_id: p.YjP().nullable() }).optional(),
      }),
      f = p.Ikc({
        request: m,
        createdAt: p.YjP(),
        comments: p.YOg(p.Ikc({ id: p.YjP(), digest: p.YjP() })),
        submitted: p.zMY(),
        queued: p.zMY(),
        uploadIds: p.YOg(p.YjP()),
        ownerId: p.YjP(),
        sourceId: p.YjP().optional(),
        sourceSha256: p.YjP().optional(),
      }),
      v = p.Ikc({ uploads: p.YOg(h), sends: p.YOg(f) }),
      y = p.g1P(p.YjP(), p.Ikc({ roomId: p.YjP(), bytes: p.aig() })),
      x = p
        .Ikc({ version: p.euz(2), files: y, rooms: p.g1P(p.YjP(), p.Ikc({ count: p.aig(), bytes: p.aig() })) })
        .default(() => ({ version: 2, files: {}, rooms: {} }))
    class b extends Error {}
    class w extends Error {}
    function _({ scope: e, media: t, signal: a, roomId: n, accountId: i, userId: h, intl: m }) {
      let f = (function (e, t, a, n) {
          let i = `orbit-annotation-uploads-v1:${JSON.stringify([e, t])}`,
            s = `${i}:room:${a}`,
            l = `${i}:quota`,
            r = (e) => `${i}:file:${e}`,
            o = (e) => (null == e ? { uploads: [], sends: [] } : v.parse(e))
          function d(e, t, n) {
            if (Object.keys(e).length >= 128 || Object.values(e).reduce((e, t) => e + t.bytes, n) > 0xa000000)
              throw new w("Annotation upload storage is full")
            e[t] = { roomId: a, bytes: n }
          }
          let c = (e) =>
              (0, g.accessBrowserHostRecordDurably)(r(e), (e) => ({
                result: p
                  .IeY((e) => ArrayBuffer.isView(e))
                  .transform((e) => new Uint8Array(e.buffer, e.byteOffset, e.byteLength))
                  .parse(e),
              })),
            u = async () => {
              let e = [
                ...new Set(
                  Object.values(
                    (await (0, g.accessBrowserHostRecordDurably)(l, (e) => ({ result: x.parse(e) }))).files,
                  ).map((e) => `${i}:room:${e.roomId}`),
                ),
              ]
              await (0, g.Cf)([l, ...e], (t) => {
                let a = x.parse(t.get(l)),
                  n = new Map(),
                  i = []
                for (let s of e) {
                  let e = o(t.get(s)),
                    l = new Set(e.sends.flatMap((e) => e.uploadIds)),
                    d = e.uploads.filter(
                      (e) =>
                        !!(e.createdAt > Date.now() - 864e5 || l.has(e.uploadId)) ||
                        (delete a.files[e.uploadId], i.push(r(e.uploadId)), !1),
                    )
                  d.length !== e.uploads.length && n.set(s, { ...e, uploads: d })
                }
                return (n.set(l, a), { updates: n, deletes: i, result: void 0 })
              })
            }
          return {
            read: async () => {
              let e = await (0, g.accessBrowserHostRecordDurably)(s, (e) => ({ result: o(e) }))
              return (n?.(e.sends), e)
            },
            update: async (e, t) => {
              let i,
                c = () =>
                  (0, g.Cf)([s, l], (n) => {
                    var i
                    let c = o(n.get(s)),
                      u = new Set(c.sends.map((e) => e.request.requestId)),
                      p = e(c),
                      g = x.parse(n.get(l))
                    if (
                      (p.sends.length > 0
                        ? (g.rooms[a] = {
                            count: (i = p.sends).length,
                            bytes: new TextEncoder().encode(JSON.stringify(i)).byteLength,
                          })
                        : delete g.rooms[a],
                      p.sends.some((e) => !u.has(e.request.requestId)) &&
                        (Object.values(g.rooms).reduce((e, t) => e + t.count, 0) > 64 ||
                          Object.values(g.rooms).reduce((e, t) => e + t.bytes, 0) > 8388608 ||
                          new TextEncoder().encode(JSON.stringify(p)).byteLength > 8388608))
                    )
                      throw new b("Annotation upload journal is full")
                    let h = new Map(),
                      m = new Set([
                        ...p.uploads.map((e) => e.uploadId),
                        ...p.sends.flatMap((e) => (null == e.sourceId ? [] : [e.sourceId])),
                      ]),
                      f = [
                        ...c.uploads.map((e) => e.uploadId),
                        ...c.sends.flatMap((e) => (null == e.sourceId ? [] : [e.sourceId])),
                      ].filter((e) => !m.has(e))
                    for (let e of f) delete g.files[e]
                    return (
                      null != t &&
                        m.has(t.id) &&
                        null == g.files[t.id] &&
                        (d(g.files, t.id, t.bytes.byteLength), h.set(r(t.id), t.bytes)),
                      h.set(s, p),
                      h.set(l, g),
                      { updates: h, deletes: f.map(r), result: p }
                    )
                  })
              try {
                i = await c()
              } catch (e) {
                if (!(e instanceof w)) throw e
                ;(await u(), (i = await c()))
              }
              return (n?.(i.sends), i)
            },
            source: c,
            async add(e, t, a) {
              let n = crypto.randomUUID(),
                i = new Uint8Array(await e.arrayBuffer()),
                c = () =>
                  (0, g.Cf)([s, l], (c) => {
                    let u = o(c.get(s)),
                      p = x.parse(c.get(l))
                    d(p.files, n, i.byteLength)
                    let g = {
                      uploadId: n,
                      contentSha256: t,
                      name: e.name,
                      mime: e.type,
                      size: e.size,
                      fileId: null,
                      expiresAt: null,
                      ready: !1,
                      ownerId: a,
                      createdAt: Date.now(),
                    }
                    return {
                      updates: new Map([
                        [s, { ...u, uploads: [...u.uploads, g] }],
                        [l, p],
                        [r(n), i],
                      ]),
                      result: g,
                    }
                  })
              try {
                return await c()
              } catch (e) {
                if (!(e instanceof w)) throw e
                return (await u(), c())
              }
            },
            file: async (e) => new File([(await c(e.uploadId)).slice()], e.name, { type: e.mime }),
          }
        })(i, h, n, (t) => (0, c.Q)(e, i, h, n, t)),
        y = crypto.randomUUID(),
        k = new Map(),
        S = new Map(),
        A = new Set(),
        j = new Set(),
        P = new Map(),
        M = new Map()
      function T() {
        if ((a.throwIfAborted(), !(0, s.MI)(e, { accountId: i, userId: h }))) throw (0, o.t)(e)
      }
      function C(e) {
        return e
          ? new l.oy(
              m.formatMessage({
                id: "orbit.browserAnnotations.uploadPending",
                defaultMessage: "Couldn't finish uploading these annotations. Your message is saved; try sending again",
              }),
              void 0,
              { retryWithSameRequest: e, deliveryUnknown: !1 },
            )
          : new l.oy(
              m.formatMessage({
                id: "orbit.browserAnnotations.prepareUnavailable",
                defaultMessage: "Couldn't prepare these annotations. Your comments are still available; try again",
              }),
            )
      }
      async function E(e) {
        T()
        let i = k.get(e)
        return (
          null == i &&
            ((i = (async () => {
              let i = await (async function (e) {
                let t = (await f.read()).uploads.find((t) => t.uploadId === e)
                if (null == t) throw new DOMException("Annotation upload is no longer retained", "AbortError")
                return t
              })(e)
              if (null != i.fileId) return i
              let s = await t.reserveUpload(
                n,
                {
                  upload_id: e,
                  name: i.name,
                  mime_type: i.mime || "application/octet-stream",
                  content_sha256: i.contentSha256,
                },
                a,
              )
              ;(A.add(e), T())
              let l = (
                await f.update((t) => ({
                  ...t,
                  uploads: t.uploads.map((t) =>
                    t.uploadId === e ? { ...t, fileId: s.id, expiresAt: s.expires_at, ready: "ready" === s.status } : t,
                  ),
                }))
              ).uploads.find((t) => t.uploadId === e)
              if (null == l) throw new DOMException("Annotation upload is no longer retained", "AbortError")
              return l
            })()),
            k.set(e, i),
            i.finally(() => k.delete(e)).catch(() => {})),
          i
        )
      }
      async function U(e) {
        T()
        let i = S.get(e)
        return (
          null == i &&
            ((i = (async () => {
              let i = await E(e)
              if (!A.has(e) || j.has(e) || (!i.ready && null != i.expiresAt && Date.parse(i.expiresAt) <= Date.now())) {
                let s = await t.getUpload(n, e, a).catch((e) => {
                  if (i.ready || !(e instanceof l.Kr) || 404 !== e.status || e.deliveryUnknown) throw e
                })
                if (
                  ((null == s || "expired" === s.status) &&
                    (s = await t.reserveUpload(
                      n,
                      {
                        upload_id: e,
                        name: i.name,
                        mime_type: i.mime || "application/octet-stream",
                        content_sha256: i.contentSha256,
                      },
                      a,
                    )),
                  s.id !== i.fileId || "expired" === s.status)
                )
                  throw C(!0)
                ;((i =
                  (
                    await f.update((t) => ({
                      ...t,
                      uploads: t.uploads.map((t) =>
                        t.uploadId === e ? { ...t, ready: "ready" === s.status, expiresAt: s.expires_at } : t,
                      ),
                    }))
                  ).uploads.find((t) => t.uploadId === e) ?? i),
                  A.add(e))
              }
              if (i.ready) return void j.delete(e)
              j.add(e)
              let s = new AbortController()
              P.set(e, s)
              let r = AbortSignal.any([a, s.signal]),
                o = await f.file(i)
              if ((await t.completeUpload(n, e, o, { signal: r, onProgress: () => {} })).fileId !== i.fileId)
                throw C(!0)
              ;(T(),
                await f.update((t) => ({
                  ...t,
                  uploads: t.uploads.map((t) => (t.uploadId === e ? { ...t, ready: !0 } : t)),
                })),
                j.delete(e))
            })()),
            S.set(e, i),
            i
              .finally(() => {
                ;(S.delete(e), P.delete(e))
              })
              .catch(() => {})),
          i
        )
      }
      function O(e) {
        for (let t of e) {
          P.get(t)?.abort()
          let e = M.get(t)
          ;(null != e && (URL.revokeObjectURL(e), M.delete(t)), j.delete(t), A.delete(t))
        }
      }
      return (
        a.addEventListener(
          "abort",
          () => {
            for (let e of M.values()) URL.revokeObjectURL(e)
            M.clear()
          },
          { once: !0 },
        ),
        {
          prepare: async function (e, t) {
            T()
            let n = crypto.randomUUID()
            return (0, u.k)({
              comments: e,
              ordinaryAttachmentIds: t,
              intl: m,
              signal: a,
              reserve: async (e) => {
                let t
                ;(T(), a.throwIfAborted())
                let i = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", await e.arrayBuffer())), (e) =>
                  e.toString(16).padStart(2, "0"),
                ).join("")
                try {
                  t = await f.add(e, i, n)
                } catch {
                  throw C(!1)
                }
                let s = await E(t.uploadId)
                ;(a.throwIfAborted(), U(t.uploadId).catch(() => {}))
                let l = (0, r.tm)({
                  type: "file",
                  file_id: s.fileId,
                  name: e.name,
                  mime_type: e.type,
                  status: s.ready ? "ready" : "uploading",
                  isLoading: !s.ready,
                  size_bytes: e.size,
                })
                if (null == l) throw C(!1)
                return l
              },
            })
          },
          async retainRequest(e, t) {
            if ((T(), e.roomId !== n)) throw C(!1)
            let a = (0, d.Yi)(e.messageMetadata)
            if (0 === a.length) return
            let i = new Set([...a.map(({ data: e }) => e.context_file_id), ...(0, d.Yd)(e.messageMetadata)]),
              s = null == t.source ? void 0 : { id: crypto.randomUUID(), bytes: t.source.bytes },
              r = []
            try {
              await f.update((a) => {
                r = []
                let n = a.sends.find((t) => t.request.requestId === e.requestId)
                if (null != n) {
                  if (!I(n.request, e)) throw C(!1)
                  return {
                    ...a,
                    sends: a.sends.map((e) =>
                      e === n
                        ? {
                            ...e,
                            queued: !0,
                            sourceId: e.sourceId ?? s?.id,
                            sourceSha256: null == e.sourceId ? t.source?.sha256 : e.sourceSha256,
                          }
                        : e,
                    ),
                  }
                }
                let l = a.uploads.filter((e) => null != e.fileId && i.has(e.fileId)),
                  o = l[0]?.ownerId
                if (
                  l.length !== i.size ||
                  null == o ||
                  l.some((e) => e.ownerId !== o || a.sends.some((t) => t.uploadIds.includes(e.uploadId)))
                )
                  throw C(!1)
                let d = {
                    request: structuredClone(e),
                    createdAt: t.createdAt,
                    comments: t.comments.map((e) => ({ ...e })),
                    uploadIds: l.map((e) => e.uploadId),
                    submitted: !1,
                    queued: !0,
                    ownerId: y,
                    sourceId: s?.id,
                    sourceSha256: t.source?.sha256,
                  },
                  c = a.sends.filter((e) => null != s && e.ownerId === y && !e.queued && !e.submitted),
                  u = [...a.sends.filter((e) => !c.includes(e)), d]
                return (
                  (r = c.flatMap((e) => e.uploadIds)),
                  { ...a, sends: u, uploads: a.uploads.filter((e) => !r.includes(e.uploadId)) }
                )
              }, s)
            } catch (e) {
              if (e instanceof b)
                throw new l.oy(
                  m.formatMessage({
                    id: "orbit.browserAnnotations.pendingSendLimit",
                    defaultMessage: "Finish retrying pending annotation messages before sending another",
                  }),
                  429,
                )
              throw C(!1)
            }
            O(r)
          },
          async waitForRequest(e) {
            if ((T(), 0 !== (0, d.Yi)(e.messageMetadata).length))
              try {
                let t = (await f.read()).sends.find((t) => t.request.requestId === e.requestId)
                if (null == t || e.roomId !== n || !I(t.request, e)) throw C(!0)
                ;(await Promise.all(t.uploadIds.map(U)), T())
              } catch {
                throw C(!0)
              }
          },
          async markSubmitted(e) {
            if ((T(), 0 !== (0, d.Yi)(e.messageMetadata).length))
              try {
                await f.update((t) => {
                  if (!t.sends.some((t) => I(t.request, e))) throw C(!0)
                  return { ...t, sends: t.sends.map((t) => (I(t.request, e) ? { ...t, submitted: !0 } : t)) }
                })
              } catch {
                throw C(!0)
              }
          },
          async rejectRequest(e) {
            if (0 !== (0, d.Yi)(e.messageMetadata).length) {
              if (e.roomId !== n) throw C(!0)
              try {
                await f.update((t) => ({
                  ...t,
                  sends: t.sends.map((t) => (I(t.request, e) ? { ...t, submitted: !1, queued: !1 } : t)),
                }))
              } catch {
                throw C(!0)
              }
            }
          },
          async completeRequest(e) {
            if ((T(), 0 === (0, d.Yi)(e.messageMetadata).length)) return
            if (e.roomId !== n) throw C(!0)
            let t = []
            ;(await f.update((a) => {
              let n = a.sends.find((t) => I(t.request, e)),
                i = a.sends.filter((e) => e !== n)
              return (
                (t = n?.uploadIds ?? []),
                { ...a, sends: i, uploads: a.uploads.filter((e) => !t.includes(e.uploadId)) }
              )
            }),
              O(t))
          },
          async restore(e = !1) {
            T()
            let t = await f.read()
            if ((T(), !e)) return t.sends
            let a = await Promise.all(
              t.sends.map(async (e) => ({
                ...e,
                sourceBytes: null == e.sourceId ? void 0 : await f.source(e.sourceId).catch(() => void 0),
                attachments: (
                  await Promise.all(
                    t.uploads
                      .filter(
                        (t) => e.uploadIds.includes(t.uploadId) && e.request.attachmentIds?.includes(t.fileId ?? ""),
                      )
                      .map(async (e) => {
                        let t = (0, r.tm)({
                          type: "file",
                          file_id: e.fileId,
                          name: e.name,
                          mime_type: e.mime,
                          status: e.ready ? "ready" : "uploading",
                        })
                        if (null == t) return null
                        let a = M.get(e.uploadId)
                        if (null == a)
                          try {
                            let t = await f.file(e)
                            ;(T(), (a = URL.createObjectURL(t)), M.set(e.uploadId, a))
                          } catch {}
                        return (T(), { ...t, imageDataUrl: a ?? "", isLoading: !e.ready })
                      }),
                  )
                ).filter((e) => null != e),
              })),
            )
            return (T(), a)
          },
        }
      )
    }
    function I(e, t) {
      return i()(
        [
          e.roomId,
          e.requestId,
          e.text,
          e.attachmentIds,
          e.replyToMessageId,
          e.replyToPart,
          e.pageContext,
          e.messageMetadata,
        ],
        [
          t.roomId,
          t.requestId,
          t.text,
          t.attachmentIds,
          t.replyToMessageId,
          t.replyToPart,
          t.pageContext,
          t.messageMetadata,
        ],
      )
    }
  },
  LZ1k(e, t, a) {
    var n = a("pfTp"),
      i = a("kavB"),
      s = a("nmDX")
    a.d(
      t,
      {},
      {
        X: function (e) {
          let t = e.file_path,
            a = null != t && 0 === (0, n.e2)(t).length ? t : void 0
          return {
            origin: "artifact_annotation",
            path: `artifact:${e.file_name}`,
            side: null,
            lineRange: null,
            body: e.comment,
            artifactRef: e.artifact_ref ?? void 0,
            artifactAnnotationFilePath: a,
            artifactAnnotationLocationLabel: e.target_label,
            artifactAnnotationContentPreview:
              null == e.selected_text ? void 0 : { type: "text", text: e.selected_text },
          }
        },
        i: function (e, t, a) {
          let n = e.localArtifactAnnotationContext,
            l = e.localPdfContext ?? n
          if (null == l) throw Error("File annotation is missing its context")
          let r = null == l.path ? void 0 : l.sourceFileId,
            o = (0, s.h_)(e),
            d = o.pdfAnnotationContentPreview ?? o.artifactAnnotationContentPreview,
            c = o.artifactAnnotationTarget,
            u = null != c && "slideLabel" in c ? c.slideLabel : (0, i.tT)(o, a)
          return {
            comment: o.body,
            screenshot_file_id: t ?? null,
            file_id: r ?? null,
            file_path: null != r || null == l.path ? null : (l.sourcePath ?? l.path),
            artifact_ref: null == r ? (n?.artifactRef ?? null) : null,
            file_name: l.title,
            target_label: u ?? ("label" in l ? l.label : l.title),
            selected_text: d?.type === "text" ? d.text : null,
          }
        },
      },
    )
  },
  uzqr(e, t, a) {
    a.d(
      t,
      {},
      {
        h: async function (e) {
          let t = JSON.stringify(
            e.map((e) => ({ ...e, position: { ...e.position, line: 0 } })),
            (e, t) =>
              null == t || "object" != typeof t || Array.isArray(t)
                ? t
                : Object.fromEntries(
                    Object.keys(t)
                      .sort()
                      .map((e) => [e, t[e]]),
                  ),
          )
          return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t))), (e) =>
            e.toString(16).padStart(2, "0"),
          ).join("")
        },
      },
    )
  },
  x74N(e, t, a) {
    var n = a("Bl5Q"),
      i = a("uOFa"),
      s = a("HfjH"),
      l = a("yJfM"),
      r = a("v9CB"),
      o = a("a4qT"),
      d = a("LulU"),
      c = a("J5Kp"),
      u = a("LZ1k"),
      p = a("uQmz")
    function g(e, t) {
      let a = new Set(t)
      for (let t of e) {
        let e = t.localPdfContext ?? t.localArtifactAnnotationContext
        e?.path != null && null != e.sourceFileId && a.add(e.sourceFileId)
      }
      return a.size
    }
    a.d(
      t,
      {},
      {
        k: async function ({
          comments: e,
          reserve: t,
          ordinaryAttachmentIds: a,
          intl: h,
          signal: m = new AbortController().signal,
        }) {
          let f = e.filter(i.X8),
            v = e.filter(p.nW),
            y = [...f, ...v]
          if (0 === y.length) return
          if (y.some((e) => (e.localBrowserAttachedImages?.length ?? 0) > 0))
            throw new r.oy(
              h.formatMessage({
                id: "orbit.browserAnnotations.extraImagesUnsupported",
                defaultMessage:
                  "Additional images aren't supported in browser annotations. Remove the extra images and try again",
              }),
            )
          let x = (0, l.Zp)({
              prompt: "",
              addedFiles: [],
              fileAttachments: [],
              imageAttachments: [],
              ideContext: null,
              commentAttachments: y.map((e) => {
                if (e.localPdfContext?.sourcePath != null)
                  return { ...e, localPdfContext: { ...e.localPdfContext, path: e.localPdfContext.sourcePath } }
                let t = e.localArtifactAnnotationContext
                return t?.path != null && null != t.sourcePath
                  ? { ...e, localArtifactAnnotationContext: { ...t, path: t.sourcePath } }
                  : e
              }),
            }),
            b = y.flatMap((e, t) => (0, s.Bn)([e], !0).map((e) => ({ input: e, index: t }))),
            w = b.flatMap(({ input: e, index: t }) =>
              "image" === e.type && "url" in e
                ? [{ input: e, index: t, file: (0, d.bX)(e.url, "annotation.png").file }]
                : [],
            )
          if (g(v, a) + w.length > 9)
            throw new r.oy(
              h.formatMessage({
                id: "orbit.browserAnnotations.tooManyAttachments",
                defaultMessage:
                  "This message has too many attachments. Remove an attachment or annotation and try again",
              }),
            )
          if (
            b.some(({ input: e }) => "text" !== e.type && "image" !== e.type) ||
            new TextEncoder().encode(x).byteLength > 262144
          )
            throw new r.oy(
              h.formatMessage({
                id: "orbit.browserAnnotations.tooLarge",
                defaultMessage:
                  "These annotations are too large to send together. Send fewer annotations or attachments",
              }),
            )
          let _ = await (0, n.Ay)(
              w,
              async ({ input: e, index: a, file: n }) => {
                m.throwIfAborted()
                let i = await (async function (e, t) {
                  if ("image/png" !== e.type) return e
                  try {
                    let a = await createImageBitmap(e)
                    try {
                      t.throwIfAborted()
                      let n = await (0, o.U)(a)
                      if (n?.type === "image/jpeg" && n.size < e.size)
                        return new File([n], "annotation.jpg", { type: "image/jpeg", lastModified: e.lastModified })
                    } finally {
                      a.close()
                    }
                  } catch {
                    t.throwIfAborted()
                  }
                  return e
                })(n, m)
                return (m.throwIfAborted(), { input: e, index: a, attachment: await t(i) })
              },
              { concurrency: 3 },
            ),
            I = new File(
              [
                JSON.stringify({
                  version: 1,
                  content: [
                    { type: "text", text: x },
                    ...b.flatMap(({ input: e, index: t }) => {
                      if ("text" === e.type)
                        return [
                          {
                            type: "text",
                            text: `Image for submitted Comment ${t + 1} (original page marker ${y[t].position.line}).
${e.text}`,
                          },
                        ]
                      let a = _.find((t) => t.input === e)
                      return null == a ? [] : [{ type: "image", file_id: a.attachment.fileId }]
                    }),
                  ],
                }),
              ],
              v.length > 0 ? "annotations.txt" : "browser-annotations.txt",
              { type: "text/plain" },
            )
          if (I.size > 262144)
            throw new r.oy(
              h.formatMessage({
                id: "orbit.browserAnnotations.contextTooLarge",
                defaultMessage: "This annotation context is too large to send. Send fewer annotations",
              }),
            )
          m.throwIfAborted()
          let k = (await t(I)).fileId,
            S = {}
          if (
            (f.length > 0 &&
              (S.browser_annotations = {
                version: 1,
                context_file_id: k,
                annotations: f.map((e, t) => (0, c.ad)(e, _.find((e) => e.index === t)?.attachment.fileId)),
              }),
            v.length > 0 &&
              (S.file_annotations = {
                version: 1,
                context_file_id: k,
                annotations: v.map((e, t) =>
                  (0, u.i)(e, _.find((e) => e.index === f.length + t)?.attachment.fileId, h),
                ),
              }),
            new TextEncoder().encode(JSON.stringify(S)).byteLength > 16384)
          )
            throw new r.oy(
              h.formatMessage({
                id: "orbit.browserAnnotations.summaryTooLarge",
                defaultMessage: "These annotation comments are too long to send together. Send fewer annotations",
              }),
            )
          return {
            messageMetadata: S,
            attachments: _.map(({ attachment: e, input: t, index: a }) => {
              let n = (0, s.W6)(y[a])
              return { ...e, imageDataUrl: t.url, width: n?.width ?? null, height: n?.height ?? null }
            }),
          }
        },
        s: g,
      },
    )
  },
  k3jg(e, t, a) {
    var n = a("B8LQ"),
      i = a("l00C"),
      s = a("TrP8"),
      l = a("YWcr")
    ;(a("G5p6"),
      a.d(
        t,
        {},
        {
          O: function (e, t, a = []) {
            let r = (function (e) {
                if (!e.includes("thread://")) return []
                let t = [],
                  a = [...(0, n.Y)(e).children]
                for (let n of a)
                  if ("link" === n.type) {
                    let a = (0, l.tP)(n.url),
                      i = n.position?.end.offset
                    a?.hostId === "local" &&
                      null != i &&
                      e.slice(i - n.url.length - 2, i) === `(${n.url})` &&
                      t.push({ start: i - n.url.length - 1, end: i - 1, reference: a })
                  } else "children" in n && a.push(...n.children)
                return t.sort((e, t) => e.start - t.start)
              })(t),
              o = new Set(
                [...r.map(({ reference: e }) => e), ...a]
                  .filter((e) => "local" === e.hostId && null == e.environmentId)
                  .map((e) => e.threadId),
              )
            if (0 === o.size) return
            let d = (0, s.sb)(),
              c = e.get(i.M4, "local"),
              u = "request-only" === c.status ? c.requestClient : c.client
            if (null != d && null != u)
              return (async () => {
                let e = await d.getState().catch(() => null),
                  n = e?.environmentId
                if (null == n) return { prompt: t, threadReferences: a }
                let i = new Set(
                    await Promise.all(
                      [...o].map(async (e) => {
                        let t = await u.rpc.readThread(e, { includeTurns: !1 }).catch(() => null)
                        return t?.thread.id === e ? e : null
                      }),
                    ),
                  ),
                  s = t
                for (let { start: e, end: t, reference: a } of r.toReversed())
                  if (null == a.environmentId && i.has(a.threadId)) {
                    let i = (0, l.yO)(a.threadId, a.hostId, n)
                    s = s.slice(0, e) + i + s.slice(t)
                  }
                return {
                  prompt: s,
                  threadReferences: a.map((e) =>
                    "local" === e.hostId && null == e.environmentId && i.has(e.threadId)
                      ? { ...e, environmentId: n }
                      : e,
                  ),
                }
              })()
          },
        },
      ))
  },
  nilw(e, t, a) {
    var n = a("fo2r"),
      i = a("meUz"),
      s = a("SPnB"),
      l = a("Kwur"),
      r = a("OWtl"),
      o = a("WzCE")
    let d = (0, n.bD)(r.u, (e) => ({
      lastReadAt: null,
      confirmedLastReadAt: null,
      revision: 0,
      pendingReadAts: new Map(),
    }))
    function c(e, t) {
      return null == e ? (t ?? null) : null == t || (0, o.$)(e, t) >= 0 ? e : t
    }
    a.d(
      t,
      {},
      {
        An: async function (e, t, a, n, r) {
          n?.throwIfAborted()
          let u = e.get(s.chatGptAuthenticatedAccountId$),
            p = e.get(s.chatGptAuthenticatedUserId$)
          if (null == u || null == p) return
          let g = { accountId: u, userId: p, roomId: t },
            h = e.get(d, g)
          if (null != h.confirmedLastReadAt && (0, o.$)(h.confirmedLastReadAt, a) >= 0) return
          let m = h.revision + 1
          e.set(d, g, {
            ...h,
            lastReadAt: c(h.lastReadAt, a),
            revision: m,
            pendingReadAts: new Map(h.pendingReadAts).set(m, a),
          })
          try {
            ;(await l.Request.safePost("/messaging/rooms/{room_id}/read", {
              signal: n,
              additionalHeaders: { [i.zBc]: u },
              parameters: { path: { room_id: t } },
              requestBody: { last_read_at: a },
              expectedErrorStatuses: [400, 401, 403, 404, 429],
            }),
              e.set(d, g, (e) => ({
                ...e,
                lastReadAt: c(e.lastReadAt, a),
                confirmedLastReadAt: c(e.confirmedLastReadAt, a),
              })),
              r?.markRead(t, a))
          } finally {
            e.set(d, g, (e) => {
              let t = new Map(e.pendingReadAts)
              return (
                t.delete(m),
                { ...e, pendingReadAts: t, lastReadAt: [...t.values()].reduce(c, e.confirmedLastReadAt) }
              )
            })
          }
        },
        WL: d,
        df: c,
      },
    )
  },
  oPib(e, t, a) {
    var n = a("fo2r"),
      i = a("PFjh"),
      s = a("fVOX"),
      l = a("SPnB"),
      r = a("OWtl")
    class o {
      metrics
      onIdle
      logObservation
      pending = new Map()
      constructor(e, t = () => {}, a = () => {}) {
        ;((this.metrics = e), (this.onIdle = t), (this.logObservation = a))
      }
      start(e) {
        if (!this.pending.has(e)) {
          if (this.pending.size >= 32) {
            let e = this.pending.keys().next().value
            null != e && this.finish(e, "interrupted", "capacity")
          }
          ;(this.record("started"),
            this.pending.set(e, {
              start: performance.now(),
              hangupTimestampMs: Date.now(),
              timer: setTimeout(() => {
                let t = this.pending.get(e)
                null != t &&
                  (null == t.state
                    ? this.finish(e, "unobserved", "no_confirmed_card")
                    : "pending" === t.state
                      ? this.finish(e, "timeout", "summary_pending")
                      : this.finish(
                          e,
                          "unobserved",
                          null == t.observer ? "card_not_rendered" : "card_outside_viewport",
                        ))
              }, 18e4),
            }))
        }
      }
      receive(e, t) {
        let a = this.pending.get(e)
        if (null != a) {
          if ("ineligible" === t) {
            null == a.state && this.finish(e, "excluded", "ineligible")
            return
          }
          ;(null == a.state && this.record("eligible", "eligible"),
            "complete" === t &&
              "complete" !== a.state &&
              ((a.receivedAt = performance.now()),
              this.record("received", "eligible"),
              this.recordPhase("hangup_to_received", a.receivedAt - a.start)),
            "complete" !== a.state && (a.state = t))
        }
      }
      observe(e, t) {
        this.receive(e, "complete")
        let a = this.pending.get(e)
        if (null == a) return
        a.observer?.disconnect()
        let n = new IntersectionObserver((t) => {
          "visible" === document.visibilityState &&
            t.some((e) => e.isIntersecting) &&
            a.observer === n &&
            this.finish(e, "settled", "visible")
        })
        return (
          (a.observer = n),
          n.observe(t),
          () => {
            ;(n.disconnect(), a.observer === n && (a.observer = void 0))
          }
        )
      }
      finish(e, t, a) {
        let n = this.pending.get(e)
        if (null == n) return
        ;(this.pending.delete(e), clearTimeout(n.timer), n.observer?.disconnect())
        let i = null == n.state ? "unknown" : "eligible"
        "excluded" === t && (i = "ineligible")
        let s = Math.max(0, performance.now() - n.start),
          l = null == n.receivedAt ? void 0 : Math.max(0, n.receivedAt - n.start),
          r = "settled" === t && null != l ? Math.max(0, s - l) : void 0
        if (
          (this.record(t, i, a, "settled" === t ? s : void 0),
          null != r && this.recordPhase("received_to_visible", r),
          "account_changed" !== a)
        )
          try {
            this.logObservation({
              call_id: e,
              hangup_timestamp_ms: n.hangupTimestampMs,
              outcome: t,
              eligibility: i,
              reason: a,
              elapsed_ms: s,
              received_ms: l,
              received_to_visible_ms: r,
            })
          } catch {}
        0 === this.pending.size && this.onIdle()
      }
      recordPhase(e, t) {
        try {
          this.metrics.hist(
            "default",
            "orbit.voice.summary.client.phase_duration_ms",
            { measurement_version: "2", phase: e },
            Math.max(0, t),
          )
        } catch {}
      }
      record(e, t = "unknown", a, n) {
        try {
          ;(this.metrics.count("default", "orbit.voice.summary.client.result", {
            outcome: e,
            eligibility: t,
            measurement_version: "2",
            ...(null == a ? {} : { reason: a }),
          }),
            null != n &&
              this.metrics.hist("default", "orbit.voice.summary.client.duration_ms", { measurement_version: "2" }, n))
        } catch {}
      }
      interrupt(e = "hidden") {
        for (let t of this.pending.keys()) this.finish(t, "interrupted", e)
      }
    }
    let d = (0, n.T1)(r.u, () => ({ tracker: null, stopWatching: void 0 }))
    a.d(
      t,
      {},
      {
        AC: function (e, t, a) {
          return e.get(d, void 0).tracker?.observe(t, a)
        },
        Ry: function (e, t, a) {
          e.get(d, void 0).tracker?.receive(t, a)
        },
        t6: function (e, t) {
          let a = e.get(d, void 0)
          null == a.tracker &&
            (a.tracker = new o(
              (0, i.dj)(e),
              () => {
                ;(a.stopWatching?.(), (a.stopWatching = void 0))
              },
              (t) => {
                e.get(s.u).log({
                  message: "Orbit voice summary observation",
                  status: "info",
                  context: { measurement_version: "2", ...t },
                })
              },
            ))
          let n = a.tracker
          if ((n.start(t), "visible" !== document.visibilityState)) return void n.interrupt()
          if (null != a.stopWatching) return
          let r = e.get(l.chatGptAuthenticatedAccountId$),
            c = e.get(l.o8),
            u = e.watch(({ get: e }) => {
              ;(e(l.chatGptAuthenticatedAccountId$) !== r || e(l.o8) !== c) && n.interrupt("account_changed")
            }),
            p = () => {
              "visible" !== document.visibilityState && n.interrupt()
            },
            g = () => n.interrupt("pagehide")
          ;(document.addEventListener("visibilitychange", p),
            window.addEventListener("pagehide", g),
            (a.stopWatching = () => {
              ;(u(), document.removeEventListener("visibilitychange", p), window.removeEventListener("pagehide", g))
            }))
        },
      },
    )
  },
  kLZZ(e, t, a) {
    a.d(
      t,
      {},
      {
        L: function ({ open: e, canViewHistory: t, fallbackView: a, onOpen: n, onClose: i }) {
          return {
            checked: null == i ? void 0 : e,
            onSelect: () => {
              e ? i?.() : n(t ? "views" : a)
            },
          }
        },
      },
    )
  },
  RTLj(e, t, a) {
    let n = (0, a("H5Qk").YK)({
      title: {
        id: "codex.space.page.activity.title.byDocumentType",
        defaultMessage:
          "{documentType, select, granola_presentation {Slide activity} granola_workbook {Sheet activity} dashboard {Version history} other {Page activity}}",
      },
      views: { id: "codex.space.page.activity.views", defaultMessage: "Views" },
      edits: { id: "codex.space.page.activity.edits", defaultMessage: "Edits" },
      versions: { id: "codex.space.page.activity.versions", defaultMessage: "Versions" },
      recovery: { id: "codex.space.page.activity.recovery", defaultMessage: "Recovery" },
    })
    a.d(t, {}, { J: n })
  },
  EBkQ(e, t, a) {
    var n = a("fo2r"),
      i = a("PFjh"),
      s = a("SPnB"),
      l = a("xh6n"),
      r = a("OWtl"),
      o = a("NRR1"),
      d = a("L5ld")
    let c = (0, n.vP)(r.u, () => new Set()),
      u = (0, n.bD)(r.u, (e) => null, void 0, { autoDispose: 3e5 })
    a.d(
      t,
      {},
      {
        J: u,
        V: function (e, t, a, n, r, p) {
          let g,
            h = performance.now(),
            m = () => e.get(o.DO) === t && e.get(s.chatGptAuthenticatedUserId$) === a
          if (!m() || r.aborted || "visible" !== document.visibilityState) return
          let f = () => {
            try {
              return e.get(i.T$).canLog?.() === !0
            } catch {
              return !1
            }
          }
          if (!f()) return
          let v = null == p ? "unknown" : (0, l.hv)(p),
            y = (0, o.hI)(e, t, a),
            x = e.get(c),
            b = () => j("cancelled"),
            w = () => j("unobserved"),
            _ = () => {
              "visible" !== document.visibilityState && w()
            },
            I = !1,
            k = setTimeout(() => {
              ;((I = !0), P("timeout"))
            }, 6e4),
            S = setTimeout(w, 3e5),
            A = { finish: j }
          function j(t) {
            if (
              !x.delete(A) ||
              (clearTimeout(k),
              clearTimeout(S),
              y.signal.removeEventListener("abort", w),
              y.stop(),
              r.removeEventListener("abort", b),
              window.removeEventListener("pagehide", w),
              document.removeEventListener("visibilitychange", _),
              null != g && e.get(u, g) === A && e.set(u, g, null),
              y.signal.aborted || !m())
            )
              return
            let a = performance.now() - h,
              s = I || a >= 6e4
            if ((I || P(s ? "timeout" : t), "editable" === t && a < 3e5 && f()))
              try {
                e.get(i.T$).hist(
                  "codex_artifacts",
                  "sheet_xlsx_to_editable_ms",
                  { intent: n, observation: s ? "late" : "in_time", ...d.h, file_size_bucket: v },
                  a,
                )
              } catch {}
          }
          function P(t) {
            if (!y.signal.aborted && m() && f())
              try {
                e.get(i.T$).count("codex_artifacts", "sheet_xlsx_editable_result", {
                  intent: n,
                  outcome: t,
                  ...d.h,
                  file_size_bucket: v,
                })
              } catch {}
          }
          ;(x.size >= 8 && x.values().next().value?.finish("unobserved"),
            x.add(A),
            y.signal.addEventListener("abort", w, { once: !0 }),
            r.addEventListener("abort", b, { once: !0 }),
            document.addEventListener("visibilitychange", _),
            window.addEventListener("pagehide", w))
          try {
            e.get(i.T$).count("codex_artifacts", "sheet_xlsx_editable_started", { intent: n, ...d.h })
          } catch {}
          return {
            onInputBytes(e) {
              x.has(A) && "unknown" === v && (v = (0, l.hv)(e))
            },
            destination(t) {
              x.has(A) && null == g && ((g = t), e.get(u, t)?.finish("unobserved"), e.set(u, t, A))
            },
            failed() {
              null == g && j("failed")
            },
          }
        },
      },
    )
  },
  Kg41(e, t, a) {
    var n = a("meUz"),
      i = a("G4E3"),
      s = a("ho10"),
      l = a("H5Qk"),
      r = a("E8Sp"),
      o = a("QcW8"),
      d = a("LVH0"),
      c = a("yuuK"),
      u = a("aFoA"),
      p = a("Kktf"),
      g = a("n6WP"),
      h = a("rPIX"),
      m = a("jAnS"),
      f = a("jEN2"),
      v = a("MX6A"),
      y = a("SGsN"),
      x = a("Z2JT"),
      b = a("svjy"),
      w = a("H7Ld"),
      _ = a("Sd8U"),
      I = a("tSEg"),
      k = a("dN0a"),
      S = a("uqiN"),
      A = a("b8b3"),
      j = a("rpnz"),
      P = a("qPPq"),
      M = a("m2t2"),
      T = a("p66p"),
      C = a("hlkZ"),
      E = a("NnV7"),
      U = a("cTGd")
    let O = Symbol("dashboardSchedule"),
      N = (0, l.zR)({
        id: "codex.pages.automations.scheduleSuggestion.startFromScratchPrompt",
        defaultMessage: "Help me create a new schedule that keeps this page up to date.",
      }),
      R = (0, l.YK)({
        customizeFailed: {
          id: "codex.pages.automations.customizeFailed",
          defaultMessage: "Couldn\u2019t open a chat to schedule updates. Try again",
        },
      })
    function D(e, t) {
      let a = e.value
      return "chatgpt-thread" !== a.routeKind || e.get(I.Rj) || (0, j.sD)(t) ? null : e.get(p.jS, a.conversationId)
    }
    function q(e, t) {
      let { get: a } = e
      return (
        a(d.Mb, t) ||
        a(d.Mb, (0, u.OK)(e, t)) ||
        a(p.PH, t) ||
        ((0, p.QN)(a(p.F1, t)) && (null == a(p.jS, t) || null == a(p.SL, t)))
      )
    }
    async function z(e, t) {
      let a = e.get(C.DO)
      if (null == a) throw new P.cS("unavailable")
      let n = e.get(r.gM),
        i = (0, M.mI)(e, t.pageId)
      if (!(0, r.oo)(e, i)) throw new P.cS("unavailable")
      await (0, T.SO)(
        e,
        { ...t, accountId: a, keepPageOpen: !0, project: void 0 },
        ({ get: e }) => e(C.DO) !== a || (e(r.gM) !== n && e(r.gM).pathname !== i),
      )
    }
    a.d(
      t,
      {},
      {
        Co: async function (e, { pageId: t, prompt: a, dashboard: n }) {
          let l = e.get(b.g)
          try {
            let r = e.get(C.TF, t),
              d = e.get(h.Px),
              c = d?.kind === "codex" ? d : d?.page,
              u = {
                pageId: r,
                prefillOnly: !0,
                prompt: (0, w.KH)({
                  pluginId: n ? "dashboard@workspace-directory" : "pages@openai-curated-remote",
                  pluginDisplayName: n ? "Dashboards" : "Pages",
                  defaultPrompt: a,
                }),
              }
            if (c?.pageId === r) {
              ;(e.get(o.kF) && (e.set(x.H_, "expanded"), (0, k.gm)(e)),
                await (0, T.iY)(e, { ...u, keepPageOpen: !0, sourceId: c.sourceId }))
              let t = e.get(h.Px),
                a = e.get(h.Mg)
              t?.kind === "chatgpt" &&
                t.page?.pageId === r &&
                t.page.accountId === c.accountId &&
                null != a &&
                e.set(g.Cv, a.conversationId, { owner: (0, g.fk)(t), presentation: "expanded" })
              return
            }
            let p = e.value,
              m = (0, _.CN)(p, void 0, p.clientThreadId)
            if (
              ("chatgpt" === m.kind || (n && "local" === m.kind && null == p.persistentWorkspace)) &&
              !e.get(I.Rj) &&
              !(0, j.sD)(r)
            ) {
              e.get(o.kF) &&
                (0, s.flushSync)(() => {
                  ;(e.set(x.H_, "expanded"), (0, k.gm)(e))
                })
              let t = e.get(C.m4, r),
                a = t?.title?.trim() || l.formatMessage((0, E._Y)(t?.document_type)),
                d = (0, v.xR)(a, (0, i.$j)({ kind: "page", id: r })),
                c = (0, _.eL)(m),
                p = (0, f.VT)(c, `${u.prompt} ${d}`, n ? { source: O } : void 0)
              if ("unavailable" === p) throw new P.cS("unavailable")
              ;(0, f.te)(c)
              return
            }
            await z(e, u)
          } catch {
            e.get(y.Id).danger(l.formatMessage(R.customizeFailed), {
              errorAnalytics: { toastId: "codex.pages.automations.customizeFailed" },
            })
          }
        },
        Sd: async function (e, { pageId: t, prompt: a }) {
          let n = e.get(b.g)
          try {
            let n = e.get(C.TF, t),
              i = (0, w.KH)({ pluginId: "pages@openai-curated-remote", pluginDisplayName: "Pages", defaultPrompt: a }),
              s = e.value,
              l = D(e, n)
            if (null != l) {
              if (
                !(await (0, c.submitChatGptFollowUp)(e, {
                  conversationId: l,
                  isTemporaryChat: (0, m.CV)(s.search ?? ""),
                  prompt: i,
                  requireDispatchAcceptance: !0,
                  systemHints: ["connector:connector_openai_pages"],
                  oneTurnDeveloperInstructions: [
                    `The open Space document referenced by this scheduling request has page_id ${JSON.stringify(n)}.`,
                  ],
                }))
              )
                throw new P.cS("unavailable")
              e.get(o.kF) && (e.set(x.H_, "expanded"), (0, k.gm)(e))
              return
            }
            let r = e.get(h.Px),
              d = r?.kind === "codex" ? r : r?.page
            if (d?.pageId !== n) return void (await z(e, { pageId: n, prompt: i }))
            let u = e.get(A.sU, t)
            if (r?.disableSubmit !== !1 || u?.submit == null) throw new P.cS("unavailable")
            if ((e.get(o.kF) && (e.set(x.H_, "expanded"), (0, k.gm)(e)), (0, S.Ej)(e, n), "codex" === u.kind))
              await u.submit({ promptRawOverride: i })
            else if (
              !(await u.submit(i, { submissionIntent: "prepared_action", preserveDraft: !0, fileUploadIds: [] }))
            )
              throw new P.cS("unavailable")
          } catch {
            e.get(y.Id).danger(n.formatMessage(R.customizeFailed), {
              errorAnalytics: { toastId: "codex.pages.automations.customizeFailed" },
            })
          }
        },
        Yq: N,
        zj: async function (e, t, a) {
          let i = e.get(C.TF, t),
            s = D(e, i),
            l = e.get(h.Px),
            o = null == s && l?.kind === "chatgpt" && l.page?.pageId === i ? e.get(h.Mg)?.conversationId : null,
            d = s ?? o
          if (null == d || !q(e, d)) return !a.aborted
          let c = e.get(r.gM),
            u = ({ get: e }) =>
              !a.aborted && e(r.gM) === c && !e(U.V, t) && (null == o || e(h.Mg)?.conversationId === o),
            p = (0, n.udX)(),
            g = () => p.resolve(void 0),
            m = e.watch((e) => {
              ;(u(e) && (q(e, d) || (null != o && null == e.get(A.sU, t)))) || g()
            })
          a.addEventListener("abort", g, { once: !0 })
          try {
            return (await p.promise, u(e))
          } finally {
            ;(m(), a.removeEventListener("abort", g))
          }
        },
      },
    )
  },
  lQ5c(e, t, a) {
    var n = a("H5Qk")
    let i = (0, n.zR)({ id: "codex.pages.automations.scheduledTasksTitle", defaultMessage: "Scheduled tasks" }),
      s = (0, n.zR)({
        id: "codex.pages.automations.scheduleSuggestion.description",
        defaultMessage: "ChatGPT can keep this page updated for you",
      }),
      l = (0, n.zR)({ id: "codex.pages.automations.runInProgress", defaultMessage: "Run in progress" }),
      r = (0, n.zR)({
        id: "codex.pages.automations.usageLimit",
        defaultMessage: "You\u2019ve reached your usage limit. You can schedule updates when usage is available again.",
      })
    a.d(t, {}, { LX: l, Nu: i, cJ: r, pu: s })
  },
  KK9A(e, t, a) {
    a.d(t, { I: () => eX })
    var n = a("alUj"),
      i = a("niyd"),
      s = a("RmvK"),
      l = a("fo2r"),
      r = a("AApV"),
      o = a("VsZQ"),
      d = a("mgfw"),
      c = a("tSEg"),
      u = a("wJMo"),
      p = a("Kg41"),
      g = a("SZCv"),
      h = a.n(g),
      m = a("vHop"),
      f = a("Ro2M"),
      v = a("OWtl"),
      y = a("IGL9")
    let x = (0, l.vU)(v.u, ({ accountId: e, automationId: t }) => ({ ...(0, f.XZ)(t, e), retryOnMount: !1 })),
      b = (0, l.i1)(
        v.u,
        (e, { get: t }) => {
          let { data: a, error: n, isFetching: i, refetch: s } = t(x, e)
          return { data: a, error: n, isRetrying: null == a && null != n && i, refetch: s }
        },
        {
          autoDispose: !0,
          isEqual: (e, t) =>
            e.data === t.data && e.error === t.error && e.isRetrying === t.isRetrying && e.refetch === t.refetch,
        },
      ),
      w = (0, l.i1)(
        v.u,
        (e, { get: t }) => {
          let a = "string" == typeof e ? e : e.pageId,
            n = t(y.DU, e),
            i = t(y.Wq),
            s = t(f.H),
            { isPending: l, variables: r } = t(f.x2)
          return {
            data: n.data?.flatMap((e) => {
              let n = e.automation_id,
                o = t(y.d2, { identity: i, pageId: a, automationId: n })
              if ("pending" === o) return []
              let { data: d, error: c } = t(x, { accountId: s, automationId: n }, { enabled: !1 }),
                u = null != d && null == c ? (0, m.Xr)(d.automation) : void 0
              return (
                l && r?.automationId === n && r.accountId === s && (u = r.isEnabled ? "active" : "paused"),
                [{ attachment: e, unlinkFailed: "unlinkFailed" === o, status: u }]
              )
            }),
            error: n.error,
            isRetrying: null != n.error && n.isFetching,
            refetch: n.refetch,
          }
        },
        {
          isEqual: (e, t) =>
            e.error === t.error && e.isRetrying === t.isRetrying && e.refetch === t.refetch && h()(e.data, t.data),
        },
      ),
      _ = (0, l.i1)(v.u, ({ pageId: e, automationId: t }, { get: a }) => {
        if (null == t) return null
        let n = a(y.DU, e).data?.find((e) => e.automation_id === t),
          i = a(y.d2, { identity: a(y.Wq), pageId: e, automationId: t })
        return null == n || "pending" === i ? null : { attachment: n, unlinkFailed: "unlinkFailed" === i }
      })
    var I = a("kJKe"),
      k = a("Uokk"),
      S = a("H5Qk"),
      A = a("HOLv"),
      j = a("MZ1a"),
      P = a("lQ5c"),
      M = a("JyQW"),
      T = a("on57"),
      C = a("ygO2"),
      E = a("cTGd")
    function U(e) {
      let t,
        a,
        s,
        d,
        c,
        u = (0, i.c)(20),
        { pageId: p, disabled: g, onClick: h, ...m } = e,
        f = (0, o.A)(),
        v = (0, r.useId)(),
        y = (0, l._U)(g ? null : E.V, p)
      u[0] !== f || u[1] !== y
        ? ((t = y ? f.formatMessage(P.cJ) : void 0), (u[0] = f), (u[1] = y), (u[2] = t))
        : (t = u[2])
      let x = t,
        b = M.m,
        w = C.$,
        _ = (0, T.A)(m["aria-describedby"], x && v) || void 0,
        I = y || void 0,
        k = y ? void 0 : h
      return (
        u[3] !== w || u[4] !== g || u[5] !== m || u[6] !== _ || u[7] !== I || u[8] !== k
          ? ((a = (0, n.jsx)(w, { ...m, disabled: g, "aria-describedby": _, "aria-disabled": I, onClick: k })),
            (u[3] = w),
            (u[4] = g),
            (u[5] = m),
            (u[6] = _),
            (u[7] = I),
            (u[8] = k),
            (u[9] = a))
          : (a = u[9]),
        u[10] !== b || u[11] !== x || u[12] !== a
          ? ((s = (0, n.jsx)(b, { content: x, children: a })), (u[10] = b), (u[11] = x), (u[12] = a), (u[13] = s))
          : (s = u[13]),
        u[14] !== v || u[15] !== x
          ? ((d = x && (0, n.jsx)("span", { hidden: !0, id: v, children: x })), (u[14] = v), (u[15] = x), (u[16] = d))
          : (d = u[16]),
        u[17] !== s || u[18] !== d
          ? ((c = (0, n.jsxs)(n.Fragment, { children: [s, d] })), (u[17] = s), (u[18] = d), (u[19] = c))
          : (c = u[19]),
        c
      )
    }
    function O(e) {
      let t,
        a,
        s,
        l,
        r = (0, i.c)(13),
        { pageId: d, canWrite: c, isEmpty: u, onSuggestNewSchedule: p, onClose: g } = e,
        h = (0, o.A)()
      return (
        r[0] !== h ? ((t = h.formatMessage(N.closePanel)), (r[0] = h), (r[1] = t)) : (t = r[1]),
        r[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, n.jsx)(k.A, { ...P.Nu })), (r[2] = a))
          : (a = r[2]),
        r[3] !== c || r[4] !== h || r[5] !== u || r[6] !== p || r[7] !== d
          ? ((s = u
              ? null
              : (0, n.jsx)(U, {
                  pageId: d,
                  color: "ghost",
                  radius: "full",
                  size: "toolbar",
                  uniform: !0,
                  disabled: !c,
                  "aria-label": h.formatMessage(N.newTask),
                  onClick: p,
                  children: (0, n.jsx)(A.I, { asset: I.R }),
                })),
            (r[3] = c),
            (r[4] = h),
            (r[5] = u),
            (r[6] = p),
            (r[7] = d),
            (r[8] = s))
          : (s = r[8]),
        r[9] !== g || r[10] !== t || r[11] !== s
          ? ((l = (0, n.jsx)(j.xx, { closeLabel: t, title: a, actions: s, onClose: g })),
            (r[9] = g),
            (r[10] = t),
            (r[11] = s),
            (r[12] = l))
          : (l = r[12]),
        l
      )
    }
    let N = (0, S.YK)({
      newTask: { id: "codex.pages.automations.newTask", defaultMessage: "New task" },
      closePanel: { id: "codex.pages.automations.closePanel", defaultMessage: "Close schedules" },
    })
    var R = a("nucZ"),
      D = a("T1PX"),
      q = a("V8uZ")
    function z(e) {
      let t,
        a,
        s,
        l,
        r,
        o = (0, i.c)(10),
        { children: d, slideFrom: c } = e,
        u = (0, D.I)(null != c)
      return (
        o[0] !== u || o[1] !== c
          ? ((t = null != c && !u && { x: "left" === c ? -8 : 8, opacity: 0 }), (o[0] = u), (o[1] = c), (o[2] = t))
          : (t = o[2]),
        o[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = { x: 0, opacity: 1 }), (s = { duration: 0.3, ease: q.Wu }), (o[3] = a), (o[4] = s))
          : ((a = o[3]), (s = o[4])),
        o[5] !== d
          ? ((l = (0, n.jsx)("div", { className: "flex flex-col gap-6 px-4 py-6", children: d })),
            (o[5] = d),
            (o[6] = l))
          : (l = o[6]),
        o[7] !== t || o[8] !== l
          ? ((r = (0, n.jsx)(R.P.div, {
              className: "vertical-scroll-fade-mask-top min-h-0 flex-1 overflow-auto",
              initial: t,
              animate: a,
              transition: s,
              children: l,
            })),
            (o[7] = t),
            (o[8] = l),
            (o[9] = r))
          : (r = o[9]),
        r
      )
    }
    var F = a("xvF4")
    let L = (0, F.a)({
        name: "arrow-left-lg-regular-16",
        canvas: {
          width: 16,
          height: 16,
          viewBox: "0 0 16 16",
          frame: { x: 0, y: 0, width: 16, height: 16 },
          inkBounds: { x: 2.054199, y: 2.583984, width: 12.028809, height: 10.83252 },
          visualBounds: { x: 2.054199, y: 2.583984, width: 12.028809, height: 10.83252 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 2.054199, y: 2.583984, width: 12.028809, height: 10.83252 },
          center: { x: 8.068604, y: 8.000244 },
          insets: { top: 2.583984, right: 1.916992, bottom: 2.583496, left: 2.054199 },
          anchors: {
            frame: { x: 8, y: 8 },
            ink: { x: 8.068604, y: 8.000244 },
            foreground: { x: 8.068604, y: 8.000244 },
          },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M6.8 2.8c0.3-0.2875 0.775-0.2875 1.0625 0 0.2875 0.3 0.2875 0.775 0 1.0625l-3.3875 3.3875h8.8625c0.4125 0 0.75 0.3375 0.75 0.75 0 0.4125-0.3375 0.75-0.75 0.75h-8.8625l3.3875 3.3875c0.2875 0.2875 0.2875 0.7625 0 1.0625-0.2875 0.2875-0.7625 0.2875-1.0625 0l-4.425-4.4375-0.075-0.075c-0.325-0.4-0.325-0.975 0-1.375l0.075-0.075 4.425-4.4375z" fill="currentColor"/>',
        ],
      }),
      Y = (0, F.a)({
        name: "pencil-regular-16",
        canvas: {
          width: 16,
          height: 16,
          viewBox: "0 0 16 16",
          frame: { x: 0, y: 0, width: 16, height: 16 },
          inkBounds: { x: 1.581055, y: 1.579346, width: 12.837891, height: 12.840454 },
          visualBounds: { x: 1.581055, y: 1.579346, width: 12.837891, height: 12.840454 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 1.581055, y: 1.579346, width: 12.837891, height: 12.840454 },
          center: { x: 8.000001, y: 7.999573 },
          insets: { top: 1.579346, right: 1.581054, bottom: 1.5802, left: 1.581055 },
          anchors: {
            frame: { x: 8, y: 8 },
            ink: { x: 8.000001, y: 7.999573 },
            foreground: { x: 8.000001, y: 7.999573 },
          },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M9.15 2.4875c1.225-1.225 3.1875-1.2 4.3625 0.0125 1.2 1.1625 1.225 3.1125-0.0125 4.35l-5.6 5.6 0 0c-0.6 0.625-1.3625 1.05-2.1625 1.2375l0 0-3.0875 0.7125 0-0.0125c-0.175 0.05-0.5375 0.0875-0.825-0.2125-0.3-0.2875-0.2625-0.65-0.2125-0.825h0l0.7-3.0875c0.2-0.8375 0.625-1.5625 1.2125-2.15l5.625-5.625zM4.5875 9.175c-0.4 0.4-0.6875 0.8875-0.8125 1.425l0 0-0.475 2.1125 2.1-0.4875c0.525-0.125 1.0375-0.4 1.425-0.825l0.0125 0 0.0125-0.0125 4.3625-4.3625-2.25-2.2375-4.375 4.3875zM12.4375 3.5375c-0.5875-0.6-1.5875-0.625-2.2375 0.0125l0 0-0.175 0.175 2.2375 2.2375 0.1875-0.175c0.6375-0.65 0.6125-1.65 0-2.225l-0.0125-0.025z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      })
    var B = a("tn2n"),
      K = a("taVj")
    function $(e) {
      let t,
        a,
        s = (0, i.c)(8),
        { attachment: l, item: r, onConfirm: d, onClose: c } = e,
        u = (0, o.A)()
      return (
        s[0] !== l || s[1] !== u || s[2] !== r
          ? ((t =
              null == r
                ? (l.display_name ??
                  u.formatMessage({
                    id: "codex.pages.automations.unavailableTaskName",
                    defaultMessage: "unavailable schedule",
                  }))
                : (0, m.OK)(r)),
            (s[0] = l),
            (s[1] = u),
            (s[2] = r),
            (s[3] = t))
          : (t = s[3]),
        s[4] !== c || s[5] !== d || s[6] !== t
          ? ((a = (0, n.jsx)(K.o, { isPending: !1, name: t, open: !0, onCancel: c, onConfirm: d })),
            (s[4] = c),
            (s[5] = d),
            (s[6] = t),
            (s[7] = a))
          : (a = s[7]),
        a
      )
    }
    var G = a("SPnB"),
      V = a("Kwur"),
      W = a("SGsN"),
      H = a("hlkZ"),
      J = a("VDGE")
    async function Z(e, t, a, n, i) {
      let s = e.get(H.DO),
        l = e.get(G.chatGptAuthenticatedUserId$),
        r = { identity: e.get(y.Wq), pageId: a, automationId: n },
        o = e.get(y.d2, r)
      if (null == s || null == l || "pending" === o) return
      let d = e.query.snapshot(y.DU, a)
      e.set(y.d2, r, "pending")
      let c = i || "unlinkFailed" === o
      try {
        ;(c ||
          (await e
            .get(f.lu)
            .mutateAsync({ automationId: n })
            .catch((e) => {
              if (!(e instanceof J.fk && 404 === e.status)) throw e
            }),
          (c = !0)),
          await V.Request.safeDelete("/pages/{page_id}/automation-attachments/{automation_id}", {
            expectedIdentity: { accountId: s, userId: l },
            parameters: { path: { page_id: a, automation_id: n } },
            expectedErrorStatuses: [403, 404, 409, 503],
          }).catch((e) => {
            if (!(e instanceof J.fk && 404 === e.status)) throw e
          }),
          await d.cancel(),
          d.setData((e) => e?.filter((e) => e.automation_id !== n)),
          d.invalidate(),
          e.set(y.d2, r, null))
      } catch {
        ;(e.set(y.d2, r, c ? "unlinkFailed" : null),
          c
            ? e
                .get(W.Id)
                .danger(
                  t.formatMessage({
                    id: "codex.pages.automations.unlinkFailed",
                    defaultMessage: "Task deleted, but couldn\u2019t remove it from this Page. Try again",
                  }),
                  { errorAnalytics: { toastId: "codex.pages.automations.unlinkFailed" } },
                )
            : e
                .get(W.Id)
                .danger(
                  t.formatMessage({
                    id: "inbox.automations.cloud.deleteError",
                    defaultMessage: "Could not delete cloud scheduled task",
                  }),
                  { errorAnalytics: { toastId: "inbox.automations.cloud.deleteError" } },
                ))
      }
    }
    var X = a("iTWO"),
      Q = a("QvDN"),
      ee = a("nbxo"),
      et = a("ED7I"),
      ea = a("Bbed"),
      en = a("c7WY"),
      ei = a("BsuA"),
      es = a("u0nx"),
      el = a("Kktf"),
      er = a("uqiN")
    function eo(e) {
      let { canManage: t, canDelete: a } = (0, m.RQ)(e),
        n = t && "completed" !== (0, m.Xr)(e)
      return { canEdit: n, canDelete: a, canRun: n && "local" !== e.executor && !(0, m.nT)(e) && (0, m.kn)(e) }
    }
    function ed(e) {
      return e instanceof J.fk && (404 === e.status || 410 === e.status)
    }
    let ec = (0, l.i1)(
      v.u,
      (e, { get: t }) => {
        let { automationId: a, updatesConversationId: n } = e,
          i = { accountId: t(G.chatGptAuthenticatedAccountId$), automationId: a },
          s = t(ei.o, i),
          l = s?.destination?.type === "conversation" ? s.destination.id : null,
          r = e.isCloud ? t(y.qS, a) : "idle"
        if ("running" === r || (0, el.QN)(t(el.F1, n)) || (0, el.QN)(t(el.F1, l))) return "running"
        if (t(es.xL, { automationId: a, sourceThreadId: e.sourceThreadId })) return "starting"
        let o = t(f.x2)
        return o.isPending && o.variables?.automationId === a ? "updating" : r
      },
      { autoDispose: !0 },
    )
    function eu(e) {
      return "starting" === e || "running" === e
    }
    let ep = (0, l.i1)(v.u, (e, { get: t }) => null != e && eu(t(ec, e)), { autoDispose: !0 }),
      eg = (0, l.i1)(v.u, (e, { get: t }) => null != e && "idle" === t(ec, e), { autoDispose: !0 })
    function eh(e) {
      return {
        isCloud: "local" !== e.automation.executor,
        ...(0, es.PW)(e.automation),
        updatesConversationId: null == e.teamId ? (0, en.Jc)(e.automation) : null,
      }
    }
    function em(e, t, a) {
      eo(t.automation).canRun &&
        e.get(eg, eh(t)) &&
        (e.get(es.Fp, t.automation.id).mutate({ item: t }), (0, er.Ej)(e, a))
    }
    let ef = (0, ea._)(
      async () =>
        (
          await Promise.all([
            a.e(310215),
            a.e(980572),
            a.e(807357),
            a.e(385331),
            a.e(387212),
            a.e(729004),
            a.e(621605),
            a.e(561626),
            a.e(108795),
          ]).then(() => a("XFFc"))
        ).ScheduledTaskEditDialog,
    )
    function ev(e) {
      let t,
        a,
        d,
        c,
        p,
        g,
        h,
        m,
        y,
        x,
        b = (0, i.c)(48),
        {
          attachment: w,
          pageId: _,
          item: I,
          placement: k,
          status: S,
          onStatusChangeRequested: j,
          onDeleteConfirmed: P,
        } = e,
        M = (0, l.gh)(v.u),
        T = (0, o.A)(),
        C = (0, s.tF)(),
        [E, U] = (0, r.useState)(null)
      b[0] !== I.automation ? ((t = eo(I.automation)), (b[0] = I.automation), (b[1] = t)) : (t = b[1])
      let { canEdit: O, canDelete: N, canRun: R } = t,
        D = "list" === k,
        q = D && R
      b[2] !== I ? ((a = eh(I)), (b[2] = I), (b[3] = a)) : (a = b[3])
      let z = a,
        F = (0, l._U)(ep, z),
        L = (0, l._U)(eg, q ? z : null),
        Y = D
          ? "CHATGPT_TASKS_INTERACTION_ENTRY_POINT_SPACE_SCHEDULE_LIST_MENU"
          : "CHATGPT_TASKS_INTERACTION_ENTRY_POINT_SPACE_SCHEDULE_DETAILS_MENU"
      b[4] !== Y || b[5] !== I.automation.id || b[6] !== M
        ? ((d = (e) => {
            ;(0, u.N)(M, { type: e, taskId: I.automation.id, interactionEntryPoint: Y })
          }),
          (b[4] = Y),
          (b[5] = I.automation.id),
          (b[6] = M),
          (b[7] = d))
        : (d = b[7])
      let B = d
      return (
        b[8] !== D ? ((c = D ? () => U("edit") : void 0), (b[8] = D), (b[9] = c)) : (c = b[9]),
        b[10] === Symbol.for("react.memo_cache_sentinel") ? ((p = () => U("delete")), (b[10] = p)) : (p = b[10]),
        b[11] !== D ||
        b[12] !== I ||
        b[13] !== B ||
        b[14] !== _ ||
        b[15] !== L ||
        b[16] !== F ||
        b[17] !== M ||
        b[18] !== q
          ? ((g = (e) =>
              (0, n.jsx)(ee.n, {
                ...e,
                pauseAction: {
                  ...e.pauseAction,
                  disabled: F || e.pauseAction.disabled,
                  onSelect: () => {
                    ;(B("CHATGPT_TASKS_EVENT_TYPE_TASK_PAUSE_CLICKED"), e.pauseAction.onSelect())
                  },
                },
                resumeAction: {
                  ...e.resumeAction,
                  disabled: F || e.resumeAction.disabled,
                  onSelect: () => {
                    ;(B("CHATGPT_TASKS_EVENT_TYPE_TASK_RESUME_CLICKED"), e.resumeAction.onSelect())
                  },
                },
                statusFirst: !0,
                runNowAction: q
                  ? {
                      disabled: !L || e.runNowAction?.disabled,
                      onSelect: () => {
                        ;(B("CHATGPT_TASKS_EVENT_TYPE_TASK_RUN_NOW_CLICKED"), em(M, I, _))
                      },
                    }
                  : void 0,
                runNowIcon: (0, n.jsx)(A.I, { asset: X.E }),
                deleteAction:
                  null == e.deleteAction ? void 0 : { ...e.deleteAction, disabled: F || e.deleteAction.disabled },
                menuTriggerPill: !D,
                menuTriggerSize: D ? "3xs" : "lg",
                onMenuOpenChange: (e) => {
                  e && B("CHATGPT_TASKS_EVENT_TYPE_TASK_OVERFLOW_MENU_OPENED")
                },
                menuProps: { alignOffset: D ? -8 : void 0, contentWidth: "icon", size: "compact", surface: "opaque" },
              })),
            (b[11] = D),
            (b[12] = I),
            (b[13] = B),
            (b[14] = _),
            (b[15] = L),
            (b[16] = F),
            (b[17] = M),
            (b[18] = q),
            (b[19] = g))
          : (g = b[19]),
        b[20] !== I || b[21] !== j || b[22] !== S || b[23] !== c || b[24] !== g
          ? ((h = (0, n.jsx)(et.s, {
              item: I,
              status: S,
              statusMutation: f.x2,
              onStatusChangeRequested: j,
              onEdit: c,
              onDeleteRequested: p,
              renderActions: g,
            })),
            (b[20] = I),
            (b[21] = j),
            (b[22] = S),
            (b[23] = c),
            (b[24] = g),
            (b[25] = h))
          : (h = b[25]),
        b[26] !== O || b[27] !== E || b[28] !== Y || b[29] !== I || b[30] !== _ || b[31] !== C
          ? ((m =
              C &&
              "edit" === E &&
              O &&
              (0, n.jsx)(ey, { item: I, pageId: _, interactionEntryPoint: Y, onClose: () => U(null) })),
            (b[26] = O),
            (b[27] = E),
            (b[28] = Y),
            (b[29] = I),
            (b[30] = _),
            (b[31] = C),
            (b[32] = m))
          : (m = b[32]),
        b[33] !== w ||
        b[34] !== N ||
        b[35] !== E ||
        b[36] !== T ||
        b[37] !== I ||
        b[38] !== B ||
        b[39] !== P ||
        b[40] !== _ ||
        b[41] !== C ||
        b[42] !== M
          ? ((y =
              C &&
              "delete" === E &&
              N &&
              (0, n.jsx)($, {
                attachment: w,
                item: I,
                onClose: () => U(null),
                onConfirm: () => {
                  ;(B("CHATGPT_TASKS_EVENT_TYPE_TASK_DELETE_CONFIRMED"),
                    U(null),
                    P?.(),
                    Z(M, T, _, I.automation.id, !1))
                },
              })),
            (b[33] = w),
            (b[34] = N),
            (b[35] = E),
            (b[36] = T),
            (b[37] = I),
            (b[38] = B),
            (b[39] = P),
            (b[40] = _),
            (b[41] = C),
            (b[42] = M),
            (b[43] = y))
          : (y = b[43]),
        b[44] !== h || b[45] !== m || b[46] !== y
          ? ((x = (0, n.jsxs)(n.Fragment, { children: [h, m, y] })), (b[44] = h), (b[45] = m), (b[46] = y), (b[47] = x))
          : (x = b[47]),
        x
      )
    }
    function ey(e) {
      let t,
        a,
        s,
        r,
        o = (0, i.c)(14),
        { item: d, pageId: c, interactionEntryPoint: p, onClose: g } = e,
        h = (0, l.gh)(v.u)
      return (
        o[0] !== d ? ((t = { source: "cloud", item: d }), (o[0] = d), (o[1] = t)) : (t = o[1]),
        o[2] !== d.automation.id || o[3] !== h
          ? ((a = (e) => {
              ;(0, u.N)(h, {
                type: e
                  ? "CHATGPT_TASKS_EVENT_TYPE_TASK_RESUME_CLICKED"
                  : "CHATGPT_TASKS_EVENT_TYPE_TASK_PAUSE_CLICKED",
                taskId: d.automation.id,
                interactionEntryPoint: "CHATGPT_TASKS_INTERACTION_ENTRY_POINT_SPACE_SCHEDULE_EDITOR_STATUS_BUTTON",
              })
            }),
            (o[2] = d.automation.id),
            (o[3] = h),
            (o[4] = a))
          : (a = o[4]),
        o[5] !== g || o[6] !== c || o[7] !== h.query
          ? ((s = () => {
              ;(g(), h.query.invalidate(y.DU, c))
            }),
            (o[5] = g),
            (o[6] = c),
            (o[7] = h.query),
            (o[8] = s))
          : (s = o[8]),
        o[9] !== p || o[10] !== t || o[11] !== a || o[12] !== s
          ? ((r = (0, n.jsx)(ef, {
              task: t,
              navigationSource: "space_schedules_panel",
              interactionEntryPoint: p,
              onStatusChangeRequested: a,
              onClose: s,
            })),
            (o[9] = p),
            (o[10] = t),
            (o[11] = a),
            (o[12] = s),
            (o[13] = r))
          : (r = o[13]),
        r
      )
    }
    function ex(e) {
      let t,
        a,
        s,
        r,
        o,
        d,
        c = (0, i.c)(18),
        { item: p, pageId: g } = e,
        h = (0, l.gh)(v.u)
      c[0] !== p ? ((t = eh(p)), (c[0] = p), (c[1] = t)) : (t = c[1])
      let m = (0, l._U)(ec, t)
      c[2] !== m ? ((a = eu(m)), (c[2] = m), (c[3] = a)) : (a = c[3])
      let f = a,
        y = "idle" !== m
      return (
        c[4] !== p || c[5] !== g || c[6] !== h
          ? ((s = () => {
              ;((0, u.N)(h, {
                type: "CHATGPT_TASKS_EVENT_TYPE_TASK_RUN_NOW_CLICKED",
                taskId: p.automation.id,
                interactionEntryPoint: "CHATGPT_TASKS_INTERACTION_ENTRY_POINT_SPACE_SCHEDULE_DETAILS_RUN_BUTTON",
              }),
                em(h, p, g))
            }),
            (c[4] = p),
            (c[5] = g),
            (c[6] = h),
            (c[7] = s))
          : (s = c[7]),
        c[8] !== f ? ((r = !f && (0, n.jsx)(A.I, { asset: Q.k })), (c[8] = f), (c[9] = r)) : (r = c[9]),
        c[10] !== m
          ? ((o =
              "running" === m
                ? (0, n.jsx)(k.A, { ...P.LX })
                : (0, n.jsx)(k.A, { id: "settings.automations.runNow", defaultMessage: "Run now" })),
            (c[10] = m),
            (c[11] = o))
          : (o = c[11]),
        c[12] !== f || c[13] !== y || c[14] !== s || c[15] !== r || c[16] !== o
          ? ((d = (0, n.jsxs)(C.$, {
              className: "w-full justify-center",
              color: "outlineGhost",
              size: "dialog",
              loading: f,
              disabled: y,
              onClick: s,
              children: [r, o],
            })),
            (c[12] = f),
            (c[13] = y),
            (c[14] = s),
            (c[15] = r),
            (c[16] = o),
            (c[17] = d))
          : (d = c[17]),
        d
      )
    }
    var eb = a("TZBk"),
      ew = a("jfZL"),
      e_ = a("pPxA")
    function eI(e) {
      let t,
        a,
        s,
        l,
        r,
        d,
        c,
        u,
        p,
        g,
        h,
        f,
        v,
        y = (0, i.c)(31),
        { item: x, runButton: b } = e,
        w = (0, o.A)(),
        { automation: _ } = x
      y[0] !== _.prompt
        ? ((t = _.prompt
            .replace(/^\s*<page_automation_context>\r?\n[\s\S]*?\r?\n<\/page_automation_context>(?=\s|$)/, "")
            .trim()),
          (y[0] = _.prompt),
          (y[1] = t))
        : (t = y[1])
      let I = t
      y[2] !== _ ? ((a = (0, m.Xr)(_)), (y[2] = _), (y[3] = a)) : (a = y[3])
      let S = a
      return (
        y[4] !== x ? ((s = (0, m.OK)(x)), (y[4] = x), (y[5] = s)) : (s = y[5]),
        y[6] !== s
          ? ((l = (0, n.jsx)("h2", { className: "min-w-0 text-base font-medium wrap-break-word", children: s })),
            (y[6] = s),
            (y[7] = l))
          : (l = y[7]),
        y[8] !== S
          ? ((r =
              "active" !== S &&
              (0, n.jsx)("p", { className: "text-sm text-secondary", children: (0, n.jsx)(k.A, { ...eb.M[S] }) })),
            (y[8] = S),
            (y[9] = r))
          : (r = y[9]),
        y[10] !== _
          ? ((d =
              null != _.last_run_time &&
              (0, n.jsx)("p", {
                className: "text-xs leading-4 font-normal text-tertiary",
                children: (0, n.jsx)(ew.M, { automation: _ }),
              })),
            (y[10] = _),
            (y[11] = d))
          : (d = y[11]),
        y[12] !== l || y[13] !== r || y[14] !== d
          ? ((c = (0, n.jsxs)("div", { className: "flex flex-col", children: [l, r, d] })),
            (y[12] = l),
            (y[13] = r),
            (y[14] = d),
            (y[15] = c))
          : (c = y[15]),
        y[16] !== b || y[17] !== c
          ? ((u = (0, n.jsxs)("div", { className: "flex flex-col gap-4", children: [c, b] })),
            (y[16] = b),
            (y[17] = c),
            (y[18] = u))
          : (u = y[18]),
        y[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, n.jsx)("h3", {
              className: "text-xs leading-4 font-medium text-default select-none",
              children: (0, n.jsx)(k.A, { ...ek.schedule }),
            })),
            (y[19] = p))
          : (p = y[19]),
        y[20] !== w || y[21] !== x ? ((g = (0, m.AT)(x, w)), (y[20] = w), (y[21] = x), (y[22] = g)) : (g = y[22]),
        y[23] !== g
          ? ((h = (0, n.jsxs)("section", {
              className: "flex flex-col gap-2 text-sm leading-5",
              children: [p, (0, n.jsx)("p", { children: g })],
            })),
            (y[23] = g),
            (y[24] = h))
          : (h = y[24]),
        y[25] !== I
          ? ((f =
              "" !== I &&
              (0, n.jsxs)("section", {
                className: "flex flex-col gap-2 text-sm leading-5",
                children: [
                  (0, n.jsx)("h3", {
                    className: "text-xs leading-4 font-medium text-default select-none",
                    children: (0, n.jsx)(k.A, { ...ek.instructions }),
                  }),
                  (0, n.jsx)(e_.o, {
                    className: "wrap-break-word",
                    allowPlayableMedia: !1,
                    externalResourcePolicy: "restricted",
                    forceCodeBlockWordWrap: !0,
                    pluginMentionPresentation: "static",
                    repairOrderedLists: !1,
                    textStyle: { kind: "inherit" },
                    children: I,
                  }),
                ],
              })),
            (y[25] = I),
            (y[26] = f))
          : (f = y[26]),
        y[27] !== h || y[28] !== f || y[29] !== u
          ? ((v = (0, n.jsxs)(n.Fragment, { children: [u, h, f] })), (y[27] = h), (y[28] = f), (y[29] = u), (y[30] = v))
          : (v = y[30]),
        v
      )
    }
    let ek = (0, S.YK)({
      schedule: { id: "codex.pages.automations.detail.schedule", defaultMessage: "Schedule" },
      instructions: { id: "codex.pages.automations.detail.instructions", defaultMessage: "Instructions" },
    })
    var eS = a("MrQ5"),
      eA = a("bVeK"),
      ej = a("f38C")
    function eP(e) {
      let t,
        a,
        s,
        l,
        r,
        d,
        c = (0, i.c)(13),
        { unlinkFailed: u, onRemove: p } = e,
        g = (0, o.A)()
      return (
        c[0] !== g ? ((t = g.formatMessage(eM.actions)), (c[0] = g), (c[1] = t)) : (t = c[1]),
        c[2] !== t ? ((a = (0, n.jsx)(ej.p, { pill: !0, label: t })), (c[2] = t), (c[3] = a)) : (a = c[3]),
        c[4] === Symbol.for("react.memo_cache_sentinel") ? ((s = (0, n.jsx)(eA.zwW, {})), (c[4] = s)) : (s = c[4]),
        c[5] !== u
          ? ((l = u ? (0, n.jsx)(k.A, { ...eM.retryUnlink }) : (0, n.jsx)(k.A, { ...eM.remove })),
            (c[5] = u),
            (c[6] = l))
          : (l = c[6]),
        c[7] !== p || c[8] !== l
          ? ((r = (0, n.jsx)(eS.ms.Item, { tone: "danger", leftIcon: s, onSelect: p, children: l })),
            (c[7] = p),
            (c[8] = l),
            (c[9] = r))
          : (r = c[9]),
        c[10] !== a || c[11] !== r
          ? ((d = (0, n.jsx)(eS.Ab, {
              align: "end",
              contentWidth: "icon",
              size: "action",
              surface: "opaque",
              triggerButton: a,
              children: r,
            })),
            (c[10] = a),
            (c[11] = r),
            (c[12] = d))
          : (d = c[12]),
        d
      )
    }
    let eM = (0, S.YK)({
      actions: { id: "settings.automations.actionsAria", defaultMessage: "Scheduled task actions" },
      retryUnlink: { id: "codex.pages.automations.retryUnlink", defaultMessage: "Retry removal from Page" },
      remove: { id: "codex.pages.automations.remove", defaultMessage: "Remove" },
    })
    function eT(e) {
      let t,
        a,
        d,
        u,
        p,
        g,
        h,
        v,
        y,
        b,
        w,
        _,
        I = (0, i.c)(56),
        { attachment: S, pageId: A, unlinkFailed: j, onBack: P, onClose: M } = e,
        T = (0, l.gh)(c.GD),
        C = (0, o.A)(),
        E = (0, s.tF)(),
        [U, O] = (0, r.useState)(null),
        N = S.automation_id,
        R = (0, l.Ul)(f.H)
      I[0] !== R || I[1] !== N
        ? ((t = { accountId: R, automationId: N }), (I[0] = R), (I[1] = N), (I[2] = t))
        : (t = I[2])
      let { data: D, error: q } = (0, l._U)(x, t)
      I[3] !== q || I[4] !== D || I[5] !== j
        ? ((a = j || (null == D && ed(q))), (I[3] = q), (I[4] = D), (I[5] = j), (I[6] = a))
        : (a = I[6])
      let F = a,
        L = j ? void 0 : D
      I[7] !== L ? ((d = null == L ? null : eo(L.automation)), (I[7] = L), (I[8] = d)) : (d = I[8])
      let Y = d
      I[9] !== N || I[10] !== C || I[11] !== P || I[12] !== A || I[13] !== T
        ? ((u = () => {
            ;(P(), Z(T, C, A, N, !0))
          }),
          (I[9] = N),
          (I[10] = C),
          (I[11] = P),
          (I[12] = A),
          (I[13] = T),
          (I[14] = u))
        : (u = I[14])
      let B = u
      I[15] !== B || I[16] !== j
        ? ((p = () => {
            j ? B() : O("remove")
          }),
          (I[15] = B),
          (I[16] = j),
          (I[17] = p))
        : (p = I[17])
      let K = p
      return (
        I[18] !== Y?.canEdit
          ? ((g = Y?.canEdit ? () => O("edit") : void 0), (I[18] = Y?.canEdit), (I[19] = g))
          : (g = I[19]),
        I[20] !== S ||
        I[21] !== F ||
        I[22] !== P ||
        I[23] !== A ||
        I[24] !== Y?.canDelete ||
        I[25] !== Y?.canEdit ||
        I[26] !== K ||
        I[27] !== L ||
        I[28] !== j
          ? ((h =
              null == L
                ? F && (0, n.jsx)(eP, { unlinkFailed: j, onRemove: K })
                : (Y?.canEdit || Y?.canDelete) &&
                  (0, n.jsx)(ev, { attachment: S, item: L, pageId: A, placement: "details", onDeleteConfirmed: P })),
            (I[20] = S),
            (I[21] = F),
            (I[22] = P),
            (I[23] = A),
            (I[24] = Y?.canDelete),
            (I[25] = Y?.canEdit),
            (I[26] = K),
            (I[27] = L),
            (I[28] = j),
            (I[29] = h))
          : (h = I[29]),
        I[30] !== P || I[31] !== M || I[32] !== g || I[33] !== h
          ? ((v = (0, n.jsx)(eC, { onBack: P, onEdit: g, menu: h, onClose: M })),
            (I[30] = P),
            (I[31] = M),
            (I[32] = g),
            (I[33] = h),
            (I[34] = v))
          : (v = I[34]),
        I[35] !== S.display_name || I[36] !== D || I[37] !== A || I[38] !== Y?.canRun || I[39] !== L
          ? ((y = (0, n.jsx)(z, {
              slideFrom: "right",
              children:
                null == L
                  ? (0, n.jsx)("h2", {
                      className: "min-w-0 text-base font-semibold wrap-break-word",
                      children:
                        (null == D ? S.display_name : (0, m.OK)(D)) || (0, n.jsx)(k.A, { ...eE.unavailableTask }),
                    })
                  : (0, n.jsx)(eI, { item: L, runButton: Y?.canRun && (0, n.jsx)(ex, { item: L, pageId: A }) }),
            })),
            (I[35] = S.display_name),
            (I[36] = D),
            (I[37] = A),
            (I[38] = Y?.canRun),
            (I[39] = L),
            (I[40] = y))
          : (y = I[40]),
        I[41] !== U || I[42] !== A || I[43] !== E || I[44] !== L
          ? ((b =
              E &&
              "edit" === U &&
              null != L &&
              (0, n.jsx)(ey, {
                item: L,
                pageId: A,
                interactionEntryPoint: "CHATGPT_TASKS_INTERACTION_ENTRY_POINT_SPACE_SCHEDULE_DETAILS_EDIT_BUTTON",
                onClose: () => O(null),
              })),
            (I[41] = U),
            (I[42] = A),
            (I[43] = E),
            (I[44] = L),
            (I[45] = b))
          : (b = I[45]),
        I[46] !== S || I[47] !== U || I[48] !== E || I[49] !== B
          ? ((w =
              E &&
              "remove" === U &&
              (0, n.jsx)($, { attachment: S, item: null, onConfirm: B, onClose: () => O(null) })),
            (I[46] = S),
            (I[47] = U),
            (I[48] = E),
            (I[49] = B),
            (I[50] = w))
          : (w = I[50]),
        I[51] !== b || I[52] !== w || I[53] !== v || I[54] !== y
          ? ((_ = (0, n.jsxs)(n.Fragment, { children: [v, y, b, w] })),
            (I[51] = b),
            (I[52] = w),
            (I[53] = v),
            (I[54] = y),
            (I[55] = _))
          : (_ = I[55]),
        _
      )
    }
    function eC(e) {
      let t,
        a,
        s,
        l,
        r,
        d,
        c,
        u,
        p = (0, i.c)(20),
        { onBack: g, onEdit: h, menu: m, onClose: f } = e,
        v = (0, o.A)()
      return (
        p[0] !== v ? ((t = v.formatMessage(eE.back)), (p[0] = v), (p[1] = t)) : (t = p[1]),
        p[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, n.jsx)(A.I, { asset: L, alignment: "composite", className: "rtl:rotate-180" })), (p[2] = a))
          : (a = p[2]),
        p[3] !== g || p[4] !== t
          ? ((s = (0, n.jsx)(C.$, {
              className: "me-auto",
              "aria-label": t,
              color: "ghost",
              radius: "full",
              size: "iconCircle",
              uniform: !0,
              onClick: g,
              children: a,
            })),
            (p[3] = g),
            (p[4] = t),
            (p[5] = s))
          : (s = p[5]),
        p[6] !== v || p[7] !== h
          ? ((l =
              null != h &&
              (0, n.jsx)(C.$, {
                "aria-label": v.formatMessage(eE.edit),
                color: "ghost",
                radius: "full",
                size: "iconCircle",
                uniform: !0,
                onClick: h,
                children: (0, n.jsx)(A.I, { asset: Y }),
              })),
            (p[6] = v),
            (p[7] = h),
            (p[8] = l))
          : (l = p[8]),
        p[9] !== v ? ((r = v.formatMessage(eE.closePanel)), (p[9] = v), (p[10] = r)) : (r = p[10]),
        p[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, n.jsx)(A.I, { asset: B.m })), (p[11] = d))
          : (d = p[11]),
        p[12] !== f || p[13] !== r
          ? ((c = (0, n.jsx)(C.$, {
              "aria-label": r,
              color: "ghost",
              radius: "full",
              size: "iconCircle",
              uniform: !0,
              onClick: f,
              children: d,
            })),
            (p[12] = f),
            (p[13] = r),
            (p[14] = c))
          : (c = p[14]),
        p[15] !== m || p[16] !== s || p[17] !== l || p[18] !== c
          ? ((u = (0, n.jsxs)("div", {
              className: "flex h-11 shrink-0 items-center px-2 py-1",
              children: [s, l, m, c],
            })),
            (p[15] = m),
            (p[16] = s),
            (p[17] = l),
            (p[18] = c),
            (p[19] = u))
          : (u = p[19]),
        u
      )
    }
    let eE = (0, S.YK)({
      back: { id: "codex.pages.automations.detail.back", defaultMessage: "Back to schedules" },
      edit: { id: "codex.pages.automations.detail.edit", defaultMessage: "Edit" },
      closePanel: { id: "codex.pages.automations.closePanel", defaultMessage: "Close schedules" },
      unavailableTask: { id: "codex.pages.automations.unavailableTask", defaultMessage: "Unavailable schedule" },
    })
    var eU = a("dUfi"),
      eO = a("RNul"),
      eN = a("a6Zv"),
      eR = a("X3K1"),
      eD = a("cSic"),
      eq = a("odKs"),
      ez = a("zjpG")
    function eF(e) {
      let t,
        a,
        s,
        l,
        r,
        d,
        c = (0, i.c)(20),
        { item: u, isRunning: p, status: g } = e,
        h = (0, o.A)(),
        { automation: f } = u
      if (c[0] !== f.schedule || c[1] !== f.schedule_components || c[2] !== f.timing_mode) {
        let e = (0, m.TB)(f.schedule),
          a = (0, eq.RD)(e)
        ;((t = null),
          "condition_watch" !== f.timing_mode &&
            "once" !== f.schedule_components.frequency &&
            a?.interval === 1 &&
            (t = "daily" === (0, eq.fo)(e).mode ? "daily" : a.frequency),
          (c[0] = f.schedule),
          (c[1] = f.schedule_components),
          (c[2] = f.timing_mode),
          (c[3] = t))
      } else t = c[3]
      return (
        c[4] !== p || c[5] !== g
          ? ((a =
              ("paused" === g || ("completed" === g && !p)) &&
              (0, n.jsxs)(n.Fragment, {
                children: [
                  (0, n.jsx)("span", { children: (0, n.jsx)(k.A, { ...eb.M[g] }) }),
                  (0, n.jsx)(ez.a, { className: "mx-1" }),
                ],
              })),
            (c[4] = p),
            (c[5] = g),
            (c[6] = a))
          : (a = c[6]),
        c[7] !== t || c[8] !== h || c[9] !== u
          ? ((s = null == t ? (0, m.AT)(u, h) : (0, n.jsx)(k.A, { ...eL.taskFrequency, values: { frequency: t } })),
            (c[7] = t),
            (c[8] = h),
            (c[9] = u),
            (c[10] = s))
          : (s = c[10]),
        c[11] !== s ? ((l = (0, n.jsx)("span", { children: s })), (c[11] = s), (c[12] = l)) : (l = c[12]),
        c[13] !== f || c[14] !== p
          ? ((r =
              (p || null != f.last_run_time) &&
              (0, n.jsxs)(n.Fragment, {
                children: [
                  (0, n.jsx)(ez.a, { className: "mx-1" }),
                  (0, n.jsx)("span", {
                    children: p ? (0, n.jsx)(k.A, { ...P.LX }) : (0, n.jsx)(ew.M, { automation: f }),
                  }),
                ],
              })),
            (c[13] = f),
            (c[14] = p),
            (c[15] = r))
          : (r = c[15]),
        c[16] !== a || c[17] !== l || c[18] !== r
          ? ((d = (0, n.jsxs)("p", { className: "text-xs leading-4 text-tertiary select-none", children: [a, l, r] })),
            (c[16] = a),
            (c[17] = l),
            (c[18] = r),
            (c[19] = d))
          : (d = c[19]),
        d
      )
    }
    let eL = (0, S.YK)({
      taskFrequency: {
        id: "codex.pages.automations.taskFrequency",
        defaultMessage:
          "{frequency, select, hourly {Hourly} daily {Daily} weekly {Weekly} monthly {Monthly} yearly {Yearly} other {Scheduled}}",
      },
    })
    function eY(e) {
      let t,
        a,
        s,
        r,
        o,
        d,
        c,
        u,
        p,
        g,
        h = (0, i.c)(52),
        { pageId: v, task: y, onOpenDetails: x, onStatusChangeRequested: w } = e,
        { attachment: _, unlinkFailed: I, status: S } = y,
        A = (0, l.Ul)(f.H)
      h[0] !== A || h[1] !== _.automation_id
        ? ((t = { accountId: A, automationId: _.automation_id }), (h[0] = A), (h[1] = _.automation_id), (h[2] = t))
        : (t = h[2])
      let { data: j, error: P, isRetrying: M, refetch: T } = (0, l._U)(b, t)
      h[3] !== j || h[4] !== I ? ((a = null == j || I ? null : eh(j)), (h[3] = j), (h[4] = I), (h[5] = a)) : (a = h[5])
      let C = (0, l._U)(ep, a)
      if (I || (null == j && ed(P))) {
        let e, t, a
        return (
          h[6] !== _.display_name || h[7] !== j
            ? ((e = (null == j ? _.display_name : (0, m.OK)(j)) || (0, n.jsx)(k.A, { ...eB.unavailableTask })),
              (h[6] = _.display_name),
              (h[7] = j),
              (h[8] = e))
            : (e = h[8]),
          h[9] === Symbol.for("react.memo_cache_sentinel") ? ((t = { type: "idle" }), (h[9] = t)) : (t = h[9]),
          h[10] !== x || h[11] !== e
            ? ((a = (0, n.jsx)(eD.y, { variant: "sidebar", title: e, statusState: t, onClick: x })),
              (h[10] = x),
              (h[11] = e),
              (h[12] = a))
            : (a = h[12]),
          a
        )
      }
      if (null == j) {
        let e, t, a, i, s
        h[13] !== P
          ? ((e =
              null == P
                ? (0, n.jsxs)("span", {
                    role: "status",
                    children: [
                      (0, n.jsx)("span", { className: "sr-only", children: (0, n.jsx)(k.A, { ...eB.loadingTask }) }),
                      (0, n.jsx)(eR.X, {
                        className: "inline-block w-32 max-w-full align-middle",
                        as: "span",
                        size: "lg",
                      }),
                    ],
                  })
                : (0, n.jsx)(k.A, { ...eB.retryTask })),
            (t =
              null == P
                ? (0, n.jsx)("span", {
                    className: "text-xs leading-4",
                    children: (0, n.jsx)(eR.X, {
                      className: "inline-block w-24 max-w-full align-middle",
                      as: "span",
                      size: "sm",
                    }),
                  })
                : void 0),
            (h[13] = P),
            (h[14] = e),
            (h[15] = t))
          : ((e = h[14]), (t = h[15]))
        let l = null == P,
          r = null == P || M
        return (
          h[16] === Symbol.for("react.memo_cache_sentinel") ? ((a = { type: "idle" }), (h[16] = a)) : (a = h[16]),
          h[17] !== T ? ((i = () => void T()), (h[17] = T), (h[18] = i)) : (i = h[18]),
          h[19] !== e || h[20] !== t || h[21] !== l || h[22] !== r || h[23] !== i
            ? ((s = (0, n.jsx)(eD.y, {
                variant: "sidebar",
                title: e,
                secondaryLine: t,
                floatStatusIconsEnd: l,
                disabled: r,
                statusState: a,
                onClick: i,
              })),
              (h[19] = e),
              (h[20] = t),
              (h[21] = l),
              (h[22] = r),
              (h[23] = i),
              (h[24] = s))
            : (s = h[24]),
          s
        )
      }
      h[25] !== j.automation ? ((s = eo(j.automation)), (h[25] = j.automation), (h[26] = s)) : (s = h[26])
      let { canEdit: E, canDelete: U } = s,
        O = E || U
      h[27] !== j.automation || h[28] !== S
        ? ((r = S ?? (0, m.Xr)(j.automation)), (h[27] = j.automation), (h[28] = S), (h[29] = r))
        : (r = h[29])
      let N = r
      return (
        h[30] !== C
          ? ((o = C
              ? (0, n.jsx)(eO.y, { as: "span", className: "icon-sm text-secondary" })
              : (0, n.jsx)(eA.VdG, { className: "text-secondary" })),
            (h[30] = C),
            (h[31] = o))
          : (o = h[31]),
        h[32] !== j ? ((d = (0, m.OK)(j)), (h[32] = j), (h[33] = d)) : (d = h[33]),
        h[34] !== N || h[35] !== C || h[36] !== j
          ? ((c = (0, n.jsx)(eF, { item: j, isRunning: C, status: N })),
            (h[34] = N),
            (h[35] = C),
            (h[36] = j),
            (h[37] = c))
          : (c = h[37]),
        h[38] === Symbol.for("react.memo_cache_sentinel") ? ((u = { type: "idle" }), (h[38] = u)) : (u = h[38]),
        h[39] !== _ || h[40] !== N || h[41] !== O || h[42] !== j || h[43] !== w || h[44] !== v
          ? ((p =
              O &&
              (0, n.jsx)("div", {
                className:
                  "shrink-0 opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 has-[[data-state=open]]:opacity-100 [@media(hover:none)]:opacity-100",
                children: (0, n.jsx)(ev, {
                  attachment: _,
                  pageId: v,
                  item: j,
                  placement: "list",
                  status: N,
                  onStatusChangeRequested: w,
                }),
              })),
            (h[39] = _),
            (h[40] = N),
            (h[41] = O),
            (h[42] = j),
            (h[43] = w),
            (h[44] = v),
            (h[45] = p))
          : (p = h[45]),
        h[46] !== x || h[47] !== p || h[48] !== o || h[49] !== d || h[50] !== c
          ? ((g = (0, n.jsx)(eD.y, {
              variant: "sidebar",
              icon: o,
              alignIconToTitle: !0,
              title: d,
              titleSize: "sm",
              secondaryLine: c,
              statusState: u,
              titleSuffix: p,
              onClick: x,
            })),
            (h[46] = x),
            (h[47] = p),
            (h[48] = o),
            (h[49] = d),
            (h[50] = c),
            (h[51] = g))
          : (g = h[51]),
        g
      )
    }
    let eB = (0, S.YK)({
        unavailableTask: { id: "codex.pages.automations.unavailableTask", defaultMessage: "Unavailable schedule" },
        loadingTask: { id: "codex.pages.automations.loadingTask", defaultMessage: "Loading automation\u2026" },
        retryTask: {
          id: "codex.pages.automations.retryTask",
          defaultMessage: "Couldn\u2019t load automation. Try again",
        },
      }),
      eK = "https://persistent.oaistatic.com/images/illustrated-icons/v4/96"
    function e$(e) {
      let t,
        a,
        s,
        d,
        c,
        u,
        p,
        g,
        h,
        m,
        f = (0, i.c)(36),
        { pageId: v, panelOpen: y, pendingSuggestionId: x, onSelect: b, onSuggestSchedule: _ } = e,
        I = (0, o.A)()
      f[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { active: !0, paused: !1 }), (f[0] = t)) : (t = f[0])
      let [S, A] = (0, r.useState)(t)
      f[1] !== v || f[2] !== y
        ? ((a = y ? { pageId: v, panelOpen: !0 } : v), (f[1] = v), (f[2] = y), (f[3] = a))
        : (a = f[3])
      let { data: j, error: M, isRetrying: T, refetch: U } = (0, l._U)(w, a),
        O = j?.length === 0 && null == M,
        N = (0, l._U)(O && null != _ ? E.V : null, v)
      if (O && !N) {
        let e
        return (
          f[4] !== _ || f[5] !== x
            ? ((e = (0, n.jsx)(eH, { pendingSuggestionId: x, onSuggestSchedule: _ })),
              (f[4] = _),
              (f[5] = x),
              (f[6] = e))
            : (e = f[6]),
          e
        )
      }
      if (f[7] !== j || f[8] !== S || f[9] !== I || f[10] !== b || f[11] !== v) {
        let e = [
            { id: "active", tasks: j?.filter(eV) },
            { id: "paused", tasks: j?.filter(eW) },
          ],
          t = e.every(eG),
          a = (e, t) => A((a) => ({ ...a, [e]: t })),
          i = (e) => a(e ? "active" : "paused", !0)
        ;((s = e.map((e) => {
          let { id: s, tasks: l } = e
          if (!l?.length) return null
          let r = I.formatMessage(eZ[s])
          return (0, n.jsxs)(
            "div",
            {
              className: "taskGroup-ZXGi8w",
              children: [
                (0, n.jsx)("h2", {
                  className: "heading-VFKySt",
                  children: t
                    ? (0, n.jsxs)("button", {
                        type: "button",
                        "data-collapsible": !0,
                        "aria-expanded": S[s],
                        onClick: () => a(s, !S[s]),
                        children: [r, (0, n.jsx)(eA.J6i, { className: "chevron-zxBSnp" })],
                      })
                    : r,
                }),
                (0, n.jsx)(eU.Q, {
                  expanded: !t || S[s],
                  children: (0, n.jsx)("div", {
                    className: "tasks-BHsR71",
                    children: l.map((e) =>
                      (0, n.jsx)(
                        eY,
                        {
                          pageId: v,
                          task: e,
                          onOpenDetails: () => b(e.attachment.automation_id),
                          onStatusChangeRequested: i,
                        },
                        e.attachment.automation_id,
                      ),
                    ),
                  }),
                }),
              ],
            },
            s,
          )
        })),
          (f[7] = j),
          (f[8] = S),
          (f[9] = I),
          (f[10] = b),
          (f[11] = v),
          (f[12] = s))
      } else s = f[12]
      let R = s
      return (
        f[13] !== I ? ((d = I.formatMessage(eZ.title)), (f[13] = I), (f[14] = d)) : (d = f[14]),
        f[15] !== j?.length
          ? ((c =
              !j?.length &&
              (0, n.jsx)("h2", {
                className: "text-sm text-secondary select-none",
                children: (0, n.jsx)(k.A, { ...eZ.title }),
              })),
            (f[15] = j?.length),
            (f[16] = c))
          : (c = f[16]),
        f[17] !== M || f[18] !== T || f[19] !== U
          ? ((u =
              null != M &&
              (0, n.jsxs)("div", {
                className: "flex flex-col gap-2 text-sm select-none",
                children: [
                  (0, n.jsx)("div", { role: "alert", children: (0, n.jsx)(k.A, { ...eZ.loadFailed }) }),
                  (0, n.jsx)(C.$, {
                    color: "ghostSecondary",
                    size: "compact",
                    disabled: T,
                    onClick: () => void U({ cancelRefetch: !1 }),
                    children: (0, n.jsx)(k.A, { ...eZ.retry }),
                  }),
                ],
              })),
            (f[17] = M),
            (f[18] = T),
            (f[19] = U),
            (f[20] = u))
          : (u = f[20]),
        f[21] !== j || f[22] !== M
          ? ((p =
              null == j &&
              null == M &&
              (0, n.jsx)("p", {
                role: "status",
                className: "text-sm text-secondary select-none",
                children: (0, n.jsx)(k.A, { ...eZ.loading }),
              })),
            (f[21] = j),
            (f[22] = M),
            (f[23] = p))
          : (p = f[23]),
        f[24] !== O
          ? ((g =
              O &&
              (0, n.jsx)("p", {
                className: "text-sm text-tertiary select-none",
                children: (0, n.jsx)(k.A, { ...P.cJ }),
              })),
            (f[24] = O),
            (f[25] = g))
          : (g = f[25]),
        f[26] !== j || f[27] !== R
          ? ((h = null != j && j.length > 0 && (0, n.jsx)("div", { className: "flex flex-col gap-8", children: R })),
            (f[26] = j),
            (f[27] = R),
            (f[28] = h))
          : (h = f[28]),
        f[29] !== d || f[30] !== c || f[31] !== u || f[32] !== p || f[33] !== g || f[34] !== h
          ? ((m = (0, n.jsxs)("section", {
              className: "flex flex-col gap-3 border-default not-first:border-t not-first:pt-6",
              "aria-label": d,
              children: [c, u, p, g, h],
            })),
            (f[29] = d),
            (f[30] = c),
            (f[31] = u),
            (f[32] = p),
            (f[33] = g),
            (f[34] = h),
            (f[35] = m))
          : (m = f[35]),
        m
      )
    }
    function eG(e) {
      let { tasks: t } = e
      return !!t?.length
    }
    function eV(e) {
      return !eW(e)
    }
    function eW({ attachment: e, status: t }) {
      return (t ?? e.status) === "paused"
    }
    function eH(e) {
      let t,
        a,
        s,
        l,
        r,
        d,
        c,
        u,
        g = (0, i.c)(19),
        { pendingSuggestionId: h, onSuggestSchedule: m } = e,
        f = (0, o.A)()
      return (
        g[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)(eA.kOr, { "aria-hidden": !0, className: "text-tertiary" })), (g[0] = t))
          : (t = g[0]),
        g[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, n.jsx)("h3", {
              className: "text-sm leading-5 font-semibold text-default",
              children: (0, n.jsx)(k.A, { ...eZ.noScheduledTasks }),
            })),
            (g[1] = a))
          : (a = g[1]),
        g[2] !== m
          ? ((s =
              null != m &&
              (0, n.jsx)("p", {
                className: "-mx-2 text-suggestion-description text-secondary",
                children: (0, n.jsx)(k.A, { ...P.pu }),
              })),
            (g[2] = m),
            (g[3] = s))
          : (s = g[3]),
        g[4] !== s
          ? ((l = (0, n.jsxs)("div", { className: "flex w-full flex-col gap-1.5", children: [a, s] })),
            (g[4] = s),
            (g[5] = l))
          : (l = g[5]),
        g[6] !== f || g[7] !== m || g[8] !== h
          ? ((r =
              null != m &&
              (0, n.jsx)(C.$, {
                color: "outlineGhost",
                size: "dialog",
                disabled: null != h,
                onClick: () => m({ prompt: f.formatMessage(p.Yq), suggestionId: eZ.createTask.id, prefillOnly: !0 }),
                children: (0, n.jsx)(k.A, { ...eZ.createTask }),
              })),
            (g[6] = f),
            (g[7] = m),
            (g[8] = h),
            (g[9] = r))
          : (r = g[9]),
        g[10] !== l || g[11] !== r
          ? ((d = (0, n.jsxs)("div", {
              className: "flex flex-col items-center gap-3.5 pt-5 pb-11 text-center select-none",
              children: [t, l, r],
            })),
            (g[10] = l),
            (g[11] = r),
            (g[12] = d))
          : (d = g[12]),
        g[13] !== m || g[14] !== h
          ? ((c = null != m && (0, n.jsx)(eJ, { pendingSuggestionId: h, onSelect: m })),
            (g[13] = m),
            (g[14] = h),
            (g[15] = c))
          : (c = g[15]),
        g[16] !== d || g[17] !== c
          ? ((u = (0, n.jsxs)("div", { children: [d, c] })), (g[16] = d), (g[17] = c), (g[18] = u))
          : (u = g[18]),
        u
      )
    }
    function eJ(e) {
      let t,
        a,
        s,
        l,
        r = (0, i.c)(9),
        { pendingSuggestionId: d, onSelect: c } = e,
        u = (0, o.A)(),
        p = (0, eN.Y)()
      return (
        r[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = {
              icon: (0, n.jsx)("img", {
                alt: "",
                className: "size-5",
                referrerPolicy: "no-referrer",
                src: `${eK}/home_repair_light_bulb.webp`,
              }),
              label: eZ.suggestSchedule,
              prompt: eZ.suggestPageSchedulePrompt,
            }),
            (a = {
              icon: (0, n.jsx)("img", {
                alt: "",
                className: "size-5",
                referrerPolicy: "no-referrer",
                src: `${eK}/productivity_calendar_page.webp`,
              }),
              label: eZ.refreshWeekdays,
            }),
            (r[0] = t),
            (r[1] = a))
          : ((t = r[0]), (a = r[1])),
        r[2] !== p
          ? ((s = [t, a, { icon: p ? (0, n.jsx)(eA.ovY, {}) : (0, n.jsx)(eA._Oj, {}), label: eZ.connectedApps }]),
            (r[2] = p),
            (r[3] = s))
          : (s = r[3]),
        r[4] !== u || r[5] !== c || r[6] !== d || r[7] !== s
          ? ((l = (0, n.jsx)("div", {
              className: "border-t border-subtle pt-2",
              children: (0, n.jsx)("div", {
                className: "-mx-2 flex flex-col",
                children: s.map((e) => {
                  let { icon: t, label: a, prompt: i } = e
                  return (0, n.jsxs)(
                    C.$,
                    {
                      className: "items-start p-2 text-start text-sm leading-5",
                      color: "blockAction",
                      size: "inline",
                      radius: "large",
                      disabled: null != d,
                      "aria-busy": d === a.id,
                      onClick: () => c({ prompt: u.formatMessage(i ?? a), suggestionId: a.id }),
                      children: [
                        (0, n.jsx)("span", {
                          "aria-hidden": !0,
                          className: "flex size-5 shrink-0 items-center justify-center",
                          children: d === a.id ? (0, n.jsx)(eO.y, { as: "span", className: "icon-xs" }) : t,
                        }),
                        (0, n.jsx)("span", { className: "whitespace-normal", children: (0, n.jsx)(k.A, { ...a }) }),
                      ],
                    },
                    a.id,
                  )
                }),
              }),
            })),
            (r[4] = u),
            (r[5] = c),
            (r[6] = d),
            (r[7] = s),
            (r[8] = l))
          : (l = r[8]),
        l
      )
    }
    let eZ = (0, S.YK)({
      noScheduledTasks: { id: "codex.pages.automations.noScheduledTasks", defaultMessage: "No scheduled tasks" },
      createTask: { id: "codex.pages.automations.scheduleSuggestion.startFromScratch", defaultMessage: "Create task" },
      title: { id: "codex.pages.automations.tasksTitle", defaultMessage: "Tasks" },
      active: { id: "codex.pages.automations.tasks.active", defaultMessage: "Active" },
      paused: { id: "codex.pages.automations.tasks.paused", defaultMessage: "Paused" },
      loadFailed: { id: "codex.pages.automations.panel.loadFailed", defaultMessage: "Couldn\u2019t load schedules" },
      retry: { id: "codex.pages.automations.retry", defaultMessage: "Try again" },
      loading: { id: "codex.pages.automations.loadingTasks", defaultMessage: "Loading tasks\u2026" },
      refreshWeekdays: {
        id: "codex.pages.automations.scheduleSuggestion.refreshWeekdays",
        defaultMessage: "Refresh this page every weekday",
      },
      connectedApps: {
        id: "codex.pages.automations.scheduleSuggestion.connectedApps",
        defaultMessage: "Add info from connected apps",
      },
      suggestSchedule: {
        id: "codex.pages.automations.scheduleSuggestion.suggestSchedule",
        defaultMessage: "Suggest a schedule for me",
      },
      suggestPageSchedulePrompt: {
        id: "codex.pages.automations.scheduleSuggestion.suggestPageSchedulePrompt",
        defaultMessage:
          "Suggest a recurring task to keep this page up to date based on what the page is for. Recommend what it should update and when it should run, then use the Pages tools to set it up as a scheduled task linked to this page.",
      },
    })
    function eX(e) {
      let t,
        a,
        o,
        u,
        p,
        g,
        h = (0, i.c)(25),
        { pageId: m, canWrite: f, open: v, onClose: y } = e,
        x = (0, l.gh)(c.GD),
        b = (0, s.tF)(),
        [w, I] = (0, r.useState)("initial"),
        k = "object" == typeof w ? w.automationId : null
      h[0] !== m || h[1] !== k ? ((t = { pageId: m, automationId: k }), (h[0] = m), (h[1] = k), (h[2] = t)) : (t = h[2])
      let S = (0, l._U)(_, t),
        A = S?.attachment.automation_id,
        j = (0, r.useRef)(null)
      return (
        h[3] !== v || h[4] !== b
          ? ((a = () => {
              v && b && j.current?.querySelector("button:not([disabled])")?.focus({ preventScroll: !0 })
            }),
            (h[3] = v),
            (h[4] = b),
            (h[5] = a))
          : (a = h[5]),
        h[6] !== v || h[7] !== b || h[8] !== A
          ? ((o = [v, b, A]), (h[6] = v), (h[7] = b), (h[8] = A), (h[9] = o))
          : (o = h[9]),
        (0, r.useLayoutEffect)(a, o),
        h[10] !== y
          ? ((u = (e) => {
              "Escape" !== e.key || e.defaultPrevented || (e.stopPropagation(), y())
            }),
            (h[10] = y),
            (h[11] = u))
          : (u = h[11]),
        h[12] !== f ||
        h[13] !== w ||
        h[14] !== y ||
        h[15] !== v ||
        h[16] !== m ||
        h[17] !== b ||
        h[18] !== x ||
        h[19] !== A ||
        h[20] !== S
          ? ((p =
              null == S
                ? (0, n.jsx)(eQ, {
                    pageId: m,
                    canWrite: f,
                    panelOpen: v && b,
                    returningFromDetails: "back" === w,
                    onSelect: (e) => {
                      ;((0, d.sZ)(x, {
                        taskId: e,
                        destination: "space_schedule_details",
                        source: "space_schedules_panel",
                      }),
                        I({ automationId: e }))
                    },
                    onClose: y,
                  })
                : (0, n.jsx)(
                    eT,
                    {
                      attachment: S.attachment,
                      pageId: m,
                      unlinkFailed: S.unlinkFailed,
                      onBack: () => I("back"),
                      onClose: y,
                    },
                    A,
                  )),
            (h[12] = f),
            (h[13] = w),
            (h[14] = y),
            (h[15] = v),
            (h[16] = m),
            (h[17] = b),
            (h[18] = x),
            (h[19] = A),
            (h[20] = S),
            (h[21] = p))
          : (p = h[21]),
        h[22] !== u || h[23] !== p
          ? ((g = (0, n.jsx)("div", {
              ref: j,
              role: "presentation",
              className: "flex min-h-0 flex-1 flex-col",
              onKeyDown: u,
              children: p,
            })),
            (h[22] = u),
            (h[23] = p),
            (h[24] = g))
          : (g = h[24]),
        g
      )
    }
    function eQ(e) {
      let t,
        a,
        s,
        d,
        g,
        h,
        m,
        f,
        v,
        y = (0, i.c)(38),
        { pageId: x, canWrite: b, panelOpen: _, returningFromDetails: I, onSelect: k, onClose: S } = e,
        A = (0, l.gh)(c.GD),
        j = (0, o.A)(),
        { data: P, error: M } = (0, l._U)(w, x),
        T = P?.length === 0 && null == M,
        [C, E] = (0, r.useState)(null)
      ;(y[0] !== C?.controller || y[1] !== C?.controller.abort
        ? ((t = () => () => C?.controller.abort()), (y[0] = C?.controller), (y[1] = C?.controller.abort), (y[2] = t))
        : (t = y[2]),
        y[3] !== b || y[4] !== x || y[5] !== _ || y[6] !== C
          ? ((a = [b, x, _, C]), (y[3] = b), (y[4] = x), (y[5] = _), (y[6] = C), (y[7] = a))
          : (a = y[7]),
        (0, r.useLayoutEffect)(t, a),
        y[8] !== S || y[9] !== x || y[10] !== A
          ? ((s = (e, t) => {
              if (null == t) {
                ;(S(), (0, p.Co)(A, { pageId: x, prompt: e }))
                return
              }
              let a = new AbortController()
              ;(E({ suggestionId: t, controller: a }),
                (0, p.zj)(A, x, a.signal)
                  .then((t) => {
                    t && !a.signal.aborted && (S(), (0, p.Sd)(A, { pageId: x, prompt: e }))
                  })
                  .finally(() => E(null)))
            }),
            (y[8] = S),
            (y[9] = x),
            (y[10] = A),
            (y[11] = s))
          : (s = y[11]))
      let U = s
      ;(y[12] !== j || y[13] !== A || y[14] !== U
        ? ((d = () => {
            ;((0, u.N)(A, { type: "CHATGPT_TASKS_EVENT_TYPE_NEW_TASK_BUTTON_CLICKED" }), U(j.formatMessage(p.Yq)))
          }),
          (y[12] = j),
          (y[13] = A),
          (y[14] = U),
          (y[15] = d))
        : (d = y[15]),
        y[16] !== b || y[17] !== T || y[18] !== S || y[19] !== x || y[20] !== d
          ? ((g = (0, n.jsx)(O, { pageId: x, canWrite: b, isEmpty: T, onSuggestNewSchedule: d, onClose: S })),
            (y[16] = b),
            (y[17] = T),
            (y[18] = S),
            (y[19] = x),
            (y[20] = d),
            (y[21] = g))
          : (g = y[21]))
      let N = I ? "left" : void 0,
        R = C?.suggestionId
      return (
        y[22] !== b || y[23] !== A || y[24] !== U
          ? ((h = b
              ? (e) => {
                  let { prompt: t, suggestionId: a, prefillOnly: n } = e
                  ;((0, u.N)(A, { type: "CHATGPT_TASKS_EVENT_TYPE_SUGGESTED_TASK_SELECTED", suggestionId: a }),
                    U(t, n ? void 0 : a))
                }
              : void 0),
            (y[22] = b),
            (y[23] = A),
            (y[24] = U),
            (y[25] = h))
          : (h = y[25]),
        y[26] !== k || y[27] !== x || y[28] !== _ || y[29] !== R || y[30] !== h
          ? ((m = (0, n.jsx)(e$, {
              pageId: x,
              panelOpen: _,
              pendingSuggestionId: R,
              onSelect: k,
              onSuggestSchedule: h,
            })),
            (y[26] = k),
            (y[27] = x),
            (y[28] = _),
            (y[29] = R),
            (y[30] = h),
            (y[31] = m))
          : (m = y[31]),
        y[32] !== N || y[33] !== m
          ? ((f = (0, n.jsx)(z, { slideFrom: N, children: m })), (y[32] = N), (y[33] = m), (y[34] = f))
          : (f = y[34]),
        y[35] !== f || y[36] !== g
          ? ((v = (0, n.jsxs)(n.Fragment, { children: [g, f] })), (y[35] = f), (y[36] = g), (y[37] = v))
          : (v = y[37]),
        v
      )
    }
  },
  cTGd(e, t, a) {
    a.d(t, { V: () => w })
    var n = a("fo2r"),
      i = a("kYSX"),
      s = a("JVTP"),
      l = a("u4MG"),
      r = a("M0Ez"),
      o = a("Kktf"),
      d = a("rPIX"),
      c = a("ix9R"),
      u = a("TZiV"),
      p = a("a6kU"),
      g = a("NRR1"),
      h = a("hlkZ"),
      m = a("YF6h"),
      f = a("tSEg"),
      v = a("Bl6U"),
      y = a("l8d7"),
      x = a("Dh1c"),
      b = a("eviP")
    let w = (0, n.i1)(f.GD, (e, { scope: t, get: a }) => {
      let n = a(g.DO),
        f = a(h.TF, e),
        w = a(d.Px),
        _ = w?.kind === "codex" ? w : w?.page
      if (null == n || _?.pageId !== f || _.accountId !== n) return !1
      if (w?.kind === "codex")
        return (function (e, t) {
          let a,
            n = e.get(b.q),
            i = e.value.persistentWorkspace?.session
          if (null != n || null != i) {
            let s = null == n ? i : n.getSession(e),
              l = e.get(x.z)
            if (
              s?.accountId !== t.accountId ||
              s.clientThreadId !== e.value.clientThreadId ||
              l?.clientThreadId !== s.clientThreadId
            )
              return !1
            a = l.conversationId
          } else {
            let n = e.get(d.rp)
            if (n?.pageId !== t.pageId || n.accountId !== t.accountId || n.sourceId !== t.sourceId) return !1
            a = e.get(y.mb, {
              clientThreadId: n.clientThreadId,
              conversationId: n.conversationId,
              selectedLinkedTaskId: null,
              accountId: n.accountId,
            }).conversationId
          }
          return e.get(p.o, e.get(v.qX, a)).length > 0
        })(t, w)
      if (w?.kind !== "chatgpt") return !1
      let I = a(m.vo, { accountId: n, pageId: f, conversationOrigin: "tpp" === w.conversationOrigin ? "tpp" : null })
      if (null != I.conversationId) {
        let e = I.conversationId,
          t = w.conversationOrigin ?? a(o.uh, e),
          n = a(o.zn, e) ?? I.projectId,
          i = {
            conversationId: e,
            conversationOrigin: t,
            gizmoId: n,
            useMergedPicker: a(s.nH, { conversationId: e, conversationOrigin: t, gizmoId: n }),
            hasModelGizmoOverride: null != n,
            hasSavedModelGizmoOverride: null != n,
            hasGizmoOverride: (0, l.w7)(n),
            hasRequiredSystemHints: !1,
            requiredSystemHints: void 0,
            isTemporaryChat: !1,
            readOnly: !1,
          },
          d = a(u.hj, i),
          { composerSelectionContext: p } = a(s.kb, { context: i, systemHints: (0, r.J8)(d, void 0, !0) })
        return a(s.F7, { context: p, premiumChatServerId: a(c.k, { conversationId: e }) }).blocksSubmit
      }
      return "tpp" === w.conversationOrigin && !a(i.BM) && a(p.U)
    })
  },
  UM8J(e, t, a) {
    var n = a("yi0u"),
      i = a("SZCv"),
      s = a.n(i),
      l = a("meUz"),
      r = a("YWcr"),
      o = a("fEVS")
    a("G5p6")
    let d = []
    a.d(
      t,
      {},
      {
        K: function (e, t, a) {
          let i,
            d = e.field("document"),
            c = d.getSnapshot(),
            u = t.getSnapshot(),
            p = []
          return {
            getSnapshot: () => {
              let e = d.getSnapshot(),
                g = t.getSnapshot(),
                h = a.getViewerAccountUserId()
              if (e === c && g === u && h === i) return p
              ;((c = e), (u = g), (i = h))
              let m = new Map(),
                f = (e) => {
                  null != h &&
                    e.owner === h &&
                    null == e.orbit &&
                    "chatgpt" !== e.backend &&
                    (null == e.hostId || "local" === e.hostId) &&
                    null != e.threadId &&
                    m.get(e.threadId)?.source !== "mention" &&
                    m.set(e.threadId, { conversationId: (0, l.JXB)(e.threadId), title: "", source: "mention" })
                }
              for (let t of (e?.descendants((e) => {
                let t = (0, n.W2V)(e.attrs.lang)
                for (let a of (t?.threadId == null ||
                  m.has(t.threadId) ||
                  m.set(t.threadId, { conversationId: (0, l.JXB)(t.threadId), title: e.textContent, source: "link" }),
                [
                  e.attrs.path,
                  ...e.marks
                    .filter((e) => "link" === e.type.name)
                    .map((e) => ("string" == typeof e.attrs.href ? e.attrs.href : void 0)),
                ])) {
                  if ("string" != typeof a) continue
                  let t = (0, r.tP)(a)
                  if (t?.hostId != null && "local" !== t.hostId) continue
                  let n = t?.threadId ?? (0, l.cCV)(a)?.conversationId
                  null == n ||
                    m.has(n) ||
                    m.set(n, {
                      conversationId: n,
                      title: e.textContent || e.attrs.displayName || e.attrs.label || "",
                      source: "link",
                    })
                }
              }),
              g))
                for (let e of t.messages) null == e.deletedAt && (0, o.FD)(e.body).forEach(f)
              let v = [...m.values()]
              return (s()(p, v) || (p = v), p)
            },
            subscribe: (e) => {
              let n = [d.subscribe(e), t.subscribe(e), a.subscribe(e)]
              return () => n.forEach((e) => e())
            },
          }
        },
        o: { getSnapshot: () => d, subscribe: () => () => {} },
      },
    )
  },
  ZYZU(e, t, a) {
    var n = a("SZCv"),
      i = a.n(n),
      s = a("E8Sp"),
      l = a("LVH0"),
      r = a("Kktf"),
      o = a("rPIX"),
      d = a("uqiN"),
      c = a("n8vi"),
      u = a("rpnz"),
      p = a("qPPq"),
      g = a("Z2k1"),
      h = a("hlkZ"),
      m = a("xXff"),
      f = a("vYWt")
    function v(e, t, a, n) {
      let { pageId: v, accountId: y } = t,
        x = e.get(h.TF, v),
        b = (0, u.sD)(x),
        w = e.get(h.UO, v),
        _ = (0, g.getRetainedPageRealtimeSession)(e, w) ?? (0, g.getRetainedPageRealtimeSession)(e, x)
      if (
        null == t.mode ||
        null == _ ||
        !e.get(f.sY) ||
        e.get(d.qh) ||
        e.get(h.DO) !== y ||
        _.isAccessRevoked ||
        !_.getSnapshot().canWrite
      ) {
        if (b) throw new p.cS("unavailable")
        return (e.get(f.vF, v)?.phase === "complete" && e.set(f.zn, null), n(x))
      }
      let I = _.getDocumentProjection(),
        k = "create" === t.mode && "" === I.title.trim() && (0, m.d)(I) ? "create" : "edit",
        S = b ? e.get(o.Mg) : null,
        A = {
          pageId: v,
          accountId: y,
          conversationId: a,
          draftSession: S?.conversationId === a ? S : void 0,
          startedAt: Date.now(),
          mode: k,
          phase: "thinking",
        }
      e.set(f.zn, A)
      let j = _.getLiveRevision(),
        P = _.subscribe(() => {
          if ("thinking" !== A.phase || e.get(f.zn) !== A) return
          let { lastAgentEdit: t, viewerAccountUserId: a } = _.getSnapshot()
          if (null == t || t.revision <= j || null == t.accountUserId || t.accountUserId !== a || "o" === t.agentKind)
            return
          let n = _.getDocumentProjection()
          ;(n.title === I.title && n.markdown === I.markdown && i()(n.units, I.units)) ||
            ((A = { ...A, phase: "editing" }), e.set(f.zn, A))
        }),
        M = e.get(s.gM),
        T = (e) => {
          let t = e.get(s.gM)
          return (
            e.get(f.zn) === A &&
            e.get(f.sY) &&
            e.get(h.DO) === y &&
            (t === M || t.pathname === `/space/${e.get(h.TF, v)}` || t.pathname === `/space/${w}`)
          )
        },
        C = !1
      return (e
        .when((e) => {
          let t = (0, r.QN)(e.get(r.F1, a))
          return ((C = C || t), !T(e) || (C && !t) || null != e.get(l.Hy, a))
        })
        .then(() => {
          ;(P(), e.get(f.zn) === A && e.set(f.zn, T(e) && "editing" === A.phase ? { ...A, phase: "complete" } : null))
        }),
      b)
        ? (0, c.$)(e, v, AbortSignal.timeout(3e4))
            .then((t) => {
              if (!T(e) || (0, u.sD)(t)) throw new p.cS("changed")
              return n(t, k)
            })
            .catch((t) => {
              throw (e.get(f.zn) === A && e.set(f.zn, null), t)
            })
        : n(x, k)
    }
    a.d(t, { IZ: () => v, sY: () => f.sY, vF: () => f.vF })
  },
  uTet(e, t, a) {
    var n = a("H5Qk"),
      i = a("bVeK"),
      s = a("HFg1")
    let l = (0, n.YK)({
        page: { id: "space.list.newPage", defaultMessage: "Page" },
        granola_presentation: { id: "space.create.presentation", defaultMessage: "Slides" },
        granola_workbook: { id: "space.create.spreadsheet", defaultMessage: "Sheet" },
        granola_whiteboard: { id: "space.create.canvas", defaultMessage: "Canvas" },
      }),
      r = (0, n.YK)({
        page: { id: "codex.space.page.actions.newPage", defaultMessage: "New page" },
        granola_workbook: { id: "pages.workbook.create.title", defaultMessage: "New sheet" },
        granola_presentation: { id: "pages.presentation.create.title", defaultMessage: "New slides" },
        granola_whiteboard: { id: "pages.board.create.title", defaultMessage: "New canvas" },
      }),
      o = {
        page: { 16: i.oQS, 20: i.hXV },
        granola_workbook: s.Q.spreadsheet,
        granola_presentation: s.Q.presentation,
        granola_whiteboard: s.Q.canvas,
      }
    a.d(t, {}, { _J: l, f0: o, iE: r })
  },
  wyI4(e, t, a) {
    a.r(t)
    var n = a("E8Sp"),
      i = a("SGsN"),
      s = a("svjy"),
      l = a("nlNF"),
      r = a("e1xH"),
      o = a("SEOK"),
      d = a("m2t2"),
      c = a("OoIX"),
      u = a("n8vi")
    a.d(
      t,
      {},
      {
        createAndOpenPage: function (
          e,
          t,
          {
            typingStartedAtMs: a = performance.now(),
            namespace: p,
            content: g,
            parentPageId: h,
            parentFolderId: m,
            fromList: f,
          } = {},
          v,
        ) {
          let y = e.get(r.NE)
          if (null == y || !(0, c.pF)(e, h, void 0, m)) return
          null == f && v?.()
          let x = (0, u.startSpacePageCreation)(e, {
            deferUntilEdited: null == p && null == g,
            ...g,
            waitForTemplateSave: null != g,
            namespace: p,
            parentPageId: h,
            parentFolderId: m,
            typingStartedAtMs: a,
          })
          t?.()
          let b = `/space/${x.pageId}`,
            w = f?.location ?? (null != h ? e.get(l.x2) : null),
            _ = null == f ? w?.state : { spaceSidebarAccountId: null == h ? void 0 : y, spaceSidebarRootPageId: h }
          ;((0, d.J1)(e, x.pageId, {
            to: b,
            navigate: f?.navigate,
            state: {
              ...(null != w && (0, o.$B)(w, y, x.pageId)),
              focusPageTitle: !0,
              spaceSidebarAccountId: _?.spaceSidebarAccountId,
              spaceSidebarRootPageId: _?.spaceSidebarRootPageId,
            },
          }),
            x.completion.catch((t) => {
              ;(t instanceof DOMException && "AbortError" === t.name) ||
                (e.get(r.NE) === y &&
                  (null == f || e.get(n.gM).pathname === b) &&
                  e
                    .get(i.Id)
                    .danger(
                      e
                        .get(s.g)
                        .formatMessage({
                          id: "codex.space.page.createError",
                          defaultMessage: "Could not create page",
                          description: "Toast displayed when creating a shared Page fails",
                        }),
                      { errorAnalytics: { toastId: "codex.space.page.createError" } },
                    ))
            }))
        },
      },
    )
  },
  s4OC(e, t, a) {
    a.r(t)
    var n = a("W0bA"),
      i = a("wyI4")
    a.d(
      t,
      {},
      {
        createAndOpenPage: function (e, t, a) {
          ;(0, i.createAndOpenPage)(e, t, a, n.FM)
        },
      },
    )
  },
  N8b3(e, t, a) {
    a.d(t, { Yn: () => A, TA: () => j, WT: () => P })
    var n = a("fo2r"),
      i = a("PFjh"),
      s = a("E8Sp"),
      l = a("SPnB"),
      r = a("SGsN"),
      o = a("svjy"),
      d = a("mNPx"),
      c = a("e1xH"),
      u = a("Ih0z"),
      p = a("BkKO"),
      g = a("hlkZ"),
      h = a("yGJW"),
      m = a("OWtl"),
      f = a("kK7d"),
      v = a("eShZ"),
      y = a("NRR1"),
      x = a("jGsJ"),
      b = a("OoIX"),
      w = a("meUz"),
      _ = a("HNZf"),
      I = a("D550"),
      k = a("PzpM")
    let S = (0, n.bD)(m.u, (e) => void 0),
      A = (0, n.i1)(m.u, (e, { get: t }) => {
        let a = t(S, e)
        return a?.accountId === t(g.DO) && a?.userId === t(l.chatGptAuthenticatedUserId$) ? a : void 0
      }),
      j = (0, n.un)(m.u, ({ get: e }) =>
        e(k.z$).flatMap((t) => {
          let a = e(A, t.localPageId)
          return a?.response != null && "error" !== a.status
            ? []
            : [
                {
                  id: t.localPageId,
                  name: t.name,
                  title: t.name,
                  backingType: t.backingType,
                  serverSpaceId: t.space?.spaceId,
                  status: a?.status ?? "error",
                },
              ]
        }),
      )
    function P(e, { name: t, createSpace: n, invitations: m = [], appearance: j, resume: M }) {
      let T,
        C,
        E = e.get(g.DO),
        U = e.get(l.chatGptAuthenticatedUserId$),
        O = e.get(l.o8)
      if (null == E) throw Error("space_account_unavailable")
      if (null != M && (M.accountId !== E || M.userId !== U || null == M.space)) throw Error("space_setup_unavailable")
      let N = e.get(l.PO).accountUserId,
        R = M?.localPageId ?? `local-page-${crypto.randomUUID()}`
      null == M &&
        (0, k.Bz)(e, {
          accountId: E,
          userId: U,
          localPageId: R,
          name: t,
          backingType: "drive",
          rootInitialization: "server",
          appearance: j,
          invitations: m.map((e) => ({ ...e, status: "pending" })),
        })
      let D = (0, I.a)((0, i.dj)(e), performance.now(), "space", { surface: "electron", emit: (t) => (0, x.V)(e, t) }),
        q = M?.space,
        z = !1,
        F = new AbortController(),
        L = () => e.get(k.z$).find((e) => e.localPageId === R),
        Y = (a) => {
          let n = { localPageId: R, accountId: E, userId: U, name: t, status: a, response: T, metrics: D, retry: B }
          ;(e.set(S, R, n), null != T && e.set(S, T.id, n))
        },
        B = () => {
          if (null != C) return C
          if (z || F.signal.aborted || null == L())
            return Promise.reject(new DOMException("Space creation cancelled", "AbortError"))
          let i = (0, g.hI)(e, E, U, N, O),
            m = AbortSignal.any([F.signal, i.signal]),
            x = e.watch(({ get: e }) => {
              e(k.z$).some((e) => e.localPageId === R) || F.abort()
            }),
            I = async () => {
              let i
              m.throwIfAborted()
              try {
                let a
                ;(null == q
                  ? ((a = await n(m)), D.creationRequestSucceeded())
                  : (a = await e.get(g.ij).mutateAsync({ requestBody: { name: t }, existingSpace: q, signal: m })),
                  m.throwIfAborted(),
                  (T = a),
                  (q = { spaceId: a.id, rootPageId: a.root_page_id }),
                  D.savedIdentity())
              } catch (a) {
                if (
                  (m.throwIfAborted(),
                  null != q &&
                    a instanceof v.FetchError &&
                    ((404 === a.status && "space_not_found" === a.errorCode) || 410 === a.status) &&
                    (await (async function (e, t) {
                      let a,
                        n = new Set()
                      for (;;) {
                        t.throwIfAborted()
                        let i = await f.CodexRequest.safeGet("/spaces/v2", {
                          parameters: { query: { status: "archived", limit: 50, cursor: a } },
                          signal: t,
                        })
                        if (
                          (t.throwIfAborted(),
                          i.items.some(
                            (t) => t.id === e.spaceId && t.root_page_id === e.rootPageId && null != t.deleted_at,
                          ))
                        )
                          return !0
                        if (null == (a = i.next_cursor ?? void 0) || n.has(a)) return !1
                        n.add(a)
                      }
                    })(q, m)))
                ) {
                  ;(m.throwIfAborted(),
                    x(),
                    D.cancel("creation_unavailable"),
                    (0, g.ud)(e, q.spaceId, E),
                    (0, k.pu)(e, R),
                    e.set(S, R, void 0),
                    e.get(A, q.spaceId)?.localPageId === R && e.set(S, q.spaceId, void 0),
                    e
                      .get(r.Id)
                      .info(
                        e
                          .get(o.g)
                          .formatMessage({
                            id: "space.teamHome.setupUnavailable",
                            defaultMessage: "This space is no longer available",
                            description: "Shown when an unfinished Space can no longer be opened.",
                          }),
                      ))
                  return
                }
                q = (0, g.Kf)(a) ?? q
                let t = L()
                throw (
                  null != q
                    ? (D.savedIdentity(), null != t && (0, k.$q)(e, { ...t, space: q }))
                    : (a instanceof v.FetchError &&
                        a.status >= 400 &&
                        a.status < 500 &&
                        ![408, 499].includes(a.status)) ||
                      (z = !0),
                  D.fail((0, b.XY)(a)),
                  a
                )
              }
              let s = L(),
                d = null != s && !0 !== s.rootInitialized && "server" !== s.rootInitialization
              ;(null != s && (0, k.$q)(e, { ...s, space: q, rootInitialized: !d }),
                (0, g.RN)(e, E, T),
                e.query.setData(g.ZQ, T.id, T),
                d || D.rootInitialized(T.root_page_id),
                await e.when(
                  ({ get: e }) =>
                    m.aborted ||
                    !e(k.z$).some((e) => e.localPageId === R) ||
                    e(g.DO) !== E ||
                    e(l.chatGptAuthenticatedUserId$) !== U ||
                    (void 0 !== N && e(y.jv) !== N) ||
                    e(y.$M) !== O ||
                    !e(c.pagesEnabled$) ||
                    e(p.LM)?.some((e) => e.id === T?.id) === !0,
                ),
                m.throwIfAborted(),
                Y("creating"))
              let h = L()?.appearance,
                I = (0, u.F)(h)
              if (d || null != I) {
                let { completeSpaceRootSetup: t } = await Promise.all([a.e(819813), a.e(856158)]).then(() => a("PluF"))
                m.throwIfAborted()
                let n = await t(e, T, I ?? null, d, m)
                ;(m.throwIfAborted(),
                  (T = {
                    ...(e.query.getData(g.ZQ, T.id) ?? T),
                    symbol: n,
                    can_edit_appearance: null == n && T.can_edit_appearance,
                  }),
                  e.query.setData(g.ZQ, T.id, T),
                  (0, g.RN)(e, E, T))
                let i = L()
                ;(null != i && (0, k.$q)(e, { ...i, rootInitialized: !0 }), d && D.rootInitialized(T.root_page_id))
              }
              try {
                if (void 0 === I && null != h) {
                  if (null != T.symbol || !0 !== T.can_edit_appearance)
                    throw Error("space_legacy_appearance_unavailable")
                  let t = await f.CodexRequest.safePatch("/spaces/v2/{space_id}/appearance", {
                    parameters: { path: { space_id: T.id } },
                    requestBody: h,
                    signal: m,
                  })
                  ;(m.throwIfAborted(),
                    (T = { ...(e.query.getData(g.ZQ, T.id) ?? T), appearance: t }),
                    e.query.setData(g.ZQ, T.id, T),
                    (0, g.RN)(e, E, T))
                }
                let t = L()
                null != t && (0, k.$q)(e, { ...t, appearance: void 0 })
              } catch (e) {
                ;(m.throwIfAborted(), (i = { error: e }))
              }
              let j = L()?.invitations ?? [],
                P = j.filter((e) => "shared" !== e.status)
              if (P.length > 0) {
                let t = await (async function (e, t, a, n, i) {
                  if ((n.throwIfAborted(), 0 === a.length)) return []
                  let s = { type: "space", id: t },
                    r = a.map(({ recipient: e, label: t, secondaryLabel: a, roleId: n }) => ({
                      action: "invite",
                      target: s,
                      recipient: e,
                      roleId: n,
                      invitee: { id: (0, _.hk)(e), label: t, secondaryLabel: a },
                    })),
                    o = new Map(),
                    d = new Set(),
                    c = (e) => {
                      if (n.aborted || d.has(e)) return
                      d.add(e)
                      let t = r.indexOf(e)
                      i?.(t, o.get(e) ?? a[t].recipient)
                    },
                    u = []
                  if (
                    (await e.queryClient
                      .getMutationCache()
                      .build(e.queryClient, {
                        mutationKey: [
                          "space",
                          "save-library-sharing",
                          e.get(l.chatGptAuthenticatedUserId$),
                          e.get(g.DO),
                        ],
                        networkMode: "always",
                        mutationFn: async ({ changes: t }) => {
                          ;(n.throwIfAborted(),
                            await (0, _.X5)(
                              e,
                              t,
                              void 0,
                              void 0,
                              n,
                              (e, t) => o.set(e, t.recipient),
                              (e, t) => {
                                u.push(
                                  t.then(
                                    () => c(e),
                                    () => void 0,
                                  ),
                                )
                              },
                              (e, t) => {
                                ;(o.set(e, t.recipient), c(e))
                              },
                            ))
                        },
                      })
                      .execute({ changes: r }),
                    await (0, w._qC)(Promise.all(u), n),
                    n.throwIfAborted(),
                    d.size < r.length)
                  )
                    try {
                      let t = await (0, _.gv)(e, s, n, !0)
                      ;(n.throwIfAborted(),
                        (0, _.TO)(t) &&
                          r.forEach((e, n) => {
                            let i = o.get(e) ?? a[n].recipient
                            t.shares.some((e) => (0, _.je)(e, i) && e.role_id === a[n].roleId) && c(e)
                          }))
                    } catch {
                      n.throwIfAborted()
                    }
                  return a.map((e, t) => {
                    let a = o.get(r[t]) ?? e.recipient
                    return { ...e, recipient: a, status: d.has(r[t]) ? "shared" : "failed" }
                  })
                })(e, T.id, P, m, (t, a) => {
                  if (m.aborted) return
                  let n = L()
                  if (null != n) {
                    let i = j.indexOf(P[t])
                    ;(0, k.$q)(e, {
                      ...n,
                      invitations: n.invitations.map((e, t) =>
                        t === i ? { ...e, recipient: a, status: "shared" } : e,
                      ),
                    })
                  }
                })
                m.throwIfAborted()
                let a = L()
                if (
                  (null != a && (0, k.$q)(e, { ...a, invitations: [...j.filter((e) => "shared" === e.status), ...t] }),
                  t.some((e) => "failed" === e.status))
                )
                  throw Error("space_creation_invitations_incomplete")
              }
              if (null != i) throw i.error
              ;(x(), (0, k.FT)(e, R), Y("created"))
            }
          return (
            Y("creating"),
            (C = Promise.resolve()
              .then(() =>
                null == navigator.locks
                  ? I()
                  : navigator.locks.request(`space-setup:${JSON.stringify([E, U, R])}`, { signal: m }, I),
              )
              .catch((t) => {
                if (m.aborted)
                  throw (
                    F.abort(),
                    e.set(S, R, void 0),
                    null != T && e.set(S, T.id, void 0),
                    D.cancel(i.signal.aborted ? "account_changed" : "explicit_cancel"),
                    t
                  )
                throw (
                  z ? e.set(S, R, void 0) : Y("error"),
                  (0, b.XY)(t) || (0, d.ZD)(e.get(h.YV), "pages.space.create", t),
                  D.fail(),
                  (() => {
                    let { pathname: t, search: a } = e.get(s.gM)
                    e.get(g.DO) === E &&
                      e.get(l.chatGptAuthenticatedUserId$) === U &&
                      ("/spaces/new" !== t || new URLSearchParams(a).get("creation") !== R) &&
                      e
                        .get(r.Id)
                        .warning(
                          e
                            .get(o.g)
                            .formatMessage({
                              id: "codex.space.sidebar.spaceSetupNeedsAttention",
                              defaultMessage: "Space setup needs attention",
                              description:
                                "Toast displayed when a shared Space setup needs retry or recovery. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.",
                            }),
                        )
                  })(),
                  t
                )
              })
              .finally(() => {
                ;(x(), i.stop(), (C = void 0))
              }))
          )
        }
      return (B().catch(() => {}), R)
    }
  },
  SPCP(e, t, a) {
    a.d(t, { h: () => er })
    var n = a("alUj"),
      i = a("niyd"),
      s = a("fo2r"),
      l = a("OFP1"),
      r = a("RqCy"),
      o = a("PGrW"),
      d = a("meUz"),
      c = a("AApV"),
      u = a("Uokk"),
      p = a("QcW8"),
      g = a("SPnB"),
      h = a("rPIX"),
      m = a("ygO2"),
      f = a("Bbed"),
      v = a("t2L9"),
      y = a("uqiN"),
      x = a("gcWI"),
      b = a("sdM0"),
      w = a("ZYZU"),
      _ = a("rpnz"),
      I = a("OFpX"),
      k = a("l8d7"),
      S = a("OWtl"),
      A = a("tSEg")
    a("G5p6")
    var j = a("OMIV"),
      P = a("eviP"),
      M = a("Rfqs"),
      T = a("JtEZ"),
      C = a("VsZQ"),
      E = a("SZCv"),
      U = a.n(E),
      O = a("KW2R"),
      N = a("OOaz"),
      R = a("hOMU"),
      D = a("pio6"),
      q = a("Kktf"),
      z = a("J3Mi")
    let F = (0, s.i1)(
      S.u,
      (e, { get: t }) => {
        if (null == e) return { hasPendingInput: !1, pendingInputKey: null, isAvailable: !1, isActive: !1 }
        let a = t(D.chatGptConversationQueryById$, e)
        t(O.hn)
        let n = t(q.Jv, e),
          i = t(q.F1, e),
          s = (0, q.QN)(i),
          l = null == n ? a.data : { current_node: t(q.Od, e), mapping: n, conversation_origin: t(q.uh, e) },
          r = (null == l ? [] : (0, R.hd)(l, { isStreaming: s })).flatMap(({ turn: e }) =>
            e.items.flatMap((e) =>
              ("chatgpt-reasoning-group" === e.type ? e.items : [e]).flatMap((e) =>
                "chatgpt-tool-approval" === e.type && e.request?.type !== "preview" ? [e.messageId] : [],
              ),
            ),
          ),
          o = t(z.T4, e),
          d = [...r, ...(null == o ? [] : [o.messageId])],
          c = d.length > 0
        return {
          hasPendingInput: c,
          pendingInputKey: c ? JSON.stringify(d) : null,
          isAvailable: null != l,
          isActive: s,
        }
      },
      { isEqual: U() },
    )
    var L = a("IGL9")
    let Y = (0, s.i1)(
        S.u,
        (e, { get: t }) => {
          let a = t(L.$T, e)
          return {
            status: a.status,
            tasks: a.tasks.map((e) => {
              let a = e.lastRun?.status === "in_progress",
                n = t(F, null == e.conversationId ? null : (0, N.q3)(e.conversationId), {
                  enabled: e.lastRun?.status === "in_progress" || e.needsAttention || "unavailable" === e.status,
                }),
                i = e.needsAttention && !n.isAvailable,
                s = n.hasPendingInput || i,
                l = a || n.isActive
              return { ...e, ...n, requiresInput: s, isRunActive: l || s, isRunning: !s && l }
            }),
          }
        },
        { autoDispose: !0, isEqual: U() },
      ),
      B = (0, s.bD)(
        S.u,
        (e) => [],
        {
          isEqual: U(),
          onMount: (e, t) =>
            t.watch(({ get: a }) => {
              let n
              if (a(L.Wq) !== t.key.identity) return
              let i = a(Y, t.key.pageId)
              if ("unavailable" === i.status) return
              let s = new Set()
              for (let a of (e((e) => {
                let t = new Map(e.map((e) => [e.automationId, e])),
                  a = i.tasks.map((e) => {
                    let a = t.get(e.automationId),
                      i = e.isAvailable ? e.pendingInputKey : (a?.pendingInputKey ?? null)
                    null != i && i !== a?.pendingInputKey && (n = n ?? e)
                    let l = a?.attentionSnapshotKey ?? null,
                      r =
                        null != e.conversationId && null != e.lastPublishedRunAt
                          ? JSON.stringify([e.conversationId, e.lastPublishedRunAt])
                          : null
                    return (
                      "error" !== e.status &&
                        "loading" !== e.status &&
                        (l =
                          e.needsAttention && null != e.conversationId
                            ? JSON.stringify([e.conversationId, e.lastRun?.id, e.lastRun?.updated_at])
                            : null),
                      null != e.conversationId &&
                        ((null != l && l !== a?.attentionSnapshotKey) ||
                          (null != a && null != r && r !== a.publishedRunKey)) &&
                        s.add((0, N.q3)(e.conversationId)),
                      { automationId: e.automationId, pendingInputKey: i, attentionSnapshotKey: l, publishedRunKey: r }
                    )
                  })
                if ("ready" !== i.status) {
                  let t = new Set(a.map((e) => e.automationId))
                  a.push(...e.filter((e) => !t.has(e.automationId)))
                }
                return a
              }),
              n?.conversationId != null &&
                (0, y.gP)(t, t.key.pageId, {
                  kind: "chatgpt",
                  conversationId: (0, N.q3)(n.conversationId),
                  title: n.title,
                }),
              s))
                (0, O.refetchChatGptConversation)(t, a, "explicit_update")
            }),
        },
        { autoDispose: !0 },
      )
    var K = a("UM8J"),
      $ = a("sJSq"),
      G = a("e1xH"),
      V = a("wvfh"),
      W = a("U7BX"),
      H = a("p66p"),
      J = a("hlkZ"),
      Z = a("V3rO"),
      X = a("bIvi")
    function Q(e) {
      let t,
        a,
        n,
        l,
        r,
        o,
        u,
        p,
        g,
        m,
        f,
        v,
        b,
        w,
        I = (0, i.c)(86),
        {
          accountId: k,
          allowLocalBlankPage: S,
          disableSubmit: j,
          documentType: M,
          enabled: T,
          getAdditionalUserContext: E,
          space: U,
          pageId: O,
          namespace: N,
          sourceId: R,
          title: D,
          taskLinks: q,
          savedChat: z,
          preserveSavedChat: F,
        } = e,
        Y = void 0 === q ? K.o : q,
        Q = void 0 !== F && F,
        ee = (0, s.gh)(A.GD),
        et = (0, c.useSyncExternalStore)(Y.subscribe, Y.getSnapshot, K.o.getSnapshot),
        ea = (0, C.A)(),
        en = null != (0, s.Ul)(P.q),
        ei = U?.projectId,
        es = (0, s.Ul)(H.Mr)
      I[0] !== O ? ((t = (0, _.sD)(O)), (I[0] = O), (I[1] = t)) : (t = I[1])
      let el = t,
        er = (0, s.Ul)(el ? V.f : null),
        eo = (0, s._U)(el && void 0 !== S && S ? J.spacePageCreation$ : null, O),
        ed = eo?.status === "error" && !1 === eo.retryable,
        ec =
          T &&
          (!el ||
            eo?.startedAsBlankPage === !0 ||
            (er?.accountId === k && er.pageId === O) ||
            (en && es?.accountId === k && es.pageId === O))
      I[2] !== O || I[3] !== D ? ((a = D?.trim() || O), (I[2] = O), (I[3] = D), (I[4] = a)) : (a = I[4])
      let eu = a
      I[5] !== eu ? ((n = () => eu), (I[5] = eu), (I[6] = n)) : (n = I[6])
      let ep = (0, X.K)(n)
      I[7] !== E ? ((l = (e) => E?.(e)), (I[7] = E), (I[8] = l)) : (l = I[8])
      let eg = (0, X.K)(l),
        eh = (0, c.useRef)(null)
      ;(I[9] === Symbol.for("react.memo_cache_sentinel")
        ? ((r = () => () => {
            ;(eh.current?.(), (eh.current = null))
          }),
          (I[9] = r))
        : (r = I[9]),
        I[10] !== k || I[11] !== ec || I[12] !== O || I[13] !== ee || I[14] !== R
          ? ((o = [k, ec, O, ee, R]), (I[10] = k), (I[11] = ec), (I[12] = O), (I[13] = ee), (I[14] = R), (I[15] = o))
          : (o = I[15]),
        (0, c.useLayoutEffect)(r, o),
        I[16] !== M || I[17] !== ea || I[18] !== N
          ? ("meeting_notes" === N
              ? (u = ea.formatMessage({
                  id: "codex.page.chat.meetingPlaceholder",
                  defaultMessage: "Ask about this meeting\u2026",
                }))
              : "dashboard" === M
                ? (u = ea.formatMessage({
                    id: "codex.page.chat.dashboardPlaceholder",
                    defaultMessage: "Work with this dashboard\u2026",
                  }))
                : null != M &&
                  (u = ea.formatMessage(
                    {
                      id: "codex.page.chat.nativePlaceholder",
                      defaultMessage:
                        "Work with this {documentType, select, granola_whiteboard {canvas} granola_workbook {sheet} granola_presentation {slide} other {doc}}\u2026",
                    },
                    { documentType: M },
                  )),
            (I[16] = M),
            (I[17] = ea),
            (I[18] = N),
            (I[19] = u))
          : (u = I[19]),
        I[20] !== k ||
        I[21] !== ec ||
        I[22] !== u ||
        I[23] !== eo?.startedAsBlankPage ||
        I[24] !== j ||
        I[25] !== M ||
        I[26] !== ep ||
        I[27] !== et ||
        I[28] !== el ||
        I[29] !== ed ||
        I[30] !== N ||
        I[31] !== O ||
        I[32] !== eg ||
        I[33] !== ee ||
        I[34] !== R ||
        I[35] !== U
          ? ((p = () =>
              ec && null != k
                ? ee.watch((e) => {
                    let { get: t } = e,
                      a = {
                        documentType: M,
                        interactionMode: null == M && t(G.LU) ? "foreground" : void 0,
                        pageId: O,
                        pageTitle: ep(),
                        namespace: N,
                        spaceContext: t(J.jU, O),
                        includeReferenceTitles: !1,
                      },
                      n = {
                        accountId: k,
                        composerPlaceholder: u,
                        disableSubmit: j || (el && (eo?.startedAsBlankPage !== !0 || ed)),
                        documentType: M,
                        getAdditionalUserContext: eg,
                        kind: "codex",
                        space: U,
                        linkedTasks: et,
                        pageId: O,
                        pageContextDeveloperInstructions: (0, $.y)(a),
                        localPageContextDeveloperInstructions: (0, $.y)({
                          ...a,
                          artifactExecution: "local-artifact-session",
                        }),
                        captureCompanionPage: (e) => (0, W.qN)({ ...a, pageTitle: ep(), artifactExecution: e }, eg(!1)),
                        captureBlankLocalPageContext:
                          el && eo?.startedAsBlankPage === !0
                            ? (e) => {
                                let t = ep(),
                                  n = eg(!1)
                                return (i) =>
                                  (0, W.JE)({ ...a, pageId: i, pageTitle: t === O ? "" : t, artifactExecution: e }, n)
                              }
                            : void 0,
                        preferredPresentation: "compact",
                        sourceId: R,
                      }
                    eh.current = (0, H.QX)(ee, n)
                  })
                : void ee.set(h.Px, null)),
            (I[20] = k),
            (I[21] = ec),
            (I[22] = u),
            (I[23] = eo?.startedAsBlankPage),
            (I[24] = j),
            (I[25] = M),
            (I[26] = ep),
            (I[27] = et),
            (I[28] = el),
            (I[29] = ed),
            (I[30] = N),
            (I[31] = O),
            (I[32] = eg),
            (I[33] = ee),
            (I[34] = R),
            (I[35] = U),
            (I[36] = p))
          : (p = I[36]))
      let em = eo?.startedAsBlankPage
      ;(I[37] !== k ||
      I[38] !== ec ||
      I[39] !== u ||
      I[40] !== j ||
      I[41] !== M ||
      I[42] !== ep ||
      I[43] !== en ||
      I[44] !== et ||
      I[45] !== el ||
      I[46] !== ed ||
      I[47] !== N ||
      I[48] !== O ||
      I[49] !== eg ||
      I[50] !== ee ||
      I[51] !== R ||
      I[52] !== U ||
      I[53] !== em
        ? ((g = [k, ec, u, em, ed, j, M, eg, U, en, O, N, et, el, ep, ee, R]),
          (I[37] = k),
          (I[38] = ec),
          (I[39] = u),
          (I[40] = j),
          (I[41] = M),
          (I[42] = ep),
          (I[43] = en),
          (I[44] = et),
          (I[45] = el),
          (I[46] = ed),
          (I[47] = N),
          (I[48] = O),
          (I[49] = eg),
          (I[50] = ee),
          (I[51] = R),
          (I[52] = U),
          (I[53] = em),
          (I[54] = g))
        : (g = I[54]),
        (0, c.useLayoutEffect)(p, g),
        I[55] !== k || I[56] !== ec || I[57] !== eu || I[58] !== ee || I[59] !== R
          ? ((m = () => {
              ec && null != k && (0, x.v)(ee, R, eu)
            }),
            (f = [k, ec, eu, ee, R]),
            (I[55] = k),
            (I[56] = ec),
            (I[57] = eu),
            (I[58] = ee),
            (I[59] = R),
            (I[60] = m),
            (I[61] = f))
          : ((m = I[60]), (f = I[61])),
        (0, c.useLayoutEffect)(m, f),
        I[62] !== Q || I[63] !== z
          ? ((v = () => ({ savedChat: z, preserveSavedChat: Q })), (I[62] = Q), (I[63] = z), (I[64] = v))
          : (v = I[64]))
      let ef = (0, c.useEffectEvent)(v)
      return (
        I[65] !== k ||
        I[66] !== ec ||
        I[67] !== M ||
        I[68] !== ef ||
        I[69] !== ep ||
        I[70] !== en ||
        I[71] !== O ||
        I[72] !== ee ||
        I[73] !== R ||
        I[74] !== ei
          ? ((b = () => {
              if (!ec || null == k) {
                en || (0, h.FJ)(ee)
                return
              }
              let e = {
                pageId: O,
                open: () => {
                  if (ee.get(h.rp)?.sourceId !== R) {
                    let { savedChat: e, preserveSavedChat: t } = ef()
                    ;(0, x.cG)(
                      ee,
                      { accountId: k, documentType: M ?? "page", pageId: O, sourceId: R, title: ep() },
                      { spaceId: ei, restoreConversation: void 0 === e, preserveSavedChat: t },
                    )
                    let a = ee.get(h.rp)
                    if (null != e && null != a) {
                      let t = (0, d.JXB)(e.conversation_id)
                      ;((0, h.I5)(ee, R, t, e.host_id),
                        (0, Z.Bb)(ee, { clientThreadId: a.clientThreadId, conversationId: t, hostId: e.host_id }))
                    }
                  }
                },
              }
              ;(ee.set(y.BO, e), ei === O || (en && null == ei) || e.open())
              let t = ee.watch((e) => {
                let { get: t } = e
                ;(t(y.BP, { accountId: k, sourceId: R }), en || t(B, { pageId: O, identity: t(L.Wq) }))
              })
              return () => {
                ;(t(), ee.get(y.BO) === e && ee.set(y.BO, null), ee.get(h.rp)?.sourceId === R && (0, x.HO)(ee, R))
              }
            }),
            (I[65] = k),
            (I[66] = ec),
            (I[67] = M),
            (I[68] = ef),
            (I[69] = ep),
            (I[70] = en),
            (I[71] = O),
            (I[72] = ee),
            (I[73] = R),
            (I[74] = ei),
            (I[75] = b))
          : (b = I[75]),
        I[76] !== k ||
        I[77] !== ec ||
        I[78] !== M ||
        I[79] !== ep ||
        I[80] !== en ||
        I[81] !== O ||
        I[82] !== ee ||
        I[83] !== R ||
        I[84] !== ei
          ? ((w = [k, ec, M, ep, en, ei, O, ee, R]),
            (I[76] = k),
            (I[77] = ec),
            (I[78] = M),
            (I[79] = ep),
            (I[80] = en),
            (I[81] = O),
            (I[82] = ee),
            (I[83] = R),
            (I[84] = ei),
            (I[85] = w))
          : (w = I[85]),
        (0, c.useLayoutEffect)(b, w),
        null
      )
    }
    var ee = a("i9us")
    let et = (0, f._)(async () => (await a.e(444397).then(() => a("cq6E"))).PageWorkCompanionBridge),
      ea = (0, s.i1)(S.u, (e, { get: t }) => (null == e ? null : t(k.wY, e)))
    function en(e) {
      let t,
        a = (0, i.c)(8),
        l = (0, s.gh)(A.GD)
      ;(0, s.Ul)(l.value.persistentWorkspace?.key !== "/space" ? P.q : null)
      let r = (0, s._U)(null, e.pageId)
      if (r?.status === "loading") return null
      if (r?.status === "ready" && r.project) {
        let t,
          i,
          { page_id: s, title: l } = r.project,
          o = l ?? ""
        return (
          a[0] !== s || a[1] !== o ? ((t = { projectId: s, name: o }), (a[0] = s), (a[1] = o), (a[2] = t)) : (t = a[2]),
          a[3] !== e || a[4] !== t
            ? ((i = (0, n.jsx)(Q, { ...e, space: t })), (a[3] = e), (a[4] = t), (a[5] = i))
            : (i = a[5]),
          i
        )
      }
      return (a[6] !== e ? ((t = (0, n.jsx)(ei, { ...e }, e.sourceId)), (a[6] = e), (a[7] = t)) : (t = a[7]), t)
    }
    function ei(e) {
      let t,
        a,
        l,
        f,
        S,
        P,
        C = (0, i.c)(40),
        { allowLocalBlankPage: E, ...U } = e,
        O = (0, s.gh)(A.GD),
        [N, R] = (0, c.useState)(),
        D = (0, s._U)(T.Dh, { accountId: U.accountId, pageId: U.pageId }),
        q = (0, s.Ul)(g.chatGptAuthenticatedUserId$),
        z =
          (0, s._U)(j.JW, "4051670049") &&
          (null == O.value.persistentWorkspace || "/space" === O.value.persistentWorkspace.key) &&
          null != q &&
          U.enabled &&
          null != U.accountId &&
          null == U.documentType &&
          !(0, _.sD)(U.pageId),
        F = (0, s._U)(z ? I.zJ : null, U.pageId),
        L = (0, s._U)(w.vF, U.pageId)
      C[0] !== U.accountId || C[1] !== U.pageId || C[2] !== U.sourceId || C[3] !== q
        ? ((t = { userId: q, accountId: U.accountId, pageId: U.pageId, sourceId: U.sourceId }),
          (C[0] = U.accountId),
          (C[1] = U.pageId),
          (C[2] = U.sourceId),
          (C[3] = q),
          (C[4] = t))
        : (t = C[4])
      let Y = (0, s._U)(!!z && I.wN, t),
        [B, K] = (0, c.useState)(),
        $ = z && !Y && F?.data == null,
        G = null == B && U.enabled && null != U.accountId && !$,
        V = (0, o.No)((0, r.yv)(G ? M.LX : null)),
        W = (0, o.No)((0, r.WT)(V ? M.F3 : null, U.pageId))
      G && "loading" !== W && K("owner" === W && !O.get(p.eN))
      let H = Y || B ? void 0 : F?.data?.chat,
        J = (0, s.Ul)(h.rp),
        Z = J?.accountId === U.accountId && J?.pageId === U.pageId && J?.sourceId === U.sourceId
      C[5] !== Z || C[6] !== U.accountId || C[7] !== H || C[8] !== z
        ? ((a =
            z && H?.kind === "codex" && "local" === H.host_id && !Z && null != U.accountId
              ? { accountId: U.accountId, conversationId: (0, d.JXB)(H.conversation_id), preferSavedLocal: !0 }
              : null),
          (C[5] = Z),
          (C[6] = U.accountId),
          (C[7] = H),
          (C[8] = z),
          (C[9] = a))
        : (a = C[9])
      let X = a,
        en = (0, s._U)(ea, X),
        ei = en?.isEnabled && en.isSuccess && !en.isFetching ? en.data : void 0
      if (
        (C[10] !== U.accountId || C[11] !== U.pageId || C[12] !== H || C[13] !== O || C[14] !== ei
          ? ((l = () => {
              H?.kind === "codex" &&
                "local" === H.host_id &&
                null != ei &&
                "local" !== ei &&
                null != U.accountId &&
                (0, b.x)(O, JSON.stringify([U.accountId, U.pageId]), (0, d.JXB)(H.conversation_id), "page", ei)
            }),
            (f = [U.accountId, U.pageId, H, O, ei]),
            (C[10] = U.accountId),
            (C[11] = U.pageId),
            (C[12] = H),
            (C[13] = O),
            (C[14] = ei),
            (C[15] = l),
            (C[16] = f))
          : ((l = C[15]), (f = C[16])),
        (0, c.useEffect)(l, f),
        en?.isEnabled && en.isError)
      ) {
        let e
        return (
          C[17] !== X ||
          C[18] !== en?.isError ||
          C[19] !== U.pageId ||
          C[20] !== U.sourceId ||
          C[21] !== U.title ||
          C[22] !== O ||
          C[23] !== R
            ? ((e = (0, n.jsx)(v.$, {
                isMinimized: !1,
                onMinimizedChange: el,
                presentation: "compact",
                renderTranscript: es,
                showHeader: !1,
                title: "",
                renderComposer: () =>
                  (0, n.jsxs)("div", {
                    className: "flex items-center gap-2 p-3",
                    role: "alert",
                    children: [
                      (0, n.jsx)(u.A, {
                        id: "page.chat.loadFailed",
                        defaultMessage: "Could not load this Page\u2019s chat",
                      }),
                      (0, n.jsx)(m.$, {
                        color: "ghost",
                        size: "actionSm",
                        onClick: () => {
                          null != X && O.query.invalidate(k.wY, X)
                        },
                        children: (0, n.jsx)(u.A, { id: "page.chat.retry", defaultMessage: "Retry" }),
                      }),
                      null != X &&
                        en?.isError &&
                        (0, n.jsx)(m.$, {
                          color: "ghost",
                          size: "actionSm",
                          onClick: () => {
                            let e = { accountId: X.accountId, pageId: U.pageId, documentType: "page" }
                            ;((0, x.jP)(O, e),
                              (0, x.cG)(
                                O,
                                { ...e, sourceId: U.sourceId, title: U.title ?? U.pageId },
                                { restoreConversation: !1 },
                              ),
                              R(O.get(h.rp)?.clientThreadId),
                              (0, y.gP)(O, U.pageId, null))
                          },
                          children: (0, n.jsx)(u.A, { id: "page.chat.startFresh", defaultMessage: "New chat" }),
                        }),
                    ],
                  }),
              })),
              (C[17] = X),
              (C[18] = en?.isError),
              (C[19] = U.pageId),
              (C[20] = U.sourceId),
              (C[21] = U.title),
              (C[22] = O),
              (C[23] = R),
              (C[24] = e))
            : (e = C[24]),
          e
        )
      }
      if ($ || "loading" === W || (en?.isEnabled && (en.isPending || en.isFetching))) {
        let e
        return (
          C[25] !== U.pageId
            ? ((e = (0, n.jsx)(ee.O, { pageId: U.pageId })), (C[25] = U.pageId), (C[26] = e))
            : (e = C[26]),
          e
        )
      }
      if (
        (L?.draftSession != null && "complete" !== L.phase) ||
        H?.kind === "chatgpt" ||
        (H?.kind !== "codex" && D && !(Z && null != N && J?.clientThreadId === N))
      ) {
        let e,
          t = H?.kind === "chatgpt" ? H.conversation_origin : void 0
        return (
          C[27] !== E || C[28] !== U || C[29] !== B || C[30] !== t
            ? ((e = (0, n.jsx)(et, { ...U, allowLocalBlankPage: E, startFresh: B, conversationOrigin: t })),
              (C[27] = E),
              (C[28] = U),
              (C[29] = B),
              (C[30] = t),
              (C[31] = e))
            : (e = C[31]),
          e
        )
      }
      C[32] !== H || C[33] !== ei
        ? ((S = H?.kind === "codex" ? { ...H, host_id: ei ?? H.host_id } : null),
          (C[32] = H),
          (C[33] = ei),
          (C[34] = S))
        : (S = C[34])
      let er = S,
        eo = z || B ? er : void 0
      return (
        C[35] !== E || C[36] !== Y || C[37] !== U || C[38] !== eo
          ? ((P = (0, n.jsx)(Q, { ...U, allowLocalBlankPage: E, savedChat: eo, preserveSavedChat: Y })),
            (C[35] = E),
            (C[36] = Y),
            (C[37] = U),
            (C[38] = eo),
            (C[39] = P))
          : (P = C[39]),
        P
      )
    }
    function es() {
      return null
    }
    function el() {}
    function er(e) {
      let t,
        a = (0, i.c)(3),
        r = (0, s.Ul)(l.ph)
      return (
        a[0] !== r || a[1] !== e
          ? ((t = r
              ? (0, n.jsx)(en, { ...e, allowLocalBlankPage: null == e.documentType && null == e.namespace })
              : null),
            (a[0] = r),
            (a[1] = e),
            (a[2] = t))
          : (t = a[2]),
        t
      )
    }
  },
  UgXE(e, t, a) {
    a.d(t, { x: () => y })
    var n = a("alUj"),
      i = a("niyd"),
      s = a("fo2r"),
      l = a("AApV"),
      r = a("dJBt"),
      o = a("EBkQ")
    function d(e) {
      let t,
        a,
        l = (0, i.c)(8),
        { pageId: d, access: c, isCurrent: u } = e,
        p = (0, s._U)(o.J, d)
      if (null == p || (!c?.editable && !c?.readOnly)) return null
      let g = String(c.readOnly)
      return (
        l[0] !== c.readOnly || l[1] !== p || l[2] !== u
          ? ((t = () => {
              u?.() !== !1 && p.finish(c.readOnly ? "read_only" : "editable")
            }),
            (l[0] = c.readOnly),
            (l[1] = p),
            (l[2] = u),
            (l[3] = t))
          : (t = l[3]),
        l[4] !== p || l[5] !== g || l[6] !== t
          ? ((a = (0, n.jsx)(r.X, { paintIdentity: p, requireVisibleAtPaint: !0, onPaint: t }, g)),
            (l[4] = p),
            (l[5] = g),
            (l[6] = t),
            (l[7] = a))
          : (a = l[7]),
        a
      )
    }
    var c = a("YCKz"),
      u = a("ua1X"),
      p = a("dTlo"),
      g = a("TGoC"),
      h = a("ajm9"),
      m = a("uFKw"),
      f = a("Wj4L"),
      v = a("ia0X")
    function y(e) {
      let t,
        a,
        o,
        d,
        p = (0, i.c)(13),
        h = (0, s._U)(u.Ve, e.pageId),
        m = (0, s._U)(c.hM, (0, l.useContext)(c.HE))
      return (
        p[0] !== h || p[1] !== e || p[2] !== m
          ? ((t =
              m &&
              null != h &&
              (null == h.panelTabId || e.panelTabId === h.panelTabId) &&
              (e.documentType ?? "page") === "page" &&
              !1 !== e.contentReady &&
              (0, n.jsx)(
                r.X,
                {
                  paintIdentity: h,
                  requireVisibleAtPaint: !0,
                  onPaint: () => {
                    m &&
                      e.isCurrent?.() !== !1 &&
                      (h.milestone("visible"), e.uiReady?.() && (h.milestone("interactive"), h.finish("ready")))
                  },
                },
                String(null != e.uiReady),
              )),
            (p[0] = h),
            (p[1] = e),
            (p[2] = m),
            (p[3] = t))
          : (t = p[3]),
        p[4] !== e.loadAncestry || p[5] !== e.pageId
          ? ((a = null != e.pageId && !1 !== e.loadAncestry && (0, n.jsx)(g.J, { pageId: e.pageId })),
            (p[4] = e.loadAncestry),
            (p[5] = e.pageId),
            (p[6] = a))
          : (a = p[6]),
        p[7] !== e
          ? ((o = null == e.panelTabId ? (0, n.jsx)(x, { ...e }) : (0, n.jsx)(w, { ...e, panelTabId: e.panelTabId })),
            (p[7] = e),
            (p[8] = o))
          : (o = p[8]),
        p[9] !== t || p[10] !== a || p[11] !== o
          ? ((d = (0, n.jsxs)(n.Fragment, { children: [t, a, o] })), (p[9] = t), (p[10] = a), (p[11] = o), (p[12] = d))
          : (d = p[12]),
        d
      )
    }
    function x(e) {
      let t,
        a,
        o,
        u,
        g,
        m,
        y,
        x,
        w,
        _,
        I,
        k,
        S,
        A = (0, i.c)(80),
        {
          pageId: j,
          documentType: P,
          isSpaceOverview: M,
          isCurrent: T,
          onPaint: C,
          panelLoadMetrics: E,
          editorVisit: U,
          renderer: O,
          backgroundSuspensions: N,
          fullEditor: R,
          hasPreview: D,
          synchronized: q,
          syncCompleteAtPaint: z,
          previewSource: F,
          contentRevision: L,
          nativeOpen: Y,
          uiReady: B,
          contentReady: K,
          browserOnly: $,
        } = e,
        G = void 0 === P ? "page" : P,
        V = void 0 !== $ && $,
        W = (0, s.gh)(h.U0),
        H = (0, s._U)(c.hM, (0, l.useContext)(c.HE)) && (void 0 === K || K),
        J = (0, l.useRef)(null),
        Z = (0, l.useRef)(null),
        X = (0, l.useRef)(null),
        Q = (0, l.useRef)(0)
      A[0] !== W ? ((t = (0, h.FB)(W)), (A[0] = W), (A[1] = t)) : (t = A[1])
      let ee = t,
        et = (0, s.Ul)(null == E && null == W.value.tabId ? p.h : null),
        ea = et?.debug.snapshot.pageId === j ? et : null,
        en = ee?.snapshot.pageId === j ? ee : ea?.debug,
        ei = E ?? ea?.metrics,
        es = (0, s.Ul)(null == E && null == W.value.tabId ? v.N2 : null),
        el = E?.browserFirstContent ?? ea?.browserFirstContent,
        er = !H
      A[2] !== el || A[3] !== er ? ((a = { owner: el, needed: er }), (A[2] = el), (A[3] = er), (A[4] = a)) : (a = A[4])
      let [eo, ed] = (0, l.useState)(a)
      if (
        ((eo.owner === el && (H || eo.needed)) || ed({ owner: el, needed: !H }), null == en && null == E && null == C)
      )
        return null
      ;(V || en?.renderStarted(),
        A[5] !== G || A[6] !== ea || A[7] !== Y?.contentSource || A[8] !== F
          ? ((o = () =>
              "page" !== G
                ? (Y?.contentSource ?? "realtime")
                : (ea?.contentPaintSource(F) ?? ("cache" === F ? "local_cache" : (F ?? "unknown")))),
            (A[5] = G),
            (A[6] = ea),
            (A[7] = Y?.contentSource),
            (A[8] = F),
            (A[9] = o))
          : (o = A[9]))
      let ec = o
      A[10] !== el || A[11] !== M
        ? ((u = (e, t) => {
            var a, n
            let i, s, l, r
            return el?.contentVisible({
              origin: "editor",
              isSpaceOverview: M,
              ...((a = e),
              (n = t),
              (i = a?.contentVersion != null && a.contentVersion === n?.contentVersion),
              (s = a?.cdnVersion != null && a.cdnVersion === n?.cdnVersion),
              (l = a?.syncIdentity != null && a.syncIdentity === n?.syncIdentity),
              (r = a?.explicitPreview === !0 && n?.explicitPreview === !0),
              {
                paintKind: i ? (b(a?.paintKind, n?.paintKind) ?? "unknown") : "unknown",
                contentSource: i && (l || r) ? (b(a?.contentSource, n?.contentSource) ?? "unknown") : "unknown",
                syncComplete: l ? b(a?.syncComplete, n?.syncComplete) : void 0,
                cdnStatus: s ? (b(a?.cdnStatus, n?.cdnStatus) ?? "unknown") : "unknown",
              }),
            })
          }),
          (A[10] = el),
          (A[11] = M),
          (A[12] = u))
        : (u = A[12])
      let eu = u
      A[13] !== ec || A[14] !== el || A[15] !== R || A[16] !== D || A[17] !== F || A[18] !== z
        ? ((g = () => {
            if (null == el) return null
            try {
              let e = z?.(),
                t = (D ?? (!R && null != F)) ? "client_preview" : "editor"
              return {
                cdnStatus: el.checkpointStatus(),
                cdnVersion: el.checkpointStatusVersion(),
                contentVersion: Q.current,
                paintKind: t,
                contentSource: ec(),
                syncComplete: e?.complete,
                syncIdentity: e?.identity,
                explicitPreview: "client_preview" === t && null != F,
              }
            } catch {
              return null
            }
          }),
          (A[13] = ec),
          (A[14] = el),
          (A[15] = R),
          (A[16] = D),
          (A[17] = F),
          (A[18] = z),
          (A[19] = g))
        : (g = A[19])
      let ep = g,
        eg = `${ea?.attributes.navigationId ?? E?.id ?? en?.snapshot.id}:${R}:${F}:${q ? "synchronized" : L}:${Y?.editable}:${Y?.readOnly}:${null != B}`
      ;(A[20] !== V ||
      A[21] !== ec ||
      A[22] !== en ||
      A[23] !== G ||
      A[24] !== H ||
      A[25] !== R ||
      A[26] !== T ||
      A[27] !== M ||
      A[28] !== ea ||
      A[29] !== Y ||
      A[30] !== eu ||
      A[31] !== C ||
      A[32] !== E ||
      A[33] !== F ||
      A[34] !== q ||
      A[35] !== ee ||
      A[36] !== B
        ? ((m = () => {
            ;((Q.current = Q.current + 1),
              (Z.current = null),
              ea?.observeDocumentType(G),
              E?.observeDocumentType(G),
              !V &&
                null != ee &&
                en?.contentPaintSource(null) === "unknown" &&
                (en.documentReady(F ?? "session"), q && en.point("initial_sync", void 0, "reused")),
              V || en?.renderCommitted())
            let e = ec(),
              t = en?.contentPaintSource(F)
            J.current = (a, n) => {
              T?.() === !1 ||
                (C?.(),
                H && a && eu(Z.current, n),
                V ||
                  (B?.() && (E?.uiReady(), ea?.uiReady()),
                  null != ee &&
                    null != t &&
                    (ee.rendered(t), Y?.readOnly ? ee.setEditableStatus("read_only") : Y?.editable && ee.editable()),
                  null != E
                    ? (R && E.finish("readable"),
                      E.finish("first_visible", void 0, "none", e, M),
                      q && E.finish("synchronized_visible", void 0, "none", e),
                      null != Y && E.nativePaint(Y))
                    : ("page" !== G && R && ea?.paintOpportunity(),
                      ea?.contentPaintOpportunity(q, e, M),
                      null != Y && ea?.nativePaint(Y))))
            }
          }),
          (A[20] = V),
          (A[21] = ec),
          (A[22] = en),
          (A[23] = G),
          (A[24] = H),
          (A[25] = R),
          (A[26] = T),
          (A[27] = M),
          (A[28] = ea),
          (A[29] = Y),
          (A[30] = eu),
          (A[31] = C),
          (A[32] = E),
          (A[33] = F),
          (A[34] = q),
          (A[35] = ee),
          (A[36] = B),
          (A[37] = m))
        : (m = A[37]),
        A[38] !== ep || A[39] !== el
          ? ((y =
              null == el
                ? void 0
                : () => {
                    Z.current = ep()
                  }),
            (A[38] = ep),
            (A[39] = el),
            (A[40] = y))
          : (y = A[40]),
        A[41] !== ep || A[42] !== H
          ? ((x = () => J.current?.(H, ep())), (A[41] = ep), (A[42] = H), (A[43] = x))
          : (x = A[43]),
        A[44] !== eg || A[45] !== m || A[46] !== y || A[47] !== x
          ? ((w = (0, n.jsx)(r.X, { requireVisibleAtPaint: !0, onCommit: m, onFirstFrame: y, onPaint: x }, eg)),
            (A[44] = eg),
            (A[45] = m),
            (A[46] = y),
            (A[47] = x),
            (A[48] = w))
          : (w = A[48]))
      let eh = w
      return (
        A[49] !== G || A[50] !== H || A[51] !== R || A[52] !== T || A[53] !== Y || A[54] !== j
          ? ((_ =
              H && R && null != j && "granola_workbook" === G && (0, n.jsx)(d, { pageId: j, isCurrent: T, access: Y })),
            (A[49] = G),
            (A[50] = H),
            (A[51] = R),
            (A[52] = T),
            (A[53] = Y),
            (A[54] = j),
            (A[55] = _))
          : (_ = A[55]),
        A[56] !== N ||
        A[57] !== G ||
        A[58] !== ei ||
        A[59] !== U ||
        A[60] !== H ||
        A[61] !== T ||
        A[62] !== j ||
        A[63] !== E ||
        A[64] !== O ||
        A[65] !== es ||
        A[66] !== W
          ? ((I =
              H &&
              null != ei &&
              null != O &&
              (null != E || es) &&
              (0, n.jsx)(
                r.X,
                {
                  paintIdentity: O.paintIdentity ?? O.token,
                  requireVisibleAtPaint: !0,
                  onPaint: () => {
                    if (T?.() !== !1 && O.isCurrent()) {
                      if (null == E) {
                        let e = (0, f.th)({ document_type: G })
                        if (null == j || "unsupported" === e || (0, v.qo)(W, j, e) !== ei) return
                      }
                      ei.editorPainted(O.token, G, N)
                    }
                  },
                },
                `${ei.id}:${U}`,
              )),
            (A[56] = N),
            (A[57] = G),
            (A[58] = ei),
            (A[59] = U),
            (A[60] = H),
            (A[61] = T),
            (A[62] = j),
            (A[63] = E),
            (A[64] = O),
            (A[65] = es),
            (A[66] = W),
            (A[67] = I))
          : (I = A[67]),
        A[68] !== ep || A[69] !== H || A[70] !== el || A[71] !== T || A[72] !== eu || A[73] !== eo.needed
          ? ((k =
              eo.needed &&
              H &&
              el?.isRecording() &&
              (0, n.jsx)(r.X, {
                requireVisibleAtPaint: !0,
                onFirstFrame: () => {
                  X.current = ep()
                },
                onPaint: () => {
                  T?.() !== !1 && eu(X.current, ep())
                },
              })),
            (A[68] = ep),
            (A[69] = H),
            (A[70] = el),
            (A[71] = T),
            (A[72] = eu),
            (A[73] = eo.needed),
            (A[74] = k))
          : (k = A[74]),
        A[75] !== eh || A[76] !== _ || A[77] !== I || A[78] !== k
          ? ((S = (0, n.jsxs)(n.Fragment, { children: [eh, _, I, k] })),
            (A[75] = eh),
            (A[76] = _),
            (A[77] = I),
            (A[78] = k),
            (A[79] = S))
          : (S = A[79]),
        S
      )
    }
    function b(e, t) {
      return e === t ? e : void 0
    }
    function w(e) {
      let t,
        a,
        l,
        r,
        o = (0, i.c)(10)
      o[0] !== e ? (({ panelTabId: t, ...a } = e), (o[0] = e), (o[1] = t), (o[2] = a)) : ((t = o[1]), (a = o[2]))
      let d = (0, s.uO)(m.F, t),
        c = (0, s.Ul)(d.activation$),
        u = (0, s.Ul)(d.editorVisit$)
      o[3] !== c || o[4] !== d ? ((l = d.getLoad(c)), (o[3] = c), (o[4] = d), (o[5] = l)) : (l = o[5])
      let p = l
      return (
        o[6] !== u || o[7] !== p || o[8] !== a
          ? ((r =
              null == p && null == a.onPaint
                ? null
                : (0, n.jsx)(x, { ...a, pageId: null == p ? null : a.pageId, panelLoadMetrics: p, editorVisit: u })),
            (o[6] = u),
            (o[7] = p),
            (o[8] = a),
            (o[9] = r))
          : (r = o[9]),
        r
      )
    }
  },
  cwbj(e, t, a) {
    var n = a("niyd"),
      i = a("AApV")
    a.d(
      t,
      {},
      {
        J: function (e) {
          let t,
            a,
            s = (0, n.c)(6),
            { host: l, pageId: r, status: o, documentType: d } = e
          return (
            s[0] !== d || s[1] !== l || s[2] !== r || s[3] !== o
              ? ((t = () => l?.observeStatus(r, o, d)),
                (a = [l, r, o, d]),
                (s[0] = d),
                (s[1] = l),
                (s[2] = r),
                (s[3] = o),
                (s[4] = t),
                (s[5] = a))
              : ((t = s[4]), (a = s[5])),
            (0, i.useLayoutEffect)(t, a),
            null
          )
        },
      },
    )
  },
  zoJM(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      s = a("fo2r"),
      l = a("AApV"),
      r = a("e1xH"),
      o = a("Um9I"),
      d = a("oPCO"),
      c = a("IyCk"),
      u = a("hlkZ"),
      p = a("OWtl")
    let g = (0, s.i1)(p.u, (e, { get: t }) => {
      if (!t(r.pagesEnabled$) || t(r.ZR, e)) return null
      let a = t(o.G2, e)
      if (!a?.can_read || !a.presentation.collaboration) return null
      if (!a.can_share) return "presence"
      let { space: n, isDriveBacked: i } = t(u.jU, e)
      if (n?.root_page_id === e || null == i) return "presence"
      if (i) {
        let a = t(u.m4, e)
        if (!(0, d.U)(a)) return "presence"
        if (a?.parent != null) return "shares"
      }
      return void 0 !== n ? "shares" : "presence"
    })
    a.d(
      t,
      {},
      {
        s: function (e) {
          let t,
            a,
            r,
            o = (0, i.c)(9),
            { pageId: d, session: u, onChange: p } = e,
            h = (0, s._U)(g, d),
            m = null != h
          return (
            o[0] !== m || o[1] !== p
              ? ((t = () => {
                  if (m) return () => p([])
                }),
                (a = [m, p]),
                (o[0] = m),
                (o[1] = p),
                (o[2] = t),
                (o[3] = a))
              : ((t = o[2]), (a = o[3])),
            (0, l.useLayoutEffect)(t, a),
            o[4] !== h || o[5] !== p || o[6] !== d || o[7] !== u
              ? ((r =
                  null == h ? null : (0, n.jsx)(c.Z, { pageId: d, session: u, canShare: "shares" === h, onChange: p })),
                (o[4] = h),
                (o[5] = p),
                (o[6] = d),
                (o[7] = u),
                (o[8] = r))
              : (r = o[8]),
            r
          )
        },
      },
    )
  },
  ia0X(e, t, a) {
    var n = a("fo2r"),
      i = a("To5n"),
      s = a("nlNF"),
      l = a("NRR1"),
      r = a("Y7UD"),
      o = a("dTlo"),
      d = a("ajm9"),
      c = a("hlkZ")
    let u = (0, n.vP)(d.U0, !1)
    function p(e, t, a) {
      if (null != e.value.tabId || null == e.value.accountId || e.value.accountId !== e.get(l.DO)) return
      let n = e.get(c.TF, t)
      if (e.get(c.TF, e.value.pageId) === n)
        return (0, r.d)(e, {
          pageId: n,
          rootId: e.value.shellRootId,
          instanceId: (0, i.B6)("/space/:pageId/:instanceId", e.value.pathname)?.params.instanceId,
          documentType: a,
        })
    }
    a.d(
      t,
      {},
      {
        N2: u,
        qQ: p,
        qo: function (e, t, a) {
          if (null != e.value.tabId || !(0, s.Hj)(e)) return void e.set(u, !1)
          e.get(o.h)
          let n = o.W.getDebugLoad(e.get(c.TF, t))
          if (null == n || (null != n.debug.snapshot.accountId && n.debug.snapshot.accountId !== e.value.accountId))
            return void e.set(u, !1)
          let i = p(e, t, a)
          return null == i
            ? void e.set(u, !1)
            : (n.metrics.observeEditorHistory(i), n.metrics.observesEditorHistory(i))
              ? (e.set(u, !0), n.metrics)
              : void e.set(u, !1)
        },
      },
    )
  },
  sJSq(e, t, a) {
    var n = a("QZK5"),
      i = a("G4E3"),
      s = a("rS3J"),
      l = a("hiu4")
    function r(e, t) {
      return (0, s.xR)(
        (t?.trim() || e).replace(/[\r\n]+/gu, " ").replaceAll("](", "] ("),
        (0, i.$j)({ kind: "page", id: e }),
      ).trim()
    }
    a.d(
      t,
      {},
      {
        y: function (e) {
          let { pageId: t, pageTitle: a, includeReferenceTitles: i = !0 } = e
          return (0, n.lf)(e, {
            page: r(t, i ? a : void 0),
            sources: (0, l.yJ)(e).map((e) => r(e.page_id, i ? e.title : void 0)),
          })
        },
      },
    )
  },
  zkqh(e, t, a) {
    ;(a("alUj"),
      a.d(
        t,
        {},
        {
          i: function (e) {
            return null
          },
        },
      ))
  },
  BSuj(e, t, a) {
    a.d(t, { g: () => j, k: () => P })
    var n = a("alUj"),
      i = a("niyd"),
      s = a("wTzC"),
      l = a("JyQW"),
      r = a("p75t"),
      o = a("d7Mj"),
      d = a("Jdzb"),
      c = a("JAD6"),
      u = a("xvF4")
    let p = (0, u.a)({
        name: "cloud-slash-light-16",
        canvas: {
          width: 16,
          height: 16,
          viewBox: "0 0 16 16",
          frame: { x: 0, y: 0, width: 16, height: 16 },
          inkBounds: { x: 0.808105, y: 1.474609, width: 14.383789, height: 13.049805 },
          visualBounds: { x: 0.808105, y: 1.474609, width: 14.383789, height: 13.049805 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 0.808105, y: 1.474609, width: 14.383789, height: 13.049805 },
          center: { x: 8, y: 7.999512 },
          insets: { top: 1.474609, right: 0.808106, bottom: 1.475586, left: 0.808105 },
          anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 7.999512 }, foreground: { x: 8, y: 7.999512 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M1.625 1.625c0.2125-0.2 0.5375-0.2 0.75 0l9.9875 10c0.0125 0 0.0125 0 0.0125 0.0125l2 1.9875c0.2 0.2125 0.2 0.5375 0 0.75-0.2125 0.2-0.5375 0.2-0.75 0l-1.8375-1.85h-7.125c-2.125 0-3.85-1.725-3.85-3.8625 0-1.9375 1.425-3.5375 3.3-3.8125l-2.4875-2.475c-0.2-0.2125-0.2-0.5375 0-0.75zM4.9875 5.7875l-0.7 0.1h0c-1.375 0.175-2.425 1.3625-2.425 2.775 0 1.55 1.25 2.8125 2.8 2.8125h6.075l-5.7125-5.7c-0.0125 0-0.025 0-0.0375 0.0125z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M8 2.1375c2.3375 0 4.25 1.775 4.5 4.0375 1.525 0.25 2.6875 1.5625 2.6875 3.1625 0 0.6875-0.2125 1.3375-0.6 1.8625-0.1625 0.2375-0.5 0.2875-0.725 0.1125-0.2375-0.1625-0.2875-0.4875-0.125-0.725 0.25-0.35 0.4-0.7875 0.4-1.25 0-1.1375-0.8875-2.075-2-2.1375-0.3625-0.025-0.65-0.3125-0.6625-0.675-0.075-1.85-1.6-3.3375-3.475-3.3375-0.4875 0-0.95 0.1-1.375 0.2875-0.2625 0.1125-0.575-0.0125-0.6875-0.275-0.1125-0.2625 0.0125-0.575 0.275-0.6875 0.55-0.2375 1.15-0.375 1.7875-0.375z" fill="currentColor"/>',
        ],
      }),
      g = (0, u.a)({
        name: "cloud-slash-light-20",
        canvas: {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          frame: { x: 0, y: 0, width: 20, height: 20 },
          inkBounds: { x: 1.001465, y: 1.833984, width: 17.99707, height: 16.331055 },
          visualBounds: { x: 1.001465, y: 1.833984, width: 17.99707, height: 16.331055 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 1.001465, y: 1.833984, width: 17.99707, height: 16.331055 },
          center: { x: 10, y: 9.999512 },
          insets: { top: 1.833984, right: 1.001465, bottom: 1.834961, left: 1.001465 },
          anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 9.999512 }, foreground: { x: 10, y: 9.999512 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M2.03125 2.03125c0.25-0.26562 0.67188-0.26562 0.9375 0l15 15c0.26563 0.25 0.26563 0.67188 0 0.9375-0.26562 0.26563-0.6875 0.26563-0.9375 0l-2.3125-2.29687h-8.89062c-2.65625 0-4.82813-2.17188-4.82813-4.84375 0-2.42188 1.78125-4.42188 4.10938-4.76563l-3.07813-3.09375c-0.26562-0.26562-0.26562-0.6875 0-0.9375zM6.23438 7.23438l-0.85938 0.125-0.01562 0c-1.70313 0.23437-3.03125 1.70312-3.03125 3.46875 0 1.9375 1.57812 3.5 3.5 3.5h7.5625l-7.10938-7.10938c-0.01562 0-0.03125 0.01563-0.04687 0.01563z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M10 2.67188c2.92188 0 5.32813 2.20312 5.625 5.04687 1.92188 0.29688 3.375 1.95313 3.375 3.95313 0 0.85937-0.28125 1.67187-0.75 2.32812-0.21875 0.29688-0.64062 0.35938-0.9375 0.15625-0.29687-0.21875-0.35937-0.64062-0.14062-0.9375 0.3125-0.4375 0.5-0.96875 0.5-1.54687 0-1.42188-1.10938-2.57813-2.5-2.67188-0.45313-0.03125-0.82813-0.39062-0.84375-0.84375-0.09375-2.3125-2-4.15625-4.32813-4.15625-0.60937 0-1.1875 0.125-1.70312 0.34375-0.34375 0.15625-0.73438 0-0.875-0.34375-0.15625-0.34375 0-0.73437 0.34375-0.875 0.6875-0.29687 1.4375-0.45312 2.23437-0.45312z" fill="currentColor"/>',
        ],
      })
    var h = a("YgmD"),
      m = a("e2eO"),
      f = a("on57"),
      v = a("fo2r"),
      y = a("AApV"),
      x = a("Uokk"),
      b = a("H5Qk"),
      w = a("bVeK"),
      _ = a("UxN3"),
      I = a("NraH"),
      k = a("OWtl")
    let S = (0, v.A4)(
        k.u,
        (e) => null,
        (e, { set: t }) => {
          let a,
            n = e.getEngineSaveStatus()
          t("saved" === n ? null : n)
          let i = e.subscribe(() => {
            let i = e.getEngineSaveStatus()
            i !== n &&
              (clearTimeout(a),
              t("saved" === i && null == n ? null : i),
              "saved" === i && null != n && (a = setTimeout(() => t(null), 1e3)),
              (n = i))
          })
          return () => {
            ;(i(), clearTimeout(a))
          }
        },
        { key: (e) => e, autoDispose: !0 },
      ),
      A = {
        offline: { assets: { 16: p, 20: g } },
        "offline-unavailable": { assets: { 16: h.A, 20: m.X } },
        saving: { assets: { 16: r.h, 20: o.a } },
        saved: { 16: w.ALZ, 20: w.jFs },
        reconnected: { assets: { 16: d.f, 20: c.k } },
        "editing-paused": { assets: { 16: p, 20: g } },
      }
    function j(e) {
      let t,
        a = (0, i.c)(5),
        { session: s, pageSession: l, visible: r } = e,
        o = void 0 === r || r,
        d = (0, v._U)(S, s)
      return (
        a[0] !== l || a[1] !== s || a[2] !== d || a[3] !== o
          ? ((t = (0, n.jsx)(P, { visible: o, status: d, session: s, pageSession: l })),
            (a[0] = l),
            (a[1] = s),
            (a[2] = d),
            (a[3] = o),
            (a[4] = t))
          : (t = a[4]),
        t
      )
    }
    function P(e) {
      let t,
        a,
        r,
        o,
        d,
        c,
        u,
        p,
        g,
        h,
        m = (0, i.c)(28),
        { status: v, session: b, pageSession: w, visible: k } = e,
        S = void 0 === k || k
      m[0] !== b || m[1] !== v ? ((t = { session: b, status: v }), (m[0] = b), (m[1] = v), (m[2] = t)) : (t = m[2])
      let [j, P] = (0, y.useState)(t)
      ;(b !== j.session || (v !== j.status && (null != v || "saved" !== j.status))) && P({ session: b, status: v })
      let T = null == v
      m[3] !== v ? ((a = null == v ? "" : (0, n.jsx)(x.A, { ...M[v] })), (m[3] = v), (m[4] = a)) : (a = m[4])
      let C = "reconnected" === v ? "text-success" : "text-default",
        E = T && "pointer-events-none opacity-0"
      return (
        m[5] !== C || m[6] !== E
          ? ((r = (0, f.A)(
              "inline-flex shrink-0 cursor-default items-center justify-center p-1.5 select-none no-drag",
              C,
              "transition-opacity duration-100 ease-linear motion-reduce:transition-none",
              E,
            )),
            (m[5] = C),
            (m[6] = E),
            (m[7] = r))
          : (r = m[7]),
        m[8] !== w || m[9] !== v || m[10] !== S
          ? ((o =
              null != w &&
              "offline-unavailable" === v &&
              (0, n.jsx)(I.O, {
                visible: S,
                errorUiPresentation: "status",
                operation: "pages.realtime.notice",
                session: w,
                errorUiType: s.CodexPagesErrorUiType.CODEX_PAGES_ERROR_UI_TYPE_LOCAL_SAVE_FAILED,
              })),
            (m[8] = w),
            (m[9] = v),
            (m[10] = S),
            (m[11] = o))
          : (o = m[11]),
        m[12] !== j.status
          ? ((d = null != j.status && (0, n.jsx)(x.A, { ...M[j.status] })), (m[12] = j.status), (m[13] = d))
          : (d = m[13]),
        m[14] !== d
          ? ((c = (0, n.jsx)("span", { className: "sr-only", children: d })), (m[14] = d), (m[15] = c))
          : (c = m[15]),
        m[16] === Symbol.for("react.memo_cache_sentinel") ? ((u = Object.entries(A)), (m[16] = u)) : (u = m[16]),
        m[17] !== v
          ? ((p = (0, n.jsx)("span", {
              className: "grid",
              "aria-hidden": !0,
              children: u.map((e) => {
                let [t, a] = e
                return (0, n.jsx)(
                  "span",
                  {
                    className: (0, f.A)(
                      "col-start-1 row-start-1",
                      "transition-opacity duration-100 ease-linear motion-reduce:transition-none",
                      t === v ? "opacity-100" : "opacity-0",
                    ),
                    children: (0, n.jsx)(_.b5, { icon: a }),
                  },
                  t,
                )
              }),
            })),
            (m[17] = v),
            (m[18] = p))
          : (p = m[18]),
        m[19] !== p || m[20] !== r || m[21] !== o || m[22] !== c
          ? ((g = (0, n.jsxs)("span", {
              className: r,
              "aria-live": "polite",
              "aria-atomic": "true",
              role: "status",
              children: [o, c, p],
            })),
            (m[19] = p),
            (m[20] = r),
            (m[21] = o),
            (m[22] = c),
            (m[23] = g))
          : (g = m[23]),
        m[24] !== T || m[25] !== g || m[26] !== a
          ? ((h = (0, n.jsx)(l.m, { content: a, disabled: T, children: g })),
            (m[24] = T),
            (m[25] = g),
            (m[26] = a),
            (m[27] = h))
          : (h = m[27]),
        h
      )
    }
    let M = (0, b.YK)({
      offline: {
        id: "pages.saveIndicator.offline",
        defaultMessage: "You are offline. Your changes will be saved to this device.",
      },
      "offline-unavailable": {
        id: "pages.saveIndicator.offlineUnavailable",
        defaultMessage:
          "You are offline. Changes cannot be saved to this device. Keep this page open until you reconnect.",
      },
      saving: { id: "pages.saveIndicator.saving", defaultMessage: "Saving your changes\u2026" },
      saved: { id: "pages.saveIndicator.saved", defaultMessage: "All changes saved." },
      reconnected: { id: "pages.saveIndicator.reconnected", defaultMessage: "Reconnected" },
      "editing-paused": {
        id: "pages.saveIndicator.editingPausedInMemory",
        defaultMessage: "Editing paused while reconnecting. Keep this page open until your changes sync.",
      },
    })
  },
  P056(e, t, a) {
    var n = a("rpnz"),
      i = a("e1xH"),
      s = a("Jnts"),
      l = a("oPCO"),
      r = a("hlkZ"),
      o = a("kK7d")
    a.d(
      t,
      {},
      {
        H: async function ({
          scope: e,
          accountId: t,
          canWrite: a,
          file: d,
          onStage: c,
          onUploadProgress: u,
          pageId: p,
          signal: g,
        }) {
          let h = (0, r.hI)(e, t),
            m = AbortSignal.any([g, h.signal]),
            f = () => {
              if ((m.throwIfAborted(), (0, n.sD)(p) || !e.get(i.pagesEnabled$) || e.get(r.DO) !== t || !a()))
                throw Error("The Page upload is no longer authorized.")
            }
          try {
            ;(f(), c("fetch_page"))
            let a = await o.CodexRequest.safeGet("/pages/{page_id}", {
              parameters: { path: { page_id: p }, query: { include_content: !1 } },
              signal: m,
            })
            f()
            let n = await (0, s.vP)({
              scope: e,
              beforeRequest: f,
              file: d,
              onStage: c,
              onUploadProgress: u,
              page: a.metadata,
              signal: m,
            })
            return (
              c("authorize"),
              f(),
              (0, l.U)(a.metadata) && e.queryClient.invalidateQueries({ queryKey: ["space-page-attachments", t, p] }),
              n
            )
          } finally {
            h.stop()
          }
        },
      },
    )
  },
  cGnj(e, t, a) {
    let n = (0, a("H5Qk").YK)({
      action: { id: "codex.pages.import.notionAction", defaultMessage: "Import from Notion" },
    })
    a.d(t, {}, { V: n })
  },
  nJVl(e, t, a) {
    var n = a("cIap"),
      i = a("G6xx"),
      s = a("Eg2v"),
      l = a("cFNI"),
      r = a("yKhQ"),
      o = a("H5Qk"),
      d = a("xmjg"),
      c = a("TCFx"),
      u = a("jU86"),
      p = a("reVW"),
      g = a("Waus")
    let h = [
      {
        key: "suggested",
        metricCollection: "all",
        assets: { 16: d.Z, 20: d.e },
        message: (0, o.zR)({ id: "space.home.allTitle", defaultMessage: "All" }),
      },
      {
        key: "all",
        metricCollection: "your_items",
        assets: { 16: l.x, 20: r.y },
        message: (0, o.zR)({ id: "space.home.yourItems", defaultMessage: "Your items" }),
      },
      {
        key: "shared",
        metricCollection: "shared_with_you",
        assets: { 16: i.P, 20: s.s },
        message: (0, o.zR)({ id: "space.home.sharedWithYou", defaultMessage: "Shared with you" }),
      },
    ]
    a.d(
      t,
      {},
      {
        Cl: function (e) {
          return "/space" === e.basePath && !e.deleted && ((0, c.vM)(e.directoryId) || (0, c.$n)(e.directoryId))
        },
        Lm: function (e) {
          return `/spaces/${encodeURIComponent(e)}`
        },
        MU: function (e, t) {
          return !t || "suggested" !== e.tab || e.search || e.categories.some(c.bI) ? e.sources : []
        },
        OB: function (e, t = (0, u.ER)(e.pathname, e.search, "/space")) {
          return (
            "/space" === t.basePath &&
            !t.deleted &&
            null != t.directoryId &&
            !t.directoryId.startsWith("library:") &&
            null == e.searchParams.get("view") &&
            ("suggested" === t.tab || "all" === t.tab || "recent" === t.tab || "native" !== (0, c.oh)(t.directoryId))
          )
        },
        QB: function (e, t, a, n = "", i = []) {
          let s = new URL(
            (0, u.SE)({
              basePath: "/space",
              directoryId: "shared" === e ? "library:collection:shared-with-me" : null,
              tab: "suggested" === e ? "suggested" : "all",
              deleted: !1,
              search: n,
              categories: t,
              sources: "shared" === e ? [] : i,
            }),
            "https://chatgpt.com",
          )
          return (
            null != a && s.searchParams.set("artifact", a),
            s.search ? s.pathname + s.search : "/space?tab=suggested"
          )
        },
        Qv: function (e, t, a) {
          let n = a.get("view")
          return e.deleted || (null != n && "assigned" !== n)
            ? null
            : (0, p.yP)(t)?.route === p.K.directory && "library:collection:shared-with-me" === e.directoryId
              ? "shared"
              : (0, p.GD)(t)
                ? "favorites" === e.tab || "all" === e.tab
                  ? "all"
                  : "suggested" === e.tab
                    ? "suggested"
                    : null
                : null
        },
        YO: h,
        ZU: function (e, t) {
          return (
            !("slides" === t && (0, g.D)(e)) &&
            "images" !== t &&
            "files" !== t &&
            !e.deleted &&
            (null == e.directoryId || "library:collection:shared-with-me" === e.directoryId)
          )
        },
        _l: { pages: "pages", images: "images", presentations: "slides", spreadsheets: "sheets" },
        cf: function (e) {
          return (0, u.SE)({ ...e, categories: [], spaceHomeAll: !0 })
        },
        dm: function (e, t) {
          if ("/space" !== e.basePath || e.deleted) return null
          if (null != t) return t
          let { directoryId: a } = e
          return null != a && ((0, n.YO)(a)?.kind === "root" || (0, c.$n)(a)) ? (0, c.oh)(a) : null
        },
        eL: function (e, t, a, n = [], i = "") {
          let s = 1 === a.length ? a[0] : "items",
            l =
              a.length > 1
                ? e.formatList(
                    a.map((t) =>
                      e.formatMessage(
                        {
                          id: "space.savedSearch.listType",
                          defaultMessage:
                            "{key, select, sites {sites} dashboards {dashboards} pages {pages} presentations {slides} spreadsheets {sheets} images {images} meetings {meeting notes} documents {documents} pdfs {PDFs} other {items}}",
                        },
                        { key: t },
                      ),
                    ),
                  )
                : null,
            r = e.formatMessage(
              {
                id: "space.savedSearch.viewDescription",
                defaultMessage:
                  "{collection, select, all {Your } shared {Shared } suggested {All } favorites {Your favorite } other {}}{source, select, uploaded {uploaded } generated {generated } both {uploaded or generated } other {}}{type, select, sites {sites} dashboards {dashboards} pages {pages} presentations {slides} spreadsheets {sheets} images {images} meetings {meeting notes} documents {documents} pdfs {PDFs} other {items}}{hasQuery, select, yes { matching \u2018{query}\u2019} other {}}",
              },
              {
                collection: t ?? "standalone",
                source: n.length > 1 ? "both" : (n[0] ?? "any"),
                type: s,
                hasQuery: i ? "yes" : "no",
                query: i,
              },
            ),
            o = null == t ? r.charAt(0).toLocaleUpperCase(e.locale) + r.slice(1) : r
          return null == l ? o : `${o} \xb7 ${l}`
        },
        f4: function (e) {
          return "selected" === e.pageTypeFilter || (1 === e.categories.length && "images" === e.categories[0])
        },
        tw: function (e = "") {
          if (null == e) return "/space?artifact=all"
          let t = new URLSearchParams({ artifact: "spaces" })
          return (e && t.set("space_search", e), `/space?${t}`)
        },
      },
    )
  },
  Waus(e, t, a) {
    a.d(
      t,
      {},
      {
        D: function (e) {
          return "/space" === e.basePath && null == e.directoryId && !e.deleted && null != e.slidesCollection
        },
      },
    )
  },
  uF6b(e, t, a) {
    var n = a("yi0u"),
      i = a("PFjh"),
      s = a("e1xH"),
      l = a("DHW4"),
      r = a("hlkZ"),
      o = a("WFY2"),
      d = a("kK7d"),
      c = a("huYn")
    function u(e, t, a = []) {
      let i = new Set([...e.flatMap(n.iKr), ...a].map(n.M3X))
      return t.filter((e) => i.has((0, n.M3X)(e)))
    }
    async function p(e, t, a) {
      let n = e.get(r.DO),
        c = a.filter((e) => null == e.pageId || e.pageId === t.pageId)
      if (null == n || 0 === c.length || !e.get(s.pagesEnabled$)) return []
      let u = (0, l.r)((0, i.dj)(e), {
          action: "mention",
          documentType: "page",
          completionMilestone: "mention_persisted",
        }),
        p = "save"
      try {
        if ((await t.flush(), (p = "access_check"), e.get(r.DO) !== n || !e.get(s.pagesEnabled$)))
          return (u.dispose(), [])
        let a = t.getLiveMentions(c)
        if (0 === a.length) return (u.finish("cancelled"), [])
        u.milestone("mention_persisted")
        let i = t.pageId,
          l = [...new Set(a.map((e) => e.accountUserId))],
          o = new Set(),
          g = !0
        for (let c = 0; c < l.length; c += 50) {
          let u = new Set(t.getLiveMentions(a).map((e) => e.accountUserId)),
            p = l.slice(c, c + 50).filter((e) => u.has(e))
          if (0 === p.length) continue
          let h = await d.CodexRequest.safePost("/pages/{page_id}/mentions/access", {
            parameters: { path: { page_id: i } },
            requestBody: { account_user_ids: p },
          })
          if (e.get(r.DO) !== n || !e.get(s.pagesEnabled$)) return []
          for (let e of ((g = g && h.can_share), h.items)) e.can_read || o.add(e.account_user_id)
        }
        if (!g) return []
        return t.getLiveMentions(a).filter((e) => o.has(e.accountUserId))
      } catch (e) {
        return (
          "save" === p &&
            (e instanceof Error && "page_session_closed" === e.message
              ? u.dispose()
              : u.finish(e instanceof Error && "page_save_timeout" === e.message ? "timeout" : "failure")),
          o.v.warning("page_mention_access_check_failed", { safe: { stage: p }, sensitive: { error: e } }),
          []
        )
      }
    }
    a.d(
      t,
      {},
      {
        LA: async function (e, t, i, s) {
          var l
          let o
          return p(
            e,
            ((l = () => e.get(r.TF, t.id)),
            {
              get pageId() {
                return l()
              },
              flush: async () => {
                await t.flush({ scope: t.hasPendingOptimisticAgentInstructionsUnwraps() ? "all" : "current" })
                let e = (0, n.e6j)(t.document)
                e.order.toArray().some((t) => (0, n.wb3)(e, t)?.metadata?.get("source_format") === "dil") &&
                  (o = (await Promise.resolve().then(() => a("rYAq"))).readPageDilModelDocument)
              },
              getLiveMentions: (e) =>
                (function (e, t, a, i) {
                  if (0 === t.length) return []
                  let s = (0, n.e6j)(e),
                    l = [],
                    r = []
                  for (let e of new Set(s.order.toArray())) {
                    let t = (0, n.wb3)(s, e)
                    if (null == t) continue
                    if (t.metadata?.get("source_format") !== "dil") {
                      l.push(t.text.toJSON())
                      continue
                    }
                    let a = (0, n.qpU)(t.metadata.toJSON())
                    a?.model_dil_v2.editableSource === 1 &&
                      null != i &&
                      r.push(
                        ...(function (e, t, a) {
                          let n
                          try {
                            n = a(e, t)
                          } catch {
                            return []
                          }
                          let i = []
                          for (let { region: e, document: t } of n.regions.values()) {
                            let a = [...t.content]
                            for (let t of a) {
                              if ("list" === t.type || "list_item" === t.type) {
                                a.push(...t.content)
                                continue
                              }
                              if ("code_block" !== t.type)
                                for (let a of t.content ?? []) {
                                  if ("text" !== a.type) continue
                                  let t = a.marks?.find((e) => e.plainLink)
                                  if (null == t) continue
                                  let n = e.templates[t.attrs.template]?.props.href,
                                    s = (0, c.C)(a.text, n)
                                  null != s && i.push(s)
                                }
                            }
                          }
                          return i
                        })(t.text.toJSON(), a, i),
                      )
                  }
                  return u([...l, ...(a?.flatMap((e) => e.messages.map((e) => e.body)) ?? [])], t, r)
                })(t.document, e, s?.getSnapshot(), o),
            }),
            i,
          )
        },
        c2: p,
        nH: u,
      },
    )
  },
  U7BX(e, t, a) {
    var n = a("psdj"),
      i = a("E8Sp"),
      s = a("SPnB"),
      l = a("tSEg"),
      r = a("RN91"),
      o = a("hiu4")
    function d(e, t) {
      return (0, n.w1)({ companionPage: c(e, t) })
    }
    function c(e, t) {
      let {
        pageId: a,
        pageTitle: n,
        composerEditMode: i,
        documentType: s,
        artifactExecution: l,
        interactionMode: r,
        namespace: d,
      } = e
      return {
        pageId: a,
        pageTitle: n,
        composerEditMode: i,
        documentType: s,
        artifactExecution: l,
        ...(null == r ? {} : { interactionMode: r }),
        namespace: d,
        comment: e.comment,
        documentView: t,
        sources: (0, o.yJ)(e).map(({ page_id: e, title: t }) => ({ pageId: e, title: t })),
      }
    }
    a.d(
      t,
      { JE: () => d, Zo: () => r.Zo },
      {
        bm: function (e, t) {
          let a = e.value,
            n = e.getOwnValue(l.GD),
            o = e.get(s.chatGptAuthenticatedAccountId$)
          if (
            null == o ||
            "background" === t.navigation ||
            t.literalPrompt ||
            e.get(l.Rj) ||
            e.get(i.gM).pathname !== n.pathname
          )
            return
          if ("local" === a.kind) {
            if ("main" !== a.placement || (0, l.wg)(n) !== (a.conversationId ?? a.clientThreadId)) return
          } else if (
            "new" !== a.kind ||
            (("home" !== a.entrypoint || "home" !== n.routeKind) &&
              ("panel" !== a.entrypoint || "new-thread-panel" !== n.routeKind))
          )
            return
          let d = (0, r.Zo)(e, o)
          return null == d ? {} : { openPage: { pageId: d } }
        },
        qN: c,
      },
    )
  },
  RN91(e, t, a) {
    var n = a("fo2r"),
      i = a("ZU27"),
      s = a("gbrq"),
      l = a("SPnB"),
      r = a("tSEg"),
      o = a("muCt"),
      d = a("rpnz"),
      c = a("zeCl"),
      u = a("hlkZ")
    let p = (0, n.un)(r.GD, ({ get: e }) => {
        let t = e(l.chatGptAuthenticatedAccountId$)
        return null == t ? null : h(e, t)
      }),
      g = (0, n.un)(r.GD, ({ get: e }) => {
        let t = e(p),
          a = null == t ? void 0 : e(u.m4, t)?.document_type
        return (0, o.N)(a) ? a : null
      })
    function h(e, t) {
      if (!e(s.yN)) return null
      let a = e(i.It.activeTab$)
      if (null == a || a.isSuspended || a.tabType.kind !== c.E) return null
      let n = c.T.safeParse(a.props)
      if (!n.success || n.data.accountId !== t) return null
      let l = e(u.TF, n.data.pageId)
      return (0, d.sD)(l) ? null : l
    }
    a.d(
      t,
      {},
      {
        MP: g,
        Xx: p,
        Zo: function (e, t) {
          return h(e.get, t)
        },
      },
    )
  },
  xeem(e, t, a) {
    a.d(t, { O: () => et, D: () => ee })
    var n = a("alUj"),
      i = a("niyd"),
      s = a("on57"),
      l = a("fo2r"),
      r = a("AApV"),
      o = a("VsZQ"),
      d = a("Uokk"),
      c = a("v0Gf"),
      u = a("JyQW"),
      p = a("yi0u"),
      g = a("B8LQ"),
      h = a("NCTS"),
      m = a("zWK0"),
      f = a("ZBE8"),
      v = a("IgxH"),
      y = a("G4E3"),
      x = a("Yn57"),
      b = a("ygO2"),
      w = a("LMw7"),
      _ = a("tWaO"),
      I = a("bVeK"),
      k = a("X3K1"),
      S = a("KIKs"),
      A = a("IWSp"),
      j = a("uG2s"),
      P = a("RbH1"),
      M = a("UOwN"),
      T = a("Adh7"),
      C = a("hlkZ"),
      E = a("uAks"),
      U = a("wuZu")
    function O(e) {
      let t,
        a,
        s,
        c,
        k,
        O,
        z,
        F,
        L,
        Y = (0, i.c)(42),
        { document: B, onRevealSection: K, pageId: $ } = e,
        G = (0, o.A)(),
        V = (0, r.useId)(),
        W = (0, S.wv)(),
        [H, J] = (0, r.useState)(20),
        { data: Z, isError: X, isPending: Q, refetch: ee } = (0, l._U)(C.BP, $)
      if (Q) {
        let e
        return (
          Y[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsxs)("div", {
                className: "flex flex-col gap-5",
                role: "status",
                children: [
                  (0, n.jsx)("span", {
                    className: "sr-only",
                    children: (0, n.jsx)(d.A, {
                      id: "codex.space.page.attribution.loading",
                      defaultMessage: "Loading edit details\u2026",
                    }),
                  }),
                  [0, 1, 2].map(q),
                ],
              })),
              (Y[0] = e))
            : (e = Y[0]),
          e
        )
      }
      if (X) {
        let e, t, a, i
        return (
          Y[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)("p", {
                className: "text-sm text-secondary",
                role: "status",
                children: (0, n.jsx)(d.A, {
                  id: "codex.space.page.attribution.error",
                  defaultMessage: "Edit details unavailable",
                }),
              })),
              (Y[1] = e))
            : (e = Y[1]),
          Y[2] !== ee
            ? ((t = () => {
                ee()
              }),
              (Y[2] = ee),
              (Y[3] = t))
            : (t = Y[3]),
          Y[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, n.jsx)(d.A, { id: "codex.space.page.attribution.retry", defaultMessage: "Try again" })),
              (Y[4] = a))
            : (a = Y[4]),
          Y[5] !== t
            ? ((i = (0, n.jsxs)("div", {
                className: "flex flex-col items-start gap-3",
                children: [e, (0, n.jsx)(b.$, { color: "secondary", size: "compact", onClick: t, children: a })],
              })),
              (Y[5] = t),
              (Y[6] = i))
            : (i = Y[6]),
          i
        )
      }
      if (null == Z || 0 === Object.keys(Z.blockAttributions).length) {
        let e
        return (
          Y[7] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(w.Q, {
                children: (0, n.jsx)(d.A, {
                  id: "codex.space.page.attribution.empty",
                  defaultMessage: "No edit details available",
                }),
              })),
              (Y[7] = e))
            : (e = Y[7]),
          e
        )
      }
      if (
        Y[8] !== Z.actorDisplays ||
        Y[9] !== Z.blockAttributions ||
        Y[10] !== B ||
        Y[11] !== V ||
        Y[12] !== G ||
        Y[13] !== W ||
        Y[14] !== K ||
        Y[15] !== H
      ) {
        let e,
          i,
          l = (t = Object.entries(Z.blockAttributions).filter(D).sort(R)).slice(0, H)
        Y[22] !== G || Y[23] !== W
          ? ((e = (e) => {
              let [, t] = e,
                { unit: a, value: n } = (0, _.w)(t.changed_at, W)
              return G.formatRelativeTime(-n, a, { numeric: "always", style: "narrow" })
            }),
            (Y[22] = G),
            (Y[23] = W),
            (Y[24] = e))
          : (e = Y[24])
        let r = l.map(e),
          o = (0, j.N)(l.map(N), Z.blockAttributions),
          w = null == B ? void 0 : (0, p.crB)(B),
          S = null == w ? void 0 : new Set((0, p.bgG)(w))
        k = "flex flex-col gap-4"
        let C = `${V}-go-to-section`
        ;(Y[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, n.jsx)(d.A, { id: "codex.space.page.activity.goToSection", defaultMessage: "Go to section" })),
            (Y[25] = i))
          : (i = Y[25]),
          Y[26] !== C
            ? ((O = (0, n.jsx)("span", { id: C, className: "sr-only", children: i })), (Y[26] = C), (Y[27] = O))
            : (O = Y[27]),
          (a = "flex flex-col gap-5"),
          Y[28] !== G
            ? ((s = G.formatMessage({
                id: "codex.space.page.activity.recentSections",
                defaultMessage: "Recently edited sections",
              })),
              (Y[28] = G),
              (Y[29] = s))
            : (s = Y[29]),
          (c = o.map((e) => {
            let t,
              a,
              { attribution: i, blockId: s, index: o, endIndex: c } = e,
              _ =
                Z.actorDisplays.find((e) => e.account_user_id === i.actor.account_user_id)?.display_name?.trim() ||
                void 0,
              k = "agent" === i.actor.actor_type && "o" === i.actor.agent_kind,
              j = "user" === i.actor.actor_type && null != _ ? i.actor.account_user_id : null
            return (
              (t =
                "agent" === i.actor.actor_type && null != _
                  ? G.formatMessage(P.P.authorizedAgent, { name: _ })
                  : "user" === i.actor.actor_type && null != _
                    ? _
                    : G.formatMessage(P.P.actor, { type: i.actor.actor_type })),
              (a = k
                ? (0, n.jsx)("img", {
                    className: "block size-6 object-contain",
                    alt: "",
                    "aria-hidden": !0,
                    draggable: !1,
                    src: x,
                  })
                : "agent" === i.actor.actor_type
                  ? (0, n.jsx)(A.A, { "aria-hidden": !0 })
                  : (0, n.jsx)(M.Y, { accountUserId: j, name: t })),
              (0, n.jsx)(
                "li",
                {
                  className: "flex flex-col",
                  children: (0, n.jsx)(U.h, {
                    size: "compact",
                    avatar: a,
                    wrapLabel: !0,
                    label: k ? (0, n.jsx)(E._, { ownerName: _ }) : (0, n.jsx)("span", { title: t, children: t }),
                    renderIdentity: (e) => (0, n.jsx)(T.Ve, { accountUserId: j, label: t, children: e }),
                    trailingContent: null,
                    children: (0, n.jsx)("ul", {
                      className: "flex flex-col",
                      children: l.slice(o, c + 1).map((e, t) => {
                        let [a, i] = e,
                          s = null != w && S?.has(a) ? (0, p.wb3)(w, a) : void 0,
                          l = (function (e, t) {
                            if (null == e)
                              return t.formatMessage({
                                id: "codex.space.page.activity.unavailableSection",
                                defaultMessage: "Section unavailable",
                              })
                            let a = e
                              .replace(/^(?:[ \t]*\r?\n)+/, "")
                              .split("\n", 2)
                              .join("\n")
                            if (a === a.trim() && (0, f.g)(a)) return (0, v.i)(a)
                            let n = (0, g.Y)(a, { extensions: [(0, m.T)()], mdastExtensions: [(0, h.C)()] }).children[0]
                            if (
                              n?.type === "table" ||
                              n?.type === "code" ||
                              n?.type === "thematicBreak" ||
                              n?.type === "html"
                            )
                              return t.formatMessage(
                                {
                                  id: "codex.space.page.activity.structuredSectionExcerpt",
                                  defaultMessage:
                                    "{type, select, table {Table} code {Code block} thematicBreak {Divider} html {HTML block} other {Section}}",
                                },
                                { type: n.type },
                              )
                            let i = n?.type === "paragraph" && 1 === n.children.length ? n.children[0] : void 0
                            if (i?.type === "image") {
                              let e = (0, p.mjb)(i.url)
                              if (null != e)
                                return (
                                  i.title?.trim() ||
                                  i.alt?.trim() ||
                                  t.formatMessage(
                                    {
                                      id: "codex.space.page.activity.mediaSection",
                                      defaultMessage:
                                        "{kind, select, audio {Audio} video {Video} bookmark {Bookmark} file {File} other {Attachment}}",
                                    },
                                    { kind: e.kind },
                                  )
                                )
                            }
                            let s = (0, v.i)(a.slice(0, n?.position?.end.offset))
                            return (
                              s ||
                              (n?.type === "paragraph" &&
                              n.children.some((e) => "link" === e.type && (0, y.I0)(e.url)?.kind === "page")
                                ? t.formatMessage({
                                    id: "codex.space.page.activity.pageLinkSection",
                                    defaultMessage: "Page link",
                                  })
                                : n?.type === "paragraph" && n.children.some((e) => "image" === e.type)
                                  ? t.formatMessage({
                                      id: "codex.space.page.activity.imageSection",
                                      defaultMessage: "Image",
                                    })
                                  : null == n
                                    ? t.formatMessage({
                                        id: "codex.space.page.activity.emptySection",
                                        defaultMessage: "Empty section",
                                      })
                                    : t.formatMessage({
                                        id: "codex.space.page.activity.sectionWithoutText",
                                        defaultMessage: "Section without text",
                                      }))
                            )
                          })(s?.text.toJSON(), G),
                          c = null != s && null != K,
                          x = r[o + t],
                          _ = x === r[o + t - 1],
                          k = (0, n.jsxs)("span", {
                            className: "flex w-full items-start gap-3 py-1.5",
                            children: [
                              (0, n.jsx)("span", {
                                id: `${V}-${a}`,
                                className:
                                  "line-clamp-2 min-w-0 flex-1 text-start text-sm wrap-break-word whitespace-normal text-secondary",
                                title: l,
                                children: l,
                              }),
                              (0, n.jsxs)("span", {
                                className: "flex shrink-0 items-center gap-1 text-xs text-secondary",
                                children: [
                                  (0, n.jsx)("time", {
                                    className: "shrink-0 tabular-nums",
                                    dateTime: i.changed_at,
                                    title: G.formatDate(i.changed_at, { dateStyle: "medium", timeStyle: "short" }),
                                    children: (0, n.jsx)("span", { className: _ ? "opacity-0" : void 0, children: x }),
                                  }),
                                  c
                                    ? (0, n.jsx)(I.$XR, {
                                        className:
                                          "opacity-0 group-hover/activity-section:opacity-100 group-focus-visible/activity-section:opacity-100",
                                      })
                                    : null,
                                ],
                              }),
                            ],
                          })
                        return (0, n.jsx)(
                          "li",
                          {
                            children: c
                              ? (0, n.jsx)(u.m, {
                                  content: (0, n.jsx)(d.A, {
                                    id: "codex.space.page.activity.goToSection",
                                    defaultMessage: "Go to section",
                                  }),
                                  children: (0, n.jsx)(b.$, {
                                    className: "group/activity-section w-full",
                                    color: "ghostMuted",
                                    size: "inline",
                                    onClick: () => K(a),
                                    "aria-labelledby": `${V}-go-to-section ${V}-${a}`,
                                    children: k,
                                  }),
                                })
                              : (0, n.jsx)("div", { className: "flex flex-col gap-1", children: k }),
                          },
                          a,
                        )
                      }),
                    }),
                  }),
                },
                s,
              )
            )
          })),
          (Y[8] = Z.actorDisplays),
          (Y[9] = Z.blockAttributions),
          (Y[10] = B),
          (Y[11] = V),
          (Y[12] = G),
          (Y[13] = W),
          (Y[14] = K),
          (Y[15] = H),
          (Y[16] = t),
          (Y[17] = a),
          (Y[18] = s),
          (Y[19] = c),
          (Y[20] = k),
          (Y[21] = O))
      } else ((t = Y[16]), (a = Y[17]), (s = Y[18]), (c = Y[19]), (k = Y[20]), (O = Y[21]))
      return (
        Y[30] !== a || Y[31] !== s || Y[32] !== c
          ? ((z = (0, n.jsx)("ul", { className: a, "aria-label": s, children: c })),
            (Y[30] = a),
            (Y[31] = s),
            (Y[32] = c),
            (Y[33] = z))
          : (z = Y[33]),
        Y[34] !== t.length || Y[35] !== H
          ? ((F =
              t.length > H
                ? (0, n.jsx)(b.$, {
                    className: "shrink-0 justify-center",
                    color: "ghost",
                    size: "compact",
                    onClick: () => J(H + 20),
                    children: (0, n.jsx)(d.A, {
                      id: "codex.space.page.activity.moreEdits",
                      defaultMessage: "Show more",
                    }),
                  })
                : null),
            (Y[34] = t.length),
            (Y[35] = H),
            (Y[36] = F))
          : (F = Y[36]),
        Y[37] !== k || Y[38] !== O || Y[39] !== z || Y[40] !== F
          ? ((L = (0, n.jsxs)("div", { className: k, children: [O, z, F] })),
            (Y[37] = k),
            (Y[38] = O),
            (Y[39] = z),
            (Y[40] = F),
            (Y[41] = L))
          : (L = Y[41]),
        L
      )
    }
    function N(e) {
      let [t] = e
      return t
    }
    function R(e, t) {
      let [, a] = e,
        [, n] = t
      return n.changed_at.localeCompare(a.changed_at)
    }
    function D(e) {
      let [, t] = e
      return Number.isFinite(Date.parse(t.changed_at))
    }
    function q(e) {
      return (0, n.jsx)(
        "div",
        {
          "aria-hidden": !0,
          className: "flex flex-col",
          children: (0, n.jsx)(U.h, {
            size: "compact",
            avatar: (0, n.jsx)("div", {
              className: "size-6 shrink-0 overflow-hidden rounded-full",
              children: (0, n.jsx)(k.X, { size: "fill" }),
            }),
            label: (0, n.jsx)(k.X, { className: "w-1/2", size: "sm" }),
            trailingContent: null,
            children: (0, n.jsxs)("div", {
              className: "flex items-start gap-3",
              children: [
                (0, n.jsx)(k.P, { className: "min-w-0 flex-1", lines: 2, seed: `page-edits-${e}` }),
                (0, n.jsx)(k.X, { className: "w-12 shrink-0", size: "sm" }),
              ],
            }),
          }),
        },
        e,
      )
    }
    var z = a("RTLj"),
      F = a("JOAf"),
      L = a("RmvK"),
      Y = a("xs0e"),
      B = a("kK7d")
    function K(e) {
      let t,
        a,
        s,
        c,
        u,
        p,
        g,
        h,
        m,
        f,
        v,
        y,
        x = (0, i.c)(46),
        { pageId: w, active: _, documentType: I } = e,
        k = void 0 === I ? "page" : I,
        S = (0, o.A)(),
        A = (0, L.tF)(),
        [j, P] = (0, r.useState)(20),
        E = (0, l.Ul)(C.DO),
        O = (void 0 === _ || _) && A && null != E
      ;(x[0] !== w
        ? ((t = (e) => {
            let { pageParam: t, signal: a } = e
            return B.CodexRequest.safeGet("/pages/{page_id}/views", {
              parameters: { path: { page_id: w }, query: { cursor: t || void 0, limit: 20 } },
              signal: a,
            })
          }),
          (x[0] = w),
          (x[1] = t))
        : (t = x[1]),
        x[2] !== E || x[3] !== w
          ? ((a = ["space", "page-view-history", E, w]), (x[2] = E), (x[3] = w), (x[4] = a))
          : (a = x[4]),
        x[5] !== O || x[6] !== t || x[7] !== a
          ? ((s = {
              enabled: O,
              getNextPageParam: J,
              initialPageParam: "",
              queryFn: t,
              queryKey: a,
              retry: !1,
              staleTime: 0,
            }),
            (x[5] = O),
            (x[6] = t),
            (x[7] = a),
            (x[8] = s))
          : (s = x[8]))
      let {
        data: N,
        fetchNextPage: R,
        hasNextPage: D,
        isError: q,
        isFetchingNextPage: z,
        isFetchNextPageError: K,
        isPending: W,
        refetch: Z,
      } = (0, F.q)(s)
      if (
        x[9] !== N?.pages ||
        x[10] !== N?.pages.flatMap ||
        x[11] !== k ||
        x[12] !== S ||
        x[13] !== q ||
        x[14] !== W ||
        x[15] !== Z ||
        x[16] !== j
      ) {
        let e, t
        ;((m = N?.pages.flatMap(H)),
          x[23] !== N?.pages || x[24] !== N?.pages.flatMap
            ? ((e = new Map(N?.pages.flatMap(V))), (x[23] = N?.pages), (x[24] = N?.pages.flatMap), (x[25] = e))
            : (e = x[25]))
        let a = e
        x[26] !== S
          ? ((t = S.formatMessage({
              id: "codex.space.page.viewHistory.unknownPerson",
              defaultMessage: "Unknown person",
            })),
            (x[26] = S),
            (x[27] = t))
          : (t = x[27])
        let i = t
        ;((p = "flex flex-col gap-4"),
          x[28] !== W
            ? ((g = W
                ? (0, n.jsxs)("div", {
                    role: "status",
                    children: [
                      (0, n.jsx)("span", {
                        className: "sr-only",
                        children: (0, n.jsx)(d.A, {
                          id: "codex.space.page.viewHistory.loading",
                          defaultMessage: "Loading\u2026",
                        }),
                      }),
                      (0, n.jsx)("div", {
                        "aria-hidden": !0,
                        className: "flex flex-col gap-2",
                        children: (0, n.jsx)("div", {
                          className: "flex flex-col",
                          children: ["w-2/3", "w-1/2", "w-3/4"].map(G),
                        }),
                      }),
                    ],
                  })
                : null),
              (x[28] = W),
              (x[29] = g))
            : (g = x[29]),
          (h =
            q && null == m
              ? (0, n.jsxs)("div", {
                  className: "flex items-center justify-between gap-3",
                  children: [
                    (0, n.jsx)("span", {
                      className: "text-sm text-codex-description",
                      children: (0, n.jsx)(d.A, {
                        id: "codex.space.page.viewHistory.error",
                        defaultMessage: "Could not load view history",
                      }),
                    }),
                    (0, n.jsx)(b.$, {
                      color: "secondary",
                      size: "compact",
                      onClick: () => {
                        Z()
                      },
                      children: (0, n.jsx)(d.A, {
                        id: "codex.space.page.viewHistory.retry",
                        defaultMessage: "Try again",
                      }),
                    }),
                  ],
                })
              : null),
          (c =
            m?.length === 0
              ? (0, n.jsx)("span", {
                  className: "text-sm text-codex-description",
                  children: (0, n.jsx)(d.A, {
                    id: "codex.space.page.viewHistory.empty",
                    defaultMessage: "No views yet",
                  }),
                })
              : null),
          (u =
            null != m && m.length > 0
              ? (0, n.jsx)("div", {
                  className: "flex flex-col",
                  role: "list",
                  "aria-label": S.formatMessage(
                    {
                      id: "codex.space.page.viewHistory.viewers.byDocumentType",
                      defaultMessage:
                        "{documentType, select, granola_presentation {Slide viewers} granola_workbook {Sheet viewers} other {Page viewers}}",
                    },
                    { documentType: k },
                  ),
                  children: m.slice(0, j).map((e) => {
                    let t = a.has(e.account_user_id) ? e.account_user_id : null,
                      s = a.get(e.account_user_id) ?? i
                    return (0, n.jsx)(
                      "div",
                      {
                        role: "listitem",
                        children: (0, n.jsx)(U.h, {
                          size: "compact",
                          avatar: (0, n.jsx)(M.Y, { accountUserId: t, name: s }),
                          label: (0, n.jsx)("span", { title: s, children: s }),
                          renderIdentity: (e) => (0, n.jsx)(T.Ve, { accountUserId: t, label: s, children: e }),
                          trailingContent: (0, n.jsx)("time", {
                            className: "shrink-0 text-xs text-secondary tabular-nums",
                            dateTime: e.last_viewed_at,
                            title: S.formatDate(e.last_viewed_at, { dateStyle: "medium", timeStyle: "short" }),
                            children: (0, n.jsx)(Y.A, { dateString: e.last_viewed_at, format: "relative" }),
                          }),
                        }),
                      },
                      e.account_user_id,
                    )
                  }),
                })
              : null),
          (x[9] = N?.pages),
          (x[10] = N?.pages.flatMap),
          (x[11] = k),
          (x[12] = S),
          (x[13] = q),
          (x[14] = W),
          (x[15] = Z),
          (x[16] = j),
          (x[17] = c),
          (x[18] = u),
          (x[19] = p),
          (x[20] = g),
          (x[21] = h),
          (x[22] = m))
      } else ((c = x[17]), (u = x[18]), (p = x[19]), (g = x[20]), (h = x[21]), (m = x[22]))
      return (
        x[30] !== K
          ? ((f = K
              ? (0, n.jsx)("p", {
                  className: "text-sm text-secondary",
                  role: "status",
                  children: (0, n.jsx)(d.A, {
                    id: "codex.space.page.viewHistory.moreError",
                    defaultMessage: "Couldn\u2019t load more views. Try again below.",
                  }),
                })
              : null),
            (x[30] = K),
            (x[31] = f))
          : (f = x[31]),
        x[32] !== R || x[33] !== D || x[34] !== z || x[35] !== m || x[36] !== j
          ? ((v =
              (null != m && m.length > j) || D
                ? (0, n.jsx)(b.$, {
                    className: "shrink-0 justify-center",
                    color: "ghost",
                    loading: z,
                    size: "compact",
                    onClick: () => {
                      null != m && m.length > j
                        ? P(m.length)
                        : R().then((e) => {
                            e.isError || P($)
                          })
                    },
                    children: (0, n.jsx)(d.A, {
                      id: "codex.space.page.viewHistory.showMoreViewers",
                      defaultMessage: "Show more viewers",
                    }),
                  })
                : null),
            (x[32] = R),
            (x[33] = D),
            (x[34] = z),
            (x[35] = m),
            (x[36] = j),
            (x[37] = v))
          : (v = x[37]),
        x[38] !== c || x[39] !== u || x[40] !== f || x[41] !== v || x[42] !== p || x[43] !== g || x[44] !== h
          ? ((y = (0, n.jsxs)("div", { className: p, children: [g, h, c, u, f, v] })),
            (x[38] = c),
            (x[39] = u),
            (x[40] = f),
            (x[41] = v),
            (x[42] = p),
            (x[43] = g),
            (x[44] = h),
            (x[45] = y))
          : (y = x[45]),
        y
      )
    }
    function $(e) {
      return e + 20
    }
    function G(e) {
      return (0, n.jsx)(
        U.h,
        {
          size: "compact",
          avatar: (0, n.jsx)("span", {
            className: "size-6 shrink-0 overflow-hidden rounded-full",
            children: (0, n.jsx)(k.X, { as: "span", size: "fill" }),
          }),
          label: (0, n.jsx)(k.X, { className: e, size: "sm" }),
          trailingContent: (0, n.jsx)(k.X, { className: "w-12 shrink-0", size: "sm" }),
        },
        e,
      )
    }
    function V(e) {
      return (e.actor_displays ?? []).map(W)
    }
    function W(e) {
      return [e.account_user_id, e.display_name]
    }
    function H(e) {
      return e.items
    }
    function J(e) {
      return e.next_cursor ?? void 0
    }
    var Z = a("dN0a"),
      X = a("MZ1a"),
      Q = a("GoVO")
    function ee(e) {
      let t,
        a,
        l,
        r,
        d,
        c,
        u,
        p,
        g,
        h = (0, i.c)(20)
      h[0] !== e
        ? (({ headerOverlay: a, open: l, overlay: r, ...t } = e),
          (h[0] = e),
          (h[1] = t),
          (h[2] = a),
          (h[3] = l),
          (h[4] = r))
        : ((t = h[1]), (a = h[2]), (l = h[3]), (r = h[4]))
      let m = void 0 !== a && a,
        f = void 0 === l || l,
        v = void 0 !== r && r,
        y = (0, o.A)(),
        x = f && !v && "@min-[40rem]/page-activity:relative",
        b = m && "pt-[var(--viewer-header-height)]"
      return (
        h[5] !== x || h[6] !== b
          ? ((d = (0, s.A)(
              "pointer-events-none absolute inset-y-0 end-0 grid min-h-0 max-w-full min-w-0 shrink-0",
              x,
              b,
            )),
            (h[5] = x),
            (h[6] = b),
            (h[7] = d))
          : (d = h[7]),
        h[8] !== y || h[9] !== t.documentType
          ? ((c = y.formatMessage(z.J.title, { documentType: t.documentType ?? "page" })),
            (h[8] = y),
            (h[9] = t.documentType),
            (h[10] = c))
          : (c = h[10]),
        h[11] !== t ? ((u = (0, n.jsx)(et, { ...t })), (h[11] = t), (h[12] = u)) : (u = h[12]),
        h[13] !== f || h[14] !== c || h[15] !== u
          ? ((p = (0, n.jsx)(X.Io, {
              className: "pointer-events-auto",
              label: c,
              open: f,
              size: "compact",
              children: u,
            })),
            (h[13] = f),
            (h[14] = c),
            (h[15] = u),
            (h[16] = p))
          : (p = h[16]),
        h[17] !== d || h[18] !== p
          ? ((g = (0, n.jsx)("div", { className: d, children: p })), (h[17] = d), (h[18] = p), (h[19] = g))
          : (g = h[19]),
        g
      )
    }
    function et(e) {
      let t,
        a,
        s,
        u,
        p,
        g,
        h,
        m,
        f,
        v,
        y,
        x,
        b,
        w,
        _ = (0, i.c)(56),
        {
          documentType: I,
          versions: k,
          versionRegionRef: S,
          recovery: A,
          canViewEdits: j,
          canViewHistory: P,
          document: M,
          view: T,
          onViewChange: C,
          onClose: E,
          onRevealSection: U,
          pageId: N,
        } = e,
        R = void 0 === I ? "page" : I,
        D = void 0 === j || j,
        q = (0, o.A)(),
        F = (0, r.useId)(),
        L = (0, r.useRef)(null),
        Y = (0, r.useRef)(null),
        B = (0, l.Ul)(Z.LT)
      ;(_[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = ["views", "edits", "versions", "recovery"]), (_[0] = t))
        : (t = _[0]),
        _[1] !== D || _[2] !== P || _[3] !== R || _[4] !== A || _[5] !== k
          ? ((a = t.filter(
              (e) =>
                ("views" === e && P) ||
                ("edits" === e && D) ||
                ("versions" === e && null != k) ||
                ("recovery" === e && "page" === R && null != A),
            )),
            (_[1] = D),
            (_[2] = P),
            (_[3] = R),
            (_[4] = A),
            (_[5] = k),
            (_[6] = a))
          : (a = _[6]))
      let $ = a,
        G = $.includes(T) ? T : $[0]
      _[7] !== T ? ((s = [T]), (_[7] = T), (_[8] = s)) : (s = _[8])
      let [V, W] = (0, r.useState)(s)
      null == G || V.includes(G) || W([...V, G])
      let H = null != C && $.length > 1
      return (_[9] !== $
        ? ((u = () => {
            if (null != Y.current && !$.includes(Y.current)) {
              Y.current = null
              let e = L.current?.querySelector(
                '[role="tab"][aria-selected="true"], [data-page-activity-view]:not([hidden]) :is([role="tabpanel"], [role="region"])',
              )
              e?.focus()
            }
          }),
          (p = [$]),
          (_[9] = $),
          (_[10] = u),
          (_[11] = p))
        : ((u = _[10]), (p = _[11])),
      (0, r.useLayoutEffect)(u, p),
      null == G)
        ? null
        : (_[12] !== E
            ? ((g = (e) => {
                "Escape" !== e.key ||
                  e.defaultPrevented ||
                  e.nativeEvent.isComposing ||
                  (e.preventDefault(), e.stopPropagation(), E())
              }),
              (_[12] = E),
              (_[13] = g))
            : (g = _[13]),
          _[14] !== $ || _[15] !== F
            ? ((h = (e) => {
                Y.current =
                  $.find(
                    (t) =>
                      e.target.id === `${F}-${t}-tab` || null != e.target.closest(`[data-page-activity-view="${t}"]`),
                  ) ?? null
              }),
              (_[14] = $),
              (_[15] = F),
              (_[16] = h))
            : (h = _[16]),
          _[17] === Symbol.for("react.memo_cache_sentinel")
            ? ((m = (e) => {
                e.currentTarget.contains(e.relatedTarget) || (Y.current = null)
              }),
              (_[17] = m))
            : (m = _[17]),
          _[18] !== R
            ? ((f = (0, n.jsx)(d.A, { ...z.J.title, values: { documentType: R } })), (_[18] = R), (_[19] = f))
            : (f = _[19]),
          _[20] !== R || _[21] !== q
            ? ((v = q.formatMessage(
                {
                  id: "codex.space.page.activity.close.byDocumentType",
                  defaultMessage:
                    "{documentType, select, granola_presentation {Close slide activity} granola_workbook {Close sheet activity} dashboard {Close version history} other {Close page activity}}",
                },
                { documentType: R },
              )),
              (_[20] = R),
              (_[21] = q),
              (_[22] = v))
            : (v = _[22]),
          _[23] !== E || _[24] !== f || _[25] !== v
            ? ((y = (0, n.jsx)(X.xx, { title: f, closeLabel: v, onClose: E })),
              (_[23] = E),
              (_[24] = f),
              (_[25] = v),
              (_[26] = y))
            : (y = _[26]),
          _[27] !== $ || _[28] !== H || _[29] !== R || _[30] !== F || _[31] !== q || _[32] !== C || _[33] !== G
            ? ((x =
                H &&
                (0, n.jsx)("div", {
                  className: "flex shrink-0 flex-col gap-2 px-toolbar pb-3",
                  children: (0, n.jsx)(Q.J, {
                    ariaLabel: q.formatMessage(z.J.title, { documentType: R }),
                    fullWidth: "page" === R,
                    onSelect: C,
                    selectedKey: G,
                    tabs: $.map((e) => ({ key: e, name: (0, n.jsx)(d.A, { ...z.J[e] }), panelId: `${F}-${e}` })),
                  }),
                })),
              (_[27] = $),
              (_[28] = H),
              (_[29] = R),
              (_[30] = F),
              (_[31] = q),
              (_[32] = C),
              (_[33] = G),
              (_[34] = x))
            : (x = _[34]),
          _[35] !== $ ||
          _[36] !== B ||
          _[37] !== H ||
          _[38] !== M ||
          _[39] !== R ||
          _[40] !== F ||
          _[41] !== q ||
          _[42] !== U ||
          _[43] !== N ||
          _[44] !== A ||
          _[45] !== G ||
          _[46] !== S ||
          _[47] !== k ||
          _[48] !== V
            ? ((b = $.map((e) =>
                (0, n.jsx)(
                  "div",
                  {
                    className: G === e ? "flex min-h-0 flex-1 flex-col" : "hidden",
                    hidden: G !== e,
                    inert: G !== e,
                    "data-page-activity-view": e,
                    children:
                      "versions" === e || "recovery" === e
                        ? (0, n.jsx)("div", {
                            ref: "versions" === e ? S : void 0,
                            id: `${F}-${e}`,
                            className: "flex min-h-0 flex-1 flex-col",
                            role: H ? "tabpanel" : "region",
                            "aria-labelledby": H ? `${F}-${e}-tab` : void 0,
                            "aria-label": H ? void 0 : q.formatMessage(z.J[e]),
                            tabIndex: 0,
                            children: V.includes(e) && ("recovery" === e ? A : k),
                          })
                        : (0, n.jsx)(c.Q, {
                            className: "relative grid min-h-0 flex-1 overflow-hidden",
                            fade: "mask",
                            scrollClassName:
                              "min-h-0 overflow-y-auto overscroll-contain px-toolbar py-3 focus-visible:outline-2 focus-visible:outline-ring",
                            scrollProps: {
                              id: `${F}-${e}`,
                              role: H ? "tabpanel" : "region",
                              "aria-labelledby": H ? `${F}-${e}-tab` : void 0,
                              "aria-label": H ? void 0 : q.formatMessage(z.J[e]),
                              tabIndex: 0,
                              style: { scrollPaddingBottom: B },
                            },
                            children: (0, n.jsx)("div", {
                              style: { paddingBottom: B },
                              children:
                                V.includes(e) &&
                                ("views" === e
                                  ? (0, n.jsx)(K, { documentType: R, active: "views" === G, pageId: N })
                                  : (0, n.jsx)(O, { document: M, onRevealSection: U, pageId: N })),
                            }),
                          }),
                  },
                  e,
                ),
              )),
              (_[35] = $),
              (_[36] = B),
              (_[37] = H),
              (_[38] = M),
              (_[39] = R),
              (_[40] = F),
              (_[41] = q),
              (_[42] = U),
              (_[43] = N),
              (_[44] = A),
              (_[45] = G),
              (_[46] = S),
              (_[47] = k),
              (_[48] = V),
              (_[49] = b))
            : (b = _[49]),
          _[50] !== y || _[51] !== x || _[52] !== b || _[53] !== g || _[54] !== h
            ? ((w = (0, n.jsxs)("div", {
                "data-codex-escape-boundary": !0,
                ref: L,
                className: "flex min-h-0 flex-1 flex-col",
                onKeyDown: g,
                onFocusCapture: h,
                onBlurCapture: m,
                children: [y, x, b],
              })),
              (_[50] = y),
              (_[51] = x),
              (_[52] = b),
              (_[53] = g),
              (_[54] = h),
              (_[55] = w))
            : (w = _[55]),
          w)
    }
  },
  TGoC(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      s = a("fo2r"),
      l = a("SPnB"),
      r = a("dJBt"),
      o = a("OWtl"),
      d = a("NRR1"),
      c = a("hlkZ")
    function u(e) {
      let t,
        a,
        u,
        g,
        h = (0, i.c)(18),
        { directPermissionsPending: m, pageId: f } = e,
        v = (0, s.gh)(o.u),
        y = (0, s.Ul)(d.DO),
        x = (0, s.Ul)(l.chatGptAuthenticatedUserId$),
        { accountUserId: b } = (0, s.Ul)(l.PO)
      h[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { enabled: !1 }), (h[0] = t)) : (t = h[0])
      let { data: w, refetch: _ } = (0, s._U)(c.VB, f, t)
      return null != y &&
        (m ||
          (w?.metadata.access.can_read === !0 &&
            null == w.metadata.deleted_at &&
            !1 === w.metadata.display_metadata_included))
        ? (h[1] !== y || h[2] !== b || h[3] !== m || h[4] !== f || h[5] !== x
            ? ((a = JSON.stringify([y, x, b, f, m])),
              (h[1] = y),
              (h[2] = b),
              (h[3] = m),
              (h[4] = f),
              (h[5] = x),
              (h[6] = a))
            : (a = h[6]),
          h[7] !== y || h[8] !== b || h[9] !== m || h[10] !== f || h[11] !== _ || h[12] !== v || h[13] !== x
            ? ((u = () => {
                if (
                  v.get(d.DO) === y &&
                  v.get(l.chatGptAuthenticatedUserId$) === x &&
                  v.get(l.PO).accountUserId === b
                ) {
                  if (m) return void _({ cancelRefetch: !1 })
                  v.query.fetch(c.VB, f).catch(p)
                }
              }),
              (h[7] = y),
              (h[8] = b),
              (h[9] = m),
              (h[10] = f),
              (h[11] = _),
              (h[12] = v),
              (h[13] = x),
              (h[14] = u))
            : (u = h[14]),
          h[15] !== a || h[16] !== u
            ? ((g = (0, n.jsx)(r.X, { requireVisibleAtPaint: !0, onPaint: u }, a)),
              (h[15] = a),
              (h[16] = u),
              (h[17] = g))
            : (g = h[17]),
          g)
        : null
    }
    function p() {}
    a.d(
      t,
      {},
      {
        J: function (e) {
          let t,
            a,
            l,
            r,
            o = (0, i.c)(6),
            { pageId: d } = e
          o[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { enabled: !1 }), (o[0] = t)) : (t = o[0])
          let { missingAncestorPageId: p } = (0, s._U)(c.jU, d, t)
          o[1] === Symbol.for("react.memo_cache_sentinel") ? ((a = { enabled: !1 }), (o[1] = a)) : (a = o[1])
          let { data: g } = (0, s._U)(c.VB, d, a)
          o[2] === Symbol.for("react.memo_cache_sentinel") ? ((l = { enabled: !1 }), (o[2] = l)) : (l = o[2])
          let { data: h } = (0, s._U)(c.QE, d, l),
            m =
              h?.capabilities_pending === !0 &&
              !0 !== h.metadata.capabilities_pending &&
              h.metadata.access.can_read &&
              !h.metadata.view_only &&
              null == h.metadata.deleted_at,
            f = m || g?.metadata.display_metadata_included === !1 ? d : (p ?? d)
          return (
            o[3] !== m || o[4] !== f
              ? ((r = (0, n.jsx)(u, { directPermissionsPending: m, pageId: f })), (o[3] = m), (o[4] = f), (o[5] = r))
              : (r = o[5]),
            r
          )
        },
      },
    )
  },
  uG2s(e, t, a) {
    a.d(
      t,
      {},
      {
        N: function (e, t, a, n) {
          let i,
            s = []
          for (let [l, r] of e.entries()) {
            let e = t[r],
              o = null == e ? 0 / 0 : Date.parse(e.changed_at)
            if (null == e || !Number.isFinite(o)) {
              i = void 0
              continue
            }
            let d = e.actor,
              c = i?.attribution.actor,
              u = d.account_user_id?.trim(),
              p = n?.(l) === !0
            if (
              null != i &&
              !p &&
              l !== a &&
              d.actor_type === c?.actor_type &&
              ("agent" !== d.actor_type || ("o" === d.agent_kind) == ("o" === c.agent_kind)) &&
              ("system" === d.actor_type || (u && u === c.account_user_id?.trim()))
            ) {
              ;((i.endIndex = l), o > Date.parse(i.attribution.changed_at) && (i.attribution = e))
              continue
            }
            let g = { attribution: e, blockId: r, blockChangedAt: e.changed_at, endIndex: l, index: l }
            ;(s.push(g), (i = p ? void 0 : g))
          }
          return s
        },
      },
    )
  },
  ljkw(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      s = a("fo2r"),
      l = a("AApV"),
      r = a("VsZQ"),
      o = a("H5Qk"),
      d = a("Uokk"),
      c = a("To5n"),
      u = a("E8Sp"),
      p = a("n5iL"),
      g = a("EFj1"),
      h = a("rmk3"),
      m = a("MrQ5"),
      f = a("bVeK"),
      v = a("Bbed"),
      y = a("UxN3"),
      x = a("rpnz"),
      b = a("pKVr"),
      w = a("Wj4L"),
      _ = a("zTDg"),
      I = a("e1xH"),
      k = a("Um9I"),
      S = a("nJVl"),
      A = a("CqWC"),
      j = a("Y8ST"),
      P = a("eLR8"),
      M = a("sO5n"),
      T = a("M14h"),
      C = a("qLyg"),
      E = a("sX33"),
      U = a("LqIC"),
      O = a("qyu6"),
      N = a("jYOp"),
      R = a("c5DH"),
      D = a("j33X"),
      q = a("D0Qt"),
      z = a("di3x"),
      F = a("Emb5"),
      L = a("hlkZ"),
      Y = a("I0MT"),
      B = a("OWtl"),
      K = a("OMIV")
    let $ = (0, v._)(async () => (await a.e(427174).then(() => a("kDvk"))).SpaceArchiveConfirmationDialog)
    function G(e) {
      return e.stopPropagation()
    }
    a.d(
      t,
      {},
      {
        x: function (e) {
          let t,
            a,
            v,
            V,
            W,
            H,
            J,
            Z,
            X,
            Q,
            ee,
            et,
            ea,
            en,
            ei,
            es,
            el,
            er,
            eo = (0, i.c)(64),
            {
              children: ed,
              editorView: ec,
              listFormattingCommands: eu,
              editorElement: ep,
              getMarkdown: eg,
              metadata: eh,
              onAttributionChange: em,
              onFloatingCommentsChange: ef,
              onOpenBack: ev,
              activityAction: ey,
              isScratch: ex,
              isSpaceHome: eb,
              showUnavailableActions: ew,
              includeDownload: e_,
              onShare: eI,
              onRename: ek,
              creationItems: eS,
              title: eA,
              pageId: ej,
              showAttribution: eP,
              showFloatingComments: eM,
              shortcutScope: eT,
              renderMenu: eC,
              isVisible: eE,
            } = e,
            eU = void 0 !== ex && ex,
            eO = void 0 !== eb && eb,
            eN = void 0 !== ew && ew,
            eR = void 0 === e_ || e_,
            eD = void 0 !== eP && eP,
            eq = void 0 === eM || eM,
            ez = void 0 === eT ? "page" : eT,
            eF = void 0 === eE || eE,
            eL = (0, s.gh)(B.u)
          ;((0, s.Ul)(O.$),
            eo[0] !== eh ? ((t = null != eh && "page" === (0, w.th)(eh)), (eo[0] = eh), (eo[1] = t)) : (t = eo[1]))
          let eY = t,
            { exportToGoogleDrive: eB, connectDialog: eK } = (0, M.i)(eF && eR && !eU && eY)
          eo[2] !== ej
            ? ((a = new URLSearchParams({ target: "page", page_id: ej })), (eo[2] = ej), (eo[3] = a))
            : (a = eo[3])
          let e$ = `?${a}`
          eo[4] !== e$ ? ((v = { pathname: "/codex/deeplink", search: e$ }), (eo[4] = e$), (eo[5] = v)) : (v = eo[5])
          let eG = (0, c.$P)(v),
            eV = (0, l.useRef)(null),
            eW = () => eV.current?.focus({ preventScroll: !0 }),
            [eH, eJ] = (0, l.useState)(!1),
            eZ = (0, s._U)(eH ? E.TB : void 0, ej),
            eX = (0, r.A)(),
            eQ = (0, s.Ul)(L.DO)
          eo[6] !== ej ? ((V = (0, x.sD)(ej)), (eo[6] = ej), (eo[7] = V)) : (V = eo[7])
          let e0 = V,
            e1 = (0, s._U)(L.jU, ej),
            { isSpaceRoot: e2, space: e5 } = e1,
            e3 = (0, s._U)(K.JW, "889208228"),
            e7 = eF && !eU && !e0,
            e4 = !0 === (0, s._U)(e7 && (0, D.b)(eh, e1) ? K.JW : null, "2744572089"),
            e6 = (0, s._U)(e7 && (e3 || e4) ? D.G : null, ej),
            e8 = (0, s._U)(K.JW, "4043188516"),
            e9 = (0, s._U)(!e8 || !eF || eU || e0 || eO || eh?.access.can_write !== !0 ? null : Y.ZQ, ej),
            te = (0, s._U)(null == e9 ? null : Y.kS, ej),
            tt =
              null == e6 || null == eh
                ? []
                : (0, N.Ch)({
                    metadata: eh,
                    context: e1,
                    forSpacePlugin: e4,
                    saving: e6.isPending,
                    onSelect: (e) => e6.mutate({ metadata: eh, enabled: e }),
                  }),
            ta = (0, s.Ul)(L.WL),
            tn = (0, s.Ul)(L.DP),
            ti = (0, s.Ul)(I.Xk),
            ts = ti && !eU && !e0 && !eO && !0 !== e2
          ;(eo[8] === Symbol.for("react.memo_cache_sentinel") ? ((W = { enabled: !1 }), (eo[8] = W)) : (W = eo[8]),
            (0, s._U)(eH && ts ? L.VB : void 0, ej, W),
            eo[9] === Symbol.for("react.memo_cache_sentinel") ? ((H = { enabled: !1 }), (eo[9] = H)) : (H = eo[9]))
          let tl = (0, s._U)(eH && ts ? L.QE : void 0, ej, H),
            tr =
              "completed" === (0, s._U)(eH && ti ? U.T1 : void 0, ej) &&
              eh?.access.can_read === !0 &&
              tl?.isFetching === !0,
            to = eF && !eU && !e0 && (!0 === e2 || ti) && e5?.backing_type === "drive"
          eo[10] !== to ? ((J = { enabled: to }), (eo[10] = to), (eo[11] = J)) : (J = eo[11])
          let td = (0, s._U)(b.t5, e5?.id ?? "", J),
            tc = eF && !0 === e2
          eo[12] !== tc ? ((Z = { enabled: tc }), (eo[12] = tc), (eo[13] = Z)) : (Z = eo[13])
          let tu = (0, s._U)(k.jy, eh ?? ej, Z)
          eo[14] !== tu || eo[15] !== e5?.interaction_mode || eo[16] !== td
            ? ((X = (0, q.lv)(td, (0, k.wI)(e5?.interaction_mode, tu))),
              (eo[14] = tu),
              (eo[15] = e5?.interaction_mode),
              (eo[16] = td),
              (eo[17] = X))
            : (X = eo[17])
          let tp = X,
            [tg, th] = (0, l.useState)(null),
            [tm, tf] = (0, l.useState)(null)
          eo[18] !== e0 || eo[19] !== eU || eo[20] !== e2 || eo[21] !== eh
            ? ((Q = !eU && !e0 && (0, j.un)(eh) && !1 === e2),
              (eo[18] = e0),
              (eo[19] = eU),
              (eo[20] = e2),
              (eo[21] = eh),
              (eo[22] = Q))
            : (Q = eo[22])
          let tv = Q,
            ty = eO && tp.canArchive,
            tx = ta.includes(ej),
            tb = (e2 && null != e5 && tn.includes(e5.id)) || tx,
            tw = (0, s._U)(p.X1, "copyPageLink"),
            t_ = eh?.document_type ?? "page",
            tI = e2 ? e5?.id : void 0
          eo[23] !== e4 || eo[24] !== tI || eo[25] !== tp
            ? ((ee = e4 && null != tI && tp.canCreatePage ? (0, n.jsx)(R.l, { spaceId: tI }) : null),
              (eo[23] = e4),
              (eo[24] = tI),
              (eo[25] = tp),
              (eo[26] = ee))
            : (ee = eo[26])
          let tk = ee
          eo[27] !== ej || eo[28] !== tI || eo[29] !== eL
            ? ((et = () => {
                ;(0, T.CF)(eL, ej, tI)
              }),
              (eo[27] = ej),
              (eo[28] = tI),
              (eo[29] = eL),
              (eo[30] = et))
            : (et = eo[30])
          let tS = et
          eo[31] !== ep?.current || eo[32] !== ec || eo[33] !== eF || eo[34] !== ez
            ? ((ea = (e, t) => {
                let a = ec?.dom ?? ep?.current
                if (
                  !eF ||
                  e?.originBrowserTab != null ||
                  null == a ||
                  ec?.isDestroyed ||
                  !a.checkVisibility() ||
                  ("editor" === ez && (null != ec ? !ec.hasFocus() : !a.contains(a.ownerDocument.activeElement)))
                )
                  return !1
                if (e?.originPanel != null)
                  return (
                    a
                      .closest("[data-app-shell-tab-panel-controller]")
                      ?.getAttribute("data-app-shell-tab-panel-controller") === e.originPanel
                  )
                let n = a.ownerDocument.activeElement,
                  i = n?.closest('[role="tabpanel"]'),
                  s = a.closest('[role="tabpanel"]')
                return (
                  t?.contains(n) ||
                  i === s ||
                  (null != s &&
                    n
                      ?.closest('[role="tab"][aria-selected="true"]')
                      ?.closest("[data-tab-id]")
                      ?.getAttribute("data-tab-id") === s.getAttribute("data-tab-id"))
                )
              }),
              (eo[31] = ep?.current),
              (eo[32] = ec),
              (eo[33] = eF),
              (eo[34] = ez),
              (eo[35] = ea))
            : (ea = eo[35])
          let tA = ea
          ;((0, g.K)("copyPageLink", tS, { enabled: !eU && !e0, isActive: (e) => tA(e, eV.current) }),
            e2 && null != e5
              ? (en = () => (0, L.RW)(eL, e5.id, !tb))
              : (!1 === e2 || (null == e2 && null != e5 && e5.root_page_id !== ej)) &&
                (en = () => (0, L.WZ)(eL, ej, !tx)))
          let tj = (e, t, a, i) => {
            var s
            let l, r, c
            return (0, n.jsxs)(n.Fragment, {
              children: [
                !1,
                null,
                (0, n.jsx)(n.Fragment, {
                  children:
                    ((s = void 0 === i ? ey : i),
                    (l = void 0 === t ? eC : t),
                    (r = void 0 === s ? ey : s),
                    (c = () => {
                      let t
                      eh?.access.can_read === !0 &&
                        null == eh.deleted_at &&
                        (e2 ? null != e5 && (t = { kind: "space", id: e5.id }) : (t = { kind: "page", id: ej }))
                      let a = (0, j.Zf)({
                        scope: eL,
                        page: eh,
                        exportToGoogleDrive: eB,
                        templateAction:
                          null == te || null == e9
                            ? void 0
                            : {
                                marked: (te.isPending ? te.variables : void 0) ?? e9,
                                saving: te.isPending,
                                onSelect: () => te.mutate(!e9),
                              },
                        skillItems: tt,
                        pageId: ej,
                        isScratch: eU,
                        showUnavailableActions: eN,
                        title: eA ?? eh?.title ?? ej,
                        canRename: void 0 === ek ? eh?.access.can_write === !0 : null != ek,
                        onRename: ek ? () => ek(eW) : void 0,
                        creationItems: eS,
                        isPinned: tb,
                        organizationItems: [
                          ...(ts ? (0, F.getPageMoveMenuItems)(eL, ej, { status: eZ, refreshingAfterMove: tr }) : []),
                        ],
                        reportTarget: t,
                        rootSpaceId: tI,
                        getMarkdown: eg ?? void 0,
                        canCopyMarkdown: null != eg,
                        includeDownload: eR,
                        canExportDocument: eY,
                        onShare:
                          null == e
                            ? void 0
                            : () => {
                                ;(eW(), e())
                              },
                        onTogglePinned: en,
                      })
                      if (eU || (e0 && !eN)) return a
                      if (
                        (a.push({ id: "page-editor-separator", type: "separator" }),
                        null != ef &&
                          a.push({
                            id: "page-floating-comments",
                            type: "checkbox",
                            checked: eq,
                            closeOnSelect: !0,
                            ...(0, j.XB)({ 16: f.TmP, 20: f.izo }),
                            message: (0, o.zR)({
                              id: "codex.space.page.comments.floating.toggle",
                              defaultMessage: "Show floating comments",
                            }),
                            onSelect: () => ef(!eq),
                          }),
                        null != em &&
                          a.push({
                            id: "page-attribution",
                            type: "checkbox",
                            checked: eD,
                            closeOnSelect: !0,
                            ...(0, j.XB)({ 16: f.JSV, 20: f.AdZ }),
                            message: (0, o.zR)({
                              id: "codex.space.page.attribution.toggle",
                              defaultMessage: "Show attribution",
                            }),
                            onSelect: () => em(!eD),
                          }),
                        a.push({
                          id: "page-activity",
                          type: r?.checked == null ? void 0 : "checkbox",
                          checked: r?.checked,
                          closeOnSelect: !0,
                          ...(0, j.XB)({ 16: f.KM4, 20: f.tGx }),
                          enabled: !e0 && null != eQ && null != r,
                          message: (0, o.zR)({
                            id: "codex.space.page.actions.activity.byDocumentType",
                            defaultMessage:
                              "{documentType, select, granola_presentation {Slide activity} granola_workbook {Sheet activity} dashboard {Version history} other {Page activity}}",
                          }),
                          messageValues: { documentType: t_ },
                          selectAfterClose: "dashboard" === t_,
                          onSelect: r?.onSelect,
                        }),
                        null != ev &&
                          a.push(
                            { id: "page-back-separator", type: "separator" },
                            {
                              id: "back-of-page",
                              message: j.Nh.backOfPage,
                              messageValues: { documentType: t_ },
                              ...(0, j.XB)({ 16: f.oQS, 20: f.hXV }),
                              selectAfterClose: !0,
                              onSelect: ev,
                            },
                          ),
                        a.push(...(0, j.Sm)(eL, ej, tv ? () => th(ej) : void 0, eN && !e2 && !eh?.is_space_root)),
                        e2 && null != e5)
                      ) {
                        if (eL.get(L.DO) !== eQ) return []
                        ;(!eO &&
                          !eU &&
                          eL.get(I.Vy) &&
                          a.unshift({
                            id: "open-overview-space",
                            message: (0, o.zR)({
                              id: "codex.space.page.actions.openSpace",
                              defaultMessage: "Open Space",
                            }),
                            icon: (0, n.jsx)(z.O, { spaceId: e5.id, size: "leading" }),
                            onSelect: () => {
                              eL.get(L.DO) === eQ && (0, u.oo)(eL, (0, S.Lm)(e5.id))
                            },
                          }),
                          ty &&
                            (a.push({ id: "space-delete-separator", type: "separator" }),
                            a.push({
                              id: "archive-space",
                              message: j.Nh.archiveSpace,
                              ...(0, j.XB)({ 16: f.cSG, 20: f.zwW }, j.lf.archive),
                              tone: "destructive",
                              selectAfterClose: !0,
                              onSelect: () => tf(e5.id),
                            })))
                      }
                      return a
                    }),
                    (0, n.jsx)(h.t, {
                      align: "end",
                      trigger: "click",
                      preserveBrowserContextMenu: !0,
                      disableNative: null != l || ts || null != tk,
                      renderDropdown: (e) =>
                        null != l
                          ? l({ ...e, trailingItems: tk }, eV)
                          : (0, n.jsxs)(m.Ab, { ...e, children: [e.children, tk] }),
                      onBeforeOpen: ts ? () => (0, A.jN)(eL, ej, eh) : void 0,
                      onOpenChange: (e) => {
                        ;(eJ(e), e && (ts && eh?.access.can_write && C.O.prefetch(eL), a?.(!0)))
                      },
                      onAfterClose: () => a?.(!1),
                      getItems: c,
                      open: eH,
                      items: eH ? c() : void 0,
                      renderItem: (e) =>
                        "page-attribution" === e.id
                          ? (0, n.jsx)(m.ms.CheckboxItem, {
                              checked: eD,
                              closeOnSelect: e.closeOnSelect,
                              leftIcon: (0, n.jsx)(y.b5, { icon: { 16: f.JSV, 20: f.AdZ } }),
                              onCheckedChange: em,
                              children: (0, n.jsx)(d.A, { ...e.message }),
                            })
                          : "page-floating-comments" === e.id
                            ? (0, n.jsx)(m.ms.CheckboxItem, {
                                checked: eq,
                                closeOnSelect: e.closeOnSelect,
                                leftIcon: (0, n.jsx)(y.b5, { icon: { 16: f.TmP, 20: f.izo } }),
                                onCheckedChange: ef,
                                children: (0, n.jsx)(d.A, { ...e.message }),
                              })
                            : void 0,
                      shortcuts: { "copy-page-link": tw },
                      onCloseAutoFocus: (e) => {
                        ec?.hasFocus() && e.preventDefault()
                      },
                      children: (0, n.jsx)(_.p, {
                        ref: eV,
                        onClick: G,
                        label: eX.formatMessage(
                          {
                            id: "codex.space.page.actions.menu.byDocumentType",
                            defaultMessage:
                              "{documentType, select, granola_presentation {Slide actions} granola_workbook {Sheet actions} other {Page actions}}",
                          },
                          { documentType: t_ },
                        ),
                        children: (0, n.jsx)(y.b5, { icon: { 16: f.l0Y, 20: f.e4G } }),
                      }),
                    })),
                }),
              ],
            })
          }
          eo[36] !== eu || eo[37] !== ec || eo[38] !== tA || eo[39] !== eh?.access.can_write
            ? ((ei =
                null != ec &&
                null != eu &&
                (0, n.jsx)(eu, { canWrite: eh?.access.can_write === !0, editorView: ec, isPageActive: tA })),
              (eo[36] = eu),
              (eo[37] = ec),
              (eo[38] = tA),
              (eo[39] = eh?.access.can_write),
              (eo[40] = ei))
            : (ei = eo[40])
          let tP = null == ed ? tj(eI) : ed(tj)
          return (
            eo[41] !== tg ||
            eo[42] !== tv ||
            eo[43] !== eF ||
            eo[44] !== eh ||
            eo[45] !== ej ||
            eo[46] !== th ||
            eo[47] !== eA
              ? ((es =
                  eF && tv && tg === ej
                    ? (0, n.jsx)(P.F, {
                        pageId: ej,
                        pageTitle: eA ?? eh?.title,
                        hasChildren: eh?.has_children,
                        documentType: null == eh ? void 0 : (0, w.th)(eh),
                        onClose: () => th(null),
                      })
                    : null),
                (eo[41] = tg),
                (eo[42] = tv),
                (eo[43] = eF),
                (eo[44] = eh),
                (eo[45] = ej),
                (eo[46] = th),
                (eo[47] = eA),
                (eo[48] = es))
              : (es = eo[48]),
            eo[49] !== tm ||
            eo[50] !== ty ||
            eo[51] !== e2 ||
            eo[52] !== eF ||
            eo[53] !== eh?.title ||
            eo[54] !== tf ||
            eo[55] !== e5 ||
            eo[56] !== eA
              ? ((el =
                  eF && ty && e2 && null != e5 && tm === e5.id
                    ? (0, n.jsx)($, {
                        spaceId: e5.id,
                        spaceName: eA ?? eh?.title ?? e5.name,
                        rootPageId: e5.root_page_id,
                        onClose: () => tf(null),
                      })
                    : null),
                (eo[49] = tm),
                (eo[50] = ty),
                (eo[51] = e2),
                (eo[52] = eF),
                (eo[53] = eh?.title),
                (eo[54] = tf),
                (eo[55] = e5),
                (eo[56] = eA),
                (eo[57] = el))
              : (el = eo[57]),
            eo[58] !== eK || eo[59] !== ei || eo[60] !== tP || eo[61] !== es || eo[62] !== el
              ? ((er = (0, n.jsxs)(n.Fragment, { children: [ei, tP, eK, es, el] })),
                (eo[58] = eK),
                (eo[59] = ei),
                (eo[60] = tP),
                (eo[61] = es),
                (eo[62] = el),
                (eo[63] = er))
              : (er = eo[63]),
            er
          )
        },
      },
    )
  },
  sbEV(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      s = a("Uokk")
    a.d(
      t,
      {},
      {
        v: function (e) {
          let t,
            a = (0, i.c)(2),
            { documentType: l } = e,
            r = void 0 === l ? "page" : l
          return (
            a[0] !== r
              ? ((t = (0, n.jsx)(s.A, {
                  id: "pages.edit.limitExceeded.byDocumentType",
                  values: { documentType: r },
                  defaultMessage:
                    "{documentType, select, granola_presentation {That change would make this slide too large, so it was not saved} granola_workbook {That change would make this sheet too large, so it was not saved} other {That change would make this page too large, so it was not saved}}",
                })),
                (a[0] = r),
                (a[1] = t))
              : (t = a[1]),
            t
          )
        },
      },
    )
  },
  c5DH(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      s = a("fo2r"),
      l = a("Uokk"),
      r = a("To5n"),
      o = a("SPnB"),
      d = a("MrQ5"),
      c = a("bVeK"),
      u = a("UxN3"),
      p = a("SGsN"),
      g = a("svjy"),
      h = a("NRR1"),
      m = a("k7G6"),
      f = a("OWtl"),
      v = a("kK7d"),
      y = a("gBtt")
    let x = (0, s.c4)(f.u, (e, { get: t, scope: a }) => {
      let n = t(h.DO),
        i = t(o.chatGptAuthenticatedUserId$)
      return {
        mutationKey: ["space", "publish-plugin", n, i, e],
        mutationFn: async () => {
          let t = (0, h.hI)(a, n, i)
          try {
            ;(t.signal.throwIfAborted(),
              await v.CodexRequest.safePost("/spaces/v2/{space_id}/skill-plugin/refresh", {
                parameters: { path: { space_id: e } },
                signal: t.signal,
              }),
              t.signal.throwIfAborted(),
              a
                .get(p.Id)
                .info(
                  a
                    .get(g.g)
                    .formatMessage({
                      id: "codex.pages.skills.publishQueued",
                      defaultMessage: "Plugin publication queued. Check back in about five minutes",
                    }),
                ))
          } catch {
            t.signal.aborted ||
              a
                .get(p.Id)
                .danger(
                  a
                    .get(g.g)
                    .formatMessage({
                      id: "codex.pages.skills.publishError",
                      defaultMessage: "Couldn\u2019t confirm the publish request",
                    }),
                  { errorAnalytics: { toastId: "codex.pages.skills.publishError" } },
                )
          } finally {
            ;(t.stop(), t.signal.aborted || (await a.query.invalidate(y.s, e)))
          }
        },
      }
    })
    a.d(
      t,
      {},
      {
        l: function (e) {
          let t,
            a,
            o,
            p,
            g,
            h,
            f,
            v,
            b = (0, i.c)(24),
            { spaceId: w } = e,
            _ = (0, r.Zp)(),
            { data: I, isError: k, isFetching: S, refetch: A } = (0, s._U)(y.s, w),
            j = (0, s._U)(x, w)
          if (null == I && !k) return null
          let P = I?.plugin_id,
            M = I?.reason,
            T = k ? "unknown" : I?.status,
            C = k || "pending" === T || "publishing" === T || "retrying" === T,
            E = "completed" === T && ("release_updated" === M || "release_unchanged" === M) && null != P
          b[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, n.jsx)(u.b5, { icon: { 16: c.Dli, 20: c.wdY } })), (b[0] = t))
            : (t = b[0])
          let U = t
          ;(b[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, n.jsx)(d.ms.Separator, {})), (b[1] = a))
            : (a = b[1]),
            b[2] !== M || b[3] !== E || b[4] !== T
              ? ((o =
                  !E &&
                  "idle" !== T &&
                  "pending" !== T &&
                  (0, n.jsx)(d.ms.SectionLabel, {
                    children: (0, n.jsx)("span", {
                      className: "text-sm text-secondary",
                      role: "status",
                      children: (0, n.jsx)(l.A, {
                        id: "codex.pages.skills.publishStatus",
                        defaultMessage:
                          "{state, select, publishing {Publishing\u2026} retrying {Retrying\u2026} failed {Publish failed} no_grant {Permission required} no_eligible_skills {No eligible skills} other {Plugin status unavailable}}",
                        values: { state: "skipped" === T ? M : T },
                      }),
                    }),
                  })),
                (b[2] = M),
                (b[3] = E),
                (b[4] = T),
                (b[5] = o))
              : (o = b[5]))
          let O = j.isPending || S
          return (
            b[6] !== C || b[7] !== j || b[8] !== A
              ? ((p = (e) => {
                  C ? (e.preventDefault(), A()) : j.mutate()
                }),
                (b[6] = C),
                (b[7] = j),
                (b[8] = A),
                (b[9] = p))
              : (p = b[9]),
            b[10] !== C
              ? ((g = C
                  ? (0, n.jsx)(l.A, { id: "codex.pages.skills.checkStatus", defaultMessage: "Check status" })
                  : (0, n.jsx)(l.A, { id: "codex.pages.skills.publishPlugin", defaultMessage: "Publish plugin" })),
                (b[10] = C),
                (b[11] = g))
              : (g = b[11]),
            b[12] !== O || b[13] !== p || b[14] !== g
              ? ((h = (0, n.jsx)(d.ms.Item, { leftIcon: U, disabled: O, onSelect: p, children: g })),
                (b[12] = O),
                (b[13] = p),
                (b[14] = g),
                (b[15] = h))
              : (h = b[15]),
            b[16] !== _ || b[17] !== P || b[18] !== E
              ? ((f =
                  E &&
                  (0, n.jsx)(d.ms.Item, {
                    leftIcon: U,
                    onSelect: () => (0, m.Uz)(P, _),
                    children: (0, n.jsx)(l.A, {
                      id: "codex.pages.skills.viewPlugin",
                      defaultMessage: "View published plugin",
                    }),
                  })),
                (b[16] = _),
                (b[17] = P),
                (b[18] = E),
                (b[19] = f))
              : (f = b[19]),
            b[20] !== o || b[21] !== h || b[22] !== f
              ? ((v = (0, n.jsxs)(n.Fragment, { children: [a, o, h, f] })),
                (b[20] = o),
                (b[21] = h),
                (b[22] = f),
                (b[23] = v))
              : (v = b[23]),
            v
          )
        },
      },
    )
  },
  D0Qt(e, t, a) {
    var n = a("SPnB"),
      i = a("VDGE"),
      s = a("pKVr"),
      l = a("Um9I"),
      r = a("CqWC"),
      o = a("hlkZ")
    function d(e, t) {
      let a = "id" in t ? t.id : t.space_id,
        { queryHash: i, queryKey: d } = e.queryClient.defaultQueryOptions(e.query.getOptions(o.ZQ, a)),
        u = e.queryClient.getQueryCache().get(i)
      if (u?.state.status !== "success" || u.isStaleByTime(1 / 0)) return
      let p = e.query.getData(o.ZQ, a)
      if (p?.id !== a || p.root_page_id !== t.root_page_id) return
      let g = (0, r.sh)(e, p.root_page_id, e.get(o.DO), e.get(n.chatGptAuthenticatedUserId$))
      if (g?.drive_space_id === a)
        return c(
          e.get(s.t5, a),
          (0, l.wI)(
            "id" in t ? t.interaction_mode : void 0,
            e.query.getData(o.sK)?.items.find((e) => e.id === a)?.interaction_mode,
            p.interaction_mode,
          ),
        )
    }
    function c(e, t) {
      return "request_changes" === t
        ? { canArchive: !1, canCreatePage: !1, canOpenSharing: !1 }
        : { canArchive: e?.canDelete === !0, canCreatePage: e?.canWrite === !0, canOpenSharing: e?.canShare === !0 }
    }
    a.d(
      t,
      {},
      {
        jf: d,
        lv: c,
        n8: async function (e, t, a) {
          try {
            let n = await e.query.fetch(o.ZQ, t.space_id)
            if (a.aborted || n.id !== t.space_id || n.root_page_id !== t.root_page_id || "drive" !== n.backing_type)
              return !1
            let i = await (0, s.hj)(e, t.space_id)
            if (a.aborted) return !1
            if (i?.canWrite !== !0) return i?.canWrite
            return d(e, t)?.canCreatePage
          } catch (e) {
            if (a.aborted || (e instanceof i.fk && [403, 404, 410].includes(e.status))) return !1
            return
          }
        },
        xH: async function (e, t) {
          let a = "id" in t ? t.id : t.space_id,
            n = await (0, s.hj)(e, a).catch(() => void 0),
            i = (0, l.wI)(
              "id" in t ? t.interaction_mode : void 0,
              e.query.getData(o.sK)?.items.find((e) => e.id === a)?.interaction_mode,
              e.query.getData(o.ZQ, a)?.interaction_mode,
            )
          return (null == i && e.query.getOrFetch(o.ZQ, a).catch(() => {}), c(n, i))
        },
      },
    )
  },
  xQB9(e, t, a) {
    a.d(t, { S: () => K })
    var n = a("meUz"),
      i = a("SPnB"),
      s = a("eA5w"),
      l = a("TYK1"),
      r = a("aPIw"),
      o = a("WSqI"),
      d = a("pkoC"),
      c = a.n(d),
      u = a("zkY4"),
      p = a("Bl5Q"),
      g = a("PkQL"),
      h = a("uOFa"),
      m = a("RAsy"),
      f = a("LnAF"),
      v = a("Isak"),
      y = a("DD2M"),
      x = a("fAj4"),
      b = a("LoSp"),
      w = a("Kwur"),
      _ = a("mt4D"),
      I = a("xKli"),
      k = a("Ld2s"),
      S = a("svjy"),
      A = a("GaA7")
    a("G5p6")
    var j = a("OMIV"),
      P = a("LulU"),
      M = a("yI91"),
      T = a("Nwp9"),
      C = a("Hrc4"),
      E = a("MtDh"),
      U = a("jiwy"),
      O = a("opxc"),
      N = a("uQmz"),
      R = a("uzqr"),
      D = a("k3jg"),
      q = a("MZvE"),
      z = a("gE5T"),
      F = a("aqtt"),
      L = a("v9CB")
    let Y = (0, T.m3)("cloud-orbit-composer-sends-v1", {})
    async function B(e, t, a) {
      let n = { stack: [], error: void 0, hasError: !1 }
      try {
        let i = (0, r._)(n, await A.appServices.workspaceFiles.read({ hostId: e, path: t, representation: "blob" }), !1)
        if (!("blob" in i)) throw Error("Attachment contents were not returned as a blob")
        return new File([(0, M.K)(i.blob)], a, { type: (0, u.lookup)(a) || "application/octet-stream" })
      } catch (e) {
        ;((n.error = e), (n.hasError = !0))
      } finally {
        ;(0, o._)(n)
      }
    }
    async function K({
      scope: e,
      accountId: t,
      owner: a,
      threadId: r,
      prompt: o,
      pageId: d,
      requestId: u,
      personalDotId: A,
      beforeSend: M,
    }) {
      let T = e.get(i.chatGptAuthenticatedUserId$)
      if (null == T) throw new DOMException("Page comment owner changed", "AbortError")
      let $ = () => {
        let n = e.get(i.Kw) === a || (e.get(i.MS) && e.get(i.o8) === a)
        if (e.get(i.chatGptAuthenticatedAccountId$) !== t || e.get(i.chatGptAuthenticatedUserId$) !== T || !n)
          throw new DOMException("Page comment owner changed", "AbortError")
      }
      if (($(), !e.get(U.VK))) throw Error("page_comment_orbit_unavailable")
      let G = (0, n.JXB)(r),
        V = await e.query.getOrFetch(l.cloudAeonByThreadId$, G)
      if (($(), !(0, l.h2)(V, G))) throw Error("page_comment_orbit_unavailable")
      let W = () => {
        if (($(), !e.get(U.VK))) throw Error("page_comment_orbit_unavailable")
        if (null != A) {
          let t = e.query.getData(l.cloudAeonByThreadId$, G)
          if (
            t?.id !== A ||
            "active" !== t.status ||
            t.active_root_thread_id !== r ||
            "shared" === t.scope ||
            null != t.service_account_account_user_id
          )
            throw Error("page_checkbox_dot_unavailable")
        }
        M()
      }
      ;(W(),
        await (async function ({
          scope: e,
          conversationId: t,
          hostId: a,
          context: s,
          replyToMessageId: r,
          requestId: o,
          pageComment: d,
          pageContext: u,
          entryPoint: A = "conversation",
          beforeSend: M,
          conversations: T,
          onOptimisticMessage: K,
        }) {
          let $,
            G,
            V = e.get(i.chatGptAuthenticatedAccountId$),
            W = e.get(i.chatGptAuthenticatedUserId$),
            H = e.get(i.kf),
            J = "loaded" === H.status && "personal" === H.structure ? W : e.get(i.Kw)
          if ("loaded" !== H.status || null == V || null == W || null == J) throw (0, z.t)(e)
          let Z = () => {
              if (!(0, i.MI)(e, { accountId: V, userId: W }))
                throw new DOMException("Messaging account changed", "AbortError")
            },
            X = new AbortController(),
            Q = (0, z.createNativeMessagingApi)({
              scope: e,
              accountId: V,
              userId: W,
              accountUserId: J,
              conversationId: t,
              entryPoint: A,
              beforeSend: M,
              signal: X.signal,
              waitForUploads: async (e) => {
                await $?.waitForRequest(e)
              },
              markSubmitted: async (e) => {
                await $?.markSubmitted(e)
              },
              rejectRequest: async (e) => {
                await $?.rejectRequest(e)
              },
              completeRequest: (e) => (G = $?.completeRequest(e)) ?? Promise.resolve(),
            }),
            ee = (t) => (
              null == $ &&
                ($ = (0, O.C)({
                  scope: e,
                  media: Q.media,
                  signal: X.signal,
                  roomId: t,
                  accountId: V,
                  userId: W,
                  intl: e.get(S.g),
                })),
              $
            )
          try {
            let i = JSON.stringify([V, W, t]),
              A = (0, v.A)(
                JSON.stringify({
                  ...s,
                  replyToMessageId: r,
                  requestId: o,
                  pageComment: d,
                  pageContext: u,
                  ideContext: void 0,
                  inAppBrowserContext: void 0,
                }),
                v.A.URL,
              ),
              M = e.get(Y)[i]
            if (M?.draftId !== A) {
              let v = await (0, k.t)(e, s, async (i) => {
                if (((0, U.qo)(e), (0, I.Fc)(i).responseItems.length > 0)) throw new L.oy(n.mHE)
                let s = e.query.snapshot(l.cloudAeonByThreadId$, t),
                  v = await s.getOrFetch()
                if (null == v) throw (0, z.t)(e)
                let k = v.messaging_room_id
                if ("shared" === v.scope) (Z(), (k = await e.query.getOrFetch(q.K, v.id)), Z())
                else if (null == k) {
                  let e = await w.Request.safePost("/tbo/{tbo_id}/messaging-room", {
                    additionalHeaders: { [n.zBc]: V },
                    parameters: { path: { tbo_id: v.id } },
                  })
                  ;((k = e.messaging_room_id), await s.cancel(), s.setData(e))
                }
                if (null == k) throw (0, z.t)(e)
                let S = e.get(j.JW, "451195040"),
                  [A, M] = c()(i.commentAttachments, (e) => (0, h.X8)(e) || (S && (0, N.j0)(e))),
                  T = 0 === A.length ? i : { ...i, commentAttachments: M },
                  { attachments: C, appshotContexts: E } = await (async function (e, t, a, i, s) {
                    let l = new AbortController().signal,
                      r = [...(e.uploadedFileAttachments ?? []), ...(e.pastedTextAttachments ?? [])].flatMap(
                        ({ upload: e }) => e ?? [],
                      )
                    if (r.some((e) => null != e.accountId && e.accountId !== a))
                      throw new DOMException("Attachment account changed", "AbortError")
                    let o = (e.pastedTextAttachments ?? []).flatMap((e) =>
                        null == e.file ? [] : [{ file: e.file, hostId: e.hostId ?? t }],
                      ),
                      d = [
                        ...(0, m.Y)(e.fileAttachments)
                          .filter((e) => !(0, n.skP)(e) && !o.some((t) => t.file.fsPath === e.fsPath))
                          .map((e) => async () => {
                            let a = await (0, _.Ge)(e)
                            return null == a
                              ? B(t, e.fsPath, e.label)
                              : new File([a.bytes], e.label, { type: a.mimeType ?? "application/octet-stream" })
                          }),
                        ...o.map((e) => () => B(e.hostId, e.file.fsPath, e.file.label)),
                        ...r.map((e) => async () => {
                          let t = await (0, b.fetchChatGptFileBlob)({
                            conversationId: null,
                            target: { type: "file-id", fileId: e.fileId },
                            signal: l,
                          })
                          return new File([t], e.fileName, { type: t.type })
                        }),
                      ],
                      c = (e.appshotContexts ?? []).filter((e) => null != e.imageDataUrl || null != e.imagePath),
                      u =
                        e.imageAttachments.length +
                        (e.mcpAppModelContextAttachments ?? []).reduce((e, t) => e + (0, g.U1)(t).length, 0),
                      h = (0, f.v)(e, !0).flatMap((t, a) => {
                        let n = c[a - u],
                          i = n?.imageName ?? e.imageAttachments[a]?.filename ?? "image.png"
                        return "image" === t.type && "url" in t
                          ? [{ appshot: n, read: async () => (0, P.bX)(t.url, i).file }]
                          : "localImage" === t.type
                            ? [{ appshot: n, read: () => B("local", t.path, i) }]
                            : []
                      }),
                      v = await (0, p.Ay)(
                        [...d.map((e) => ({ read: e, appshot: void 0 })), ...h],
                        async ({ read: e, appshot: t }) => {
                          let a = await e(),
                            n = await s.upload(i, a, { signal: l, onProgress: () => {} })
                          return {
                            attachment: (0, F.UZ)({
                              id: n.fileId,
                              roomId: i,
                              name: a.name,
                              mimeType: a.type,
                              sizeBytes: a.size,
                              previewUrl: "",
                              status: "complete",
                              fileId: n.fileId,
                            }),
                            appshot: t,
                          }
                        },
                        { concurrency: 3 },
                      )
                    return {
                      attachments: v.map(({ attachment: e }) => e),
                      appshotContexts: (e.appshotContexts ?? []).map((e) => {
                        let t = v.find((t) => t.appshot === e)
                        return null == t ? e : { ...e, imageName: t.attachment.fileId, imagePath: null }
                      }),
                    }
                  })(T, a, V, k, Q.media),
                  O =
                    A.length > 0
                      ? await ee(k).prepare(
                          A,
                          C.map((e) => e.fileId),
                        )
                      : void 0
                for (let t of E) (0, x.D)(e, t.bundleIdentifier, t.imageName, t.appIconDataUrl)
                let Y = await (0, D.O)(e, T.prompt, T.threadReferences),
                  K = {
                    roomId: k,
                    text: (0, I.kv)({ ...T, ...Y, appshotContexts: E }),
                    requestId: o ?? (0, y.A)(),
                    pageComment: d,
                    pageContext: u,
                    replyToMessageId: r,
                    attachmentIds: [...C.map((e) => e.fileId), ...(O?.attachments.map((e) => e.fileId) ?? [])],
                    messageMetadata: O?.messageMetadata,
                  }
                if (null != O) {
                  let e = {
                    createdAt: new Date().toISOString(),
                    comments: await Promise.all(
                      A.map(async (e, t) => ({ id: (0, N.qh)(e, t), digest: await (0, R.h)([e]) })),
                    ),
                  }
                  await ee(k).retainRequest(K, e)
                }
                return { request: K, attachments: [...C, ...(O?.attachments ?? [])] }
              })
              ;((M = { draftId: A, ...v }), e.set(Y, (e) => ({ ...e, [i]: M })))
            }
            if (
              ((0, N.Yi)(M.request.messageMetadata).length > 0 && ee(M.request.roomId),
              Z(),
              (0, E.VJ)(t) || "stopped" === e.get(E.NU, t))
            ) {
              let a = await (0, C.jP)(e, t)
              if ("unconfirmed" === a)
                throw new L.oy(
                  e
                    .get(S.g)
                    .formatMessage(
                      {
                        id: "restricted.aeon.messaging.resumeUnconfirmed.productName",
                        defaultMessage: "Could not confirm that your {dot} resumed",
                        description:
                          "Error when sending a message is stopped because resuming the user's agent has an unknown outcome. dot is a common noun for the agent and must remain untranslated.",
                      },
                      { dot: "dot" },
                    ),
                )
            }
            let { request: O } = M,
              $ = T?.get(O.roomId).messages.find((e) => e.id === O.replyToMessageId)
            ;(K?.(O.requestId),
              T?.addOptimistic(
                (0, F.$G)(
                  null == M.attachments ? { ...O, text: s.prompt } : O,
                  J,
                  M.attachments ?? [],
                  null == O.replyToMessageId
                    ? null
                    : { messageId: O.replyToMessageId, text: $?.text ?? "", author: $?.senderName ?? "" },
                ),
              ))
            try {
              let e = await Q.client.send(M.request, { retry: !!M.deliveryUnknown })
              T?.delivered(O.roomId, O.requestId, e)
            } catch (t) {
              throw (
                T?.removeOptimistic(O.roomId, O.requestId),
                t instanceof L.Kr &&
                  t.deliveryUnknown &&
                  e.set(Y, (e) =>
                    e[i]?.request.requestId !== M.request.requestId ? e : { ...e, [i]: { ...M, deliveryUnknown: !0 } },
                  ),
                t
              )
            }
            e.set(Y, (e) => {
              if (e[i]?.request.requestId !== M.request.requestId) return e
              let t = { ...e }
              return (delete t[i], t)
            })
          } finally {
            ;(await G?.catch(() => {}), X.abort())
          }
        })({
          scope: e,
          conversationId: G,
          hostId: (0, s.Y)(),
          context: { prompt: o, addedFiles: [], fileAttachments: [], imageAttachments: [], ideContext: null },
          requestId: u,
          pageContext: null == u ? { page_id: d } : void 0,
          beforeSend: W,
        }),
        $())
    }
  },
  xXff(e, t, a) {
    var n = a("TwV4")
    a.d(
      t,
      {},
      {
        d: function (e) {
          return e.units.every(
            (e, t) =>
              ("markdown" === e.kind || (0 === t && "agent_instructions" === e.kind)) && "" === e.markdown.trim(),
          )
        },
        g: function (e) {
          return e.content.content.every((e, t) =>
            e.type.name === n.PY && 0 === t
              ? e.content.content.every((e) => "paragraph" === e.type.name && 0 === e.content.size)
              : "paragraph" === e.type.name && 0 === e.content.size,
          )
        },
      },
    )
  },
  eK1D(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      s = a("wTzC"),
      l = a("yi0u"),
      r = a("Uokk"),
      o = a("NraH")
    a.d(
      t,
      {},
      {
        A: function () {
          let e,
            t = (0, i.c)(1)
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(r.A, {
                  id: "codex.space.page.title.limit",
                  defaultMessage: "Titles can contain up to {limit} characters",
                  values: { limit: l.AmG },
                })),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        },
        j: function (e) {
          let t,
            a,
            l = (0, i.c)(6),
            { limit: r, session: d, pageId: c } = e,
            u = c ?? d?.id
          return (
            l[0] !== r || l[1] !== d
              ? ((t = () => {
                  let e = d?.getErrorContext()
                  return {
                    isOfflineEngine: e?.isOfflineEngine,
                    nativeDocumentType: e?.nativeDocumentType,
                    signal: e?.signal,
                    isCurrent: e?.isCurrent,
                    deliveryOptions: e?.deliveryOptions,
                    realtimeSessionId: e?.realtimeSessionId,
                    client: e?.client,
                    failureBoundary: "EDITOR_ADMISSION",
                    recoveryDiagnostics: {
                      stage: "local_size_check",
                      detail: "unspecified",
                      rejectionSource: "client",
                      disposition: "editor_not_admitted",
                      limitDimension: "title" === r ? "title_scalars" : "markdown_bytes",
                    },
                  }
                }),
                (l[0] = r),
                (l[1] = d),
                (l[2] = t))
              : (t = l[2]),
            l[3] !== u || l[4] !== t
              ? ((a = (0, n.jsx)(o.O, {
                  operation: "pages.realtime.notice",
                  pageId: u,
                  errorUiType: s.CodexPagesErrorUiType.CODEX_PAGES_ERROR_UI_TYPE_SYNC_WARNING,
                  errorUiPresentation: "toast",
                  pagesErrorCode: "page_limit_exceeded",
                  getErrorContext: t,
                })),
                (l[3] = u),
                (l[4] = t),
                (l[5] = a))
              : (a = l[5]),
            a
          )
        },
      },
    )
  },
  H7Ld(e, t, a) {
    var n = a("YWcr"),
      i = a("rS3J"),
      s = a("tQpF")
    function l({ defaultPrompt: e, pluginDisplayName: t, pluginId: a }) {
      let s = `[@${t}](${(0, i.b4)((0, n.vt)(a))})`
      return `${s} ${e?.trim() ?? ""}`
    }
    function r(e, t) {
      let a = (0, n.kI)(e)
      return a ? { path: t, iconSmall: a } : void 0
    }
    a.d(
      t,
      {},
      {
        D3: function ({ defaultPrompt: e, plugin: t, pluginDisplayName: a }) {
          let i = t.plugin.id
          return {
            prefillPrompt: l({ defaultPrompt: e, pluginDisplayName: a, pluginId: i }),
            prefillPluginMentionIcon: r(t, (0, n.vt)(i)),
          }
        },
        Dy: function (e) {
          return e?.map((e) => e.trim()).find((e) => e.length > 0) ?? null
        },
        KH: l,
        h0: "deep-research-workflow@openai-curated-remote",
        zg: function (e, t, a = "") {
          let n = (0, s.Pr)(t),
            l = (0, i.xR)(`@${e.name ?? t.displayName}`, n)
          return {
            activeProject: null,
            codexAppMode: "chat",
            prefillPrompt: `${l} ${a}`,
            prefillPluginMentionIcon: r(t, n),
            startInSidebar: !0,
          }
        },
      },
    )
  },
  gbnW(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      s = a("fo2r"),
      l = a("AApV"),
      r = a("H5Qk"),
      o = a("VsZQ"),
      d = a("Uokk"),
      c = a("gyrn"),
      u = a("ygO2"),
      p = a("fUne"),
      g = a("mUDD"),
      h = a("zLIa"),
      m = a("SGsN"),
      f = a("IIBl"),
      v = a("OWtl")
    let y = (0, r.YK)({
      title: { id: "sidebarElectron.renameThreadDialogTitle", defaultMessage: "Rename chat" },
      subtitle: { id: "sidebarElectron.renameThreadDialogSubtitle", defaultMessage: "Keep it short and recognizable" },
      placeholder: { id: "sidebarElectron.renameThreadDialogPlaceholder", defaultMessage: "Add a title\u2026" },
      ariaLabel: { id: "sidebarElectron.renameThreadDialogAriaLabel", defaultMessage: "Chat title" },
      submit: { id: "sidebarElectron.renameThreadDialogSave", defaultMessage: "Save" },
    })
    function x(e) {
      let t,
        a,
        r,
        x,
        w,
        _,
        I,
        k,
        S,
        A,
        j,
        P,
        M,
        T,
        C,
        E,
        U,
        O,
        N,
        R,
        D,
        q,
        z,
        F = (0, i.c)(77),
        {
          protectedProjectId: L,
          initialValue: Y,
          maxLength: B,
          pattern: K,
          requireNonEmpty: $,
          trimOnSave: G,
          saveInBackground: V,
          onCloseAutoFocus: W,
          onClose: H,
          onSave: J,
          messages: Z,
        } = e,
        X = void 0 !== $ && $,
        Q = void 0 !== G && G,
        ee = void 0 !== V && V,
        et = void 0 === Z ? y : Z,
        ea = (0, s.gh)(v.u),
        en = (0, s.Ul)(null != L ? c.cz : null),
        ei = null != L && en?.projectId !== L
      ;(F[0] !== H || F[1] !== ei
        ? ((t = () => {
            ei && H()
          }),
          (a = [H, ei]),
          (F[0] = H),
          (F[1] = ei),
          (F[2] = t),
          (F[3] = a))
        : ((t = F[2]), (a = F[3])),
        (0, l.useEffect)(t, a))
      let es = (0, o.A)(),
        el = (0, l.useRef)(null),
        [er, eo] = (0, l.useState)(Y),
        [ed, ec] = (0, l.useState)(!1),
        [eu, ep] = (0, l.useState)(null)
      F[4] !== er ? ((r = er.trim()), (F[4] = er), (F[5] = r)) : (r = F[5])
      let eg = r,
        eh = ed || (X && 0 === eg.length)
      F[6] !== es ||
      F[7] !== H ||
      F[8] !== J ||
      F[9] !== eh ||
      F[10] !== ee ||
      F[11] !== ea ||
      F[12] !== Q ||
      F[13] !== eg ||
      F[14] !== er
        ? ((x = async (e) => {
            if ((e.preventDefault(), eh)) {
              ;(el.current?.focus(), el.current?.select())
              return
            }
            ;(ec(!0), ep(null), ee && H())
            try {
              let e = await J(Q ? eg : er)
              ee || !1 === e || H()
            } catch (t) {
              let e = (0, f.ym)(t) ? f.Bw.rejected : b
              ee
                ? ea
                    .get(m.Id)
                    .danger(es.formatMessage(e), { errorAnalytics: { toastId: "sidebarRenameDialog.saveFailed" } })
                : ep(e)
            }
            ee || ec(!1)
          }),
          (F[6] = es),
          (F[7] = H),
          (F[8] = J),
          (F[9] = eh),
          (F[10] = ee),
          (F[11] = ea),
          (F[12] = Q),
          (F[13] = eg),
          (F[14] = er),
          (F[15] = x))
        : (x = F[15])
      let em = x
      if (ei) return null
      ;(F[16] !== ed || F[17] !== H
        ? ((w = (e) => {
            e || ed || H()
          }),
          (F[16] = ed),
          (F[17] = H),
          (F[18] = w))
        : (w = F[18]),
        F[19] !== W ? ((_ = { onCloseAutoFocus: W }), (F[19] = W), (F[20] = _)) : (_ = F[20]))
      let ef = !ed
      ;(F[21] !== em
        ? ((I = (e) => {
            em(e)
          }),
          (F[21] = em),
          (F[22] = I))
        : (I = F[22]),
        F[23] !== et.title || F[24] !== et.values
          ? ((k = (0, n.jsx)(p.L3, { children: (0, n.jsx)(d.A, { ...et.title, values: et.values }) })),
            (F[23] = et.title),
            (F[24] = et.values),
            (F[25] = k))
          : (k = F[25]),
        F[26] !== et.subtitle || F[27] !== et.values
          ? ((S = (0, n.jsx)(p.rr, { children: (0, n.jsx)(d.A, { ...et.subtitle, values: et.values }) })),
            (F[26] = et.subtitle),
            (F[27] = et.values),
            (F[28] = S))
          : (S = F[28]),
        F[29] !== k || F[30] !== S
          ? ((A = (0, n.jsx)(g.OO, { children: (0, n.jsx)(g.c7, { title: k, subtitle: S }) })),
            (F[29] = k),
            (F[30] = S),
            (F[31] = A))
          : (A = F[31]))
      let ev = er === Y ? void 0 : K
      ;(F[32] === Symbol.for("react.memo_cache_sentinel")
        ? ((j = (e) => eo(e.target.value)), (F[32] = j))
        : (j = F[32]),
        F[33] !== es || F[34] !== et.placeholder || F[35] !== et.values
          ? ((P = es.formatMessage(et.placeholder, et.values)),
            (F[33] = es),
            (F[34] = et.placeholder),
            (F[35] = et.values),
            (F[36] = P))
          : (P = F[36]),
        F[37] !== es || F[38] !== et.ariaLabel || F[39] !== et.values
          ? ((M = es.formatMessage(et.ariaLabel, et.values)),
            (F[37] = es),
            (F[38] = et.ariaLabel),
            (F[39] = et.values),
            (F[40] = M))
          : (M = F[40]))
      let ey = (!!X && 0 === eg.length) || void 0
      ;(F[41] !== ed || F[42] !== B || F[43] !== ev || F[44] !== P || F[45] !== M || F[46] !== ey || F[47] !== er
        ? ((T = (0, n.jsx)(h.pd, {
            ref: el,
            readOnly: ed,
            value: er,
            maxLength: B,
            pattern: ev,
            onChange: j,
            placeholder: P,
            "aria-label": M,
            "aria-invalid": ey,
          })),
          (F[41] = ed),
          (F[42] = B),
          (F[43] = ev),
          (F[44] = P),
          (F[45] = M),
          (F[46] = ey),
          (F[47] = er),
          (F[48] = T))
        : (T = F[48]),
        F[49] !== eu
          ? ((C =
              null != eu
                ? (0, n.jsx)("div", {
                    className: "text-sm text-danger",
                    role: "alert",
                    children: (0, n.jsx)(d.A, { ...eu }),
                  })
                : null),
            (F[49] = eu),
            (F[50] = C))
          : (C = F[50]),
        F[51] !== T || F[52] !== C
          ? ((E = (0, n.jsxs)(g.OO, { className: "gap-2", children: [T, C] })), (F[51] = T), (F[52] = C), (F[53] = E))
          : (E = F[53]),
        F[54] === Symbol.for("react.memo_cache_sentinel")
          ? ((U = (0, n.jsx)(d.A, { id: "sidebarElectron.renameThreadDialogCancel", defaultMessage: "Cancel" })),
            (F[54] = U))
          : (U = F[54]),
        F[55] !== ed || F[56] !== H
          ? ((O = (0, n.jsx)(u.$, { color: "outline", type: "button", disabled: ed, onClick: H, children: U })),
            (F[55] = ed),
            (F[56] = H),
            (F[57] = O))
          : (O = F[57]))
      let ex = et.submit ?? y.submit
      return (
        F[58] !== ex ? ((N = (0, n.jsx)(d.A, { ...ex })), (F[58] = ex), (F[59] = N)) : (N = F[59]),
        F[60] !== ed || F[61] !== eh || F[62] !== N
          ? ((R = (0, n.jsx)(u.$, { color: "primary", type: "submit", disabled: eh, loading: ed, children: N })),
            (F[60] = ed),
            (F[61] = eh),
            (F[62] = N),
            (F[63] = R))
          : (R = F[63]),
        F[64] !== O || F[65] !== R
          ? ((D = (0, n.jsx)(g.OO, { children: (0, n.jsxs)(g.Es, { children: [O, R] }) })),
            (F[64] = O),
            (F[65] = R),
            (F[66] = D))
          : (D = F[66]),
        F[67] !== I || F[68] !== A || F[69] !== E || F[70] !== D
          ? ((q = (0, n.jsxs)(g.R4, { as: "form", onSubmit: I, children: [A, E, D] })),
            (F[67] = I),
            (F[68] = A),
            (F[69] = E),
            (F[70] = D),
            (F[71] = q))
          : (q = F[71]),
        F[72] !== _ || F[73] !== ef || F[74] !== q || F[75] !== w
          ? ((z = (0, n.jsx)(p.lG, {
              open: !0,
              onOpenChange: w,
              contentProps: _,
              showDialogClose: ef,
              size: "compact",
              children: q,
            })),
            (F[72] = _),
            (F[73] = ef),
            (F[74] = q),
            (F[75] = w),
            (F[76] = z))
          : (z = F[76]),
        z
      )
    }
    let b = (0, r.zR)({
      id: "sidebarElectron.renameThreadSaveFailed",
      defaultMessage: "Couldn't save your changes. Try again",
    })
    a.d(
      t,
      {},
      {
        SidebarRenameDialog: function (e) {
          let t,
            a = (0, i.c)(3),
            s = e.draftKey ?? e.initialValue
          return (
            a[0] !== e || a[1] !== s
              ? ((t = (0, n.jsx)(x, { ...e }, s)), (a[0] = e), (a[1] = s), (a[2] = t))
              : (t = a[2]),
            t
          )
        },
      },
    )
  },
  aHFa(e, t, a) {
    var n = a("vXwH")
    let i = a("rvFo").D.THIRTY_SECONDS,
      s = new WeakMap()
    a.d(
      t,
      {},
      {
        D5: i,
        VR: async function (e, t) {
          let a = e.getQueryCache().build(e, t),
            l = "error" === a.state.status
          if (a.isActive() || (!l && !a.isStaleByTime(i))) return
          let r = {}
          "idle" === a.state.fetchStatus && s.set(a, r)
          let o = a.state.dataUpdateCount + 1,
            d = new n.z(e, { ...t, enabled: !1 }).subscribe(() => {}),
            c = !1,
            u = e.getQueryCache().subscribe((e) => {
              e.query === a && "updated" === e.type && "invalidate" === e.action.type && (c = !0)
            })
          try {
            if (
              (await e.fetchInfiniteQuery({
                ...t,
                staleTime: l ? 0 : i,
                retry: (e, n) => a.isActive() && "function" == typeof t.retry && t.retry(e, n),
              }),
              a.state.dataUpdateCount !== o)
            )
              return
            if (c) return void e.invalidateQueries({ queryKey: t.queryKey, exact: !0 })
            r.dataUpdateCount = o
          } catch {
          } finally {
            ;(u(), d())
          }
        },
        ZC: function (e) {
          s.delete(e)
        },
        vh: function (e) {
          return (
            "success" === e.state.status && s.get(e)?.dataUpdateCount === e.state.dataUpdateCount && !e.isStaleByTime(i)
          )
        },
      },
    )
  },
  iTWO(e, t, a) {
    let n = (0, a("xvF4").a)({
      name: "arrow-rotate-clockwise-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.641846, y: 1.641113, width: 12.716797, height: 12.716797 },
        visualBounds: { x: 1.641846, y: 1.641113, width: 12.716797, height: 12.716797 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.641846, y: 1.641113, width: 12.716797, height: 12.716797 },
        center: { x: 8.000244, y: 7.999512 },
        insets: { top: 1.641113, right: 1.641357, bottom: 1.64209, left: 1.641846 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.000244, y: 7.999512 }, foreground: { x: 8.000244, y: 7.999512 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8 1.6375c2.225 0 4.175 1.1375 5.3125 2.8625v-1.3625c0-0.2875 0.225-0.525 0.525-0.525 0.2875 0 0.525 0.2375 0.525 0.525v2.9125c0 0.3-0.2375 0.525-0.525 0.525h-2.6c-0.2875 0-0.525-0.225-0.525-0.525 0-0.2875 0.2375-0.525 0.525-0.525h1.4625c-0.8875-1.6875-2.6625-2.8375-4.7-2.8375-2.9375 0-5.3125 2.375-5.3125 5.3125 0 2.925 2.375 5.3125 5.3125 5.3125 2.525 0 4.6375-1.7625 5.175-4.1375 0.0625-0.275 0.35-0.45 0.625-0.3875 0.2875 0.0625 0.4625 0.3375 0.4 0.625-0.6375 2.8375-3.175 4.95-6.2 4.95-3.5125 0-6.3625-2.85-6.3625-6.3625 0-3.5125 2.85-6.3625 6.3625-6.3625z" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { E: n })
  },
  p75t(e, t, a) {
    let n = (0, a("xvF4").a)({
      name: "cloud-arrow-up-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.057861, y: 2.416992, width: 13.883789, height: 11.576172 },
        visualBounds: { x: 1.057861, y: 2.416992, width: 13.883789, height: 11.576172 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.057861, y: 2.416992, width: 13.883789, height: 11.576172 },
        center: { x: 7.999756, y: 8.205078 },
        insets: { top: 2.416992, right: 1.05835, bottom: 2.006836, left: 1.057861 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999756, y: 8.205078 }, foreground: { x: 7.999756, y: 8.205078 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M7.7125 7.6375c0.2-0.1375 0.475-0.1125 0.6625 0.075l1.925 1.925c0.2 0.2 0.2 0.5375 0 0.7375-0.2125 0.2-0.5375 0.2-0.75 0l-1.025-1.025v4.1125c0 0.3-0.2375 0.525-0.525 0.525-0.2875 0-0.525-0.225-0.525-0.525v-4.1125l-1.025 1.025c-0.2125 0.2-0.5375 0.2-0.75 0-0.2-0.2-0.2-0.5375 0-0.7375l1.925-1.925 0.0875-0.075z" fill="currentColor"/> <path d="M8 2.4125c2.25 0 4.1125 1.7125 4.35 3.9 1.4625 0.2375 2.5875 1.5125 2.5875 3.05 0 1.7-1.375 3.0875-3.0875 3.0875-0.2875 0-0.525-0.2375-0.525-0.525 0-0.2875 0.2375-0.525 0.525-0.525 1.125 0 2.0375-0.9125 2.0375-2.0375 0-1.125-0.9125-2.05-2.0375-2.05-0.2875 0-0.525-0.225-0.525-0.525 0-1.8375-1.4875-3.325-3.325-3.325-1.45 0-2.7 0.9375-3.15 2.25-0.0625 0.1875-0.225 0.325-0.425 0.35-1.3125 0.175-2.3125 1.3-2.3125 2.65 0 1.3 0.9125 2.3875 2.1375 2.6375 0.2875 0.05 0.475 0.3375 0.4125 0.6125-0.05 0.2875-0.3375 0.475-0.6125 0.4125-1.7125-0.35-2.9875-1.85-2.9875-3.6625 0-1.775 1.2375-3.2625 2.9125-3.6375 0.6625-1.5625 2.2125-2.6625 4.025-2.6625z" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { h: n })
  },
  d7Mj(e, t, a) {
    let n = (0, a("xvF4").a)({
      name: "cloud-arrow-up-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.314209, y: 3.012695, width: 17.37207, height: 14.487305 },
        visualBounds: { x: 1.314209, y: 3.012695, width: 17.37207, height: 14.487305 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.314209, y: 3.012695, width: 17.37207, height: 14.487305 },
        center: { x: 10.000244, y: 10.256348 },
        insets: { top: 3.012695, right: 1.313721, bottom: 2.5, left: 1.314209 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 10.000244, y: 10.256348 },
          foreground: { x: 10.000244, y: 10.256348 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M9.64063 9.54688c0.25-0.17188 0.60937-0.14063 0.82812 0.07812l2.40625 2.40625c0.26563 0.26563 0.26563 0.6875 0 0.9375-0.26562 0.26563-0.67187 0.26563-0.9375 0l-1.26562-1.26562v5.125c0 0.375-0.29688 0.67187-0.67188 0.67187-0.35937 0-0.67187-0.29687-0.67187-0.67187v-5.125l-1.26563 1.26562c-0.25 0.26563-0.67187 0.26563-0.9375 0-0.26562-0.25-0.26562-0.67187 0-0.9375l2.40625-2.40625 0.10938-0.07812z" fill="currentColor"/> <path d="M10 3.01563c2.8125 0 5.14063 2.125 5.4375 4.85937 1.84375 0.29688 3.25 1.90625 3.25 3.82813 0 2.14062-1.73437 3.875-3.875 3.875-0.375 0-0.67187-0.29688-0.67187-0.67188 0-0.35937 0.29687-0.65625 0.67187-0.65625 1.40625 0 2.54688-1.14062 2.54688-2.54687 0-1.40625-1.14063-2.54688-2.54688-2.54688-0.375 0-0.67187-0.29687-0.67187-0.67187 0-2.28125-1.84375-4.14063-4.14063-4.14063-1.8125 0-3.35937 1.17188-3.92187 2.79688-0.07813 0.23437-0.29688 0.40625-0.54688 0.4375-1.625 0.21875-2.89062 1.625-2.89062 3.3125 0 1.625 1.15625 2.96875 2.67187 3.28125 0.375 0.07812 0.59375 0.42187 0.53125 0.78125-0.07812 0.35937-0.42187 0.59375-0.78125 0.53125-2.14062-0.4375-3.75-2.32813-3.75-4.59375 0-2.21875 1.5625-4.09375 3.65625-4.5625 0.82813-1.95313 2.76563-3.3125 5.03125-3.3125z" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { a: n })
  },
  Eg2v(e, t, a) {
    let n = (0, a("xvF4").a)({
      name: "person-2-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 0.52356, y: 2.752441, width: 18.905411, height: 14.378418 },
        visualBounds: { x: 0.52356, y: 2.752441, width: 18.905411, height: 14.378418 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.52356, y: 2.752441, width: 18.905411, height: 14.378418 },
        center: { x: 9.976266, y: 9.94165 },
        insets: { top: 2.752441, right: 0.571029, bottom: 2.869141, left: 0.52356 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 9.976266, y: 9.94165 }, foreground: { x: 9.976266, y: 9.94165 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M6.70313 10.75c3.25 0 5.90625 2.48438 6.1875 5.65625 0.03125 0.35938-0.23438 0.6875-0.60938 0.71875-0.35937 0.03125-0.6875-0.23437-0.71875-0.60937-0.21875-2.48438-2.3125-4.4375-4.85937-4.4375-2.54688 0-4.64063 1.95312-4.85938 4.4375-0.03125 0.375-0.34375 0.64062-0.71875 0.60937-0.35937-0.03125-0.625-0.34375-0.59375-0.71875 0.26563-3.17187 2.9375-5.65625 6.17188-5.65625z" fill="currentColor"/> <path d="M14.17188 10.625c2.75 0 5.01562 2.125 5.25 4.8125 0.03125 0.375-0.23438 0.6875-0.59375 0.71875-0.375 0.03125-0.6875-0.23437-0.71875-0.59375-0.1875-2.01562-1.875-3.60937-3.9375-3.60937-0.26563 0-0.51563 0.03125-0.76563 0.07812-0.34375 0.07813-0.70312-0.15625-0.78125-0.51562-0.07812-0.35938 0.15625-0.70313 0.51563-0.78125 0.32812-0.07813 0.67187-0.10938 1.03125-0.10938z" fill="currentColor"/> <path d="M6.70313 2.75c1.95312 0 3.53125 1.57813 3.53125 3.53125 0 1.9375-1.57813 3.51563-3.53125 3.51563-1.9375 0-3.51563-1.57813-3.51563-3.51563 0-1.95312 1.57813-3.53125 3.51563-3.53125zM6.70313 4.07813c-1.20313 0-2.1875 0.98437-2.1875 2.20312 0 1.20313 0.98437 2.1875 2.1875 2.1875 1.21875 0 2.20312-0.98437 2.20312-2.1875 0-1.21875-0.98437-2.20312-2.20312-2.20312z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M14.34375 3.48438c1.67188 0 3.03125 1.375 3.03125 3.04687 0 1.6875-1.35937 3.04688-3.03125 3.04688-1.6875 0-3.04687-1.35938-3.04687-3.04688 0-1.67187 1.35937-3.04687 3.04687-3.04687zM14.34375 4.8125c-0.95312 0-1.71875 0.78125-1.71875 1.71875 0 0.95313 0.76563 1.71875 1.71875 1.71875 0.9375 0 1.70313-0.76562 1.70313-1.71875 0-0.9375-0.76563-1.71875-1.70313-1.71875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { s: n })
  },
  cFNI(e, t, a) {
    let n = (0, a("xvF4").a)({
      name: "person-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 2.343018, y: 1.311279, width: 11.313484, height: 13.236328 },
        visualBounds: { x: 2.343018, y: 1.311279, width: 11.313484, height: 13.236328 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.343018, y: 1.311279, width: 11.313484, height: 13.236328 },
        center: { x: 7.99976, y: 7.929443 },
        insets: { top: 1.311279, right: 2.343498, bottom: 1.452393, left: 2.343018 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.99976, y: 7.929443 }, foreground: { x: 7.99976, y: 7.929443 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8 8.8c2.9625 0 5.4 2.275 5.65 5.175 0.025 0.2875-0.1875 0.55-0.475 0.575-0.2875 0.025-0.5375-0.1875-0.5625-0.4875-0.2125-2.3625-2.2-4.2125-4.6125-4.2125-2.4125 0-4.4 1.85-4.6125 4.2125-0.025 0.3-0.275 0.5125-0.5625 0.4875-0.2875-0.025-0.5-0.2875-0.475-0.575 0.25-2.9 2.6875-5.175 5.65-5.175z" fill="currentColor"/> <path d="M8 1.3125c1.7625 0 3.175 1.425 3.175 3.175 0 1.7625-1.4125 3.1875-3.175 3.1875-1.7625 0-3.1875-1.425-3.1875-3.1875 0-1.75 1.425-3.175 3.1875-3.175zM8 2.3625c-1.175 0-2.125 0.95-2.125 2.125 0 1.1875 0.95 2.1375 2.125 2.1375 1.175 0 2.125-0.95 2.125-2.1375 0-1.175-0.95-2.125-2.125-2.125z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { x: n })
  },
}
//# sourceMappingURL=365122.04e06cc204.js.map
