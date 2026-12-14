export const __rspack_esm_ids = [486317]
export const __webpack_modules__ = {
  SgPg(e, t, n) {
    var a = n("alUj"),
      l = n("niyd"),
      i = n("JIuM"),
      r = n("LhhH"),
      s = n("ISnp")
    n.d(
      t,
      {},
      {
        T: function (e) {
          let t,
            n = (0, l.c)(10),
            {
              avatarUrl: o,
              colorKey: c,
              fadeIn: u,
              initialsAppearance: d,
              loading: p,
              loadingFallback: m,
              muted: f,
              name: h,
              size: g,
            } = e,
            _ = void 0 === g ? "md" : g,
            { isProfileVisible: y } = (0, s.D)(),
            { src: b, isError: I } = (0, i._w)(y ? o : null),
            v = y && (p || (null != o && null == b && !I)) ? m : void 0
          return (
            n[0] !== c ||
            n[1] !== u ||
            n[2] !== d ||
            n[3] !== m ||
            n[4] !== f ||
            n[5] !== h ||
            n[6] !== _ ||
            n[7] !== b ||
            n[8] !== v
              ? ((t = (0, a.jsx)(r.e, {
                  alt: "",
                  colorKey: c,
                  fadeIn: u,
                  initialsAppearance: d,
                  fallback: v,
                  loadingFallback: m,
                  muted: f,
                  name: h,
                  size: _,
                  src: b,
                })),
                (n[0] = c),
                (n[1] = u),
                (n[2] = d),
                (n[3] = m),
                (n[4] = f),
                (n[5] = h),
                (n[6] = _),
                (n[7] = b),
                (n[8] = v),
                (n[9] = t))
              : (t = n[9]),
            t
          )
        },
      },
    )
  },
  KjWc(e, t, n) {
    var a = n("meUz"),
      l = n("Kwur")
    function i(e) {
      let t = new Set(),
        n = !1
      for (let a of e)
        for (let { recipient: e } of (t.add(`${a.owner.principal_type}:${a.owner.principal_id}`), a.shares)) {
          if ("principal" !== e.recipient_type || ("user" !== e.principal_type && "group" !== e.principal_type)) {
            n = !0
            continue
          }
          t.add(`${e.principal_type}:${e.principal_id}`)
        }
      return { keys: t, hasUnsupportedRecipient: n }
    }
    n.d(
      t,
      {},
      {
        J: async function (e, t, n, r, s) {
          let o = await (async function (e, t, n) {
            let r = [],
              s = null
            for (let o = 0; o < 10; o += 1) {
              let o = l.Request.safeGet("/tbo/{tbo_id}/shares", {
                  parameters: { path: { tbo_id: e }, query: { cursor: s, limit: 100 } },
                  additionalHeaders: { [a.zBc]: t.accountId },
                  expectedIdentity: t,
                  retry: !1,
                  signal: n,
                }),
                c = await o
              if (null != c.sharing_disabled_reason) throw Error("Sharing is disabled for this dot")
              if ((r.push(c), null == c.next_cursor)) {
                let { keys: e, hasUnsupportedRecipient: t } = i(r)
                if (t) throw Error("Dot share list contains an unsupported recipient")
                return { existingRecipients: e, allowedRoles: r[0]?.allowed_roles ?? [] }
              }
              s = c.next_cursor
            }
            throw Error("Dot share list exceeded the verification limit")
          })(e, t, r)
          if ((r.throwIfAborted(), s?.(), n.some(({ role: e }) => !o.allowedRoles.includes(e))))
            throw Error("The selected Dot role is no longer available")
          let c = n.filter(({ id: e }) => o.existingRecipients.has(e))
          if (c.length > 0) return { kind: "already-shared", recipients: c }
          let u = await Promise.allSettled(
            n.map(({ recipient: n, role: i }) =>
              l.Request.safePost("/tbo/{tbo_id}/shares", {
                parameters: { path: { tbo_id: e } },
                requestBody: { recipient: n, role_id: i },
                additionalHeaders: { [a.zBc]: t.accountId },
                expectedIdentity: t,
                assertRequestCurrent: s,
                retry: !1,
              }),
            ),
          )
          return {
            kind: "submitted",
            failed: n.filter((e, t) => u[t]?.status === "rejected"),
            firstError: u.find((e) => "rejected" === e.status)?.reason,
          }
        },
        U: i,
      },
    )
  },
  lckR(e, t, n) {
    var a = n("alUj"),
      l = n("niyd"),
      i = n("fkqc"),
      r = n("Qj3r"),
      s = n("wBBm"),
      o = n("fo2r"),
      c = n("meUz"),
      u = n("AApV"),
      d = n("VsZQ"),
      p = n("Uokk"),
      m = n("H5Qk"),
      f = n("OFP1"),
      h = n("SgPg"),
      g = n("Kwur"),
      _ = n("q3j5"),
      y = n("AOG7"),
      b = n("Z1L7"),
      I = n("ENs9"),
      v = n("pLRu"),
      w = n("glqn"),
      x = n("ajGH"),
      A = n("CFGX"),
      k = n("MFZ6"),
      P = n("rvFo"),
      M = n("GEsy"),
      N = n("KjWc"),
      D = n("w1uk"),
      E = n("SoCf"),
      S = n("anyD")
    function j(e) {
      let { denial: t } = e
      return "failed" === t
    }
    function C(e) {
      let { denial: t } = e
      return null != t && "failed" !== t
    }
    function q(e) {
      let { item: t } = e
      return t.recipient
    }
    function L(e) {
      let { id: t } = e
      return t
    }
    function U(e) {
      return {
        id: `group:${e.id}`,
        label: e.name,
        recipient: { recipient_type: "principal", principal_type: "group", principal_id: e.id },
      }
    }
    function $(e) {
      let t = (0, b.xP)(e),
        n = "profile_picture_url" in e ? e.profile_picture_url : null
      return {
        ...t,
        avatar: n ? (0, a.jsx)(h.T, { avatarUrl: n, name: t.label, colorKey: t.colorKey, size: "sm" }) : void 0,
        recipient: { recipient_type: "principal", principal_type: "user", principal_id: e.account_user_id },
      }
    }
    let R = (0, m.YK)({
      placeholder: { id: "sharedDot.sharing.searchPlaceholder", defaultMessage: "Add people or teams" },
      remove: { id: "sharedDot.sharing.removeSelection", defaultMessage: "Remove {name}" },
      noMatches: { id: "sharedDot.sharing.noMatches", defaultMessage: "No matches" },
      connection: {
        id: "sharedDot.sharing.recipientMissingConnection",
        defaultMessage: "{name} doesn\u2019t have access to a connection {dot} uses",
      },
      computer: {
        id: "sharedDot.sharing.recipientMissingComputer",
        defaultMessage: "{name} doesn\u2019t have access to a computer {dot} uses",
      },
      access: { id: "sharedDot.sharing.cannotAdd", defaultMessage: "Can\u2019t be added" },
    })
    n.d(
      t,
      {},
      {
        L: function (e) {
          let t,
            n,
            i,
            r,
            s,
            o,
            c,
            u,
            m = (0, l.c)(29),
            {
              accountId: f,
              autoFocus: h,
              selfAccountUserIds: g,
              selectionDisplay: _,
              canSearchMembers: I,
              disabled: v,
              recipients: w,
              query: A,
              onChange: k,
              onQueryChange: P,
              trailingContent: M,
            } = e,
            N = (0, d.A)()
          m[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = { includeProfilePhotos: !0 }), (m[0] = t))
            : (t = m[0])
          let { data: D, isFetching: E, isError: S } = (0, y.Nv)(I ? A : "", t)
          m[1] !== g || m[2] !== D
            ? ((n = (0, b.BM)({ currentAccountUserId: void 0, existingAccountUserIds: g, workspaceUsers: D })?.map($)),
              (m[1] = g),
              (m[2] = D),
              (m[3] = n))
            : (n = m[3])
          let j = n
          m[4] !== N ? ((i = N.formatMessage(R.placeholder)), (m[4] = N), (m[5] = i)) : (i = m[5])
          let C = i,
            q = !I || (void 0 !== v && v)
          return (
            m[6] === Symbol.for("react.memo_cache_sentinel")
              ? ((r = (0, a.jsx)(p.A, { ...R.noMatches })), (m[6] = r))
              : (r = m[6]),
            m[7] !== N
              ? ((s = (e) => {
                  let { label: t } = e
                  return N.formatMessage(R.remove, { name: t })
                }),
                (m[7] = N),
                (m[8] = s))
              : (s = m[8]),
            m[9] !== N
              ? ((o = N.formatMessage({
                  id: "sharedDot.sharing.searching",
                  defaultMessage: "Searching workspace members",
                })),
                (m[9] = N),
                (m[10] = o))
              : (o = m[10]),
            m[11] !== C ? ((c = { people: C, peopleAndTeams: C }), (m[11] = C), (m[12] = c)) : (c = m[12]),
            m[13] !== f ||
            m[14] !== h ||
            m[15] !== E ||
            m[16] !== k ||
            m[17] !== P ||
            m[18] !== j ||
            m[19] !== A ||
            m[20] !== w ||
            m[21] !== _ ||
            m[22] !== q ||
            m[23] !== s ||
            m[24] !== o ||
            m[25] !== c ||
            m[26] !== M ||
            m[27] !== S
              ? ((u = (0, a.jsx)(x.B, {
                  accountId: f,
                  autoFocus: h,
                  selectionDisplay: _,
                  disabled: q,
                  emptyMessage: r,
                  getGroupRecipient: U,
                  getRemoveLabel: s,
                  isLoading: E,
                  loadingLabel: o,
                  options: j,
                  peopleFirst: !0,
                  placeholder: c,
                  query: A,
                  searchFailed: S,
                  selectedOptions: w,
                  trailingContent: M,
                  onChange: k,
                  onQueryChange: P,
                })),
                (m[13] = f),
                (m[14] = h),
                (m[15] = E),
                (m[16] = k),
                (m[17] = P),
                (m[18] = j),
                (m[19] = A),
                (m[20] = w),
                (m[21] = _),
                (m[22] = q),
                (m[23] = s),
                (m[24] = o),
                (m[25] = c),
                (m[26] = M),
                (m[27] = S),
                (m[28] = u))
              : (u = m[28]),
            u
          )
        },
        c: function (e) {
          let t,
            n,
            m,
            y,
            b,
            x,
            U,
            $,
            T,
            O,
            z,
            F,
            B,
            G,
            W,
            K,
            H,
            V,
            Q,
            Y,
            J,
            Z,
            X,
            ee,
            et,
            en,
            ea,
            el,
            ei,
            er,
            es,
            eo = (0, l.c)(112),
            {
              canManage: ec,
              initialQuery: eu,
              account: ed,
              identity: ep,
              profile: em,
              pages: ef,
              selfAccountUserIds: eh,
              onShared: eg,
              onShareError: e_,
            } = e,
            ey = (0, d.A)(),
            eb = (0, _.x)(em.display_name) ? "Dot" : em.display_name,
            [eI, ev] = (0, u.useState)(null),
            [ew, ex] = (0, u.useState)(eu ?? "")
          eo[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = []), (eo[0] = t)) : (t = eo[0])
          let [eA, ek] = (0, u.useState)(t),
            [eP, eM] = (0, u.useState)("role-chatgpt-orbit-user")
          if (eo[1] !== ey || eo[2] !== ef[0]?.allowed_roles || eo[3] !== eP) {
            let e, t
            ;(eo[6] !== ef[0]?.allowed_roles
              ? ((e = ef[0]?.allowed_roles ?? []), (eo[6] = ef[0]?.allowed_roles), (eo[7] = e))
              : (e = eo[7]),
              (n = (0, E.P)(e, ey)),
              eo[8] !== eP
                ? ((t = (e) => {
                    let { value: t } = e
                    return t === eP
                  }),
                  (eo[8] = eP),
                  (eo[9] = t))
                : (t = eo[9]),
              (m = n.some(t)),
              (eo[1] = ey),
              (eo[2] = ef[0]?.allowed_roles),
              (eo[3] = eP),
              (eo[4] = n),
              (eo[5] = m))
          } else ((n = eo[4]), (m = eo[5]))
          let eN = m,
            { keys: eD } = (0, N.U)(ef),
            { data: eE, isError: eS, isLoading: ej } = (0, o._U)(f.Jk, ep.accountId)
          eo[10] !== ed || eo[11] !== ec || eo[12] !== eE || eo[13] !== eS
            ? ((y = ec && (0, A.V)(ed, eE, eS).canSearchMembers),
              (eo[10] = ed),
              (eo[11] = ec),
              (eo[12] = eE),
              (eo[13] = eS),
              (eo[14] = y))
            : (y = eo[14])
          let eC = y
          eo[15] !== ew ? ((b = ew.trim()), (eo[15] = ew), (eo[16] = b)) : (b = eo[16])
          let eq = b,
            eL = (0, M.o)(eq, 150)
          eo[17] !== ep.accountId || eo[18] !== ep.userId || eo[19] !== em.id || eo[20] !== eq
            ? ((x = [...(0, S.D)(ep.accountId, ep.userId, em.id), eq]),
              (eo[17] = ep.accountId),
              (eo[18] = ep.userId),
              (eo[19] = em.id),
              (eo[20] = eq),
              (eo[21] = x))
            : (x = eo[21])
          let eU = eC && eq.length > 0 && eq === eL
          ;(eo[22] !== ep || eo[23] !== em.id || eo[24] !== eq
            ? ((U = (e) => {
                let { signal: t } = e
                return g.Request.safeGet("/tbo/{tbo_id}/shares/recipients", {
                  parameters: { path: { tbo_id: em.id }, query: { query: eq } },
                  additionalHeaders: { [c.zBc]: ep.accountId },
                  expectedIdentity: ep,
                  retry: !1,
                  signal: t,
                })
              }),
              (eo[22] = ep),
              (eo[23] = em.id),
              (eo[24] = eq),
              (eo[25] = U))
            : (U = eo[25]),
            eo[26] !== x || eo[27] !== eU || eo[28] !== U
              ? (($ = { queryKey: x, enabled: eU, staleTime: P.D.ONE_MINUTE, queryFn: U, retry: !1 }),
                (eo[26] = x),
                (eo[27] = eU),
                (eo[28] = U),
                (eo[29] = $))
              : ($ = eo[29]))
          let { data: e$, isFetching: eR, isError: eT } = (0, r.I)($)
          eo[30] !== eA ? ((T = new Set(eA.map(L))), (eo[30] = eA), (eo[31] = T)) : (T = eo[31])
          let eO = T,
            ez =
              eq !== eL || eR
                ? void 0
                : e$?.items.flatMap((e) => {
                    let t,
                      { principal_type: n, principal_id: l } = e.recipient,
                      i = `${n}:${l}`,
                      r = "group" === n
                    if (eO.has(i) || (!r && eh.has(l))) return []
                    let s = eD.has(i) ? "already_shared" : e.restriction
                    return (
                      r
                        ? (t = (0, a.jsx)(k.y, { avatar: null, size: "sm" }))
                        : e.profile_photo_url &&
                          (t = (0, a.jsx)(h.T, {
                            avatarUrl: e.profile_photo_url,
                            name: e.name,
                            colorKey: l,
                            size: "sm",
                          })),
                      [
                        {
                          id: i,
                          item: e,
                          label: e.name,
                          colorKey: l,
                          secondaryLabel: r ? (0, v.D)(ey, e.num_members) : (e.email ?? void 0),
                          avatar: t,
                          denial: "already_shared" === s ? null : s,
                          disabledReason:
                            "already_shared" === s
                              ? (0, a.jsx)(p.A, {
                                  id: "shareRecipientPicker.alreadyHasAccess",
                                  defaultMessage: "Already has access",
                                })
                              : void 0,
                        },
                      ]
                    )
                  })
          eo[32] !== ey ? ((O = ey.formatMessage(R.placeholder)), (eo[32] = ey), (eo[33] = O)) : (O = eo[33])
          let eF = O
          ;(eo[34] !== ep || eo[35] !== em.id || eo[36] !== eP
            ? ((z = (e) =>
                g.Request.safePost("/tbo/{tbo_id}/shares/batch", {
                  parameters: { path: { tbo_id: em.id } },
                  requestBody: { recipients: e.map(q), role_id: eP },
                  additionalHeaders: { [c.zBc]: ep.accountId },
                  expectedIdentity: ep,
                  retry: !1,
                })),
              (eo[34] = ep),
              (eo[35] = em.id),
              (eo[36] = eP),
              (eo[37] = z))
            : (z = eo[37]),
            eo[38] !== eg
              ? ((F = (e, t) => {
                  let { results: n } = e,
                    a = [],
                    l = [],
                    i = new Map()
                  ;(t.forEach((e, t) => {
                    let r = n[t]
                    if (!r?.share) return void a.push({ ...e, denial: r?.restriction ?? "failed" })
                    let { item: s } = e,
                      { share: o } = r
                    ;(l.push({
                      ...o,
                      recipient_display_name: o.recipient_display_name ?? s.name,
                      recipient_email: o.recipient_email ?? s.email,
                      recipient_avatar_url: o.recipient_avatar_url ?? s.profile_photo_url,
                    }),
                      "group" === s.recipient.principal_type && i.set(s.recipient.principal_id, s.num_members))
                  }),
                    l.length && eg(l, i),
                    ek(a),
                    0 === a.length && (ex(""), eM("role-chatgpt-orbit-user")))
                }),
                (eo[38] = eg),
                (eo[39] = F))
              : (F = eo[39]),
            eo[40] !== e_ || eo[41] !== z || eo[42] !== F
              ? ((B = { retry: !1, mutationFn: z, onError: e_, onSuccess: F }),
                (eo[40] = e_),
                (eo[41] = z),
                (eo[42] = F),
                (eo[43] = B))
              : (B = eo[43]))
          let { mutate: eB, isPending: eG, isError: eW, reset: eK } = (0, s.n)(B)
          eo[44] !== eC || eo[45] !== eG || eo[46] !== eA || eo[47] !== eN
            ? ((G = !eG && eC && eA.length > 0 && eN && !eA.some(C)),
              (eo[44] = eC),
              (eo[45] = eG),
              (eo[46] = eA),
              (eo[47] = eN),
              (eo[48] = G))
            : (G = eo[48])
          let eH = G
          eo[49] === Symbol.for("react.memo_cache_sentinel")
            ? ((W = (e) => ev(e?.closest('[role="dialog"]') ?? null)), (eo[49] = W))
            : (W = eo[49])
          let eV = !!eu,
            eQ = !!eu,
            eY = !eC || eG || 0 === n.length
          return (
            eo[50] !== ez || eo[51] !== eT
              ? ((K = eT ? [] : ez), (eo[50] = ez), (eo[51] = eT), (eo[52] = K))
              : (K = eo[52]),
            eo[53] !== ey
              ? ((H = ey.formatMessage({
                  id: "sharedDot.sharing.searching",
                  defaultMessage: "Searching workspace members",
                })),
                (eo[53] = ey),
                (eo[54] = H))
              : (H = eo[54]),
            eo[55] === Symbol.for("react.memo_cache_sentinel")
              ? ((V = (0, a.jsx)(p.A, { ...R.noMatches })), (eo[55] = V))
              : (V = eo[55]),
            eo[56] !== eA.length
              ? ((Q = (e) => {
                  eA.length < 100 && ex(e)
                }),
                (eo[56] = eA.length),
                (eo[57] = Q))
              : (Q = eo[57]),
            eo[58] !== eA || eo[59] !== eK
              ? ((Y = (e) => {
                  ;(ek([...eA, e]), eK())
                }),
                (J = (e) => {
                  ;(ek(
                    eA.filter((t) => {
                      let { id: n } = t
                      return n !== e.id
                    }),
                  ),
                    eK())
                }),
                (eo[58] = eA),
                (eo[59] = eK),
                (eo[60] = Y),
                (eo[61] = J))
              : ((Y = eo[60]), (J = eo[61])),
            eo[62] !== eb || eo[63] !== ey
              ? ((Z = (e) => {
                  let { denial: t, label: n } = e
                  return t && "failed" !== t ? ey.formatMessage(R[t], { name: n, dot: eb }) : void 0
                }),
                (eo[62] = eb),
                (eo[63] = ey),
                (eo[64] = Z))
              : (Z = eo[64]),
            eo[65] !== ey
              ? ((X = (e) => {
                  let { label: t } = e
                  return ey.formatMessage(R.remove, { name: t })
                }),
                (eo[65] = ey),
                (eo[66] = X))
              : (X = eo[66]),
            eo[67] !== n || eo[68] !== eG || eo[69] !== eA.length || eo[70] !== eP
              ? ((ee =
                  eA.length > 0
                    ? (0, a.jsx)(w.e, {
                        variant: "inline",
                        options: n,
                        disabled: eG,
                        value: eP,
                        renderLabel: (e) =>
                          n.some((t) => t.value === e)
                            ? (0, a.jsx)(D.b, { roleId: e })
                            : (0, a.jsx)(p.A, {
                                id: "sharedDot.sharing.chooseAccess",
                                defaultMessage: "Choose access",
                              }),
                        onChange: eM,
                      })
                    : null),
                (eo[67] = n),
                (eo[68] = eG),
                (eo[69] = eA.length),
                (eo[70] = eP),
                (eo[71] = ee))
              : (ee = eo[71]),
            eo[72] !== eF ||
            eo[73] !== eI ||
            eo[74] !== ew ||
            eo[75] !== eA ||
            eo[76] !== eT ||
            eo[77] !== eV ||
            eo[78] !== eQ ||
            eo[79] !== eY ||
            eo[80] !== K ||
            eo[81] !== H ||
            eo[82] !== Q ||
            eo[83] !== Y ||
            eo[84] !== J ||
            eo[85] !== Z ||
            eo[86] !== X ||
            eo[87] !== ee
              ? ((et = (0, a.jsx)("div", {
                  className: "min-w-0 flex-1",
                  ref: W,
                  children: (0, a.jsx)(I.X, {
                    autoFocus: eV,
                    waitForDialogEntrance: eQ,
                    preserveHighlightOnItemsChange: "user",
                    ariaLabel: eF,
                    placeholder: eF,
                    portalContainer: eI,
                    disabled: eY,
                    selectedOptions: eA,
                    query: ew,
                    options: K,
                    searchFailed: eT,
                    loadingLabel: H,
                    loadingSize: "compact",
                    emptyMessage: V,
                    onQueryChange: Q,
                    onSelectOption: Y,
                    onRemoveOption: J,
                    getOptionError: Z,
                    getRemoveLabel: X,
                    trailingContent: ee,
                  }),
                })),
                (eo[72] = eF),
                (eo[73] = eI),
                (eo[74] = ew),
                (eo[75] = eA),
                (eo[76] = eT),
                (eo[77] = eV),
                (eo[78] = eQ),
                (eo[79] = eY),
                (eo[80] = K),
                (eo[81] = H),
                (eo[82] = Q),
                (eo[83] = Y),
                (eo[84] = J),
                (eo[85] = Z),
                (eo[86] = X),
                (eo[87] = ee),
                (eo[88] = et))
              : (et = eo[88]),
            eo[89] !== eH || eo[90] !== eB || eo[91] !== eA
              ? ((en =
                  eA.length > 0
                    ? (0, a.jsx)(i.$, {
                        color: "primary",
                        disabled: !eH,
                        pill: !1,
                        size: "xl",
                        type: "button",
                        onClick: () => eB(eA),
                        children: (0, a.jsx)(p.A, { id: "sharedDot.sharing.invite", defaultMessage: "Add" }),
                      })
                    : null),
                (eo[89] = eH),
                (eo[90] = eB),
                (eo[91] = eA),
                (eo[92] = en))
              : (en = eo[92]),
            eo[93] !== et || eo[94] !== en
              ? ((ea = (0, a.jsxs)("div", { className: "flex items-start gap-3", children: [et, en] })),
                (eo[93] = et),
                (eo[94] = en),
                (eo[95] = ea))
              : (ea = eo[95]),
            eo[96] !== eu || eo[97] !== eA.length
              ? ((el =
                  void 0 !== eu &&
                  eA.length > 0 &&
                  (0, a.jsx)("p", {
                    className: "text-sm text-codex-description",
                    children: (0, a.jsx)(p.A, {
                      id: "sharedDot.sharing.chatConnectionsNotice",
                      defaultMessage: "People you add can ask this Dot to use its connected apps.",
                    }),
                  })),
                (eo[96] = eu),
                (eo[97] = eA.length),
                (eo[98] = el))
              : (el = eo[98]),
            eo[99] !== ec || eo[100] !== eC || eo[101] !== ej || eo[102] !== eS
              ? ((ei =
                  !ec || eC || ej
                    ? null
                    : (0, a.jsx)("p", {
                        className: "text-sm text-codex-description",
                        children: eS
                          ? (0, a.jsx)(p.A, {
                              id: "sharedDot.sharing.settingsUnavailable",
                              defaultMessage: "Couldn\u2019t load sharing settings",
                            })
                          : (0, a.jsx)(p.A, {
                              id: "sharedDot.sharing.searchUnavailable",
                              defaultMessage: "Your workspace doesn\u2019t allow searching for members",
                            }),
                      })),
                (eo[99] = ec),
                (eo[100] = eC),
                (eo[101] = ej),
                (eo[102] = eS),
                (eo[103] = ei))
              : (ei = eo[103]),
            eo[104] !== eA || eo[105] !== eW
              ? ((er =
                  eW || eA.some(j)
                    ? (0, a.jsx)("p", {
                        className: "text-sm text-danger",
                        role: "alert",
                        children: (0, a.jsx)(p.A, {
                          id: "sharedDot.sharing.failed",
                          defaultMessage: "Couldn\u2019t share. Try again",
                        }),
                      })
                    : null),
                (eo[104] = eA),
                (eo[105] = eW),
                (eo[106] = er))
              : (er = eo[106]),
            eo[107] !== ea || eo[108] !== el || eo[109] !== ei || eo[110] !== er
              ? ((es = (0, a.jsxs)("div", { className: "my-1.5 flex flex-col gap-2", children: [ea, el, ei, er] })),
                (eo[107] = ea),
                (eo[108] = el),
                (eo[109] = ei),
                (eo[110] = er),
                (eo[111] = es))
              : (es = eo[111]),
            es
          )
        },
      },
    )
  },
  w1uk(e, t, n) {
    var a = n("alUj"),
      l = n("niyd"),
      i = n("Uokk")
    n.d(
      t,
      {},
      {
        b: function (e) {
          let t = (0, l.c)(2),
            { roleId: n } = e
          switch (n) {
            case "role-chatgpt-orbit-user": {
              let e
              return (
                t[0] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, a.jsx)(i.A, { id: "sharedDot.sharing.collaborator", defaultMessage: "Collaborator" })),
                    (t[0] = e))
                  : (e = t[0]),
                e
              )
            }
            case "role-chatgpt-orbit-owner": {
              let e
              return (
                t[1] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, a.jsx)(i.A, { id: "sharedDot.sharing.manager", defaultMessage: "Manager" })), (t[1] = e))
                  : (e = t[1]),
                e
              )
            }
            default:
              return null
          }
        },
      },
    )
  },
  SoCf(e, t, n) {
    n.d(
      t,
      {},
      {
        P: function (e, t) {
          return [
            {
              value: "role-chatgpt-orbit-user",
              description: t.formatMessage({
                id: "sharedDot.sharing.useDescription",
                defaultMessage: "Can read and send messages",
              }),
            },
            {
              value: "role-chatgpt-orbit-owner",
              description: t.formatMessage({
                id: "sharedDot.sharing.ownDescription",
                defaultMessage: "Can change settings, manage access, and delete",
              }),
            },
          ].filter(({ value: t }) => e.includes(t))
        },
      },
    )
  },
  anyD(e, t, n) {
    var a = n("i5ac"),
      l = n.n(a),
      i = n("fo2r"),
      r = n("meUz"),
      s = n("Kwur"),
      o = n("OWtl"),
      c = n("rvFo")
    let u = (0, i.N3)(o.u, ({ dotId: e, identity: t }) => ({
      queryKey: ["shared-dot-shares-roster", t.accountId, t.userId, e],
      initialPageParam: "",
      queryFn: ({ pageParam: n, signal: a }) =>
        s.Request.safeGet("/tbo/{tbo_id}/shares", {
          parameters: { path: { tbo_id: e }, query: { limit: 25, cursor: n || void 0 } },
          additionalHeaders: { [r.zBc]: t.accountId },
          expectedIdentity: t,
          signal: a,
        }),
      getNextPageParam: (e) => e.next_cursor ?? void 0,
      staleTime: c.D.ONE_MINUTE,
      retry: !1,
    }))
    n.d(
      t,
      {},
      {
        D: function (e, t, n) {
          return ["shared-dot-recipient-search", e, t, n]
        },
        dotSharingRoster$: u,
        l: function (e) {
          return l()(
            e.flatMap(({ shares: e, owner: t }) =>
              e.filter(
                ({ recipient: e }) =>
                  "principal" !== e.recipient_type ||
                  e.principal_type !== t.principal_type ||
                  e.principal_id !== t.principal_id,
              ),
            ),
            "share_id",
          )
        },
      },
    )
  },
  SaEY(e, t, n) {
    var a = n("niyd"),
      l = n("Qj3r"),
      i = n("aIId"),
      r = n("fo2r"),
      s = n("oo2L"),
      o = n("S7fj"),
      c = n("hOO0"),
      u = n("BQbE"),
      d = n("pDRe"),
      p = n("OiCI"),
      m = n("SPnB"),
      f = n("EEop"),
      h = n("sFqu"),
      g = n("WzdM")
    let _ = "DISABLED_BY_ADMIN"
    function y(e) {
      return e?.availability === "DISABLED_BY_ADMIN"
    }
    function b(e) {
      return y(e)
        ? "disabled-by-admin"
        : e?.installPolicy !== "NOT_AVAILABLE" || e.installed
          ? null
          : "installation-unavailable"
    }
    function I(e) {
      return null != e.error
    }
    function v(e) {
      return e.isPending
    }
    function w(e) {
      return e.length > 0
    }
    function x(e) {
      return e.id
    }
    n.d(
      t,
      {},
      {
        Ei: y,
        Ov: function (e) {
          var t, n, y, A
          let k,
            P,
            M,
            N,
            D,
            E = (0, a.c)(17),
            {
              enabled: S,
              hostId: j,
              pluginApps: C,
              pluginSummary: q,
              marketplacePath: L,
              pluginName: U,
              remoteMarketplaceName: $,
              productContext: R,
              appConnectOptions: T,
            } = e,
            O = void 0 === S || S
          E[0] !== j ? ((P = (0, o.N)(j)), (E[0] = j), (E[1] = P)) : (P = E[1])
          let z = P,
            F = (0, r.Ul)(p.vh),
            B = (0, r.Ul)(m.chatGptAuthenticatedUserId$),
            G = O && null == C && (null != L || null != $) && null != U,
            W = L ?? null,
            K = U ?? null,
            H = $ ?? null
          E[2] !== j || E[3] !== R || E[4] !== G || E[5] !== W || E[6] !== K || E[7] !== H
            ? ((M = {
                hostId: j,
                productContext: R,
                marketplacePath: W,
                pluginName: K,
                remoteMarketplaceName: H,
                enabled: G,
              }),
              (E[2] = j),
              (E[3] = R),
              (E[4] = G),
              (E[5] = W),
              (E[6] = K),
              (E[7] = H),
              (E[8] = M))
            : (M = E[8])
          let { isLoading: V, plugin: Q } = (0, f.MI)(M)
          E[9] !== O || E[10] !== Q?.apps || E[11] !== C
            ? ((N = O ? (C ?? Q?.apps ?? []) : []), (E[9] = O), (E[10] = Q?.apps), (E[11] = C), (E[12] = N))
            : (N = E[12])
          let Y = N,
            J = q ?? Q?.summary,
            Z = J?.source.type === "remote",
            X = Array.from(new Set(Y.map(x).filter(w))),
            {
              data: ee,
              isLoading: et,
              error: en,
            } = (0, u.KA)({ appIds: X, enabled: !z && null == R && X.length > 0, hostId: j }),
            {
              data: ea,
              isPending: el,
              error: ei,
            } = (0, l.I)(
              (0, d.ps)({
                userId: B,
                accountId: F,
                appIds: X,
                productSku: null == R ? void 0 : g.rf[R],
                enabled: z && O,
              }),
            ),
            er = (0, i.E)({
              queries: (z ? [] : X).map((e) =>
                (0, s.rJ)(e, { productSku: (0, h.W)(e, { productContext: R, appConnectOptions: T }).productSku }),
              ),
            }),
            es = (G && V) || (z ? X.length > 0 && el : null == R && et) || er.some(v),
            eo = {},
            ec = []
          for (let [e, a] of X.entries()) {
            let l
            if (z)
              l = (function (e, t) {
                if (null == t) return null
                let n = t.find((t) => (0, c.$)(t.id) === (0, c.$)(e))
                return n?.status === _ || n?.disabled_reason === "disabled_by_admin"
                  ? "disabled-by-admin"
                  : null != n && n.available && (n.installed || n.can_install)
                    ? null
                    : "connector-unavailable"
              })(a, ea)
            else {
              let i = null == R && !et && null == en && !ee?.some((e) => e.id === a)
              ;((t = er[e]),
                (n = i),
                (l =
                  t?.data?.status === _
                    ? "disabled-by-admin"
                    : n || (null != t && !t.isPending && null == t.error && null == t.data)
                      ? "connector-unavailable"
                      : null))
            }
            ;((eo[a] = l), ec.push(l))
          }
          return (
            E[13] !== en || E[14] !== er || E[15] !== ei
              ? ((D = null != en || null != ei || er.some(I)), (E[13] = en), (E[14] = er), (E[15] = ei), (E[16] = D))
              : (D = E[16]),
            {
              blockedReasonsByConnectorId: eo,
              hasConnectorAvailabilityError: D,
              isConnectorAvailabilityLoading: es,
              isLoading: !Z && es,
              blockedReason:
                ((y = J),
                (A = ec),
                null != (k = b(y)) || y?.source.type === "remote"
                  ? k
                  : 0 === A.length || A.includes(null)
                    ? null
                    : A.every((e) => "disabled-by-admin" === e)
                      ? "disabled-by-admin"
                      : "connector-unavailable"),
            }
          )
        },
        jX: b,
      },
    )
  },
  SlNh(e, t, n) {
    var a = n("HFi9"),
      l = n.n(a),
      i = n("nuXe"),
      r = n.n(i),
      s = n("meUz"),
      o = n("Haiv"),
      c = n("oszP"),
      u = n("ueue"),
      d = n("bnxy"),
      p = n("SaEY")
    let m = "/.agents/plugins/marketplace.json",
      f = "/marketplace.json",
      h = [
        `computer-use@${s.MY3}`,
        `${s.zV$}@${s.MY3}`,
        `chrome@${s.MY3}`,
        `chrome-internal@${s.MY3}`,
        "spreadsheets@openai-primary-runtime",
        "presentations@openai-primary-runtime",
      ]
    function g(e) {
      return e.trim().toLowerCase()
    }
    function _(e) {
      return (0, u._s)(e) ? "Built by OpenAI" : e
    }
    function y(e) {
      return (0, u._s)(e.marketplaceName) || (null != e.marketplaceDisplayName && (0, u._s)(e.marketplaceDisplayName))
    }
    function b(e) {
      return e
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ")
        .trim()
    }
    function I(e) {
      let t = e.plugin.remotePluginId ?? e.plugin.shareContext?.remotePluginId
      return null == t ? `plugin:${(0, u.m9)(e)}:${e.plugin.id}` : `remote:${t}`
    }
    function v(e) {
      switch (g(e).replace(/[_-]+/g, " ")) {
        case "built by openai":
          return 0
        case "chatgpt official":
          return 1
        default:
          return 2
      }
    }
    function w(e) {
      return e.sort((e, t) => Number((0, p.Ei)(e.plugin)) - Number((0, p.Ei)(t.plugin)))
    }
    n.d(
      t,
      {},
      {
        RV: function (e) {
          return e.find((e) => e.plugin.name === s.jWG && (0, s.foP)(e.marketplaceName)) ?? null
        },
        _W: function (e) {
          return e.filter(
            (e) => e.plugin.id !== s.lKc && e.plugin.installed && e.plugin.enabled && !(0, p.Ei)(e.plugin),
          )
        },
        ck: function ({ plugins: e, featuredPluginIds: t }) {
          let n =
              null == t
                ? []
                : (function (e, t) {
                    let n = new Map(e.map((e) => [e.plugin.id, e])),
                      a = []
                    for (let e of t) {
                      let t = n.get(e)
                      null != t && a.push(t)
                    }
                    return a
                  })(e, r()([...h, ...t])),
            a = Object.entries(l()(e, (e) => e.plugin.interface?.category ?? "Other"))
              .sort(([e], [t]) => e.localeCompare(t))
              .map(([e, t]) => ({ section: { id: `plugins-${g(e).replaceAll(" ", "-")}`, title: e }, plugins: w(t) }))
          return (n.length > 0 && a.unshift({ section: { id: "plugins-featured", title: "Featured" }, plugins: n }), a)
        },
        cu: function ({
          additionalSearchValues: e,
          dedupeSearchResults: t = !1,
          locale: n,
          plugins: a,
          marketplaceFilterValue: l = null,
          query: i,
        }) {
          let r = b(i),
            s = a.filter(
              (t) =>
                (!(i.length > 0) ||
                  !!b(
                    [
                      t.displayName ?? t.plugin.name,
                      ...(t.keywords ?? []),
                      ...(e?.(t) ?? []),
                      null != t.marketplacePath &&
                      !y(t) &&
                      null == t.plugin.remotePluginId &&
                      ("local" === t.plugin.source.type || null == t.plugin.shareContext)
                        ? t.plugin.name
                        : null,
                    ].join(" "),
                  ).includes(r)) &&
                (null == l ||
                  ((0, u.m9)(t) === l && (t.marketplaceDisplayName?.trim() || t.marketplaceName).trim().length > 0)),
            ),
            c = t
              ? (function (e) {
                  let t = new Map()
                  for (let n of e) {
                    let e = I(n),
                      a = t.get(e)
                    ;(null == a || (!a.plugin.installed && n.plugin.installed)) && t.set(e, n)
                  }
                  return Array.from(t.values())
                })(s)
              : s
          if (null == n) return w(c)
          let d = new Intl.Collator(n, { sensitivity: "base" })
          return c.sort((e, t) => d.compare((0, o.V)(e), (0, o.V)(t)))
        },
        gL: function ({ availablePlugins: e, homeDirectory: t, pluginShares: n, storefrontPlugins: a }) {
          let l = e.find((e) => (0, c.W9)(t, e.marketplacePath)),
            i = null == l ? null : (0, u.m9)(l),
            r = a.filter((e) => null != i && (0, u.m9)(e) === i),
            o = (function (e, t) {
              if (null == e || 0 === e.length) return []
              let n = new Set([
                  ...t.flatMap((e) => {
                    let t = e.plugin.shareContext?.remotePluginId
                    return null == t ? [] : [t]
                  }),
                  ...e.flatMap(({ localPluginPath: e, plugin: t }) => {
                    if (null == e) return []
                    if (null == t.remotePluginId) throw Error(`remote plugin share ${t.id} is missing remotePluginId`)
                    return [t.remotePluginId]
                  }),
                ]),
                a = []
              for (let { plugin: t } of e) {
                let e = t.remotePluginId
                if (null == e) throw Error(`remote plugin share ${t.id} is missing remotePluginId`)
                if (n.has(e)) continue
                let l = (0, s.zAW)(t.id)
                if (null == l) throw Error(`remote plugin share ${t.id} is missing marketplace name`)
                ;(n.add(e),
                  a.push({
                    ...(0, u.zY)(t),
                    description: t.interface?.shortDescription ?? null,
                    displayName: t.interface?.displayName ?? null,
                    marketplaceDisplayName: null,
                    marketplaceName: l,
                    marketplacePath: null,
                    plugin: t,
                    keywords: t.keywords,
                    remoteMarketplaceName: l,
                  }))
              }
              return a
            })(n, r)
          return { marketplaceFilterValue: i, plugins: [...r, ...o] }
        },
        iU: function ({ createdByMePlugins: e, installedPlugins: t }) {
          let n = new Map(t.map((e) => [e.plugin.id, e])),
            a = new Set(t.map(I))
          for (let t of e) {
            if (!t.plugin.installed) continue
            let e = I(t)
            n.has(t.plugin.id) || a.has(e) || (a.add(e), n.set(t.plugin.id, t))
          }
          return Array.from(n.values()).sort((e, t) => {
            let n = (0, p.Ei)(e.plugin)
            if (n !== (0, p.Ei)(t.plugin)) return n ? 1 : -1
            if (n) return 0
            let a = (0, s.foP)(e.marketplaceName) || e.marketplaceName === s.hEe
            return a !== ((0, s.foP)(t.marketplaceName) || t.marketplaceName === s.hEe)
              ? a
                ? 1
                : -1
              : e.plugin.installed !== t.plugin.installed
                ? e.plugin.installed
                  ? 1
                  : -1
                : 0
          })
        },
        jq: function (e) {
          let t = new Set(),
            n = []
          for (let a of e) {
            let e = (0, u.m9)(a),
              l = a.marketplaceDisplayName?.trim() || a.marketplaceName
            0 !== l.trim().length &&
              (t.has(e) ||
                (t.add(e),
                n.push({
                  label: _(l),
                  subLabelSource:
                    null == a.marketplacePath
                      ? a.remoteMarketplaceName
                      : (function (e) {
                          let t = (0, d.Fd)(e).replace(/\/+$/, "")
                          return t.endsWith(m) ? t.slice(0, -m.length) : t.endsWith(f) ? t.slice(0, -f.length) : t
                        })(a.marketplacePath),
                  value: e,
                })))
          }
          let a = new Map(),
            l = new Map()
          for (let e of n) {
            let t = l.get(e.label)
            if (null == t) {
              l.set(e.label, [e])
              continue
            }
            t.push(e)
          }
          for (let e of l.values()) {
            if (e.length <= 1) continue
            let t = (function (e) {
              let t = e.map((e) => (0, d.Fd)(e).replace(/\/+$/, "").split("/").filter(Boolean)),
                n = Math.max(1, ...t.map((e) => e.length))
              for (let e = 1; e <= n; e++) {
                let n = t.map((t) =>
                  (function (e, t) {
                    let n = e.slice(-t).join("/")
                    return 0 === n.length ? "" : 1 === t ? n : e.length > t ? `.../${n}` : n
                  })(t, e),
                )
                if (new Set(n).size === n.length) return n
              }
              return e.map((e) => (0, d.Fd)(e))
            })(e.map((e) => e.subLabelSource))
            for (let [n, l] of e.entries()) a.set(l.value, t[n])
          }
          return n
            .sort((e, t) => {
              let n = v(e.label) - v(t.label)
              return 0 !== n
                ? n
                : e.label.localeCompare(t.label) || (a.get(e.value) ?? "").localeCompare(a.get(t.value) ?? "")
            })
            .map((e) => ({ label: e.label, subLabel: a.get(e.value) ?? null, value: e.value }))
        },
        nH: function (e, t, n) {
          if (0 === t.length && !n) return e
          let a = new Set(t)
          return e.filter((e) => (!n || !(0, u.zG)(e.plugin.id)) && !a.has(e.plugin.id))
        },
        qh: _,
        rK: y,
        wu: function (e) {
          return e.filter((e) => {
            let t = (0, s.zAW)(e.plugin.id)
            return e.plugin.name !== s.zV$ || null == t || !(0, s.foP)(t)
          })
        },
      },
    )
  },
  NnK8(e, t, n) {
    var a = n("fo2r"),
      l = n("hOO0"),
      i = n("IVVU"),
      r = n("OWtl")
    let s = (0, a.un)(r.u, ({ get: e }) => new Set(e(i.Lq).hiddenPluginIds)),
      o = (0, a.un)(r.u, ({ get: e }) => new Set(Array.from(e(s), l.$)))
    n.d(t, {}, { I: s, X: o })
  },
  aFrt(e, t, n) {
    var a = n("meUz"),
      l = n("D4ZO"),
      i = n("SaEY"),
      r = n("k7G6"),
      s = n("SlNh"),
      o = n("ueue")
    function c(e) {
      return {
        ...p(e),
        requiresLocalExecutor: e.requiresLocalExecutor,
        creatorName: e.plugin.shareContext?.creatorName?.trim() || null,
        developerName: e.plugin.interface?.developerName,
        description: e.description,
        displayName: e.displayName ?? e.plugin.name,
        id: (0, l.hy)(e.plugin),
        isTemplate: !0 === e.isTemplate,
        installationPolicy: e.plugin.installPolicy,
        keywords: e.keywords ?? [],
        origin: m(e.marketplaceName),
        remotePluginId: e.plugin.remotePluginId ?? e.plugin.shareContext?.remotePluginId ?? null,
        source: "app-server",
        status: (0, i.Ei)(e.plugin) ? "DISABLED_BY_ADMIN" : "ENABLED",
      }
    }
    function u(e, t) {
      let n,
        a = e.release.interface
      "WORKSPACE" === e.scope ? (n = "workspace") : "USER" === e.scope && (n = "user-cloud")
      let l = p(t, e.disabled_reason)
      return {
        ...l,
        requiresLocalExecutor: !0 === e.release.requires_local_executor,
        category: a.category ?? l.category,
        connectionAppId: e.canonical_app_id ?? void 0,
        connectorId: e.connector_id ?? void 0,
        creatorName:
          (("creator_name" in e ? e.creator_name : null) ?? t?.plugin.shareContext?.creatorName)?.trim() || null,
        description: a.short_description ?? e.release.description,
        developerName: a.developer_name,
        displayName: e.release.display_name,
        id: e.id,
        isTemplate: !0 === e.is_template,
        installationPolicy: e.installation_policy,
        keywords: a.capabilities,
        logoDarkPath: a.logo_url_dark ?? l.logoDarkPath,
        logoPath: a.logo_url ?? l.logoPath,
        name: l.name ?? e.name,
        origin: n,
        remotePluginId: e.id,
        scope: e.scope,
        source: "plugin-service",
        status: e.status,
      }
    }
    function d(e) {
      let t = new Map()
      for (let n of e)
        for (let e of [n.plugin.id, n.plugin.remotePluginId, n.plugin.shareContext?.remotePluginId])
          null != e && t.set(e, n)
      return t
    }
    function p(e, t) {
      if (null == e)
        return {
          category: null,
          disabledReason: t ?? null,
          enabled: !1,
          installed: void 0 === e && void 0,
          installedPlugin: e,
          logoDarkPath: null,
          logoPath: null,
          marketplaceDisplayName: null,
          marketplaceName: null,
          marketplacePath: null,
          name: null,
          pluginId: null,
          pluginSourceType: null,
          remoteMarketplaceName: null,
        }
      let { plugin: n } = e
      return {
        category: n.interface?.category ?? null,
        disabledReason: t ?? n.disabledReason ?? null,
        enabled: n.enabled,
        installed: n.installed,
        installedPlugin: e,
        logoDarkPath: e.logoDarkPath,
        logoPath: e.logoPath,
        marketplaceDisplayName: e.marketplaceDisplayName,
        marketplaceName: e.marketplaceName,
        marketplacePath: e.marketplacePath,
        name: n.name,
        pluginId: n.id,
        pluginSourceType: n.source.type,
        remoteMarketplaceName: e.remoteMarketplaceName ?? null,
      }
    }
    function m(e) {
      return "created-by-me-remote" === e ? "user-cloud" : e?.startsWith("workspace-") ? "workspace" : void 0
    }
    n.d(
      t,
      {},
      {
        Mp: function (
          e,
          {
            browserExtensionUnificationEnabled: t,
            hiddenPluginIds: n,
            isComputerUseAvailable: l,
            isExternalBrowserUseAvailable: i,
            isInAppBrowserUseAvailable: r,
            isMessagesAvailable: c,
          },
        ) {
          return (0, s.wu)(
            (0, s.nH)(
              (0, o.PM)({
                isComputerUseAvailable: l,
                isExternalBrowserUseAvailable: i,
                isInAppBrowserUseAvailable: r,
                isMessagesAvailable: c,
                plugins: e,
              }),
              n,
              t,
            ),
          ).filter((e) => {
            if (!(0, s.rK)(e)) return !1
            if (!(0, a.foP)(e.marketplaceName)) return !0
            let t = (0, a.TyX)(e.plugin.name)
            return t?.installWhenMissing !== !0 || !0 === t.installWhenMissingRequiresOptIn
          })
        },
        RE: function ({
          createdByCurrentUser: e = !1,
          hiddenPluginIds: t,
          installedPlugins: n,
          localPlugins: a,
          remotePlugins: l,
        }) {
          let i = d(n),
            r = new Set(t),
            o = new Set(
              a.flatMap(({ plugin: e }) => {
                let t = e.remotePluginId ?? e.shareContext?.remotePluginId
                return null == t ? [] : [t]
              }),
            )
          return [
            ...(0, s.cu)({ plugins: a, query: "" }).map((e) => ({ ...c(e), origin: "local" })),
            ...l.flatMap((t) => {
              let n = i.get(t.id) ?? null
              return o.has(t.id) || r.has(t.id) || (null != n && r.has(n.plugin.id))
                ? []
                : (o.add(t.id), [{ ...u(t, n), origin: e ? "user-cloud" : "workspace" }])
            }),
          ]
        },
        SX: function (e, t) {
          return (0, r.Ct)({
            browseSearch: t?.browseSearch,
            hostId: t?.hostId,
            marketplacePath: e.marketplacePath,
            pluginId: e.pluginId ?? e.id,
            pluginName: null == e.marketplacePath ? (e.remotePluginId ?? e.id) : e.name,
            remoteMarketplaceName: null == e.marketplacePath ? (e.remoteMarketplaceName ?? a.vT_) : null,
          })
        },
        fn: function ({ homeDirectory: e, plugins: t, visibility: n }) {
          let a = (0, s.nH)(
              (0, o.PM)({
                plugins: t,
                isComputerUseAvailable: n.isComputerUseAvailable,
                isExternalBrowserUseAvailable: n.isExternalBrowserUseAvailable,
                isInAppBrowserUseAvailable: n.isInAppBrowserUseAvailable,
                isMessagesAvailable: n.isMessagesAvailable,
              }),
              n.hiddenPluginIds,
              n.browserExtensionUnificationEnabled,
            ),
            l = (0, s.wu)(a),
            { marketplaceFilterValue: i, plugins: r } = (0, s.gL)({
              availablePlugins: a,
              homeDirectory: e,
              pluginShares: null,
              storefrontPlugins: l,
            })
          return {
            createdPlugins: r,
            marketplacePlugins: l.filter((e) => !(0, s.rK)(e) && (null == i || (0, o.m9)(e) !== i)),
          }
        },
        tY: d,
        uq: u,
        vH: function (e, t) {
          let n = p(t, e.disabled_reason)
          return {
            ...n,
            requiresLocalExecutor: e.requires_local_executor ?? t?.requiresLocalExecutor,
            description: e.short_description ?? null,
            displayName: e.display_name,
            id: e.id,
            isTemplate: !0 === e.is_template,
            installationPolicy: e.installation_policy ?? void 0,
            keywords: e.keywords ?? t?.keywords ?? [],
            logoDarkPath: e.icon_url_dark ?? n.logoDarkPath,
            logoPath: e.icon_url ?? n.logoPath,
            origin: m(n.marketplaceName),
            remotePluginId: e.id,
            source: "plugin-service",
            status: e.status,
          }
        },
        w8: c,
      },
    )
  },
  gG2L(e, t, n) {
    var a = n("Kwur")
    n.d(
      t,
      {},
      {
        V: function (e, t) {
          return a.Request.safeGet("/ps/v2/service_accounts/{account_user_id}/workspace_connections", {
            ...t,
            parameters: {
              path: { account_user_id: encodeURIComponent(e.serviceAccountId) },
              query: { team_id: e.teamId, include_dot_audience_access: e.includeDotAudienceAccess },
            },
          })
        },
        m: function (e, t, n, l) {
          return a.Request.safePatch("/ps/v2/service_accounts/{account_user_id}/workspace_connections/{link_id}", {
            ...l,
            parameters: {
              path: { account_user_id: encodeURIComponent(e.serviceAccountId), link_id: encodeURIComponent(t) },
              query: { team_id: e.teamId },
            },
            requestBody: { enabled: n, return_updated_link_only: e.returnUpdatedLinkOnly },
          })
        },
      },
    )
  },
  df05(e, t, n) {
    var a = n("kjzf"),
      l = n("i5ac"),
      i = n.n(l),
      r = n("fo2r"),
      s = n("OiCI"),
      o = n("SPnB"),
      c = n("Kwur"),
      u = n("TjnS"),
      d = n("TYK1"),
      p = n("OWtl"),
      m = n("rvFo"),
      f = n("bJEQ")
    let h = "/ps/v2/service_accounts/{service_account_user_id}/link_shares/{link_id}",
      g = (0, r.i1)(p.u, (e, { get: t }) => {
        let n = t(o.kf)
        return _(t(d.jC, e, { enabled: !1 }).data, n)
      })
    function _(e, t) {
      return (
        "loaded" === t.status &&
        "workspace" === t.structure &&
        e?.scope === "shared" &&
        !0 === e.is_managed_dot &&
        (!0 === e.is_primary || !0 === e.is_test_primary)
      )
    }
    let y = (0, r.i1)(p.u, (e, { get: t }) => {
      if (t(o.chatGptAuthenticatedAccountId$) !== e.accountId || t(s.tT) !== e.accountId) return null
      let n = t(d.jC, e.dotId, { enabled: !1 }).data
      return n?.scope !== "shared" ||
        (null != e.serviceAccountId && e.serviceAccountId !== n.service_account_account_user_id)
        ? null
        : t(g, e.dotId)
          ? null != e.serviceAccountId && !0 === n.created_by_me && (0, u.bH)(n)
            ? n
            : null
          : t(u.Te)
            ? n
            : null
    })
    function b(e, t) {
      return ["shared-dot-link-shares", e, t]
    }
    let I = (0, r.vU)(p.u, (e, { get: t }) => {
      let n = t(o.chatGptAuthenticatedUserId$),
        l = t(y, e),
        i = l?.service_account_account_user_id,
        r = null != l && (0, u.bH)(l)
      return {
        queryKey: [...b(e.accountId, n), e.dotId, i, r],
        queryFn:
          null == n || null == i
            ? a.hT
            : async ({ signal: t }) => {
                let { links: a } = await c.Request.safeGet(
                  "/ps/v2/service_accounts/{service_account_user_id}/link_shares",
                  {
                    parameters: {
                      path: { service_account_user_id: encodeURIComponent(i) },
                      query: { include_reauth_required: !0 },
                    },
                    additionalHeaders: { "ChatGPT-Account-ID": e.accountId },
                    expectedIdentity: { accountId: e.accountId, userId: n },
                    signal: (0, f.w)(t),
                  },
                )
                return a
                  .filter((e) => !e.link_sharing_blocked || null == e.capability || e.can_disconnect)
                  .map((e) => {
                    let t = {
                      linkId: e.link_id,
                      connectorId: e.connector_id,
                      displayName: e.connector_name,
                      accountLabel: e.account_label,
                      linkSharingBlocked: e.link_sharing_blocked,
                      requiresReauth: e.requires_reauth,
                    }
                    return null == e.capability
                      ? { ...t, capability: null }
                      : {
                          ...t,
                          source: "shared",
                          capability: e.capability,
                          sharerEmail: e.sharer_email,
                          canUpdate: e.can_update,
                          canDisconnect: e.can_disconnect,
                        }
                  })
              },
        staleTime: m.D.ONE_MINUTE,
        retry: !1,
      }
    })
    function v(e) {
      return !e.requiresReauth && !e.linkSharingBlocked && (null == e.capability || (e.canUpdate && e.canDisconnect))
    }
    function w(e) {
      return e.canUpdate || !e.canDisconnect
    }
    async function x(e, t, n, a, l, i = "blocking") {
      let r = e.get(y, t)?.service_account_account_user_id
      if (null == r) throw Error("Link sharing is unavailable")
      let s = e.query.snapshot(I, t)
      await s.cancel()
      let d = !1,
        p = !1
      try {
        for (let { linkId: p, capability: m } of n) {
          let f = () => {
            let n = e.get(y, t)
            if (
              e.get(o.chatGptAuthenticatedUserId$) !== a ||
              n?.service_account_account_user_id !== r ||
              (null != m && !(0, u.bH)(n))
            )
              throw new DOMException("Link sharing target changed", "AbortError")
          }
          f()
          let g = "background" === i && 1 === n.length ? s.getData()?.find((e) => e.linkId === p) : void 0,
            _ = {
              parameters: { path: { service_account_user_id: encodeURIComponent(r), link_id: encodeURIComponent(p) } },
              additionalHeaders: { "ChatGPT-Account-ID": t.accountId },
              expectedIdentity: { accountId: t.accountId, userId: a },
              assertRequestCurrent: f,
              retry: "never",
            },
            b = await (null == m
              ? c.Request.safeDelete(h, _)
              : c.Request.safePut(h, { ..._, requestBody: { capability: m } }))
          if (null != g && b?.success) {
            f()
            let { data: n, error: a } = e.get(I, t, { enabled: !1 })
            if (null == a && n?.includes(g) && v(g)) {
              let e = (function (e, t) {
                if (null == t) {
                  let { linkId: n, connectorId: a, displayName: l, accountLabel: i } = e
                  return { linkId: n, connectorId: a, displayName: l, accountLabel: i, capability: t }
                }
                return {
                  ...e,
                  capability: t,
                  source: "shared",
                  canUpdate: !0,
                  canDisconnect: !0,
                  sharerEmail: null == e.capability ? null : e.sharerEmail,
                }
              })(g, m)
              ;(s.setData(n.map((t) => (t === g ? e : t))), (d = !0))
            }
          }
          l?.(p)
        }
        p = !0
      } finally {
        let e = s.invalidate().catch((e) => {
          if (p && !d) throw e
        })
        d || (await e)
      }
    }
    n.d(
      t,
      {},
      {
        G4: w,
        Gq: async function (e, t, n) {
          let a = { queryKey: b(t, n) }
          ;(await e.queryClient.cancelQueries(a), await e.queryClient.invalidateQueries(a))
        },
        JO: async function (e, t, n, a, l) {
          if (!n.canUpdate) throw Error("Link sharing cannot be updated")
          await x(e, t, [{ linkId: n.linkId, capability: a }], l)
        },
        Jb: I,
        QL: v,
        QY: g,
        VE: x,
        X0: function (e, t, n, a, l) {
          return x(e, t, [{ linkId: n, capability: a }], l)
        },
        kY: _,
        n_: function (e, t) {
          let n = t?.filter((e) => null != e.capability)
          return null == n || 0 === n.length
            ? e
            : {
                ...e,
                items: i()([...n, ...e.items], "linkId"),
                connectorIds: new Set([...e.connectorIds, ...n.filter(w).map((e) => e.connectorId)]),
              }
        },
        s9: async function (e, t, n, a) {
          if (!n.canDisconnect) throw Error("Link sharing cannot be disconnected")
          await x(e, t, [{ linkId: n.linkId, capability: null }], a)
        },
      },
    )
  },
  cuPz(e, t, n) {
    var a = n("kjzf"),
      l = n("ianF"),
      i = n("i5ac"),
      r = n.n(i),
      s = n("fo2r"),
      o = n("oo2L"),
      c = n("hOO0"),
      u = n("OiCI"),
      d = n("SPnB"),
      p = n("Kwur"),
      m = n("Io1r"),
      f = n("Zpwo"),
      h = n("IVVU"),
      g = n("WzdM"),
      _ = n("OWtl"),
      y = n("rvFo"),
      b = n("eShZ"),
      I = n("NnK8"),
      v = n("EEop"),
      w = n("aFrt"),
      x = n("bJEQ"),
      A = n("gG2L"),
      k = n("df05"),
      P = n("liQw"),
      M = n("Epxj")
    let N = (0, s.un)(_.u, ({ get: e }) => e(d.o8) ?? e(d.chatGptAuthenticatedUserId$)),
      D = [
        { scope: "GLOBAL", pageToken: null },
        { scope: "WORKSPACE", pageToken: null },
      ],
      E = (0, s.vU)(_.u, ({ target: e, pluginId: t, connectorId: n }, { get: l, scope: i }) => {
        let r = l(N),
          { accountId: s, serviceAccountId: o } = e
        return {
          enabled: "" !== n && l(d.chatGptAuthenticatedAccountId$) === s && l(u.tT) === s,
          queryKey: ["shared-dot-direct-setup", e, t, n, r],
          retry: !1,
          staleTime: y.D.ONE_MINUTE,
          queryFn:
            null == r || null == o
              ? a.hT
              : async ({ signal: e }) => {
                  let a = (e) => (0, c.$)(e) === (0, c.$)(n),
                    l = async (l) => {
                      let c = await p.Request.safePost("/ps/plugins/search", {
                        requestBody: {
                          q: "",
                          plugin_ids: [t],
                          limit: 1,
                          auth_capability: l,
                          auth_capability_app_id: n,
                          identity_id: o,
                        },
                        additionalHeaders: { ...(0, g.Ac)("codex"), "ChatGPT-Account-ID": s },
                        expectedIdentity: { accountId: s, userId: r },
                        signal: (0, x.w)(e),
                      })
                      ;(e.throwIfAborted(), J(i, s, r))
                      let u = c.plugins.find((e) => e.id === t)
                      if (null != u)
                        return (
                          "ENABLED" === u.status &&
                          "NOT_AVAILABLE" !== u.installation_policy &&
                          !u.is_template &&
                          "USER" !== u.scope &&
                          null != u.connector_id &&
                          a(u.connector_id) &&
                          !u.release.app_templates?.length &&
                          z({ servicePlugin: u }).every(a) &&
                          Object.values(u.release.app_manifest?.apps ?? {}).every((e) => a(e.id))
                        )
                      if (null == c.auth_capability_connector_ids)
                        throw Error("Missing service-account setup capabilities")
                      return c.auth_capability_connector_ids.some(a) || void 0
                    }
                  return (await l("user")) ?? (await l("none")) ?? !1
                },
        }
      }),
      S = (0, s.vU)(_.u, (e) => ({ ...(0, o.rJ)(e, { productSku: "CODEX" }), select: (t) => (0, c.aW)(e, t) })),
      j = (0, s.bD)(_.u, (e) => new Map()),
      C = (0, s.vU)(_.u, (e, { get: t, scope: n }) => {
        let l = t(k.QY, e.dotId),
          i = t(N),
          r = [
            "service-account-plugins",
            e.accountId,
            e.serviceAccountId,
            "shared-dot",
            i,
            e.dotId,
            ...(l ? ["owner-shared"] : []),
          ],
          s = t(j, r)
        return {
          enabled: t(d.chatGptAuthenticatedAccountId$) === e.accountId && t(u.tT) === e.accountId,
          queryKey: r,
          select: (e) => (0 === s.size ? e : { ...Q(e, s.keys()), removingIds: new Set([...s.keys(), ...s.values()]) }),
          queryFn:
            null == i
              ? a.hT
              : async ({ signal: t }) => {
                  let [{ items: a, uninstallable_plugin_ids: r }, s, o] = await Promise.all([
                    p.Request.safeGet("/tbo/{tbo_id}/plugins/installed", {
                      parameters: { path: { tbo_id: encodeURIComponent(e.dotId) } },
                      additionalHeaders: { "ChatGPT-Account-ID": e.accountId },
                      expectedIdentity: { accountId: e.accountId, userId: i },
                      signal: (0, x.w)(t),
                    }),
                    (async function (e, t, n, a) {
                      var l, i
                      if (null == e.serviceAccountId) return
                      if (n) return { items: [], connectorIds: new Set() }
                      let { links: r } = await ((l = e.serviceAccountId),
                        (i = {
                          additionalHeaders: { ...(0, g.Ac)("codex"), "ChatGPT-Account-ID": e.accountId },
                          expectedIdentity: { accountId: e.accountId, userId: t },
                          signal: (0, x.w)(a),
                        }),
                        p.Request.safePost("/aip/connectors/service_accounts/links/list", {
                          ...i,
                          requestBody: { service_account_account_user_id: l },
                        })),
                        s = new Set(r.filter((e) => !e.unavailable_reason && (0, c.r)(e, e.connector_id)))
                      return {
                        connectorIds: new Set(Array.from(s, (e) => e.connector_id)),
                        items: r
                          .filter(({ id: e, visibility: t }) => "HIDDEN" !== t && !e.startsWith("implicit_link::"))
                          .map((e) => ({
                            source: "direct",
                            isReady: s.has(e),
                            linkId: e.id,
                            connectorId: e.connector_id,
                            displayName: e.connector_name ?? e.connector_id,
                            accountLabel: (0, f.nA)(e) ?? e.name,
                            removable: !0 !== e.is_read_only,
                          })),
                      }
                    })(e, i, l, t).catch(Z),
                    l || null == e.serviceAccountId
                      ? Promise.resolve([])
                      : (0, A.V)(
                          { serviceAccountId: e.serviceAccountId, includeDotAudienceAccess: !0 },
                          {
                            additionalHeaders: { ...(0, g.Ac)("codex"), "ChatGPT-Account-ID": e.accountId },
                            expectedIdentity: { accountId: e.accountId, userId: i },
                            signal: (0, x.w)(t),
                          },
                        )
                          .then(P.dH)
                          .catch(Z),
                  ])
                  ;(t.throwIfAborted(), J(n, e.accountId, i))
                  let u = new Set(a.filter(({ enabled: e }) => e).map(({ id: e }) => e)),
                    d = new Set(u)
                  for (let e of o ?? []) e.enabled && null != e.pluginId && d.add(e.pluginId)
                  let m = null == r ? void 0 : new Set(r),
                    h = 0 === d.size ? void 0 : await n.query.getOrFetch(v.hq, [...d]).catch(Z)
                  return (
                    t.throwIfAborted(),
                    J(n, e.accountId, i),
                    (function ({
                      activePluginIds: e,
                      installedIds: t,
                      workspaceInstalledIds: n,
                      uninstallableIds: a,
                      directConnections: l,
                      workspaceConnections: i,
                      metadata: r,
                    }) {
                      let s = i?.filter((e) => e.enabled) ?? [],
                        o = [...e].flatMap((e) => {
                          let t = r?.get(e),
                            a = n.has(e)
                          return null == t
                            ? []
                            : [
                                {
                                  ...(0, w.w8)({ ...t, plugin: { ...t.plugin, enabled: !0, installed: !0 } }),
                                  id: e,
                                  installationPolicy: a ? "INSTALLED_BY_DEFAULT" : "AVAILABLE",
                                  origin: a || t.ownership?.scope === "WORKSPACE" ? "workspace" : void 0,
                                  connectorId: t.servicePlugin?.connector_id ?? void 0,
                                  requiredAppIds: H(t.servicePlugin),
                                  remotePluginId: e,
                                  scope: t.ownership?.scope,
                                  source: "plugin-service",
                                },
                              ]
                        })
                      return {
                        workspaceInstalledIds: n,
                        dotInstalledIds: t,
                        installedIds: new Set([...t, ...o.map(({ id: e }) => e)]),
                        listings: o,
                        uninstallableIds: a,
                        connections: {
                          directConnectorIds: l?.connectorIds,
                          connectorIds: new Set([...(l?.connectorIds ?? []), ...s.map(({ connectorId: e }) => e)]),
                          items: [
                            ...(l?.items ?? []),
                            ...s.map((e) => ({
                              source: "workspace",
                              linkId: e.linkId,
                              connectorId: e.connectorId,
                              canonicalPluginId: e.pluginId ?? void 0,
                              displayName: e.connectorName,
                              accountLabel: e.ownerName || e.name,
                              removable: e.canManage,
                            })),
                          ],
                        },
                        directConnectionsAvailable: null != l,
                        workspaceConnections: i,
                      }
                    })({
                      activePluginIds: d,
                      installedIds: u,
                      workspaceInstalledIds: new Set(a.filter((e) => e.is_installed_by_default).map(({ id: e }) => e)),
                      uninstallableIds: m,
                      directConnections: s,
                      workspaceConnections: o,
                      metadata: h,
                    })
                  )
                },
          retry: !1,
          refetchOnMount: e.refetchOnMount ?? !1,
          staleTime: y.D.ONE_MINUTE,
        }
      }),
      q = (0, s.i1)(_.u, ({ target: e, pluginIds: t, includeLinkShares: n }, { get: a }) => {
        if (null == a(N) || a(d.chatGptAuthenticatedAccountId$) !== e.accountId || a(u.tT) !== e.accountId) return
        if (0 === t.length) return new Set()
        let { data: l, error: i } = a(C, e),
          { data: r, error: s } = a(v.hq, t)
        if (null == l || null != i || null == r || null != s) return
        let o = n || a(k.QY, e.dotId) || a(m.Ju) ? a(k.Jb, e) : void 0,
          p = new Set(Array.from((0, k.n_)(l.connections, o?.error == null ? o?.data : void 0).connectorIds, c.$)),
          f = (e) => p.has((0, c.$)(e))
        return new Set(
          t.filter((e) => {
            let t = r.get(e),
              n = t?.servicePlugin
            if (null == t || null == n || "AVAILABLE" !== t.plugin.availability) return !1
            let a = n.connector_id
            return (
              (!!l.installedIds.has(e) || (null != a && !!f(a))) &&
              K({ connectorId: a ?? void 0, installedPlugin: t, requiredAppIds: H(n) }, f)
            )
          }),
        )
      }),
      L = (0, s.N3)(_.u, ({ accountId: e, query: t, catalogScope: n }, { get: l }) => {
        let i = l(I.I),
          s = l(N),
          o = ["plugins", "shared-dot-catalog", e, s, t]
        return {
          enabled: l(d.chatGptAuthenticatedAccountId$) === e && l(u.tT) === e,
          queryKey: null == n ? o : [...o, n],
          initialPageParam: null == n ? D : [{ scope: n, pageToken: null }],
          getNextPageParam: ({ nextCursors: e }, t, n, a) => {
            let l = e.filter(
              ({ scope: e, pageToken: t }) =>
                null != t && "" !== t.trim() && !a.some((n) => n.some((n) => n.scope === e && n.pageToken === t)),
            )
            return l.length > 0 ? l : void 0
          },
          queryFn:
            null == s
              ? a.hT
              : async ({ pageParam: n, signal: a }) => {
                  let l = await Promise.all(
                    n.map(async ({ scope: n, pageToken: l }) => {
                      let i = await p.Request.safeGet("/ps/plugins/search", {
                        parameters: { query: { q: t, scope: n, limit: 50, pageToken: l ?? void 0 } },
                        additionalHeaders: { ...(0, g.Ac)("codex"), "ChatGPT-Account-ID": e },
                        expectedIdentity: { accountId: e, userId: s },
                        signal: (0, x.w)(a),
                      })
                      return {
                        listings: i.plugins.map((e) => R(e)),
                        nextCursor:
                          null == i.pagination.next_page_token
                            ? null
                            : { scope: n, pageToken: i.pagination.next_page_token },
                      }
                    }),
                  )
                  return {
                    listings: l.flatMap(({ listings: e }) => e),
                    nextCursors: l.flatMap(({ nextCursor: e }) => (null == e ? [] : [e])),
                  }
                },
          select: (e) =>
            r()(
              e.pages.flatMap(({ listings: e }) => e),
              "id",
            ).filter((e) => V(e, i)),
          retry: !1,
          staleTime: y.D.ONE_MINUTE,
        }
      }),
      U = (0, s.i1)(
        _.u,
        (e, { get: t }) => {
          if (e.ownerInstalledOnly) {
            let n = t(M.qF, { accountId: e.accountId, hostId: M.h4, roots: void 0 }),
              a = t(I.I)
            return {
              data: n.data?.flatMap((e) => {
                if (!e.plugin.enabled || null == e.servicePlugin) return []
                let t = R(e.servicePlugin)
                return V(t, a) ? [t] : []
              }),
              isEnabled: n.isEnabled,
              isLoading: n.isLoading,
              isLoadingInitialResults: n.isLoading,
              isFetching: n.isFetching,
              isFetchingNextPage: !1,
              hasNextPage: !1,
              fetchNextPage: () => Promise.resolve(),
              error: n.error,
              isFetchNextPageError: !1,
              retry: () => n.refetch({ cancelRefetch: !1 }),
            }
          }
          let n = D.map(({ scope: n }) => t(L, { ...e, catalogScope: n })),
            a = n.filter(({ error: e }) => null != e),
            l = n.filter(({ hasNextPage: e, error: t }) => e && null == t),
            i = n.some(({ data: e }) => null != e),
            r = n.some(({ isLoading: e }) => e)
          return {
            data: i ? n.flatMap(({ data: e }) => e ?? []) : void 0,
            isEnabled: n.every(({ isEnabled: e }) => e),
            isLoading: !i && r,
            isLoadingInitialResults: r,
            isFetching: n.some(({ isFetching: e }) => e),
            isFetchingNextPage: (i && r) || n.some(({ isFetchingNextPage: e }) => e),
            hasNextPage: l.length > 0,
            fetchNextPage: () => Promise.all(l.map((e) => e.fetchNextPage({ cancelRefetch: !1 }))),
            error: a[0]?.error,
            isFetchNextPageError: a.length > 0 && a.every((e) => e.isFetchNextPageError),
            retry: () =>
              Promise.all(
                a.map((e) =>
                  e.isFetchNextPageError ? e.fetchNextPage({ cancelRefetch: !1 }) : e.refetch({ cancelRefetch: !1 }),
                ),
              ),
          }
        },
        { autoDispose: !0 },
      ),
      $ = (0, s.i1)(_.u, (e, { get: t }) => {
        if (
          null == e ||
          null == t(N) ||
          t(d.chatGptAuthenticatedAccountId$) !== e.target.accountId ||
          t(u.tT) !== e.target.accountId
        )
          return
        let n = t(C, e.target),
          a = t(v.hq, e.pluginIds),
          l = t(I.I),
          i = new Map()
        for (let [e, t] of a.data ?? []) {
          let { servicePlugin: n } = t
          if (null == n) continue
          let a = R(n, t)
          V(a, l) && i.set(e, a)
        }
        let r = n.error ?? a.error
        return {
          data: null != n.data && null != a.data ? { inventory: n.data, listings: i } : void 0,
          error: r,
          isFetching: n.isFetching || a.isFetching,
          retry: async () => {
            await Promise.all([n.refetch({ cancelRefetch: !1 }), a.refetch({ cancelRefetch: !1 })])
          },
        }
      })
    function R(e, t = null) {
      return { ...(0, w.uq)(e, t), servicePlugin: e, discoverability: e.discoverability, requiredAppIds: H(e) }
    }
    function T(e) {
      return [e.canonical_connector_id, ...(e.materialized_app_ids ?? [])].filter((e) => null != e)
    }
    function O(e, t, { collapseTemplateAliases: n = !1 } = {}) {
      let a = e.installedPlugin,
        l = e.servicePlugin ?? a?.servicePlugin,
        i = l?.release.app_templates ?? [],
        s = new Set(i.flatMap((e) => (e.instances ?? []).filter((e) => "USER" === e.scope).map((e) => (0, c.$)(e.id)))),
        o = (e) => null != e && !s.has((0, c.$)(e)),
        u = null == t ? void 0 : new Set(i.flatMap((e) => [e.template_id, ...(n ? T(e) : [])]).map(c.$)),
        d =
          null == t
            ? [
                ...(e.requiredAppIds ?? []),
                ...(l?.release.app_ids ?? a?.appIds ?? []),
                l?.canonical_app_id ?? a?.canonicalAppId,
              ]
            : [...t.values()].filter((e) => !u?.has((0, c.$)(e))),
        p = r()(d.filter(o), c.$).map((e) => [e])
      for (let e of i) {
        let n = T(e).filter(o)
        ;(null == t || [e.template_id, ...n].some((e) => t.has((0, c.$)(e)))) &&
          (n.length > 0 || !e.instances?.some((e) => "USER" === e.scope)) &&
          p.push(n)
      }
      return p
    }
    function z(e, t = () => !1, n) {
      return F(O(e), t, n)
    }
    function F(e, t, n) {
      let a = (e) => !n?.has((0, c.$)(e))
      return r()(
        e.flatMap((e) => {
          let n = e.find(t) ?? e.find(a)
          return null != n && a(n) ? [n] : []
        }),
        c.$,
      )
    }
    function B(e, t) {
      if (null != e.id && "shared" !== t.source && null != t.canonicalPluginId)
        return t.canonicalPluginId === e.id || t.canonicalPluginId === e.installedPlugin?.servicePlugin?.id
      let n = (0, c.$)(t.connectorId),
        a = (e) => (0, c.$)(e) === n
      return (null != e.connectorId && a(e.connectorId)) || z(e, a).some(a)
    }
    function G(e, t = "picker") {
      let n = "picker" === t,
        a = e.installedPlugin,
        l = n ? (e.servicePlugin ?? a?.servicePlugin) : a?.servicePlugin,
        i = l?.release.app_manifest?.apps,
        r = Object.values(i ?? {}),
        s = new Map(),
        o = (e) => {
          let t = (0, c.$)(e)
          s.has(t) || s.set(t, e)
        }
      ;(null == i ? (e.requiredAppIds ?? []) : r.filter((e) => !0 === e.required).map((e) => e.id)).forEach(o)
      let u = l?.release.app_templates ?? [],
        d = new Set(r.filter((e) => !1 === e.required || !0 === e.optional).map((e) => (0, c.$)(e.id)))
      for (let t of n
        ? [l?.canonical_app_id ?? a?.canonicalAppId ?? e.connectorId]
        : [l?.canonical_app_id, e.connectorId]) {
        if (null == t) continue
        let e = (0, c.$)(t)
        if (!n) {
          let n = u.find((e) => e.template_id === t)
          !d.has(e) &&
            (null == n ||
              (n.materialized_app_ids?.length && !n.materialized_app_ids.some((e) => d.has((0, c.$)(e))))) &&
            o(t)
          continue
        }
        let a = u.find((t) => [t.template_id, ...T(t)].some((t) => (0, c.$)(t) === e)),
          l = null == a ? [e] : [a.template_id, ...T(a)].map(c.$)
        ;(l.some((e) => s.has(e)) || !l.some((e) => d.has(e))) && o(t)
      }
      if ("required_app_unavailable" === e.disabledReason)
        for (let e of u)
          e.materialized_app_ids?.length ||
            d.has((0, c.$)(e.template_id)) ||
            (n && T(e).some((e) => d.has((0, c.$)(e)))) ||
            o(e.template_id)
      return O(e, s, { collapseTemplateAliases: n })
    }
    function W(e, t) {
      return 0 === e.length || e.some((e) => !t?.has((0, c.$)(e)))
    }
    function K(e, t, n) {
      let { connectorId: a } = e,
        l = (e) => n?.has((0, c.$)(e)) === !0
      return (null == a || l(a) || t(a)) && O(e).every((e) => e.some(t) || (e.length > 0 && e.every(l)))
    }
    function H(e) {
      let t = e?.release,
        n = t?.app_manifest?.apps
      if (null == n) return []
      let a = new Set(
        (t?.app_templates ?? []).flatMap((e) => [
          e.template_id,
          ...(e.instances ?? []).filter((e) => "USER" === e.scope).map((e) => (0, c.$)(e.id)),
        ]),
      )
      return r()(
        Object.values(n)
          .filter((e) => !0 === e.required && !a.has((0, c.$)(e.id)))
          .map((e) => e.id),
        c.$,
      )
    }
    function V(e, t) {
      return (
        ("GLOBAL" === e.scope || "WORKSPACE" === e.scope) &&
        !(0, h.Dl)(e, t) &&
        !e.isTemplate &&
        "DISABLED_BY_ADMIN" !== e.status &&
        "NOT_AVAILABLE" !== e.installationPolicy
      )
    }
    function Q(e, t) {
      let n = new Set(e.dotInstalledIds),
        a = new Set(e.installedIds),
        l = e.uninstallableIds && new Set(e.uninstallableIds)
      for (let i of t)
        !e.workspaceInstalledIds.has(i) &&
          (n.delete(i), l?.delete(i), e.workspaceConnections?.some((e) => e.enabled && e.pluginId === i) || a.delete(i))
      return {
        ...e,
        dotInstalledIds: n,
        installedIds: a,
        uninstallableIds: l,
        listings: e.listings.filter(({ id: e }) => a.has(e)),
      }
    }
    async function Y(e, { pluginId: t, ...n }, a, l) {
      let i = e.get(N)
      if (null == i) throw Error("A signed-in account is required to manage plugins")
      let r = () => {
        ;(l?.(), J(e, n.accountId, i))
      }
      return (
        r(),
        await e.query.cancel(C, n),
        p.Request.safePost(
          "install" === a ? "/tbo/{tbo_id}/plugins/{plugin_id}/install" : "/tbo/{tbo_id}/plugins/{plugin_id}/uninstall",
          {
            parameters: { path: { tbo_id: encodeURIComponent(n.dotId), plugin_id: encodeURIComponent(t) } },
            additionalHeaders: { "ChatGPT-Account-ID": n.accountId },
            expectedIdentity: { accountId: n.accountId, userId: i },
            assertRequestCurrent: r,
            retry: "never",
          },
        )
      )
    }
    function J(e, t, n, a = e.get(N)) {
      if (e.get(d.chatGptAuthenticatedAccountId$) !== t || e.get(u.tT) !== t || a !== n)
        throw new DOMException("Plugin account changed", "AbortError")
    }
    function Z(e) {
      if (
        e instanceof l.cc ||
        (e instanceof Error && "AbortError" === e.name) ||
        (e instanceof b.FetchError && (499 === e.status || "account_changed" === e.errorCode))
      )
        throw e
    }
    n.d(
      t,
      {},
      {
        $Q: q,
        At: async function (e, { pluginId: t, ...n }) {
          let a = e.query.snapshot(C, n),
            l = a.getData(),
            { queryKey: i } = a
          if (
            !l?.dotInstalledIds.has(t) ||
            !l.uninstallableIds?.has(t) ||
            l.workspaceInstalledIds.has(t) ||
            e.get(j, i).has(t)
          )
            return
          let r = l.listings.find(({ id: e }) => e === t)
          e.set(j, i, (e) => new Map(e).set(t, r?.installedPlugin?.servicePlugin?.id ?? t))
          try {
            let l = await Y(e, { ...n, pluginId: t }, "uninstall"),
              r = e.queryClient.getQueryState(i)
            l.enabled || r?.status !== "success" || a.setData((e) => e && Q(e, [t]), { updatedAt: r.dataUpdatedAt })
          } finally {
            ;(e.set(j, i, (e) => {
              let n = new Map(e)
              return (n.delete(t), n)
            }),
              a.invalidate())
          }
        },
        C2: U,
        D1: S,
        GV: function (e, t = () => !1, n) {
          return F(G(e), t, n)
        },
        J1: E,
        LD: z,
        Lb: function (e, t, n, a) {
          return (
            !(t.some(({ connectorId: e }) => n(e)) || (null != e.connectorId && n(e.connectorId)) || z(e, n).some(n)) &&
            (e.installedPlugin?.servicePlugin?.release.app_manifest?.apps == null
              ? !K(e, n, a)
              : G(e, "profile").some((e) => W(e, a)))
          )
        },
        N6: C,
        Ns: function (e, t, n) {
          let a = new Set(Array.from(t, c.$)),
            l = 0,
            i = 0
          for (let t of G(e)) W(t, n) && ((i += 1), t.some((e) => a.has((0, c.$)(e))) && (l += 1))
          return { connected: l, required: i }
        },
        Vt: async function (e, { pluginId: t, ...n }, a) {
          let l = e.query.snapshot(C, n),
            i = e.get(j, l.queryKey)
          if (i.has(t) || [...i.values()].includes(t)) throw Error("Plugin removal is still pending")
          ;(await Y(e, { ...n, pluginId: t }, "install", a), await l.invalidate())
        },
        Yz: B,
        _f: async function (e, t, n, a, l, i) {
          let r = e.get(N)
          if (null == r || null == t.serviceAccountId)
            throw Error("A signed-in account and Dot service account are required")
          let s = () => {
            ;(J(e, t.accountId, r), l())
          }
          ;(s(), await e.query.cancel(C, t))
          let o = !1
          try {
            ;(await (0, A.m)({ serviceAccountId: t.serviceAccountId, returnUpdatedLinkOnly: !0 }, n, a, {
              additionalHeaders: { ...(0, g.Ac)("codex"), "ChatGPT-Account-ID": t.accountId },
              expectedIdentity: { accountId: t.accountId, userId: r },
              assertRequestCurrent: s,
              retry: "never",
            }),
              (o = !0),
              i?.())
          } finally {
            await e.query.invalidate(C, t).catch((e) => {
              if (o) throw e
            })
          }
        },
        el: function (e) {
          switch (e.source) {
            case "direct":
              return !0 === e.isReady
            case "shared":
              return (0, k.G4)(e)
            case "workspace":
              return !0
          }
        },
        i9: function (e, t, n) {
          return G(e).every((e) => !W(e, n) || e.some(t))
        },
        n8: function (e, t, n, a = e.id) {
          if (
            (!t.has(a) && !t.has(e.id) && !t.has(e.installedPlugin?.servicePlugin?.id ?? e.id)) ||
            n.some((t) => B(e, t))
          )
            return !1
          let l = new Set(n.map(({ connectorId: e }) => (0, c.$)(e))),
            i = (e) => l.has((0, c.$)(e))
          return !z(e, i).some(i)
        },
        oY: N,
        px: L,
        t_: $,
        ye: async function (e, t, n, a) {
          if (null == t.serviceAccountId) throw Error("A Dot service account is required")
          let l = () => J(e, t.accountId, a, e.get(d.chatGptAuthenticatedUserId$))
          ;(l(),
            await e.query.cancel(C, t),
            await p.Request.safeDelete("/aip/connectors/service_accounts/links/{link_id}", {
              parameters: { path: { link_id: encodeURIComponent(n.linkId) } },
              additionalHeaders: { ...(0, g.Ac)("codex"), "ChatGPT-Account-ID": t.accountId },
              expectedIdentity: { accountId: t.accountId, userId: a },
              assertRequestCurrent: l,
              retry: "never",
            }),
            await e.query.invalidate(C, t))
        },
        zO: K,
      },
    )
  },
  liQw(e, t, n) {
    var a = n("hOO0")
    function l(e, t, n) {
      let l = null == n ? void 0 : (0, a.$)(n)
      return e.filter((e) =>
        null != e.pluginId && null != t ? e.pluginId === t : null != l && (0, a.$)(e.connectorId) === l,
      )
    }
    n.d(
      t,
      {},
      {
        BO: function (e, t, n) {
          return l(e, t, n).filter((e) => e.canManage && !e.enabled)
        },
        _J: l,
        dH: function (e) {
          return e.available
            ? e.links.map((e) => ({
                linkId: e.link_id,
                name: e.name,
                description: e.description?.trim() || void 0,
                ownerName: e.owner_profile_name?.trim(),
                connectorId: e.connector_id,
                connectorName: e.connector_name,
                pluginId: e.canonical_plugin_id ?? null,
                enabled: e.enabled,
                canManage: !0 === e.can_manage,
                audienceDenied: "denied" === e.dot_audience_access,
              }))
            : []
        },
      },
    )
  },
  Z1L7(e, t, n) {
    function a(e) {
      return e.name ?? e.email ?? e.id
    }
    n.d(
      t,
      {},
      {
        $4: a,
        BM: function ({
          currentAccountUserId: e,
          existingAccountUserIds: t,
          selectedAccountUserIds: n,
          workspaceUsers: a,
        }) {
          let l = new Set(t),
            i = new Set(n)
          return a?.filter((t) => t.account_user_id !== e && !l.has(t.account_user_id) && !i.has(t.account_user_id))
        },
        xP: function (e) {
          return {
            chipLabel: e.email ?? void 0,
            colorKey: e.account_user_id,
            id: `user:${e.account_user_id}`,
            label: a(e),
            secondaryLabel: e.email ?? void 0,
          }
        },
      },
    )
  },
  pLRu(e, t, n) {
    n.d(
      t,
      {},
      {
        D: function (e, t) {
          return null == t
            ? void 0
            : e.formatMessage(
                {
                  id: "shareDialog.workspaceGroupMemberCount",
                  defaultMessage: "{count, plural, one {# member} other {# members}}",
                },
                { count: t },
              )
        },
      },
    )
  },
  bQW7(e, t, n) {
    var a = n("S4d4"),
      l = n("CMOE")
    function i(e, t) {
      if (!t || t.includes("@") || !e.email) return !1
      let n = e.email.toLowerCase(),
        [a, i] = n.split("@")
      if (!i || !t.split(" ").some((e) => i.includes(e))) return !1
      let r = e.name?.toLowerCase() === n ? null : e.name
      return (
        !e.profile_username?.toLowerCase().startsWith(t) &&
        (0, l.f)(e, t) > 0 &&
        0 === (0, l.f)({ name: r, email: a }, t)
      )
    }
    function r(
      e,
      t,
      {
        currentUserId: n,
        limit: a = 10,
        includeUnknownNames: s = !1,
        excludeDomainOnlyMatches: c = !1,
        requireIdentified: d = !1,
        directoryMatches: p,
        mentionCounts: m,
      } = {},
    ) {
      let f = e.trim().toLowerCase().replace(/\s+/gu, " "),
        h = o(m, e),
        g = new Map()
      for (let [e, n] of [...t, p].entries())
        for (let t of n ?? []) {
          let a = d ? u(t) : t,
            r = a ?? t
          if (c && i(r, f)) continue
          let s = null != a,
            o = s
              ? (function (e, t) {
                  if ("" === t) return 0
                  let n = e.name?.trim().toLowerCase().replace(/\s+/gu, " ") ?? "",
                    a = e.email?.trim().toLowerCase() ?? ""
                  return 4 === (0, l.f)(e, t)
                    ? 5
                    : n.startsWith(t)
                      ? 4
                      : n.split(" ").some((e) => e.startsWith(t))
                        ? 3
                        : a.startsWith(t)
                          ? 2
                          : Number(t.split(" ").every((e) => n.includes(e)) || a.includes(t))
                })(r, f) || Number(n === p)
              : 0,
            m = g.get(r.id),
            h = m?.item.name
          ;(null == m ||
            o > m.match ||
            (!m.identified && s) ||
            (o === m.match && (!h || h.split("__")[0] === r.id) && r.name && r.name.split("__")[0] !== r.id)) &&
            g.set(r.id, { item: r, locality: m?.locality ?? e, match: o, identified: s })
        }
      return [...g.values()]
        .filter(
          ({ item: e, match: t, identified: a }) =>
            a && ("" === f ? e.id !== n?.split("__")[0] : t > 0 || (s && null == e.name)),
        )
        .sort(
          (e, t) =>
            Number(5 === t.match) - Number(5 === e.match) ||
            h(t) - h(e) ||
            e.locality - t.locality ||
            t.match - e.match ||
            (e.item.name || e.item.email || e.item.id).localeCompare(t.item.name || t.item.email || t.item.id) ||
            e.item.id.localeCompare(t.item.id),
        )
        .slice(0, a)
        .map(({ item: e }) => e)
    }
    function s(
      e,
      t,
      n,
      {
        currentUserId: a,
        limit: r = 10,
        includeUnknownNames: u = !1,
        excludeDomainOnlyMatches: d = !1,
        directoryMatches: p,
        recentPeople: m,
        mentionCounts: f,
      } = {},
    ) {
      let h = e.trim().toLowerCase().replace(/\s+/gu, " "),
        g = (function (e) {
          let t = new Map()
          if (null == e) return t
          let n = (e, n) => {
            let a = e.split("__")[0]
            t.set(a, Math.max(t.get(a) ?? 0, n))
          }
          for (let t of e.rosterUserIds ?? []) n(t, 5)
          for (let t of e.participants ?? []) {
            let a = null == t.lastActivityAtMs ? null : e.asOfMs - t.lastActivityAtMs
            n(t.id, null != a && a >= 0 && a <= 2592e6 ? 20 : 10)
          }
          for (let t of e.liveUserIds ?? []) n(t, 35)
          for (let t of e.threadUserIds ?? []) n(t, 50)
          return t
        })(n),
        _ = new Map(m?.map((e, t) => [e.id.split("__")[0], t])),
        y = o(f, e),
        b = new Map()
      for (let n of [...t, m, p])
        for (let t of (u ? n : c(n)) ?? []) {
          if (d && i(t, h)) continue
          let a = t.id.split("__")[0],
            r = (0, l.f)(t, e) || Number(n === p),
            s = b.get(a)
          ;(null == s ||
            r > s.match ||
            (r === s.match &&
              (!s.item.name || s.item.name.split("__")[0] === a) &&
              t.name &&
              t.name.split("__")[0] !== a)) &&
            b.set(a, { item: t, match: r })
        }
      let I = "" === e.trim(),
        v = (e, t) => t >= 2 && (_.has(e) || g.has(e))
      return [...b.entries()]
        .filter(([e, { item: t, match: n }]) => (I ? e !== a?.split("__")[0] : n > 0 || (u && null == t.name)))
        .sort(
          ([e, t], [n, a]) =>
            Number(4 === a.match) - Number(4 === t.match) ||
            y(a) - y(t) ||
            (_.size > 0 ? Number(v(n, a.match)) - Number(v(e, t.match)) : 0) ||
            a.match - t.match ||
            (g.get(n) ?? 0) - (g.get(e) ?? 0) ||
            (_.get(e) ?? _.size) - (_.get(n) ?? _.size) ||
            e.localeCompare(n),
        )
        .slice(0, r)
        .map(([, { item: e }]) => e)
    }
    function o(e, t) {
      let n = "" === t.trim()
      return ({ item: t, match: a }) => (n || a >= 2 ? (e?.get(t.account_user_id ?? t.id) ?? 0) : 0)
    }
    function c(e) {
      return e?.flatMap((e) => {
        let t = u(e)
        return null == t ? [] : [t]
      })
    }
    function u(e) {
      let t = e.account_user_id ?? e.id,
        n = (0, a.Z)(t, e.name, e.email)
      if (null == n || null != e.deactivated_time) return
      let l = (0, a.Z)(t, e.email) ?? null
      return n === e.name && l === e.email ? e : { ...e, name: n, email: l }
    }
    n.d(
      t,
      {},
      {
        Jk: c,
        KZ: r,
        oy: s,
        pW: function (e, t, n, a) {
          return null != n || a.recentPeople?.length ? s(e, t, n, a) : r(e, t, a)
        },
      },
    )
  },
  wuZu(e, t, n) {
    n.d(t, { h: () => w })
    var a = n("alUj"),
      l = n("niyd"),
      i = n("on57"),
      r = n("AApV"),
      s = n("LhhH"),
      o = n("c4JK"),
      c = n("fo2r"),
      u = n("VsZQ"),
      d = n("Uokk"),
      p = n("ygO2"),
      m = n("nvO1"),
      f = n("Z7HT"),
      h = n("pLRu")
    function g(e) {
      let t,
        n,
        i,
        r,
        s = (0, l.c)(11),
        { accountId: o, groupId: u, fallback: d } = e,
        { data: p, isLoading: f } = (0, c._U)(m.eN, o)
      s[0] !== u || s[1] !== p ? ((t = p?.find((e) => e.id === u)), (s[0] = u), (s[1] = p), (s[2] = t)) : (t = s[2])
      let h = t
      s[3] !== o || s[4] !== u ? ((n = { accountId: o, teamId: u }), (s[3] = o), (s[4] = u), (s[5] = n)) : (n = s[5])
      let g = null == h && !f
      s[6] !== g ? ((i = { enabled: g }), (s[6] = g), (s[7] = i)) : (i = s[7])
      let { data: y } = (0, c._U)(m.Bn, n, i),
        b = h ?? y
      return (
        s[8] !== d || s[9] !== b
          ? ((r = null == b ? (0, a.jsx)(a.Fragment, { children: d }) : (0, a.jsx)(_, { team: b })),
            (s[8] = d),
            (s[9] = b),
            (s[10] = r))
          : (r = s[10]),
        r
      )
    }
    function _(e) {
      let t,
        n,
        i,
        r,
        s,
        c,
        p = (0, l.c)(18),
        { team: m } = e,
        f = (0, u.A)()
      p[0] !== f || p[1] !== m.name
        ? ((t = f.formatMessage(
            { id: "shareDialog.teamMembers.previewLabel", defaultMessage: "Members of {team}" },
            { team: m.name },
          )),
          (p[0] = f),
          (p[1] = m.name),
          (p[2] = t))
        : (t = p[2])
      let g = t
      return (
        p[3] !== f || p[4] !== m.member_count
          ? ((n =
              (0, h.D)(f, m.member_count) ??
              (0, a.jsx)(d.A, { id: "shareDialog.teamMembers.viewMembers", defaultMessage: "View members" })),
            (p[3] = f),
            (p[4] = m.member_count),
            (p[5] = n))
          : (n = p[5]),
        p[6] !== g || p[7] !== n
          ? ((i = (0, a.jsx)(o.A.Trigger, {
              children: (0, a.jsx)("button", {
                "aria-label": g,
                className:
                  "block max-w-full cursor-interaction overflow-hidden rounded-sm text-start text-ellipsis outline-none select-none hover:underline focus-visible:ring-2 focus-visible:ring-ring",
                type: "button",
                onClick: y,
                children: n,
              }),
            })),
            (p[6] = g),
            (p[7] = n),
            (p[8] = i))
          : (i = p[8]),
        p[9] !== g || p[10] !== m
          ? ((r = (0, a.jsx)("div", {
              className: "rounded-[inherit] border border-default bg-surface-elevated-secondary text-sm text-default",
              children: (0, a.jsx)(b, { label: g, team: m }),
            })),
            (p[9] = g),
            (p[10] = m),
            (p[11] = r))
          : (r = p[11]),
        p[12] !== g || p[13] !== r
          ? ((s = (0, a.jsx)(o.A.Content, {
              "aria-label": g,
              side: "bottom",
              align: "start",
              minWidth: "auto",
              autoFocus: !1,
              children: r,
            })),
            (p[12] = g),
            (p[13] = r),
            (p[14] = s))
          : (s = p[14]),
        p[15] !== i || p[16] !== s
          ? ((c = (0, a.jsxs)(o.A, { showOnHover: !0, children: [i, s] })), (p[15] = i), (p[16] = s), (p[17] = c))
          : (c = p[17]),
        c
      )
    }
    function y(e) {
      return e.stopPropagation()
    }
    function b(e) {
      let t,
        n,
        i,
        r,
        s,
        o = (0, l.c)(32),
        { loadingFallback: u, label: h, team: g } = e
      o[0] !== g.id || o[1] !== g.workspace_id
        ? ((t = { accountId: g.workspace_id, teamId: g.id }), (o[0] = g.id), (o[1] = g.workspace_id), (o[2] = t))
        : (t = o[2])
      let { data: _, isError: y, isLoading: b, refetch: v } = (0, c._U)(m.oM, t)
      if (
        o[3] !== y ||
        o[4] !== b ||
        o[5] !== h ||
        o[6] !== u ||
        o[7] !== _ ||
        o[8] !== v ||
        o[9] !== g.default_service_account_account_user_id ||
        o[10] !== g.workspace_id
      ) {
        if (
          ((i = _?.filter((e) => (0, f.U)(e, g.workspace_id, g.default_service_account_account_user_id ?? null))), y)
        ) {
          let e, t, l, i
          ;(o[13] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(d.A, {
                id: "shareDialog.teamMembers.failed",
                defaultMessage: "Couldn\u2019t load members",
              })),
              (o[13] = e))
            : (e = o[13]),
            o[14] !== v ? ((t = () => void v()), (o[14] = v), (o[15] = t)) : (t = o[15]),
            o[16] === Symbol.for("react.memo_cache_sentinel")
              ? ((l = (0, a.jsx)(d.A, { id: "shareDialog.teamMembers.retry", defaultMessage: "Try again" })),
                (o[16] = l))
              : (l = o[16]),
            o[17] !== t
              ? ((i = (0, a.jsxs)("div", {
                  className: "flex flex-col gap-2",
                  role: "alert",
                  children: [e, (0, a.jsx)(p.$, { color: "secondary", size: "actionSm", onClick: t, children: l })],
                })),
                (o[17] = t),
                (o[18] = i))
              : (i = o[18]),
            (n = i))
        } else if (b || null == i) {
          let e
          ;(o[19] !== u
            ? ((e =
                u ??
                (0, a.jsx)("div", {
                  role: "status",
                  children: (0, a.jsx)(d.A, {
                    id: "shareDialog.teamMembers.loading",
                    defaultMessage: "Loading members\u2026",
                  }),
                })),
              (o[19] = u),
              (o[20] = e))
            : (e = o[20]),
            (n = e))
        } else if (0 === i.length) {
          let e
          ;(o[21] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(d.A, { id: "shareDialog.teamMembers.empty", defaultMessage: "No members" })),
              (o[21] = e))
            : (e = o[21]),
            (n = e))
        } else {
          let e,
            t = (0, a.jsx)("ul", { className: "flex flex-col gap-2 p-3", children: i.map(I) })
          ;(o[22] !== h || o[23] !== t
            ? ((e = (0, a.jsx)("div", {
                "aria-label": h,
                className:
                  "max-h-60 overflow-y-auto rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring",
                role: "region",
                tabIndex: 0,
                children: t,
              })),
              (o[22] = h),
              (o[23] = t),
              (o[24] = e))
            : (e = o[24]),
            (n = e))
        }
        ;((o[3] = y),
          (o[4] = b),
          (o[5] = h),
          (o[6] = u),
          (o[7] = _),
          (o[8] = v),
          (o[9] = g.default_service_account_account_user_id),
          (o[10] = g.workspace_id),
          (o[11] = n),
          (o[12] = i))
      } else ((n = o[11]), (i = o[12]))
      return (
        o[25] !== n || o[26] !== y || o[27] !== b || o[28] !== i
          ? ((r = y || b || null == i || 0 === i.length ? (0, a.jsx)("div", { className: "p-3", children: n }) : n),
            (o[25] = n),
            (o[26] = y),
            (o[27] = b),
            (o[28] = i),
            (o[29] = r))
          : (r = o[29]),
        o[30] !== r
          ? ((s = (0, a.jsx)("div", { className: "w-64 max-w-full", children: r })), (o[30] = r), (o[31] = s))
          : (s = o[31]),
        s
      )
    }
    function I(e) {
      return (0, a.jsxs)(
        "li",
        {
          className: "flex min-w-0 items-center gap-2",
          children: [
            (0, a.jsx)(s.e, {
              alt: "",
              colorKey: e.principal_id,
              name: e.display_name ?? e.email ?? "",
              size: "sm",
              src: e.profile_picture_url ?? null,
            }),
            (0, a.jsx)("span", {
              className: "min-w-0 truncate",
              children:
                e.display_name ||
                e.email ||
                (0, a.jsx)(d.A, { id: "shareDialog.teamMembers.unnamed", defaultMessage: "Team member" }),
            }),
          ],
        },
        `${e.principal_type}:${e.principal_id}`,
      )
    }
    let v = { default: "group", compact: "sm", audienceReview: "group" }
    function w(e) {
      let t,
        n,
        o,
        c,
        u,
        d,
        p,
        m,
        f,
        h,
        _,
        y,
        b,
        I,
        w,
        x,
        A,
        k,
        P,
        M = (0, l.c)(61),
        {
          avatar: N,
          children: D,
          colorKey: E,
          label: S,
          avatarLabel: j,
          renderIdentity: C,
          size: q,
          stackActionsOnNarrow: L,
          secondaryLabel: U,
          team: $,
          trailingContent: R,
          wrapLabel: T,
        } = e,
        O = void 0 === q ? "default" : q,
        z = void 0 !== L && L,
        F = void 0 !== T && T,
        B = (0, r.useId)()
      M[0] !== U || M[1] !== F
        ? ((t =
            null == U
              ? null
              : (0, a.jsx)("span", {
                  className: (0, i.A)("block", F ? "wrap-anywhere whitespace-normal" : "truncate"),
                  children: U,
                })),
          (M[0] = U),
          (M[1] = F),
          (M[2] = t))
        : (t = M[2])
      let G = t
      M[3] !== G || M[4] !== $
        ? ((n = null == $ ? G : (0, a.jsx)(g, { accountId: $.accountId, groupId: $.groupId, fallback: G })),
          (M[3] = G),
          (M[4] = $),
          (M[5] = n))
        : (n = M[5])
      let W = n,
        K = j ?? ("string" == typeof S ? S : ""),
        H = "compact" === O ? "gap-2" : "gap-3"
      ;(M[6] !== H ? ((o = (0, i.A)("flex min-w-0 items-center", H)), (M[6] = H), (M[7] = o)) : (o = M[7]),
        M[8] !== O
          ? ((c = (0, i.A)(
              "flex shrink-0 items-center justify-center",
              { default: "size-7", compact: "size-6", audienceReview: "size-7" }[O],
            )),
            (M[8] = O),
            (M[9] = c))
          : (c = M[9]),
        M[10] !== N || M[11] !== E || M[12] !== K || M[13] !== O
          ? ((u = N ?? (0, a.jsx)(s.e, { alt: "", colorKey: E, name: K, size: v[O], src: null })),
            (M[10] = N),
            (M[11] = E),
            (M[12] = K),
            (M[13] = O),
            (M[14] = u))
          : (u = M[14]),
        M[15] !== c || M[16] !== u
          ? ((d = (0, a.jsx)("span", { className: c, children: u })), (M[15] = c), (M[16] = u), (M[17] = d))
          : (d = M[17]))
      let V = "audienceReview" === O && "leading-5 font-medium",
        Q = F ? "wrap-anywhere whitespace-normal" : "truncate"
      ;(M[18] !== V || M[19] !== Q
        ? ((p = (0, i.A)("block text-sm", V, Q)), (M[18] = V), (M[19] = Q), (M[20] = p))
        : (p = M[20]),
        M[21] !== S || M[22] !== p
          ? ((m = (0, a.jsx)("span", { className: p, children: S })), (M[21] = S), (M[22] = p), (M[23] = m))
          : (m = M[23]),
        M[24] !== W || M[25] !== B || M[26] !== F
          ? ((f =
              null == W
                ? null
                : (0, a.jsx)("span", {
                    id: B,
                    className: (0, i.A)(
                      "block text-xs text-codex-description",
                      F ? "wrap-anywhere whitespace-normal" : "whitespace-nowrap",
                    ),
                    children: W,
                  })),
            (M[24] = W),
            (M[25] = B),
            (M[26] = F),
            (M[27] = f))
          : (f = M[27]),
        M[28] !== m || M[29] !== f
          ? ((h = (0, a.jsxs)("span", { className: "min-w-0 flex-1", children: [m, f] })),
            (M[28] = m),
            (M[29] = f),
            (M[30] = h))
          : (h = M[30]),
        M[31] !== d || M[32] !== h || M[33] !== o
          ? ((_ = (0, a.jsxs)("span", { className: o, children: [d, h] })),
            (M[31] = d),
            (M[32] = h),
            (M[33] = o),
            (M[34] = _))
          : (_ = M[34]))
      let Y = _
      ;(M[35] !== O || M[36] !== z
        ? ((y = (0, i.A)(
            "flex items-center",
            {
              default: "min-h-11 gap-3",
              compact: "min-h-9 gap-2",
              audienceReview: "min-h-11 gap-3 py-1 text-sm leading-5 font-medium",
            }[O],
            z && "@max-md:flex-wrap",
          )),
          (M[35] = O),
          (M[36] = z),
          (M[37] = y))
        : (y = M[37]),
        M[38] !== Y || M[39] !== C || M[40] !== W || M[41] !== B
          ? ((b = C?.(Y, null == W ? void 0 : B) ?? Y), (M[38] = Y), (M[39] = C), (M[40] = W), (M[41] = B), (M[42] = b))
          : (b = M[42]),
        M[43] !== b
          ? ((I = (0, a.jsx)("div", { className: "grid min-w-0 flex-1", children: b })), (M[43] = b), (M[44] = I))
          : (I = M[44]),
        M[45] !== z || M[46] !== R
          ? ((w = z ? (0, a.jsx)("div", { className: "@max-md:w-full", children: R }) : R),
            (M[45] = z),
            (M[46] = R),
            (M[47] = w))
          : (w = M[47]),
        M[48] !== y || M[49] !== I || M[50] !== w
          ? ((x = (0, a.jsxs)("div", { className: y, children: [I, w] })),
            (M[48] = y),
            (M[49] = I),
            (M[50] = w),
            (M[51] = x))
          : (x = M[51]),
        M[52] !== D || M[53] !== O
          ? ((A =
              null != D
                ? (0, a.jsx)("div", {
                    className: { default: "ps-10", compact: "ps-8", audienceReview: "ps-10" }[O],
                    children: D,
                  })
                : null),
            (M[52] = D),
            (M[53] = O),
            (M[54] = A))
          : (A = M[54]),
        M[55] !== x || M[56] !== A
          ? ((k = (0, a.jsxs)(a.Fragment, { children: [x, A] })), (M[55] = x), (M[56] = A), (M[57] = k))
          : (k = M[57]))
      let J = k
      return (
        M[58] !== J || M[59] !== z
          ? ((P = z ? (0, a.jsx)("div", { className: "@container w-full", children: J }) : J),
            (M[58] = J),
            (M[59] = z),
            (M[60] = P))
          : (P = M[60]),
        P
      )
    }
  },
  S4d4(e, t, n) {
    n.d(
      t,
      {},
      {
        Z: function (e, t, n) {
          let a = (e) => {
              let t = e.trim().replace(/^(?:user|group):/u, "")
              return t.includes("@") ? t : t.split("__")[0]
            },
            l = a(e)
          if (l && t?.trim() !== "<Redacted>")
            return [t?.trim(), n?.trim()].find((e) => {
              if (!e || "<Redacted>" === e) return !1
              let t = a(e)
              return (
                t !== l &&
                !/^(?:[0-9a-f]{32}|[0-9a-f]{40}|[0-9a-f]{64})$/iu.test(t) &&
                !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/iu.test(t) &&
                !/^(?:user|group)-(?:[a-z0-9]{24}|[0-9a-f]{32})$/iu.test(t)
              )
            })
        },
      },
    )
  },
  CMOE(e, t, n) {
    function a(e) {
      return e.trim().toLowerCase().replace(/\s+/gu, " ")
    }
    n.d(
      t,
      {},
      {
        f: function (e, t) {
          let n = a(t)
          if ("" === n) return 0
          let l = a(e.name ?? ""),
            i = a(e.email ?? ""),
            r = n.normalize("NFC"),
            s = i.normalize("NFC")
          if (
            r === l.normalize("NFC") ||
            r === s ||
            r === s.split("@")[0] ||
            r === a(e.profile_username ?? "").normalize("NFC")
          )
            return 4
          let o = n.split(" "),
            c = l.split(" ")
          return o.every((e) => c.includes(e))
            ? 3
            : o.every((e) => c.some((t) => t.startsWith(e)) || i.startsWith(e))
              ? 2
              : +!!o.every((e) => l.includes(e) || i.includes(e))
        },
      },
    )
  },
  IZAr(e, t, n) {
    var a = n("alUj"),
      l = n("niyd"),
      i = n("on57"),
      r = n("Uokk"),
      s = n("mUDD")
    n.d(
      t,
      {},
      {
        p: function (e) {
          let t,
            n,
            o,
            c,
            u,
            d,
            p = (0, l.c)(17),
            { children: m, kind: f, title: h, variant: g } = e,
            _ = void 0 === f ? "people" : f,
            y = void 0 === g ? "default" : g
          p[0] !== y
            ? ((t = (0, i.A)(
                "flex flex-col",
                {
                  default: "gap-2",
                  selection: "max-h-40 min-h-0 gap-3 overflow-y-auto rounded-xl border border-default p-3",
                  audienceReview: "gap-2",
                }[y],
              )),
              (p[0] = y),
              (p[1] = t))
            : (t = p[1])
          let b = "selection" === y ? "sr-only" : "text-sm font-medium select-none",
            I = "audienceReview" === y && "leading-5"
          if (
            (p[2] !== b || p[3] !== I ? ((n = (0, i.A)(b, I)), (p[2] = b), (p[3] = I), (p[4] = n)) : (n = p[4]),
            p[5] !== _ || p[6] !== h
              ? ((o =
                  h ??
                  ("link" === _
                    ? (0, a.jsx)(r.A, { id: "shareDialog.linkAccess", defaultMessage: "Link access" })
                    : (0, a.jsx)(r.A, { id: "shareDialog.collaborators.heading", defaultMessage: "Who has access" }))),
                (p[5] = _),
                (p[6] = h),
                (p[7] = o))
              : (o = p[7]),
            p[8] !== n || p[9] !== o
              ? ((c = (0, a.jsx)("div", { className: n, children: o })), (p[8] = n), (p[9] = o), (p[10] = c))
              : (c = p[10]),
            p[11] !== m
              ? ((u = (0, a.jsx)("div", { className: "flex flex-col gap-1", children: m })), (p[11] = m), (p[12] = u))
              : (u = p[12]),
            p[13] !== t || p[14] !== c || p[15] !== u)
          ) {
            let e = (0, a.jsxs)("div", { className: t, children: [c, u] })
            ;((d = (0, a.jsx)(s.OO, { spacing: "large", children: e })),
              (p[13] = t),
              (p[14] = c),
              (p[15] = u),
              (p[16] = d))
          } else d = p[16]
          return d
        },
      },
    )
  },
  LiNd(e, t, n) {
    var a = n("S4d4"),
      l = n("CMOE")
    function i(e, t) {
      let n = e.suggestion,
        a = n?.same_work_independent_occasions30d ?? 0,
        l = 0
      a >= 3 ? (l = 60) : 2 === a ? (l = 45) : 1 === a && (l = 30)
      let i = n?.last_shared_at != null && null != t ? (Date.parse(t) - Date.parse(n.last_shared_at)) / 864e5 : 0 / 0,
        r = 0
      return (
        i >= 0 && i <= 7 ? (r = 20) : i > 7 && i <= 30 ? (r = 10) : i > 30 && i <= 90 && (r = 3),
        Math.max(l, Math.min(25, r + 5 * ((n?.share_days30d ?? 0) >= 3))) +
          (e.id.startsWith("group:") && (!0 === e.isActorTeamMember || n?.is_actor_team_member === !0) ? 5 : 0)
      )
    }
    n.d(
      t,
      {},
      {
        s: function (e, t, { selectedIds: n, suggestionsAsOf: r, limit: s = 10 }) {
          let o = e.trim(),
            c = new Map()
          for (let e of t)
            for (let t of e ?? []) {
              if (!t.id.startsWith("user:") && !t.id.startsWith("group:")) continue
              let e = (0, a.Z)(t.id, t.label, t.id.startsWith("user:") ? t.secondaryLabel : void 0),
                n = null != e,
                i = t.id.startsWith("user:") ? (0, a.Z)(t.id, t.secondaryLabel) : t.secondaryLabel,
                r = n && (e !== t.label || i !== t.secondaryLabel) ? { ...t, label: e, secondaryLabel: i } : t,
                s = n ? (0, l.f)({ name: e, email: t.id.startsWith("group:") ? void 0 : i }, o) : 0,
                u = c.get(t.id)
              null == u
                ? c.set(t.id, { item: r, match: s, identified: n })
                : c.set(t.id, {
                    item: {
                      ...(s > u.match || (!u.identified && n) ? r : u.item),
                      accessStatus: u.item.accessStatus ?? t.accessStatus,
                      isActorTeamMember: u.item.isActorTeamMember || t.isActorTeamMember,
                      suggestion:
                        null == u.item.suggestion
                          ? t.suggestion
                          : {
                              ...u.item.suggestion,
                              sources: [...new Set([...u.item.suggestion.sources, ...(t.suggestion?.sources ?? [])])],
                            },
                    },
                    match: Math.max(u.match, s),
                    identified: u.identified || n,
                  })
            }
          return [...c.values()]
            .filter(
              ({ item: e, match: t, identified: a }) =>
                a && !n.has(e.id) && ("" === o ? null == e.accessStatus : t > 0),
            )
            .sort((e, t) => t.match - e.match || i(t.item, r) - i(e.item, r) || e.item.id.localeCompare(t.item.id))
            .slice(0, s)
            .map(({ item: e }) => e)
        },
      },
    )
  },
  oyQi(e, t, n) {
    var a = n("alUj"),
      l = n("niyd"),
      i = n("JyQW"),
      r = n("on57"),
      s = n("AApV"),
      o = n("bVeK")
    n.d(
      t,
      {},
      {
        n: function (e) {
          let t,
            n,
            c,
            u,
            d = (0, l.c)(16),
            { avatar: p, name: m, size: f } = e,
            [h, g] = (0, s.useState)(null),
            _ = p?.url,
            y = "large" === f ? o.ixU : o.oJq,
            b = "icon-sm"
          ;("large" === f ? (b = "size-12") : "sidebar" === f && (b = "icon-leading"),
            d[0] !== b
              ? ((t = (0, r.A)("flex shrink-0 items-center justify-center", b)), (d[0] = b), (d[1] = t))
              : (t = d[1]))
          let I = null == m ? void 0 : "img"
          ;(d[2] !== y || d[3] !== h || d[4] !== f || d[5] !== b || d[6] !== _
            ? ((n =
                null == _ || _ === h
                  ? (0, a.jsx)(y, { className: (0, r.A)("text-secondary", "sidebar" === f && "icon-leading") })
                  : (0, a.jsx)("img", {
                      className: (0, r.A)("object-contain", b),
                      alt: "",
                      draggable: !1,
                      onError: () => g(_),
                      src: _,
                    })),
              (d[2] = y),
              (d[3] = h),
              (d[4] = f),
              (d[5] = b),
              (d[6] = _),
              (d[7] = n))
            : (n = d[7]),
            d[8] !== m || d[9] !== t || d[10] !== I || d[11] !== n
              ? ((c = (0, a.jsx)("span", { className: t, role: I, "aria-label": m, children: n })),
                (d[8] = m),
                (d[9] = t),
                (d[10] = I),
                (d[11] = n),
                (d[12] = c))
              : (c = d[12]))
          let v = c
          return (
            d[13] !== v || d[14] !== m
              ? ((u = null == m ? v : (0, a.jsx)(i.m, { content: m, children: v })),
                (d[13] = v),
                (d[14] = m),
                (d[15] = u))
              : (u = d[15]),
            u
          )
        },
      },
    )
  },
  GEsy(e, t, n) {
    var a = n("niyd"),
      l = n("AApV")
    n.d(
      t,
      {},
      {
        o: function (e, t) {
          let n,
            i,
            r = (0, a.c)(4),
            [s, o] = (0, l.useState)(e)
          return (
            r[0] !== t || r[1] !== e
              ? ((n = () => {
                  let n = window.setTimeout(() => o(e), t)
                  return () => window.clearTimeout(n)
                }),
                (i = [e, t]),
                (r[0] = t),
                (r[1] = e),
                (r[2] = n),
                (r[3] = i))
              : ((n = r[2]), (i = r[3])),
            (0, l.useEffect)(n, i),
            s
          )
        },
      },
    )
  },
}
//# sourceMappingURL=486317.83bb98f10b.js.map
