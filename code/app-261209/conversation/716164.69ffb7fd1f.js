export const __rspack_esm_ids = [716164]
export const __webpack_modules__ = {
  nBWL(e, t, a) {
    a.d(t, { x: () => er })
    var s = a("alUj"),
      i = a("niyd"),
      n = a("JyQW"),
      o = a("cFNI"),
      l = a("Qj3r"),
      r = a("dMO9"),
      c = a.n(r),
      d = a("i5ac"),
      u = a.n(d),
      g = a("fo2r"),
      m = a("AApV"),
      p = a("Uokk"),
      h = a("VsZQ"),
      f = a("H5Qk"),
      x = a("Kwur"),
      b = a("ygO2"),
      v = a("aEel"),
      y = a("fUne"),
      _ = a("MrQ5"),
      j = a("HOLv"),
      w = a("bVeK"),
      C = a("RNul"),
      k = a("SGsN"),
      z = a("OWtl"),
      A = a("hZax"),
      M = a("sMz9"),
      N = a("rvFo"),
      T = a("wwvo"),
      P = a("lcic"),
      G = a("FAPe"),
      I = a("To5n"),
      S = a("OFP1"),
      U = a("h6fL"),
      D = a("OAko"),
      E = a("MM0V"),
      L = a("Bbed"),
      F = a("X6Vn"),
      O = a("jaeI"),
      q = a("JYRT"),
      K = a("DY7H"),
      R = a("bMrQ"),
      W = a("gNqU"),
      B = a("g2DC"),
      Z = a("hfkq"),
      J = a("slBk"),
      Y = a("tUlc"),
      V = a("qLHk")
    let $ = (0, L._)(
      async () => (await Promise.all([a.e(312708), a.e(57588)]).then(() => a("uC11"))).GptPluginMigrationDialog,
    )
    function H(e) {
      let t,
        a,
        n = (0, i.c)(14),
        { resource: o, onClose: l, onStartChat: r } = e,
        c = (0, A.Zj)("2160578039")
      n[0] !== o.gizmo.id || n[1] !== o.gizmo.migrated_plugin_id
        ? ((t = { gizmoId: o.gizmo.id, pluginId: o.gizmo.migrated_plugin_id }),
          (n[0] = o.gizmo.id),
          (n[1] = o.gizmo.migrated_plugin_id),
          (n[2] = t))
        : (t = n[2])
      let d = (0, g._U)(Z.f, t),
        u = c && !d && "gpt" === o.gizmo.gizmo_type ? o.gizmo.migrated_plugin_id : null
      if (null != u) {
        let e
        return (
          n[3] !== l || n[4] !== r || n[5] !== u || n[6] !== o
            ? ((e = (0, s.jsx)(Q, { resource: o, pluginId: u, onClose: l, onStartChat: r })),
              (n[3] = l),
              (n[4] = r),
              (n[5] = u),
              (n[6] = o),
              (n[7] = e))
            : (e = n[7]),
          e
        )
      }
      return 0 !== o.gizmo.live_version || d
        ? (n[8] !== c || n[9] !== l || n[10] !== r || n[11] !== d || n[12] !== o
            ? ((a = c
                ? (0, s.jsx)(X, { resource: o, remigration: d, onClose: l, onStartChat: r })
                : (0, s.jsx)(ee, { gizmoId: o.gizmo.id, onClick: () => r(o) })),
              (n[8] = c),
              (n[9] = l),
              (n[10] = r),
              (n[11] = d),
              (n[12] = o),
              (n[13] = a))
            : (a = n[13]),
          a)
        : null
    }
    function Q(e) {
      let t,
        a,
        n,
        o,
        l,
        r,
        c,
        d,
        u,
        m,
        h = (0, i.c)(39),
        { resource: f, pluginId: x, onClose: v, onStartChat: y } = e,
        _ = (0, g.gh)(z.u),
        w = (0, g.Ul)(V.S),
        C = (0, I.Zp)(),
        { data: k, isPending: A, isFetching: M, isError: N, refetch: T } = (0, g._U)(R.B, x),
        P = A || M,
        S = null != k && !P && !N
      h[0] !== f.gizmo.display.name
        ? ((t = f.gizmo.display.name.trim()), (h[0] = f.gizmo.display.name), (h[1] = t))
        : (t = h[1])
      let U = t,
        D = P || S
      if (N && !P) {
        let e
        ;(h[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(p.A, {
              id: "chatgptConversations.gpts.about.retryPluginAccess",
              defaultMessage: "Try again",
            })),
            (h[2] = e))
          : (e = h[2]),
          (a = e))
      } else if (k?.type === "admin") {
        let e
        ;(h[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(p.A, {
              id: "chatgptConversations.gpts.migration.viewPlugin",
              defaultMessage: "View Plugin",
            })),
            (h[3] = e))
          : (e = h[3]),
          (a = e))
      } else if (D) {
        let e
        ;(h[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(p.A, { id: "chatgptConversations.gpts.about.usePlugin", defaultMessage: "Use plugin" })),
            (h[4] = e))
          : (e = h[4]),
          (a = e))
      } else {
        let e
        ;(h[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(p.A, {
              id: "chatgptConversations.gpts.about.explorePlugins",
              defaultMessage: "Explore plugins",
            })),
            (h[5] = e))
          : (e = h[5]),
          (a = e))
      }
      if (N) {
        let e
        ;(h[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(p.A, {
              id: "chatgptConversations.gpts.about.pluginAccessError",
              defaultMessage: "We couldn\u2019t check your access to this plugin. Try again.",
            })),
            (h[6] = e))
          : (e = h[6]),
          (n = e))
      } else if (D)
        if (k?.type === "admin") {
          let e
          ;(h[8] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(p.A, {
                id: "chatgptConversations.gpts.about.migratedAdminDescription",
                defaultMessage: "This GPT has been migrated. You can view the plugin in workspace admin settings",
              })),
              (h[8] = e))
            : (e = h[8]),
            (n = e))
        } else if (U) {
          let e
          ;(h[9] !== U
            ? ((e = (0, s.jsx)(p.A, {
                id: "chatgptConversations.gpts.about.migratedDescriptionNamed",
                defaultMessage: "This GPT has been migrated. Use the plugin to continue using {gptName}.",
                values: { gptName: U },
              })),
              (h[9] = U),
              (h[10] = e))
            : (e = h[10]),
            (n = e))
        } else {
          let e
          ;(h[11] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(p.A, {
                id: "chatgptConversations.gpts.about.migratedDescription",
                defaultMessage: "This GPT has been migrated. Use the plugin to continue using it.",
              })),
              (h[11] = e))
            : (e = h[11]),
            (n = e))
        }
      else {
        let e
        ;(h[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(p.A, {
              id: "chatgptConversations.gpts.about.pluginAccessDenied",
              defaultMessage: "This plugin isn\u2019t available to you",
            })),
            (h[7] = e))
          : (e = h[7]),
          (n = e))
      }
      return (
        h[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, s.jsx)(j.I, { asset: G.k, className: "text-secondary" })), (h[12] = o))
          : (o = h[12]),
        h[13] !== U
          ? ((l = U
              ? (0, s.jsx)(p.A, {
                  id: "chatgptConversations.gpts.about.migratedNamedTitle",
                  defaultMessage: "{gptName} is now a plugin",
                  values: { gptName: U },
                })
              : (0, s.jsx)(p.A, {
                  id: "chatgptConversations.gpts.about.migratedTitle",
                  defaultMessage: "This GPT is now a plugin",
                })),
            (h[13] = U),
            (h[14] = l))
          : (l = h[14]),
        h[15] !== n || h[16] !== l
          ? ((r = (0, s.jsx)(E.l, { variant: "catalog", icon: o, title: l, content: n })),
            (h[15] = n),
            (h[16] = l),
            (h[17] = r))
          : (r = h[17]),
        h[18] !== S ||
        h[19] !== k ||
        h[20] !== N ||
        h[21] !== C ||
        h[22] !== v ||
        h[23] !== x ||
        h[24] !== T ||
        h[25] !== _
          ? ((c = () => {
              N ? T() : (v(), S ? (0, R.y)(_, x, k, C) : C("/plugins"))
            }),
            (h[18] = S),
            (h[19] = k),
            (h[20] = N),
            (h[21] = C),
            (h[22] = v),
            (h[23] = x),
            (h[24] = T),
            (h[25] = _),
            (h[26] = c))
          : (c = h[26]),
        h[27] !== P || h[28] !== a || h[29] !== c
          ? ((d = (0, s.jsx)(b.$, {
              className: "w-full",
              color: "primary",
              loading: P,
              size: "promotionalAction",
              onClick: c,
              children: a,
            })),
            (h[27] = P),
            (h[28] = a),
            (h[29] = c),
            (h[30] = d))
          : (d = h[30]),
        h[31] !== y || h[32] !== f || h[33] !== w
          ? ((u = w
              ? null
              : (0, s.jsx)(b.$, {
                  className: "w-full",
                  color: "ghostSecondary",
                  size: "promotionalLink",
                  onClick: () => y(f),
                  children: (0, s.jsx)(p.A, {
                    id: "chatgptConversations.gpts.about.keepUsingGpt",
                    defaultMessage: "Keep using GPT",
                  }),
                })),
            (h[31] = y),
            (h[32] = f),
            (h[33] = w),
            (h[34] = u))
          : (u = h[34]),
        h[35] !== r || h[36] !== d || h[37] !== u
          ? ((m = (0, s.jsxs)("div", { className: "flex flex-col gap-2", children: [r, d, u] })),
            (h[35] = r),
            (h[36] = d),
            (h[37] = u),
            (h[38] = m))
          : (m = h[38]),
        m
      )
    }
    function X(e) {
      let t,
        a,
        o,
        l,
        r,
        c,
        d,
        u,
        m,
        f,
        x,
        v,
        y,
        _,
        w = (0, i.c)(58),
        { resource: C, remigration: k, onClose: M, onStartChat: N } = e,
        T = (0, g.gh)(z.u),
        P = (0, I.Zp)(),
        L = (0, h.A)(),
        R = (0, A.Fj)("2513446768")
      w[0] !== R || w[1] !== L
        ? ((t = L.formatDate((0, J.l)(R.get("retirement_date", "")), {
            month: "long",
            day: "numeric",
            timeZone: "UTC",
          })),
          (w[0] = R),
          (w[1] = L),
          (w[2] = t))
        : (t = w[2])
      let Z = t,
        { accountId: Y, userId: V } = (0, U.As)()
      w[3] === Symbol.for("react.memo_cache_sentinel") ? ((a = { preview: !1 }), (w[3] = a)) : (a = w[3])
      let { data: H } = (0, D.YL)(void 0, a),
        Q = (0, g._U)(q.X, "2562735250")?.get("enabled", !1) === !0,
        X = (0, O.lo)(H, (0, A.Zj)("1355972088")),
        et = (0, A.Fj)("2826703856").get("enable_gpt_fe_controls", !1),
        {
          data: ea,
          isPending: es,
          isError: ei,
        } = (0, g._U)(S.Jk, Y ?? "", { enabled: null != Y && H?.id === Y && "workspace" === H.structure && (X || et) })
      if (
        Q &&
        X &&
        !ei &&
        (0, K.rP)({
          resource: C,
          remigration: k,
          account: H,
          accountId: Y,
          permissions: ea?.permissions,
          rbacEnabled: X,
        })
      ) {
        let e, t, a
        return (
          w[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(W.E_, { surface: "gpt" })), (w[4] = e))
            : (e = w[4]),
          w[5] !== N || w[6] !== C ? ((t = () => N(C)), (w[5] = N), (w[6] = C), (w[7] = t)) : (t = w[7]),
          w[8] !== C.gizmo.id || w[9] !== t
            ? ((a = (0, s.jsxs)("div", {
                className: "flex flex-col gap-2",
                children: [e, (0, s.jsx)(ee, { gizmoId: C.gizmo.id, onClick: t })],
              })),
              (w[8] = C.gizmo.id),
              (w[9] = t),
              (w[10] = a))
            : (a = w[10]),
          a
        )
      }
      if (!Q || !(0, K.l5)({ resource: C, remigration: k, account: H, accountId: Y, userId: V, enabled: !0 })) {
        let e, t, a, i
        return (
          w[11] !== P || w[12] !== M
            ? ((e = (0, s.jsx)(W.Xn, {
                currentGpt: !0,
                openTarget: "external-browser",
                onExplore: () => {
                  ;(M(), P("/plugins"))
                },
              })),
              (w[11] = P),
              (w[12] = M),
              (w[13] = e))
            : (e = w[13]),
          w[14] !== N || w[15] !== C ? ((t = () => N(C)), (w[14] = N), (w[15] = C), (w[16] = t)) : (t = w[16]),
          w[17] !== C.gizmo.id || w[18] !== t
            ? ((a = (0, s.jsx)(ee, { gizmoId: C.gizmo.id, onClick: t })),
              (w[17] = C.gizmo.id),
              (w[18] = t),
              (w[19] = a))
            : (a = w[19]),
          w[20] !== e || w[21] !== a
            ? ((i = (0, s.jsxs)("div", { className: "flex flex-col gap-2", children: [e, a] })),
              (w[20] = e),
              (w[21] = a),
              (w[22] = i))
            : (i = w[22]),
          i
        )
      }
      let en = (0, K.T8)({ account: H, rbacEnabled: et, permissions: ea?.permissions, isPending: es, isError: ei }),
        eo = (0, K.l2)({
          resource: C,
          remigration: k,
          account: H,
          accountId: Y,
          userId: V,
          enabled: !0,
          gptPermission: en,
        }),
        el = (0, O.Jg)(H, X, ea?.permissions)
      if ("allowed" !== en) {
        let e
        ;(w[23] !== en ? ((e = (0, s.jsx)(B.M, { permission: en })), (w[23] = en), (w[24] = e)) : (e = w[24]), (o = e))
      } else if (!el) {
        let e
        ;(w[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(p.A, {
              id: "chatgptConversations.gpts.migration.permissionRequired",
              defaultMessage: "Your workspace must allow you to use plugins to migrate this GPT",
            })),
            (w[25] = e))
          : (e = w[25]),
          (o = e))
      }
      ;(w[26] === Symbol.for("react.memo_cache_sentinel")
        ? ((l = (0, s.jsx)(j.I, { asset: G.k, className: "text-secondary" })), (w[26] = l))
        : (l = w[26]),
        w[27] !== Z
          ? ((r = (0, s.jsx)(p.A, {
              id: "chatgptConversations.gpts.about.migrateTitle",
              defaultMessage: "Migrate this GPT to a plugin by {deadline}",
              values: { deadline: Z },
            })),
            (w[27] = Z),
            (w[28] = r))
          : (r = w[28]),
        w[29] !== Z
          ? ((c = (0, s.jsx)(p.A, {
              id: "chatgptConversations.gpts.about.migrateDescription.editingLocked",
              defaultMessage:
                "Migrate to a plugin so people can keep using it after {deadline}. Once migrated, the original GPT can no longer be edited. You can make future updates to the plugin.",
              values: { deadline: Z },
            })),
            (w[29] = Z),
            (w[30] = c))
          : (c = w[30]),
        w[31] !== r || w[32] !== c
          ? ((d = (0, s.jsx)(E.l, { variant: "announcement", icon: l, title: r, content: c })),
            (w[31] = r),
            (w[32] = c),
            (w[33] = d))
          : (d = w[33]))
      let er = !el || !eo
      return (
        w[34] !== eo || w[35] !== el || w[36] !== M || w[37] !== k || w[38] !== C || w[39] !== T
          ? ((u = () => {
              eo && el && (M(), (0, F.qf)(T, $, { resource: C, remigration: k }))
            }),
            (w[34] = eo),
            (w[35] = el),
            (w[36] = M),
            (w[37] = k),
            (w[38] = C),
            (w[39] = T),
            (w[40] = u))
          : (u = w[40]),
        w[41] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, s.jsx)(p.A, {
              id: "chatgptConversations.gpts.migration.migrate",
              defaultMessage: "Migrate to plugin",
            })),
            (w[41] = m))
          : (m = w[41]),
        w[42] !== er || w[43] !== u
          ? ((f = (0, s.jsx)(b.$, {
              className: "w-full",
              "aria-disabled": er,
              color: "primary",
              size: "detailAction",
              onClick: u,
              children: m,
            })),
            (w[42] = er),
            (w[43] = u),
            (w[44] = f))
          : (f = w[44]),
        w[45] !== o || w[46] !== f
          ? ((x = (0, s.jsx)(n.m, { content: o, children: f })), (w[45] = o), (w[46] = f), (w[47] = x))
          : (x = w[47]),
        w[48] !== N || w[49] !== C ? ((v = () => N(C)), (w[48] = N), (w[49] = C), (w[50] = v)) : (v = w[50]),
        w[51] !== C.gizmo.id || w[52] !== v
          ? ((y = (0, s.jsx)(ee, { gizmoId: C.gizmo.id, secondary: !0, onClick: v })),
            (w[51] = C.gizmo.id),
            (w[52] = v),
            (w[53] = y))
          : (y = w[53]),
        w[54] !== x || w[55] !== y || w[56] !== d
          ? ((_ = (0, s.jsxs)("div", { className: "flex flex-col gap-2", children: [d, x, y] })),
            (w[54] = x),
            (w[55] = y),
            (w[56] = d),
            (w[57] = _))
          : (_ = w[57]),
        _
      )
    }
    function ee(e) {
      let t,
        a,
        n,
        o = (0, i.c)(10),
        { gizmoId: l, secondary: r, onClick: c } = e,
        d = void 0 !== r && r
      if ((0, g._U)(Y.b, l)) return null
      o[0] !== d
        ? ((t = d
            ? { alignment: "self-center", color: "ghostSecondary", size: "dialogGhost" }
            : { alignment: "h-12 w-full justify-center", color: "primary", size: "large" }),
          (o[0] = d),
          (o[1] = t))
        : (t = o[1])
      let u = t
      return (
        o[2] !== d
          ? ((a = d
              ? (0, s.jsx)("span", {
                  className: "underline decoration-from-font underline-offset-2",
                  children: (0, s.jsx)(p.A, {
                    id: "chatgptConversations.gpts.about.startChatLink",
                    defaultMessage: "Start chat",
                  }),
                })
              : (0, s.jsxs)(s.Fragment, {
                  children: [
                    (0, s.jsx)(w.VhP, {}),
                    (0, s.jsx)(p.A, { id: "chatgptConversations.gpts.about.startChat", defaultMessage: "Start Chat" }),
                  ],
                })),
            (o[2] = d),
            (o[3] = a))
          : (a = o[3]),
        o[4] !== u.alignment || o[5] !== u.color || o[6] !== u.size || o[7] !== c || o[8] !== a
          ? ((n = (0, s.jsx)(b.$, {
              className: u.alignment,
              color: u.color,
              radius: "full",
              size: u.size,
              onClick: c,
              children: a,
            })),
            (o[4] = u.alignment),
            (o[5] = u.color),
            (o[6] = u.size),
            (o[7] = c),
            (o[8] = a),
            (o[9] = n))
          : (n = o[9]),
        n
      )
    }
    function et(e) {
      let t,
        a,
        n,
        o,
        r,
        c = (0, i.c)(12),
        { accountId: d, gizmoId: u } = e
      ;(c[0] !== d || c[1] !== u
        ? ((t = ["chatgpt-gizmos", "about", d, u]), (c[0] = d), (c[1] = u), (c[2] = t))
        : (t = c[2]),
        c[3] !== u
          ? ((a = (e) => {
              let { signal: t } = e
              return x.Request.safeGet("/gizmos/{gizmo_id}/about", { parameters: { path: { gizmo_id: u } }, signal: t })
            }),
            (c[3] = u),
            (c[4] = a))
          : (a = c[4]),
        c[5] !== t || c[6] !== a
          ? ((n = { queryKey: t, queryFn: a, staleTime: N.D.ONE_MINUTE }), (c[5] = t), (c[6] = a), (c[7] = n))
          : (n = c[7]))
      let { data: g } = (0, l.I)(n)
      return null == g || 0 === g.about_blocks.length
        ? null
        : (c[8] !== g.about_blocks ? ((o = g.about_blocks.map(ea)), (c[8] = g.about_blocks), (c[9] = o)) : (o = c[9]),
          c[10] !== o
            ? ((r = (0, s.jsx)("div", { className: "mt-4 flex flex-wrap justify-center gap-6", children: o })),
              (c[10] = o),
              (c[11] = r))
            : (r = c[11]),
          r)
    }
    function ea(e) {
      return (0, s.jsx)(es, { block: e }, e.type)
    }
    function es(e) {
      let t,
        a,
        n,
        o,
        l,
        r = (0, i.c)(17),
        { block: c } = e
      switch (c.type) {
        case "generic_title_subtitle":
          ;((t = c.title), (a = c.subtitle))
          break
        case "rating": {
          let e, i
          ;(r[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, s.jsx)(w.DYF, {})), (r[0] = e)) : (e = r[0]),
            r[1] !== c.avg
              ? ((i = (0, s.jsxs)(s.Fragment, { children: [e, c.avg] })), (r[1] = c.avg), (r[2] = i))
              : (i = r[2]),
            (t = i),
            (a = c.count_str))
          break
        }
        case "category": {
          let e, i
          ;(r[3] !== c.category_ranking || r[4] !== c.category_str
            ? ((e =
                null == c.category_ranking
                  ? c.category_str
                  : (0, s.jsx)(p.A, {
                      id: "chatgptConversations.gpts.about.categoryRank",
                      defaultMessage: "#{rank}",
                      values: { rank: c.category_ranking },
                    })),
              (r[3] = c.category_ranking),
              (r[4] = c.category_str),
              (r[5] = e))
            : (e = r[5]),
            (t = e),
            r[6] !== c.category_locale_str || r[7] !== c.category_ranking || r[8] !== c.category_str
              ? ((i =
                  null == c.category_ranking
                    ? (0, s.jsx)(p.A, { id: "chatgptConversations.gpts.about.category", defaultMessage: "Category" })
                    : (0, s.jsx)(p.A, {
                        id: "chatgptConversations.gpts.about.rankedCategory",
                        defaultMessage: "in {category} {locale}",
                        values: { category: c.category_str, locale: c.category_locale_str ?? "" },
                      })),
                (r[6] = c.category_locale_str),
                (r[7] = c.category_ranking),
                (r[8] = c.category_str),
                (r[9] = i))
              : (i = r[9]),
            (a = i))
          break
        }
        case void 0:
          return null
      }
      return (
        r[10] !== t
          ? ((n = (0, s.jsx)("div", { className: "flex items-center gap-2 heading-md text-default", children: t })),
            (r[10] = t),
            (r[11] = n))
          : (n = r[11]),
        r[12] !== a
          ? ((o = (0, s.jsx)("div", { className: "text-xs text-secondary", children: a })), (r[12] = a), (r[13] = o))
          : (o = r[13]),
        r[14] !== n || r[15] !== o
          ? ((l = (0, s.jsxs)("div", { className: "flex flex-col items-center gap-2 text-center", children: [n, o] })),
            (r[14] = n),
            (r[15] = o),
            (r[16] = l))
          : (l = r[16]),
        l
      )
    }
    var ei = a("E4rW"),
      en = a("H7Nt"),
      eo = a("qHM3"),
      el = a("T4c2")
    function er(e) {
      let t,
        a = (0, i.c)(14),
        { accountId: n, gizmo: o, isOwnerAndWorkspaceAllowsSpecific: l, onClose: r, onStartChat: c } = e,
        d = (0, A.Zj)("2160578039"),
        u = null
      "string" == typeof o ? (u = o) : d && (u = o.gizmo.id)
      let { data: m, isError: h, refetch: f } = (0, g._U)(T.os, u),
        x = m ?? ("string" == typeof o ? void 0 : o)
      if (null == x) {
        let e, t, i
        return (
          a[0] !== r
            ? ((e = (e) => {
                e || r()
              }),
              (a[0] = r),
              (a[1] = e))
            : (e = a[1]),
          a[2] !== h || a[3] !== f
            ? ((t = (0, s.jsx)("div", {
                className:
                  "flex h-full min-h-80 flex-col items-center justify-center gap-4 bg-surface-secondary p-8 text-center",
                children: h
                  ? (0, s.jsxs)(s.Fragment, {
                      children: [
                        (0, s.jsx)(y.L3, {
                          className: "heading-lg font-semibold text-default",
                          children: (0, s.jsx)(p.A, {
                            id: "chatgptConversations.gpts.about.loadError",
                            defaultMessage: "Couldn't load this GPT",
                          }),
                        }),
                        (0, s.jsx)(y.rr, {
                          className: "text-secondary",
                          children: (0, s.jsx)(p.A, {
                            id: "chatgptConversations.gpts.about.loadErrorDescription",
                            defaultMessage: "Check your connection and try again.",
                          }),
                        }),
                        (0, s.jsx)(b.$, {
                          color: "secondary",
                          onClick: () => {
                            f()
                          },
                          children: (0, s.jsx)(p.A, {
                            id: "chatgptConversations.gpts.about.retry",
                            defaultMessage: "Try again",
                          }),
                        }),
                      ],
                    })
                  : (0, s.jsxs)(s.Fragment, {
                      children: [
                        (0, s.jsx)(y.L3, {
                          className: "sr-only",
                          children: (0, s.jsx)(p.A, {
                            id: "chatgptConversations.gpts.about.loading",
                            defaultMessage: "Loading GPT details",
                          }),
                        }),
                        (0, s.jsx)(y.rr, {
                          className: "sr-only",
                          children: (0, s.jsx)(p.A, {
                            id: "chatgptConversations.gpts.about.loadingDescription",
                            defaultMessage: "Loading information about this GPT",
                          }),
                        }),
                        (0, s.jsx)(C.y, {}),
                      ],
                    }),
              })),
              (a[2] = h),
              (a[3] = f),
              (a[4] = t))
            : (t = a[4]),
          a[5] !== e || a[6] !== t
            ? ((i = (0, s.jsx)(y.lG, {
                open: !0,
                contentClassName: "flex flex-col",
                size: "editor",
                variant: "chatgpt",
                onOpenChange: e,
                children: t,
              })),
              (a[5] = e),
              (a[6] = t),
              (a[7] = i))
            : (i = a[7]),
          i
        )
      }
      return (
        a[8] !== n || a[9] !== l || a[10] !== r || a[11] !== c || a[12] !== x
          ? ((t = (0, s.jsx)(ec, {
              accountId: n,
              isOwnerAndWorkspaceAllowsSpecific: l,
              resource: x,
              onClose: r,
              onStartChat: c,
            })),
            (a[8] = n),
            (a[9] = l),
            (a[10] = r),
            (a[11] = c),
            (a[12] = x),
            (a[13] = t))
          : (t = a[13]),
        t
      )
    }
    function ec(e) {
      let t,
        a,
        r,
        d,
        f,
        v,
        C,
        G,
        I,
        S,
        U,
        D,
        E,
        L,
        F,
        O,
        q,
        K,
        R,
        W,
        B,
        J,
        V,
        $,
        Q,
        X,
        ee,
        ea = (0, i.c)(141),
        { accountId: es, isOwnerAndWorkspaceAllowsSpecific: er, resource: ec, onClose: ep, onStartChat: eh } = e,
        ef = (0, g.gh)(z.u),
        ex = (0, h.A)(),
        eb = (0, A.Zj)("1825130190"),
        ev = (0, A.Zj)("2160578039")
      ea[0] !== ec.gizmo.id || ea[1] !== ec.gizmo.migrated_plugin_id
        ? ((t = { gizmoId: ec.gizmo.id, pluginId: ec.gizmo.migrated_plugin_id }),
          (ea[0] = ec.gizmo.id),
          (ea[1] = ec.gizmo.migrated_plugin_id),
          (ea[2] = t))
        : (t = ea[2])
      let ey = !(0, g._U)(Z.f, t) && ev && "gpt" === ec.gizmo.gizmo_type && null != ec.gizmo.migrated_plugin_id,
        e_ = (0, g._U)(Y.b, ec.gizmo.id),
        [ej, ew] = (0, m.useState)(!1),
        [eC, ek] = (0, m.useState)(!1),
        { data: ez } = (0, g.Ul)(T.kd),
        eA = !ey
      ;(ea[3] !== ec.gizmo.author.user_id
        ? ((a = () =>
            x.Request.safeGet("/gizmo_creators/{uid}/gizmos", {
              parameters: { path: { uid: ec.gizmo.author.user_id } },
            })),
          (ea[3] = ec.gizmo.author.user_id),
          (ea[4] = a))
        : (a = ea[4]),
        ea[5] !== es || ea[6] !== ec.gizmo.author.user_id
          ? ((r = (0, el.NY)(es, ec.gizmo.author.user_id)),
            (ea[5] = es),
            (ea[6] = ec.gizmo.author.user_id),
            (ea[7] = r))
          : (r = ea[7]),
        ea[8] !== eA || ea[9] !== a || ea[10] !== r
          ? ((d = { enabled: eA, queryFn: a, queryKey: r, staleTime: N.D.ONE_MINUTE }),
            (ea[8] = eA),
            (ea[9] = a),
            (ea[10] = r),
            (ea[11] = d))
          : (d = ea[11]))
      let { data: eM, isPending: eN } = (0, l.I)(d)
      ea[12] !== ex
        ? ((f = ex.formatMessage({ id: "chatgptConversations.gpts.about.actions", defaultMessage: "GPT actions" })),
          (ea[12] = ex),
          (ea[13] = f))
        : (f = ea[13])
      let eT = f
      ea[14] !== ec ? ((v = (0, eo.tU)(ec)), (ea[14] = ec), (ea[15] = v)) : (v = ea[15])
      let eP = v,
        { name: eG } = eP
      ea[16] !== ec.gizmo.author.display_name
        ? ((C = ec.gizmo.author.display_name?.trim() || void 0), (ea[16] = ec.gizmo.author.display_name), (ea[17] = C))
        : (C = ea[17])
      let eI = C
      ea[18] !== ez || ea[19] !== ec.gizmo.id
        ? ((G = ez?.some((e) => {
            let { item: t } = e
            return t.gizmo.id === ec.gizmo.id
          })),
          (ea[18] = ez),
          (ea[19] = ec.gizmo.id),
          (ea[20] = G))
        : (G = ea[20])
      let eS = G
      if (
        ea[21] !== es ||
        ea[22] !== eT ||
        ea[23] !== ej ||
        ea[24] !== eI ||
        ea[25] !== eM?.items ||
        ea[26] !== eM?.items.filter ||
        ea[27] !== eP ||
        ea[28] !== ex ||
        ea[29] !== eN ||
        ea[30] !== ey ||
        ea[31] !== er ||
        ea[32] !== eS ||
        ea[33] !== eC ||
        ea[34] !== eG ||
        ea[35] !== ep ||
        ea[36] !== eh ||
        ea[37] !== ec ||
        ea[38] !== e_ ||
        ea[39] !== eb ||
        ea[40] !== ef
      ) {
        let e = u()(c()(ec.tools.map(em)), eu),
          t = eM?.items.filter((e) => {
            let { gizmo: t } = e
            return "snorlax" !== t.gizmo_type && null == (0, ei.m)(t.tags, er)
          }),
          a = t?.[0]?.gizmo.author.display_name?.trim() || eI
        if (
          ea[55] !== es ||
          ea[56] !== eT ||
          ea[57] !== ej ||
          ea[58] !== eI ||
          ea[59] !== eP ||
          ea[60] !== ex ||
          ea[61] !== ey ||
          ea[62] !== eS ||
          ea[63] !== eC ||
          ea[64] !== eG ||
          ea[65] !== ep ||
          ea[66] !== eh ||
          ea[67] !== ec ||
          ea[68] !== e_ ||
          ea[69] !== eb ||
          ea[70] !== ef
        ) {
          let e,
            t,
            a,
            i,
            l = ec.gizmo.display.prompt_starters?.slice(0, 4)
          ;((I = y.lG),
            (K = !0),
            (R = "flex max-h-full flex-col"),
            ea[82] !== eT ||
            ea[83] !== ej ||
            ea[84] !== ex ||
            ea[85] !== eS ||
            ea[86] !== eC ||
            ea[87] !== ep ||
            ea[88] !== ec ||
            ea[89] !== e_ ||
            ea[90] !== ef
              ? ((W =
                  0 === ec.gizmo.live_version ||
                  (e_ &&
                    (ec.gizmo.tags?.includes("first_party") ||
                      ("marketplace" !== ec.gizmo.share_recipient && "link" !== ec.gizmo.share_recipient)))
                    ? null
                    : (0, s.jsxs)(_.Ab, {
                        align: "end",
                        contentWidth: "menu",
                        open: ej,
                        onOpenChange: ew,
                        side: "bottom",
                        triggerButton: (0, s.jsx)(n.m, {
                          content: eT,
                          disabled: ej,
                          children: (0, s.jsx)(b.$, {
                            "aria-label": eT,
                            color: "ghostActive",
                            size: "icon",
                            uniform: !0,
                            children: (0, s.jsx)(w.e4G, {}),
                          }),
                        }),
                        children: [
                          e_
                            ? null
                            : (0, s.jsxs)(_.ms.Item, {
                                disabled: null == eS,
                                onSelect: () => {
                                  null != eS &&
                                    (0, T.mJ)(ef, ec, !eS).catch(() => {
                                      ef.get(k.Id).danger(
                                        ex.formatMessage({
                                          id: "chatgptConversations.gpts.about.pinFailed",
                                          defaultMessage: "Couldn't update pinned GPT",
                                        }),
                                        { errorAnalytics: { toastId: "chatgptConversations.gpts.about.pinFailed" } },
                                      )
                                    })
                                },
                                children: [
                                  (0, s.jsx)(_.ms.ItemIcon, {
                                    children: eS ? (0, s.jsx)(w.JRw, {}) : (0, s.jsx)(w.Qut, {}),
                                  }),
                                  eS
                                    ? (0, s.jsx)(p.A, {
                                        id: "chatgptConversations.gpts.about.unpin",
                                        defaultMessage: "Remove from sidebar",
                                      })
                                    : (0, s.jsx)(p.A, {
                                        id: "chatgptConversations.gpts.about.pin",
                                        defaultMessage: "Keep in sidebar",
                                      }),
                                ],
                              }),
                          e_ || "private" === ec.gizmo.share_recipient
                            ? null
                            : (0, s.jsxs)(_.ms.Item, {
                                onSelect: () => {
                                  let e = (0, eo.BE)(ec)
                                  ;(0, M.lW)(`https://chatgpt.com/g/${encodeURIComponent(e)}`).then(ek)
                                },
                                children: [
                                  (0, s.jsx)(_.ms.ItemIcon, { children: (0, s.jsx)(w.ibM, {}) }),
                                  eC
                                    ? (0, s.jsx)(p.A, {
                                        id: "chatgptConversations.gpts.about.copiedLink",
                                        defaultMessage: "Copied link",
                                      })
                                    : (0, s.jsx)(p.A, {
                                        id: "chatgptConversations.gpts.about.copyLink",
                                        defaultMessage: "Copy link",
                                      }),
                                ],
                              }),
                          (0, s.jsx)(en.o, { resource: ec, onSelect: ep }),
                        ],
                      })),
                (ea[82] = eT),
                (ea[83] = ej),
                (ea[84] = ex),
                (ea[85] = eS),
                (ea[86] = eC),
                (ea[87] = ep),
                (ea[88] = ec),
                (ea[89] = e_),
                (ea[90] = ef),
                (ea[91] = W))
              : (W = ea[91]),
            ea[92] !== ey
              ? ((B = ey
                  ? { size: "catalogDetail", radius: "compact", variant: "catalog" }
                  : { size: "wide", radius: "default", variant: "promotional" }),
                (ea[92] = ey),
                (ea[93] = B))
              : (B = ea[93]),
            ea[94] !== ep
              ? ((J = (e) => {
                  e || ep()
                }),
                (ea[94] = ep),
                (ea[95] = J))
              : (J = ea[95]),
            (q = "flex min-h-0 flex-col"),
            (S = "min-h-0 flex-1 overflow-y-auto px-5 pt-20 pb-4 sm:px-10"),
            ea[96] !== eP
              ? ((e = (0, s.jsx)(P.S, { className: "mb-1 size-20", customGpt: eP, presentation: "avatar" })),
                (ea[96] = eP),
                (ea[97] = e))
              : (e = ea[97]),
            ea[98] !== eG
              ? ((t = (0, s.jsx)(y.L3, {
                  className: "text-heading-lg leading-7 font-semibold wrap-anywhere text-default",
                  children: eG,
                })),
                (ea[98] = eG),
                (ea[99] = t))
              : (t = ea[99]),
            ea[100] !== eI || ea[101] !== ec.gizmo.author.link_to
              ? ((a =
                  null == eI
                    ? null
                    : (0, s.jsxs)("div", {
                        className: "flex items-center gap-1 text-base text-secondary select-none",
                        children: [
                          (0, s.jsx)(p.A, {
                            id: "chatgptConversations.gpts.about.byAuthor",
                            defaultMessage: "By {author}",
                            values: { author: eI },
                          }),
                          ec.gizmo.author.link_to ? (0, s.jsx)(w.ZEl, {}) : (0, s.jsx)(j.I, { asset: o.x }),
                        ],
                      })),
                (ea[100] = eI),
                (ea[101] = ec.gizmo.author.link_to),
                (ea[102] = a))
              : (a = ea[102]),
            ea[103] !== eG || ea[104] !== ec.gizmo.display.description
              ? ((i =
                  null == ec.gizmo.display.description
                    ? (0, s.jsx)(y.rr, {
                        className: "sr-only",
                        children: (0, s.jsx)(p.A, {
                          id: "chatgptConversations.gpts.about.descriptionFallback",
                          defaultMessage: "Details for {name}",
                          values: { name: eG },
                        }),
                      })
                    : (0, s.jsx)(y.rr, {
                        className: "max-w-md text-base text-pretty text-default",
                        children: ec.gizmo.display.description,
                      })),
                (ea[103] = eG),
                (ea[104] = ec.gizmo.display.description),
                (ea[105] = i))
              : (i = ea[105]),
            ea[106] !== e || ea[107] !== t || ea[108] !== a || ea[109] !== i
              ? ((U = (0, s.jsxs)("div", {
                  className: "flex flex-col items-center gap-2 text-center",
                  children: [e, t, a, i],
                })),
                (ea[106] = e),
                (ea[107] = t),
                (ea[108] = a),
                (ea[109] = i),
                (ea[110] = U))
              : (U = ea[110]),
            ea[111] !== es || ea[112] !== ec.gizmo.id
              ? ((D = (0, s.jsx)(et, { accountId: es, gizmoId: ec.gizmo.id })),
                (ea[111] = es),
                (ea[112] = ec.gizmo.id),
                (ea[113] = D))
              : (D = ea[113]),
            (E =
              !e_ && !ey && eb && 0 !== ec.gizmo.live_version && null != l && l.length > 0
                ? (0, s.jsxs)("section", {
                    className: "mt-10",
                    children: [
                      (0, s.jsx)("h2", {
                        className: "heading-xl mb-3 font-semibold text-default select-none",
                        children: (0, s.jsx)(p.A, {
                          id: "chatgptConversations.gpts.about.conversationStarters",
                          defaultMessage: "Conversation Starters",
                        }),
                      }),
                      (0, s.jsx)("div", {
                        className: "flex flex-wrap gap-2",
                        children: l.map((e) =>
                          (0, s.jsx)(
                            b.$,
                            {
                              allowShrink: !0,
                              color: "secondary",
                              size: "medium",
                              onClick: () => eh(ec, e),
                              children: (0, s.jsx)("span", { className: "whitespace-normal", children: e }),
                            },
                            e,
                          ),
                        ),
                      }),
                    ],
                  })
                : null),
            (ea[55] = es),
            (ea[56] = eT),
            (ea[57] = ej),
            (ea[58] = eI),
            (ea[59] = eP),
            (ea[60] = ex),
            (ea[61] = ey),
            (ea[62] = eS),
            (ea[63] = eC),
            (ea[64] = eG),
            (ea[65] = ep),
            (ea[66] = eh),
            (ea[67] = ec),
            (ea[68] = e_),
            (ea[69] = eb),
            (ea[70] = ef),
            (ea[71] = I),
            (ea[72] = S),
            (ea[73] = U),
            (ea[74] = D),
            (ea[75] = E),
            (ea[76] = q),
            (ea[77] = K),
            (ea[78] = R),
            (ea[79] = W),
            (ea[80] = B),
            (ea[81] = J))
        } else
          ((I = ea[71]),
            (S = ea[72]),
            (U = ea[73]),
            (D = ea[74]),
            (E = ea[75]),
            (q = ea[76]),
            (K = ea[77]),
            (R = ea[78]),
            (W = ea[79]),
            (B = ea[80]),
            (J = ea[81]))
        ;((L =
          ey || 0 === e.length
            ? null
            : (0, s.jsxs)("section", {
                className: "mt-10",
                children: [
                  (0, s.jsx)("h2", {
                    className: "heading-xl mb-3 font-semibold text-default select-none",
                    children: (0, s.jsx)(p.A, {
                      id: "chatgptConversations.gpts.about.capabilities",
                      defaultMessage: "Capabilities",
                    }),
                  }),
                  (0, s.jsx)("div", { className: "flex flex-col gap-2", children: e.map(ed) }),
                ],
              })),
          (F =
            !ey && null == t && eN
              ? (0, s.jsx)("div", { "aria-hidden": !0, className: "mt-10 h-24 animate-pulse rounded-xl bg-surface" })
              : null),
          (O =
            !ey && null != t && t.length > 0
              ? (0, s.jsxs)("section", {
                  className: "mt-10",
                  children: [
                    (0, s.jsx)("h2", {
                      className: "heading-xl mb-3 font-semibold text-default select-none",
                      children:
                        null == a
                          ? (0, s.jsx)(p.A, {
                              id: "chatgptConversations.gpts.about.moreByCreatorFallback",
                              defaultMessage: "More from this creator",
                            })
                          : (0, s.jsx)(p.A, {
                              id: "chatgptConversations.gpts.about.moreByCreator",
                              defaultMessage: "More by {creatorName}",
                              values: { creatorName: a },
                            }),
                    }),
                    (0, s.jsx)("div", {
                      className: "flex gap-2 overflow-x-auto pb-1",
                      children: t.map((e) => (0, s.jsx)(eg, { resource: e, onStartChat: eh }, e.gizmo.id)),
                    }),
                  ],
                })
              : null),
          (ea[21] = es),
          (ea[22] = eT),
          (ea[23] = ej),
          (ea[24] = eI),
          (ea[25] = eM?.items),
          (ea[26] = eM?.items.filter),
          (ea[27] = eP),
          (ea[28] = ex),
          (ea[29] = eN),
          (ea[30] = ey),
          (ea[31] = er),
          (ea[32] = eS),
          (ea[33] = eC),
          (ea[34] = eG),
          (ea[35] = ep),
          (ea[36] = eh),
          (ea[37] = ec),
          (ea[38] = e_),
          (ea[39] = eb),
          (ea[40] = ef),
          (ea[41] = I),
          (ea[42] = S),
          (ea[43] = U),
          (ea[44] = D),
          (ea[45] = E),
          (ea[46] = L),
          (ea[47] = F),
          (ea[48] = O),
          (ea[49] = q),
          (ea[50] = K),
          (ea[51] = R),
          (ea[52] = W),
          (ea[53] = B),
          (ea[54] = J))
      } else
        ((I = ea[41]),
          (S = ea[42]),
          (U = ea[43]),
          (D = ea[44]),
          (E = ea[45]),
          (L = ea[46]),
          (F = ea[47]),
          (O = ea[48]),
          (q = ea[49]),
          (K = ea[50]),
          (R = ea[51]),
          (W = ea[52]),
          (B = ea[53]),
          (J = ea[54]))
      ea[114] !== S ||
      ea[115] !== U ||
      ea[116] !== D ||
      ea[117] !== E ||
      ea[118] !== L ||
      ea[119] !== F ||
      ea[120] !== O
        ? ((V = (0, s.jsxs)("div", { className: S, children: [U, D, E, L, F, O] })),
          (ea[114] = S),
          (ea[115] = U),
          (ea[116] = D),
          (ea[117] = E),
          (ea[118] = L),
          (ea[119] = F),
          (ea[120] = O),
          (ea[121] = V))
        : (V = ea[121])
      let eU = ey ? "shrink-0 px-6 pb-8 sm:px-10" : "shrink-0 px-6 pt-2 pb-8"
      return (
        ea[122] !== ep || ea[123] !== eh || ea[124] !== ec
          ? (($ = (0, s.jsx)(H, { resource: ec, onClose: ep, onStartChat: eh })),
            (ea[122] = ep),
            (ea[123] = eh),
            (ea[124] = ec),
            (ea[125] = $))
          : ($ = ea[125]),
        ea[126] !== eU || ea[127] !== $
          ? ((Q = (0, s.jsx)("div", { className: eU, children: $ })), (ea[126] = eU), (ea[127] = $), (ea[128] = Q))
          : (Q = ea[128]),
        ea[129] !== q || ea[130] !== V || ea[131] !== Q
          ? ((X = (0, s.jsxs)("div", { className: q, children: [V, Q] })),
            (ea[129] = q),
            (ea[130] = V),
            (ea[131] = Q),
            (ea[132] = X))
          : (X = ea[132]),
        ea[133] !== I ||
        ea[134] !== K ||
        ea[135] !== R ||
        ea[136] !== W ||
        ea[137] !== B ||
        ea[138] !== J ||
        ea[139] !== X
          ? ((ee = (0, s.jsx)(I, {
              open: K,
              contentClassName: R,
              headerActions: W,
              ...B,
              onOpenChange: J,
              children: X,
            })),
            (ea[133] = I),
            (ea[134] = K),
            (ea[135] = R),
            (ea[136] = W),
            (ea[137] = B),
            (ea[138] = J),
            (ea[139] = X),
            (ea[140] = ee))
          : (ee = ea[140]),
        ee
      )
    }
    function ed(e) {
      return (0, s.jsxs)(
        "div",
        {
          className: "flex items-start gap-2",
          children: [
            (0, s.jsx)(w.jFs, { className: "mt-0.5 text-chart-green" }),
            (0, s.jsxs)("div", {
              className: "flex min-w-0 flex-col",
              children: [
                (0, s.jsx)(p.A, { ...e.title }),
                null == e.description
                  ? null
                  : (0, s.jsx)("span", {
                      className: "text-xs text-secondary",
                      children: (0, s.jsx)(p.A, { ...e.description }),
                    }),
              ],
            }),
          ],
        },
        e.title.id,
      )
    }
    function eu(e) {
      let { title: t } = e
      return t.id
    }
    function eg(e) {
      let t,
        a,
        n,
        o,
        l,
        r,
        c,
        d,
        u,
        g = (0, i.c)(23),
        { resource: m, onStartChat: h } = e
      g[0] !== m ? ((t = (0, eo.tU)(m)), (g[0] = m), (g[1] = t)) : (t = g[1])
      let f = t
      g[2] !== m.gizmo.author.display_name
        ? ((a = m.gizmo.author.display_name?.trim()), (g[2] = m.gizmo.author.display_name), (g[3] = a))
        : (a = g[3])
      let x = a
      return (
        g[4] !== m.gizmo.display.description
          ? ((n =
              null == m.gizmo.display.description
                ? null
                : (0, s.jsx)("span", { className: "line-clamp-2", children: m.gizmo.display.description })),
            (g[4] = m.gizmo.display.description),
            (g[5] = n))
          : (n = g[5]),
        g[6] !== x
          ? ((o =
              null == x
                ? null
                : (0, s.jsx)("span", {
                    className: "text-xs text-secondary",
                    children: (0, s.jsx)(p.A, {
                      id: "chatgptConversations.gpts.about.creatorCardByline",
                      defaultMessage: "By {author}",
                      values: { author: x },
                    }),
                  })),
            (g[6] = x),
            (g[7] = o))
          : (o = g[7]),
        g[8] !== n || g[9] !== o
          ? ((l = (0, s.jsxs)("div", { className: "flex flex-col gap-1", children: [n, o] })),
            (g[8] = n),
            (g[9] = o),
            (g[10] = l))
          : (l = g[10]),
        g[11] !== f
          ? ((r = (0, s.jsx)("span", {
              className: "flex size-12 items-center justify-center overflow-hidden rounded-full",
              children: (0, s.jsx)(P.S, { className: "h-full w-full", customGpt: f, presentation: "avatar" }),
            })),
            (g[11] = f),
            (g[12] = r))
          : (r = g[12]),
        g[13] !== f.name
          ? ((c = (0, s.jsx)("span", { className: "font-semibold", children: f.name })), (g[13] = f.name), (g[14] = c))
          : (c = g[14]),
        g[15] !== h || g[16] !== m ? ((d = () => h(m)), (g[15] = h), (g[16] = m), (g[17] = d)) : (d = g[17]),
        g[18] !== l || g[19] !== r || g[20] !== c || g[21] !== d
          ? ((u = (0, s.jsx)(v.D, {
              className: "w-full min-w-72",
              description: l,
              icon: r,
              iconContainer: !1,
              presentation: "related",
              title: c,
              onClick: d,
            })),
            (g[18] = l),
            (g[19] = r),
            (g[20] = c),
            (g[21] = d),
            (g[22] = u))
          : (u = g[22]),
        u
      )
    }
    function em(e) {
      switch (e.type) {
        case "browser":
          return { title: ep.webSearch }
        case "canvas":
          return { title: ep.canvas }
        case "python":
          return { title: ep.dataAnalysis }
        case "dalle":
        case "image_gen":
          return { title: ep.imageGeneration }
        case "memory":
          return { description: ep.memoryDescription, title: ep.memory }
        case "plugin":
          return { description: ep.actionsDescription, title: ep.actions }
        case "connector":
          return { title: ep.apps }
        case "context_connector":
        case "function":
        case "gizmo_contacts":
        case "intent":
        case "parallel_browse":
        case "plugins_prototype":
        case "retrieval":
          return null
      }
    }
    let ep = (0, f.YK)({
      webSearch: { id: "chatgptConversations.gpts.about.tools.webSearch", defaultMessage: "Web Search" },
      canvas: { id: "chatgptConversations.gpts.about.tools.canvas", defaultMessage: "Canvas" },
      dataAnalysis: {
        id: "chatgptConversations.gpts.about.tools.dataAnalysis",
        defaultMessage: "Code Interpreter & Data Analysis",
      },
      imageGeneration: {
        id: "chatgptConversations.gpts.about.tools.genericImageGeneration",
        defaultMessage: "Image Generation",
      },
      memory: { id: "chatgptConversations.gpts.about.tools.memory", defaultMessage: "Memory" },
      memoryDescription: {
        id: "chatgptConversations.gpts.about.tools.memoryDescription",
        defaultMessage: "Learns from previous chats to improve future conversations",
      },
      actions: { id: "chatgptConversations.gpts.about.tools.actions", defaultMessage: "Actions" },
      actionsDescription: {
        id: "chatgptConversations.gpts.about.tools.actionsDescription",
        defaultMessage: "Retrieves or takes actions outside of ChatGPT",
      },
      apps: { id: "chatgptConversations.gpts.about.tools.apps", defaultMessage: "Apps" },
    })
  },
  E4rW(e, t, a) {
    var s = a("v2mk")
    a.d(
      t,
      {},
      {
        m: function (e, t) {
          return e.includes("interactions_disabled")
            ? "interactions_disabled"
            : e.includes("fedramp_incompatible")
              ? "fedramp_incompatible"
              : e.includes("openai_gpt_workspace_disabled")
                ? "openai_gpt_workspace_disabled"
                : e.includes("workspace_disabled") && !t
                  ? "workspace_disabled"
                  : null
        },
        w: function (e, t, a) {
          return null == t || (0, s.E)(t, "no_constraint", "us")
            ? (0, s.E)(a, "allow_none", "allow_specific")
              ? a
              : "quorum" === e.plan_type
                ? "quorum"
                : null
            : "residency"
        },
      },
    )
  },
  DY7H(e, t, a) {
    var s = a("PlGU"),
      i = a("jaeI")
    function n({
      resource: e,
      account: t,
      accountId: a,
      userId: i,
      enabled: l,
      allowMigrated: r = !1,
      remigration: c,
    }) {
      let { gizmo: d } = e
      return (
        !!l &&
        null != a &&
        t?.id === a &&
        !!o(e, c) &&
        (!!r || !!c || null == d.migrated_plugin_id) &&
        (d.workspace_id ?? null) === ("workspace" === t.structure ? t.id : null) &&
        (d.author.user_id === ("personal" === t.structure ? i : t.account_user_id)
          ? d.current_user_permission?.can_view_config === !0 &&
            (!0 === d.current_user_permission.can_write || null != c)
          : "workspace" === t.structure &&
            (0, s.R)(t) &&
            "private" !== d.share_recipient &&
            d.current_user_permission?.can_read === !0)
      )
    }
    function o({ gizmo: e }, t) {
      return (
        "gpt" === e.gizmo_type &&
        e.current_user_permission?.can_preview_business_agent_tools == null &&
        ((e.live_version ?? 0) > 0 || null != t)
      )
    }
    a.d(
      t,
      {},
      {
        T8: function ({ account: e, rbacEnabled: t, permissions: a, isPending: s, isError: i }) {
          return t && e?.structure !== "personal"
            ? null == e || s
              ? "loading"
              : i || null == a
                ? "unavailable"
                : a.includes("chatgpt.workspace.gpt.crud")
                  ? "allowed"
                  : "denied"
            : "allowed"
        },
        l2: function (e) {
          return (!0 === e.allowMigrated || "allowed" === e.gptPermission) && n(e)
        },
        l5: n,
        rP: function ({ resource: e, remigration: t, account: a, accountId: s, permissions: n, rbacEnabled: l }) {
          return (
            (0, i.lo)(a, l) &&
            a?.structure === "workspace" &&
            a.id === s &&
            e.gizmo.workspace_id === a.id &&
            e.gizmo.author.user_id === a.account_user_id &&
            o(e, t) &&
            null != n &&
            !n.includes("chatgpt.workspace_plugins.use")
          )
        },
      },
    )
  },
  bMrQ(e, t, a) {
    var s = a("fo2r"),
      i = a("oo2L"),
      n = a("OiCI"),
      o = a("SPnB"),
      l = a("YJm0"),
      r = a("Kwur"),
      c = a("Ot7V"),
      d = a("DAA7"),
      u = a("k7G6"),
      g = a("WzdM"),
      m = a("bJEQ"),
      p = a("OWtl"),
      h = a("kK7d"),
      f = a("eShZ")
    let x = (0, s.vU)(p.u, (e, { get: t, scope: a }) => {
      let s = t(n.tT),
        c = t(o.chatGptAuthenticatedUserId$)
      return {
        enabled: null != s && null != c,
        queryKey: ["plugins", "gpt-migration-access", e, s, c],
        queryFn: async ({ signal: t }) => {
          if (null == s || null == c) return null
          let { results: n } = await h.CodexRequest.safePost("/ps/plugins/batch", {
              surface: "other",
              requestBody: { plugin_ids: [e] },
              additionalHeaders: { ...(0, g.Ac)("chatgpt"), "ChatGPT-Account-Id": s },
              signal: (0, m.w)(t),
            }),
            o = n.find(({ plugin: t }) => t.id === e)?.plugin
          if (null != o)
            return "ENABLED" === o.status && "NOT_AVAILABLE" !== o.installation_policy ? { type: "plugin" } : null
          let d = await a.query.fetch(l.f, s)
          t.throwIfAborted()
          let u = d.accounts[s]?.account
          if (
            u?.account_id !== s ||
            "workspace" !== u.structure ||
            ("account-admin" !== u.account_user_role && "account-owner" !== u.account_user_role)
          )
            return null
          try {
            let a = await r.Request.safeGet("/ps/plugins/admin/{plugin_id}", {
              surface: "plugin_management",
              parameters: { path: { plugin_id: e } },
              additionalHeaders: { "ChatGPT-Account-Id": s, [i.ok]: "ADMIN_SETTING" },
              signal: (0, m.w)(t),
              expectedErrorStatuses: [403, 404],
            })
            return a.id === e && "WORKSPACE" === a.scope && a.workspace_id === s
              ? { type: "admin", accountId: s }
              : null
          } catch (e) {
            if (f.FetchError.hasStatus(e, 403, 404)) return null
            throw e
          }
        },
        staleTime: 0,
        refetchOnMount: "always",
        refetchOnWindowFocus: !0,
        retry: !1,
      }
    })
    a.d(
      t,
      {},
      {
        B: x,
        y: async function (e, t, a, s) {
          if ("admin" === a.type) {
            let s = new URL(`/admin/plugins/${encodeURIComponent(t)}`, "https://chatgpt.com")
            ;(s.searchParams.set("catalog", "WORKSPACE"), s.searchParams.set("account_id", a.accountId))
            let i = s.toString(),
              n = (0, d.lU)(e, i, a.accountId),
              o = null == n ? null : await n
            ;(0, c.E0)({
              href: o ?? i,
              initiator: "open_in_browser_bridge",
              openTarget: null == o ? void 0 : "external-browser",
            })
            return
          }
          ;(0, u.Uz)(t, s)
        },
      },
    )
  },
  gNqU(e, t, a) {
    var s = a("alUj"),
      i = a("niyd"),
      n = a("JyQW"),
      o = a("FAPe"),
      l = a("fo2r"),
      r = a("VsZQ"),
      c = a("Uokk"),
      d = a("OFP1"),
      u = a("h6fL"),
      g = a("OAko"),
      m = a("MM0V"),
      p = a("ygO2"),
      h = a("ZtSy"),
      f = a("Ot7V"),
      x = a("HOLv"),
      b = a("bVeK"),
      v = a("jaeI"),
      y = a("hZax"),
      _ = a("qLHk"),
      j = a("DY7H"),
      w = a("g2DC"),
      C = a("slBk")
    a.d(
      t,
      {},
      {
        E_: function (e) {
          let t,
            a,
            n,
            d,
            u,
            g,
            h,
            f = (0, i.c)(23),
            { surface: b, onKeepUsingGpt: v, deadline: j } = e,
            w = (0, r.A)(),
            k = (0, y.Fj)("2513446768"),
            z = (0, l.Ul)(_.S)
          f[0] !== k || f[1] !== j
            ? ((t = j ?? (0, C.l)(k.get("retirement_date", ""))), (f[0] = k), (f[1] = j), (f[2] = t))
            : (t = f[2])
          let A = t
          f[3] !== w || f[4] !== A
            ? ((a = w.formatDate(A, { month: "long", day: "numeric", timeZone: "UTC" })),
              (f[3] = w),
              (f[4] = A),
              (f[5] = a))
            : (a = f[5])
          let M = a
          if ("directory" === b) {
            let e
            ;(f[6] !== M
              ? ((e = (0, s.jsx)(c.A, {
                  id: "chatgptConversations.gpts.blocked.directory.description",
                  defaultMessage:
                    "GPTs can continue as plugins, but your workspace admins have disabled plugins. Your GPTs can\u2019t be migrated and won\u2019t be available after {deadline}.",
                  values: { deadline: M },
                })),
                (f[6] = M),
                (f[7] = e))
              : (e = f[7]),
              (n = e))
          } else if ("migrated" === b) {
            let e
            ;(f[8] !== M
              ? ((e = (0, s.jsx)(c.A, {
                  id: "chatgptConversations.gpts.blocked.migrated.description",
                  defaultMessage:
                    "This GPT is now a plugin, but the plugin isn\u2019t available with your current workspace settings. You can keep using this GPT until {deadline}.",
                  values: { deadline: M },
                })),
                (f[8] = M),
                (f[9] = e))
              : (e = f[9]),
              (n = e))
          } else {
            let e
            ;(f[10] !== M
              ? ((e = (0, s.jsx)(c.A, {
                  id: "chatgptConversations.gpts.blocked.gpt.description",
                  defaultMessage:
                    "This GPT can continue as a plugin, but your workspace admins have disabled plugins. It can\u2019t be migrated and won\u2019t be available after {deadline}.",
                  values: { deadline: M },
                })),
                (f[10] = M),
                (f[11] = e))
              : (e = f[11]),
              (n = e))
          }
          return (
            f[12] === Symbol.for("react.memo_cache_sentinel")
              ? ((d = (0, s.jsx)(x.I, { asset: o.k, className: "text-secondary" })), (f[12] = d))
              : (d = f[12]),
            f[13] !== M || f[14] !== b
              ? ((u =
                  "directory" === b
                    ? (0, s.jsx)(c.A, {
                        id: "chatgptConversations.gpts.blocked.directory.title",
                        defaultMessage: "GPTs will be retired on {deadline}",
                        values: { deadline: M },
                      })
                    : (0, s.jsx)(c.A, {
                        id: "chatgptConversations.gpts.blocked.gpt.title",
                        defaultMessage: "This GPT will be retired on {deadline}",
                        values: { deadline: M },
                      })),
                (f[13] = M),
                (f[14] = b),
                (f[15] = u))
              : (u = f[15]),
            f[16] !== v || f[17] !== z
              ? ((g =
                  null == v || z
                    ? void 0
                    : (0, s.jsx)(p.$, {
                        type: "button",
                        color: "primary",
                        size: "dialog",
                        onClick: v,
                        children: (0, s.jsx)(c.A, {
                          id: "chatgptConversations.gpts.blocked.keep_using_gpt.label",
                          defaultMessage: "Keep using GPT",
                        }),
                      })),
                (f[16] = v),
                (f[17] = z),
                (f[18] = g))
              : (g = f[18]),
            f[19] !== n || f[20] !== u || f[21] !== g
              ? ((h = (0, s.jsx)(m.l, {
                  variant: "announcement",
                  icon: d,
                  stackOnNarrow: !0,
                  wrapCtas: !0,
                  title: u,
                  content: n,
                  customCtas: g,
                })),
                (f[19] = n),
                (f[20] = u),
                (f[21] = g),
                (f[22] = h))
              : (h = f[22]),
            h
          )
        },
        Xn: function (e) {
          let t,
            a,
            n,
            b,
            _,
            j,
            w,
            k,
            z,
            A,
            M,
            N,
            T,
            P = (0, i.c)(43),
            { actionPlacement: G, currentGpt: I, onExplore: S, openTarget: U } = e,
            D = void 0 === G ? "inline" : G,
            E = (0, r.A)(),
            L = (0, y.Fj)("2513446768"),
            F = (0, y.Fj)("2562735250")
          P[0] !== F ? ((t = F.get("enabled", !1)), (P[0] = F), (P[1] = t)) : (t = P[1])
          let O = t,
            { accountId: q } = (0, u.As)()
          P[2] === Symbol.for("react.memo_cache_sentinel") ? ((a = { preview: !1 }), (P[2] = a)) : (a = P[2])
          let { data: K } = (0, g.YL)(void 0, a),
            R = (0, v.lo)(K, (0, y.Zj)("1355972088")),
            { data: W } = (0, l._U)(d.Jk, q ?? "", { enabled: O && null != q && (0, v.o_)(K, q) && R }),
            B = O && K?.id === q && (0, v.Jg)(K, R, W?.permissions)
          P[3] !== L || P[4] !== E
            ? ((n = E.formatDate((0, C.l)(L.get("retirement_date", "")), {
                month: "long",
                day: "numeric",
                timeZone: "UTC",
              })),
              (P[3] = L),
              (P[4] = E),
              (P[5] = n))
            : (n = P[5])
          let Z = n
          P[6] !== D
            ? ((b =
                "below" === D
                  ? { actionClass: "w-full", size: "detailAction", banner: "announcementInset" }
                  : { size: "dialog", banner: "announcement" }),
              (P[6] = D),
              (P[7] = b))
            : (b = P[7])
          let J = b
          ;(P[8] !== B || P[9] !== L || P[10] !== E.locale || P[11] !== S || P[12] !== U
            ? ((_ = B
                ? S
                : (e) => {
                    ;(0, f.PQ)({
                      disposition: "new-tab",
                      event: e,
                      href: (0, C.L)(E.locale, L.get("learn_more_url", "")),
                      initiator: "open_in_browser_bridge",
                      openTarget: U,
                    })
                  }),
              (P[8] = B),
              (P[9] = L),
              (P[10] = E.locale),
              (P[11] = S),
              (P[12] = U),
              (P[13] = _))
            : (_ = P[13]),
            P[14] !== B
              ? ((j = B
                  ? (0, s.jsx)(c.A, {
                      id: "chatgptConversations.gpts.notices.explorePlugins",
                      defaultMessage: "Explore plugins",
                    })
                  : (0, s.jsx)(c.A, {
                      id: "chatgptConversations.gpts.notices.learnMore",
                      defaultMessage: "Learn more",
                    })),
                (P[14] = B),
                (P[15] = j))
              : (j = P[15]),
            P[16] !== J.actionClass || P[17] !== J.size || P[18] !== _ || P[19] !== j
              ? ((w = (0, s.jsx)(p.$, {
                  className: J.actionClass,
                  color: "primary",
                  size: J.size,
                  onClick: _,
                  children: j,
                })),
                (P[16] = J.actionClass),
                (P[17] = J.size),
                (P[18] = _),
                (P[19] = j),
                (P[20] = w))
              : (w = P[20]))
          let Y = w
          P[21] !== L || P[22] !== E.locale || P[23] !== U
            ? ((k = (e) =>
                (0, s.jsx)(h.G, {
                  href: (0, C.L)(E.locale, L.get("learn_more_url", "")),
                  initiator: "open_in_browser_bridge",
                  openTarget: U,
                  underline: "always",
                  children: e,
                })),
              (P[21] = L),
              (P[22] = E.locale),
              (P[23] = U),
              (P[24] = k))
            : (k = P[24])
          let V = k
          if (B)
            if (void 0 !== I && I) {
              let e
              ;(P[26] !== V
                ? ((e = (0, s.jsx)(c.A, {
                    id: "chatgptConversations.gpts.notices.currentRetirement.withLearnMore",
                    defaultMessage:
                      "This GPT will only remain available if its creator migrates it to a plugin. Explore plugins, the new home for custom tools. <learnMore>Learn more</learnMore>",
                    values: { learnMore: V },
                  })),
                  (P[26] = V),
                  (P[27] = e))
                : (e = P[27]),
                (z = e))
            } else {
              let e
              ;(P[28] !== Z || P[29] !== V
                ? ((e = (0, s.jsx)(c.A, {
                    id: "chatgptConversations.gpts.notices.directoryRetirement.withLearnMore",
                    defaultMessage:
                      "GPTs migrated by their creators will remain available as plugins after {deadline}. <learnMore>Learn more</learnMore>",
                    values: { deadline: Z, learnMore: V },
                  })),
                  (P[28] = Z),
                  (P[29] = V),
                  (P[30] = e))
                : (e = P[30]),
                (z = e))
            }
          else {
            let e
            ;(P[25] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(c.A, {
                  id: "chatgptConversations.gpts.notices.retirementLearnMore",
                  defaultMessage: "Learn more about the retirement of GPTs in the Knowledge Center.",
                })),
                (P[25] = e))
              : (e = P[25]),
              (z = e))
          }
          ;(P[31] === Symbol.for("react.memo_cache_sentinel")
            ? ((A = (0, s.jsx)(x.I, { asset: o.k, className: "text-secondary" })), (P[31] = A))
            : (A = P[31]),
            P[32] !== Z
              ? ((M = (0, s.jsx)(c.A, {
                  id: "chatgptConversations.gpts.notices.retirementTitle",
                  defaultMessage: "GPTs will be retired on {deadline}",
                  values: { deadline: Z },
                })),
                (P[32] = Z),
                (P[33] = M))
              : (M = P[33]))
          let $ = "inline" === D ? Y : void 0
          P[34] !== z || P[35] !== J.banner || P[36] !== M || P[37] !== $
            ? ((N = (0, s.jsx)(m.l, {
                variant: J.banner,
                icon: A,
                stackOnNarrow: !0,
                wrapCtas: !0,
                title: M,
                content: z,
                customCtas: $,
              })),
              (P[34] = z),
              (P[35] = J.banner),
              (P[36] = M),
              (P[37] = $),
              (P[38] = N))
            : (N = P[38])
          let H = N
          return (
            P[39] !== Y || P[40] !== D || P[41] !== H
              ? ((T =
                  "below" === D
                    ? (0, s.jsxs)("div", { className: "flex w-full flex-col gap-2", children: [H, Y] })
                    : H),
                (P[39] = Y),
                (P[40] = D),
                (P[41] = H),
                (P[42] = T))
              : (T = P[42]),
            T
          )
        },
        m3: function (e) {
          let t,
            a,
            h,
            f,
            _,
            k,
            z,
            A,
            M,
            N,
            T = (0, i.c)(28),
            { surface: P, onMigrate: G, onDismiss: I } = e,
            S = (0, r.A)(),
            U = (0, y.Fj)("2562735250")
          T[0] !== U ? ((t = U.get("enabled", !1)), (T[0] = U), (T[1] = t)) : (t = T[1])
          let D = t,
            E = (0, y.Fj)("2513446768")
          T[2] !== E || T[3] !== S
            ? ((a = S.formatDate((0, C.l)(E.get("retirement_date", "")), {
                month: "long",
                day: "numeric",
                timeZone: "UTC",
              })),
              (T[2] = E),
              (T[3] = S),
              (T[4] = a))
            : (a = T[4])
          let L = a,
            { accountId: F } = (0, u.As)()
          T[5] === Symbol.for("react.memo_cache_sentinel") ? ((h = { preview: !1 }), (T[5] = h)) : (h = T[5])
          let { data: O } = (0, g.YL)(void 0, h),
            q = (0, v.lo)(O, (0, y.Zj)("1355972088")),
            K = (0, y.Fj)("2826703856").get("enable_gpt_fe_controls", !1),
            {
              data: R,
              isPending: W,
              isError: B,
            } = (0, l._U)(d.Jk, F ?? "", { enabled: null != F && (0, v.o_)(O, F) && (q || K) }),
            Z = (0, j.T8)({ account: O, rbacEnabled: K, permissions: R?.permissions, isPending: W, isError: B }),
            J = D && O?.id === F && (0, v.Jg)(O, q, R?.permissions)
          if ("allowed" !== Z) {
            let e
            ;(T[6] !== Z ? ((e = (0, s.jsx)(w.M, { permission: Z })), (T[6] = Z), (T[7] = e)) : (e = T[7]), (f = e))
          } else if (!J) {
            let e
            ;(T[8] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(c.A, {
                  id: "chatgptConversations.gpts.migration.permissionRequired",
                  defaultMessage: "Your workspace must allow you to use plugins to migrate this GPT",
                })),
                (T[8] = e))
              : (e = T[8]),
              (f = e))
          }
          return (
            T[9] === Symbol.for("react.memo_cache_sentinel")
              ? ((_ = (0, s.jsx)(x.I, { asset: o.k, className: "text-secondary" })), (T[9] = _))
              : (_ = T[9]),
            T[10] !== L
              ? ((k = (0, s.jsx)(c.A, {
                  id: "chatgptConversations.gpts.notices.migrateTitle",
                  defaultMessage: "Migrate your GPTs to plugins by {deadline}",
                  values: { deadline: L },
                })),
                (T[10] = L),
                (T[11] = k))
              : (k = T[11]),
            T[12] !== L
              ? ((z = (0, s.jsx)(c.A, {
                  id: "chatgptConversations.gpts.notices.directoryMigration",
                  defaultMessage:
                    "GPTs that aren\u2019t migrated won\u2019t be available after {deadline}. Migrate yours so people can keep using them as plugins.",
                  values: { deadline: L },
                })),
                (T[12] = L),
                (T[13] = z))
              : (z = T[13]),
            T[14] !== J || T[15] !== Z || T[16] !== f || T[17] !== G || T[18] !== P
              ? ((A =
                  null == G
                    ? void 0
                    : (0, s.jsx)(n.m, {
                        content: f,
                        children: (0, s.jsx)(p.$, {
                          color: "primary",
                          size: "dialog",
                          "aria-disabled": !J || "allowed" !== Z,
                          onClick: (e) => {
                            J && "allowed" === Z && G(e)
                          },
                          children:
                            "chat" === P
                              ? (0, s.jsx)(c.A, {
                                  id: "chatgptConversations.gpts.notices.migrateCurrent",
                                  defaultMessage: "Migrate to plugin",
                                })
                              : (0, s.jsx)(c.A, {
                                  id: "chatgptConversations.gpts.notices.migrateGpts",
                                  defaultMessage: "Migrate GPTs",
                                }),
                        }),
                      })),
                (T[14] = J),
                (T[15] = Z),
                (T[16] = f),
                (T[17] = G),
                (T[18] = P),
                (T[19] = A))
              : (A = T[19]),
            T[20] !== S || T[21] !== I
              ? ((M =
                  null == I
                    ? void 0
                    : (0, s.jsx)(p.$, {
                        "aria-label": S.formatMessage({
                          id: "chatgptConversations.gpts.notices.dismiss",
                          defaultMessage: "Dismiss migration notice",
                        }),
                        color: "ghost",
                        size: "icon",
                        uniform: !0,
                        onClick: I,
                        children: (0, s.jsx)(b.Gmf, {}),
                      })),
                (T[20] = S),
                (T[21] = I),
                (T[22] = M))
              : (M = T[22]),
            T[23] !== k || T[24] !== z || T[25] !== A || T[26] !== M
              ? ((N = (0, s.jsx)(m.l, {
                  variant: "announcement",
                  icon: _,
                  stackOnNarrow: !0,
                  wrapCtas: !0,
                  title: k,
                  content: z,
                  customCtas: A,
                  trailingAction: M,
                })),
                (T[23] = k),
                (T[24] = z),
                (T[25] = A),
                (T[26] = M),
                (T[27] = N))
              : (N = T[27]),
            N
          )
        },
      },
    )
  },
  g2DC(e, t, a) {
    var s = a("alUj"),
      i = a("niyd"),
      n = a("Uokk")
    a.d(
      t,
      {},
      {
        M: function (e) {
          let t,
            a = (0, i.c)(3),
            { permission: o } = e
          if ("allowed" === o) return null
          if ("loading" === o) {
            let e
            return (
              a[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, s.jsx)(n.A, {
                    id: "chatgptConversations.gpts.migration.checkingGptPermission",
                    defaultMessage: "Checking your workspace permissions\u2026",
                  })),
                  (a[0] = e))
                : (e = a[0]),
              e
            )
          }
          if ("unavailable" === o) {
            let e
            return (
              a[1] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, s.jsx)(n.A, {
                    id: "chatgptConversations.gpts.migration.gptPermissionUnavailable",
                    defaultMessage: "We couldn\u2019t check your workspace permissions. Try again later.",
                  })),
                  (a[1] = e))
                : (e = a[1]),
              e
            )
          }
          return (
            a[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, s.jsx)(n.A, {
                  id: "chatgptConversations.gpts.migration.gptPermissionRequired",
                  defaultMessage:
                    "You need Create and manage GPTs permission to migrate this GPT. Ask a workspace admin for access.",
                })),
                (a[2] = t))
              : (t = a[2]),
            t
          )
        },
      },
    )
  },
  hfkq(e, t, a) {
    var s = a("fo2r"),
      i = a("SPnB"),
      n = a("Kwur"),
      o = a("OWtl"),
      l = a("OMIV")
    let r = (e, t, a) => ({
        queryKey: ["chatgpt-gizmos", "plugin-remigration", e.gizmoId, e.pluginId, t, a],
        queryFn: ({ signal: s }) => {
          if (null == t || null == a) throw Error("GPT migration requires an account")
          return n.Request.safeGet("/gizmos/{gizmo_id}/migrate/plugin", {
            parameters: { path: { gizmo_id: e.gizmoId } },
            additionalHeaders: { "ChatGPT-Account-ID": t },
            expectedErrorStatuses: [401, 403, 404, 409],
            retry: "never",
            expectedIdentity: { accountId: t, userId: a },
            signal: s,
          })
        },
        retry: !1,
        staleTime: 0,
        refetchOnMount: "always",
        refetchOnWindowFocus: !0,
      }),
      c = (0, s.vU)(o.u, (e, { get: t }) => {
        let a = t(i.chatGptAuthenticatedAccountId$),
          s = t(i.chatGptAuthenticatedUserId$)
        return { ...r(e, a, s), enabled: !!e.pluginId && null != a && null != s && t(l.JW, "2160578039") }
      }),
      d = (0, s.i1)(o.u, (e, { get: t }) => {
        if (!e.pluginId || !t(l.JW, "2160578039")) return
        let { data: a, isSuccess: s, isFetching: i } = t(c, e)
        return s && !i && a.deleted_plugin_id && a.gizmo_config_id ? a : void 0
      })
    a.d(t, {}, { d: r, f: d })
  },
  T4c2(e, t, a) {
    a.d(
      t,
      {},
      {
        J5: function (e, t, a) {
          return ["chatgpt-gizmos", e, "search", t, a]
        },
        Jy: function (e) {
          return ["chatgpt-gizmos", e, "discovery"]
        },
        NY: function (e, t) {
          return ["chatgpt-gizmos", e, "creator", t]
        },
        bF: function (e, t, a) {
          return ["chatgpt-gizmos", e, "discovery-cut", t, a]
        },
      },
    )
  },
  aEel(e, t, a) {
    var s = a("alUj"),
      i = a("niyd"),
      n = a("JyQW"),
      o = a("on57"),
      l = a("AApV"),
      r = a("To5n"),
      c = a("TjgH")
    let d = { outline: "border border-default bg-transparent", filled: "bg-surface-secondary", plain: "" },
      u = {
        stacked: { gap: "", content: "flex-col", heading: "", description: "" },
        inline: {
          gap: "gap-2",
          content: "items-center gap-3",
          heading: "w-28 shrink-0 sm:w-48",
          description: "min-w-0 flex-1 truncate text-start",
        },
      }
    function g(e) {
      let t,
        a,
        o,
        l,
        r,
        c,
        d,
        u,
        g = (0, i.c)(18)
      ;(g[0] !== e
        ? (({ disabled: t, onClick: a, onKeyDown: o, tooltip: r, ...l } = e),
          (g[0] = e),
          (g[1] = t),
          (g[2] = a),
          (g[3] = o),
          (g[4] = l),
          (g[5] = r))
        : ((t = g[1]), (a = g[2]), (o = g[3]), (l = g[4]), (r = g[5])),
        g[6] !== t || g[7] !== a || g[8] !== o
          ? ((c = t ? {} : { onClick: a, onKeyDown: o }), (g[6] = t), (g[7] = a), (g[8] = o), (g[9] = c))
          : (c = g[9]))
      let m = c
      g[10] !== t || g[11] !== m || g[12] !== a || g[13] !== l
        ? ((d =
            null != a || t
              ? (0, s.jsx)("div", {
                  ...l,
                  "aria-disabled": t || void 0,
                  role: "button",
                  tabIndex: 0,
                  onClick: m.onClick,
                  onKeyDown: m.onKeyDown,
                })
              : (0, s.jsx)("div", { ...l, tabIndex: -1 })),
          (g[10] = t),
          (g[11] = m),
          (g[12] = a),
          (g[13] = l),
          (g[14] = d))
        : (d = g[14])
      let p = d
      return (
        g[15] !== p || g[16] !== r
          ? ((u = null == r ? p : (0, s.jsx)(n.m, { content: r, children: p })), (g[15] = p), (g[16] = r), (g[17] = u))
          : (u = g[17]),
        u
      )
    }
    function m(e) {
      let t,
        a,
        n,
        c,
        m,
        h,
        f,
        x,
        b,
        v,
        y,
        _,
        j,
        w,
        C,
        k,
        z,
        A,
        M,
        N,
        T,
        P = (0, i.c)(101),
        {
          ref: G,
          icon: I,
          title: S,
          description: U,
          contentClassName: D,
          descriptionClassName: E,
          descriptionPlacement: L,
          badges: F,
          actions: O,
          actionsPlacement: q,
          trailing: K,
          disabled: R,
          onClick: W,
          tooltip: B,
          to: Z,
          linkState: J,
          iconContainer: Y,
          iconContainerVariant: V,
          iconPlacement: $,
          isHighlighted: H,
          presentation: Q,
          className: X,
        } = e,
        ee = void 0 !== R && R,
        et = void 0 === Y || Y,
        ea = void 0 === V ? "filled" : V,
        es = void 0 === $ ? "outside" : $,
        ei = void 0 !== H && H,
        en = void 0 === Q ? "card" : Q,
        eo = (0, l.useId)()
      P[0] !== W
        ? ((t = (e) => {
            W &&
              e.target === e.currentTarget &&
              ("Enter" === e.key || " " === e.key) &&
              (e.preventDefault(), e.currentTarget.click())
          }),
          (P[0] = W),
          (P[1] = t))
        : (t = P[1])
      let el = t,
        er = "row" === en || "directory-row" === en,
        ec = "compact-row" === en,
        ed = (ec || "center" === (void 0 === q ? "top" : q)) && !!O,
        eu = u[void 0 === L ? "stacked" : L]
      if (
        P[2] !== O ||
        P[3] !== F ||
        P[4] !== X ||
        P[5] !== D ||
        P[6] !== U ||
        P[7] !== E ||
        P[8] !== ee ||
        P[9] !== el ||
        P[10] !== ed ||
        P[11] !== I ||
        P[12] !== et ||
        P[13] !== ea ||
        P[14] !== es ||
        P[15] !== ec ||
        P[16] !== ei ||
        P[17] !== er ||
        P[18] !== eu.content ||
        P[19] !== eu.description ||
        P[20] !== eu.gap ||
        P[21] !== eu.heading ||
        P[22] !== J ||
        P[23] !== W ||
        P[24] !== en ||
        P[25] !== G ||
        P[26] !== S ||
        P[27] !== eo ||
        P[28] !== Z ||
        P[29] !== B
      ) {
        let e,
          t,
          i,
          l = ec
            ? {
                gap: "gap-4",
                icon: "size-13 rounded-2xl",
                actions: "max-w-1/2",
                title: "min-w-0 text-lg leading-6 wrap-break-word",
                description: "truncate text-suggestion-description",
                clamp: "",
              }
            : {
                gap: "gap-3",
                icon: er ? "size-9 rounded-lg" : "size-10 rounded-lg",
                actions: "",
                title: "truncate",
                description: "text-sm leading-relaxed",
                clamp: "line-clamp-3",
              },
          u = null != Z && "pointer-events-auto relative z-10"
        n = O
          ? (0, s.jsx)("div", { className: (0, o.A)("flex shrink-0 items-center", l.actions, u), children: O })
          : null
        let A = null
        ;(I &&
          (A = et
            ? (0, s.jsx)("span", {
                className: (0, o.A)("flex shrink-0 items-center justify-center", l.icon, d[ea]),
                children: ec
                  ? (0, s.jsx)("span", { className: "flex size-8 items-center justify-center", children: I })
                  : I,
              })
            : (0, s.jsx)("span", { className: "shrink-0", children: I })),
          P[46] !== el || P[47] !== W || P[48] !== Z
            ? ((e = null == Z ? { onClick: W, onKeyDown: el } : {}),
              (P[46] = el),
              (P[47] = W),
              (P[48] = Z),
              (P[49] = e))
            : (e = P[49]))
        let M = e
        ;((a = g),
          (v = G),
          (y = null == Z && ee),
          (_ = B),
          P[50] !== X || P[51] !== ei || P[52] !== er || P[53] !== W || P[54] !== en || P[55] !== Z
            ? ((j = (0, o.A)(
                "flex flex-col gap-2.5",
                null != Z && "relative",
                {
                  catalog: "h-full min-h-40 rounded-2xl border border-default p-5 hover:bg-secondary-ghost-hover",
                  featured: "h-full rounded-xl bg-surface-secondary px-7 py-8 hover:bg-secondary-ghost-hover",
                  ranked: "min-h-24 rounded-xl px-3 py-4 hover:bg-secondary-ghost-hover",
                  related: "min-h-24 rounded-xl bg-surface px-3 py-4 hover:bg-secondary-ghost-hover",
                  row: "rounded-[var(--radius-token-row)]",
                  "compact-row": "min-h-14 w-full min-w-0 justify-center",
                  "directory-row": "rounded-2xl",
                  card: "border-border/40 rounded-2xl border p-2 hover:bg-text/5",
                }[en],
                er &&
                  "min-h-[var(--height-token-row)] w-full min-w-0 justify-center px-[var(--padding-row-x)] py-[var(--padding-row-y)]",
                { "hover:bg-secondary-ghost-hover": er && W, "bg-text/5": ei },
                W &&
                  "cursor-interaction outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset focus-visible:ring-offset-0",
                X,
              )),
              (P[50] = X),
              (P[51] = ei),
              (P[52] = er),
              (P[53] = W),
              (P[54] = en),
              (P[55] = Z),
              (P[56] = j))
            : (j = P[56]),
          (w = ei ? "true" : void 0),
          (C = M.onClick),
          (k = M.onKeyDown),
          P[57] !== ee || P[58] !== J || P[59] !== W || P[60] !== eo || P[61] !== Z
            ? ((z =
                null == Z || ee
                  ? null
                  : (0, s.jsx)(r.N_, {
                      className:
                        "absolute inset-0 cursor-interaction rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 focus-visible:ring-inset",
                      "aria-labelledby": eo,
                      to: Z,
                      state: J,
                      onClick: W,
                      onAuxClick: (e) => {
                        1 === e.button && W?.(e)
                      },
                    })),
              (P[57] = ee),
              (P[58] = J),
              (P[59] = W),
              (P[60] = eo),
              (P[61] = Z),
              (P[62] = z))
            : (z = P[62]),
          (x = (0, o.A)(
            "flex",
            l.gap,
            null != Z && "pointer-events-none",
            "catalog" === en ? "items-start" : "items-center",
            eu.gap,
          )),
          (b = "outside" === es ? A : null),
          (f = (0, o.A)("flex min-w-0 flex-1", ed && ["items-center", l.gap])),
          P[63] !== D || P[64] !== eu.content
            ? ((c = (0, o.A)("flex min-w-0 flex-1 justify-center gap-0.5", eu.content, D)),
              (P[63] = D),
              (P[64] = eu.content),
              (P[65] = c))
            : (c = P[65]))
        let N = ed || "inline" === es ? null : "justify-between"
        P[66] !== eu.heading || P[67] !== N
          ? ((t = (0, o.A)("flex min-w-0 items-center gap-2", eu.heading, N)),
            (P[66] = eu.heading),
            (P[67] = N),
            (P[68] = t))
          : (t = P[68])
        let T = "inline" === es ? A : null
        P[69] !== u || P[70] !== F
          ? ((i = F?.length
              ? (0, s.jsx)("div", { className: (0, o.A)("flex shrink-0 items-center gap-1", u), children: F.map(p) })
              : null),
            (P[69] = u),
            (P[70] = F),
            (P[71] = i))
          : (i = P[71])
        let L = (0, s.jsxs)("div", {
            className: "flex min-w-0 items-center gap-2",
            children: [
              (0, s.jsx)("div", {
                id: eo,
                className: (0, o.A)(
                  "text-default",
                  l.title,
                  er ? "text-[length:var(--detail-row-font-size,var(--text-base))]" : "font-medium",
                  "catalog" === en && "text-base font-semibold",
                ),
                children: S,
              }),
              i,
            ],
          }),
          q = ed ? null : n
        ;(P[72] !== t || P[73] !== T || P[74] !== L || P[75] !== q
          ? ((m = (0, s.jsxs)("div", { className: t, children: [T, L, q] })),
            (P[72] = t),
            (P[73] = T),
            (P[74] = L),
            (P[75] = q),
            (P[76] = m))
          : (m = P[76]),
          (h = U
            ? (0, s.jsx)("div", {
                className: (0, o.A)("text-secondary", l.description, eu.description, E ?? l.clamp),
                children: U,
              })
            : null),
          (P[2] = O),
          (P[3] = F),
          (P[4] = X),
          (P[5] = D),
          (P[6] = U),
          (P[7] = E),
          (P[8] = ee),
          (P[9] = el),
          (P[10] = ed),
          (P[11] = I),
          (P[12] = et),
          (P[13] = ea),
          (P[14] = es),
          (P[15] = ec),
          (P[16] = ei),
          (P[17] = er),
          (P[18] = eu.content),
          (P[19] = eu.description),
          (P[20] = eu.gap),
          (P[21] = eu.heading),
          (P[22] = J),
          (P[23] = W),
          (P[24] = en),
          (P[25] = G),
          (P[26] = S),
          (P[27] = eo),
          (P[28] = Z),
          (P[29] = B),
          (P[30] = a),
          (P[31] = n),
          (P[32] = c),
          (P[33] = m),
          (P[34] = h),
          (P[35] = f),
          (P[36] = x),
          (P[37] = b),
          (P[38] = v),
          (P[39] = y),
          (P[40] = _),
          (P[41] = j),
          (P[42] = w),
          (P[43] = C),
          (P[44] = k),
          (P[45] = z))
      } else
        ((a = P[30]),
          (n = P[31]),
          (c = P[32]),
          (m = P[33]),
          (h = P[34]),
          (f = P[35]),
          (x = P[36]),
          (b = P[37]),
          (v = P[38]),
          (y = P[39]),
          (_ = P[40]),
          (j = P[41]),
          (w = P[42]),
          (C = P[43]),
          (k = P[44]),
          (z = P[45]))
      P[77] !== c || P[78] !== m || P[79] !== h
        ? ((A = (0, s.jsxs)("div", { className: c, children: [m, h] })),
          (P[77] = c),
          (P[78] = m),
          (P[79] = h),
          (P[80] = A))
        : (A = P[80])
      let eg = ed ? n : null
      return (
        P[81] !== f || P[82] !== A || P[83] !== eg
          ? ((M = (0, s.jsxs)("div", { className: f, children: [A, eg] })),
            (P[81] = f),
            (P[82] = A),
            (P[83] = eg),
            (P[84] = M))
          : (M = P[84]),
        P[85] !== x || P[86] !== b || P[87] !== M || P[88] !== K
          ? ((N = (0, s.jsxs)("div", { className: x, children: [b, M, K] })),
            (P[85] = x),
            (P[86] = b),
            (P[87] = M),
            (P[88] = K),
            (P[89] = N))
          : (N = P[89]),
        P[90] !== a ||
        P[91] !== v ||
        P[92] !== y ||
        P[93] !== _ ||
        P[94] !== j ||
        P[95] !== w ||
        P[96] !== C ||
        P[97] !== k ||
        P[98] !== z ||
        P[99] !== N
          ? ((T = (0, s.jsxs)(a, {
              ref: v,
              disabled: y,
              tooltip: _,
              className: j,
              "data-search-result-active": w,
              onClick: C,
              onKeyDown: k,
              children: [z, N],
            })),
            (P[90] = a),
            (P[91] = v),
            (P[92] = y),
            (P[93] = _),
            (P[94] = j),
            (P[95] = w),
            (P[96] = C),
            (P[97] = k),
            (P[98] = z),
            (P[99] = N),
            (P[100] = T))
          : (T = P[100]),
        T
      )
    }
    function p(e, t) {
      return "string" == typeof e
        ? (0, s.jsx)(c.E, { variant: "outline", children: e }, e)
        : (0, s.jsx)("span", { className: "flex items-center", children: e }, t)
    }
    a.d(
      t,
      {},
      {
        D: m,
        i: function (e) {
          let t,
            a,
            n,
            o,
            l,
            r,
            c = (0, i.c)(12)
          ;(c[0] !== e
            ? (({ icon: t, iconBadge: a, ...n } = e), (c[0] = e), (c[1] = t), (c[2] = a), (c[3] = n))
            : ((t = c[1]), (a = c[2]), (n = c[3])),
            c[4] !== t
              ? ((o = (0, s.jsx)("span", {
                  className:
                    "flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-default bg-surface",
                  children: t,
                })),
                (c[4] = t),
                (c[5] = o))
              : (o = c[5]))
          let d = o
          return (
            c[6] !== d || c[7] !== a
              ? ((l = a
                  ? (0, s.jsxs)("span", {
                      className: "relative flex",
                      children: [
                        d,
                        (0, s.jsx)("span", {
                          className: "absolute -right-1.5 -bottom-1.5 rounded-full bg-surface ring-1 ring-surface",
                          children: a,
                        }),
                      ],
                    })
                  : d),
                (c[6] = d),
                (c[7] = a),
                (c[8] = l))
              : (l = c[8]),
            c[9] !== n || c[10] !== l
              ? ((r = (0, s.jsx)(m, {
                  descriptionClassName: "line-clamp-1 text-codex-description",
                  ...n,
                  className: "group justify-center border-none text-base select-none",
                  actionsPlacement: "center",
                  iconContainer: !1,
                  icon: l,
                })),
                (c[9] = n),
                (c[10] = l),
                (c[11] = r))
              : (r = c[11]),
            r
          )
        },
      },
    )
  },
  jaeI(e, t, a) {
    function s(e, t) {
      return e?.structure === "workspace" && "quorum" !== e.plan_type && t
    }
    a.d(
      t,
      {},
      {
        Jg: function (e, t, a) {
          return null != e && (!s(e, t) || a?.includes("chatgpt.workspace_plugins.use") === !0)
        },
        lo: s,
        o_: function (e, t) {
          return e?.id === t && e?.structure === "workspace"
        },
      },
    )
  },
  FAPe(e, t, a) {
    let s = (0, a("xvF4").a)({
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
    a.d(t, {}, { k: s })
  },
}
//# sourceMappingURL=716164.69ffb7fd1f.js.map
