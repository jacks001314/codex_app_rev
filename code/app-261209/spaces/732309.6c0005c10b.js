export const __rspack_esm_ids = [732309]
export const __webpack_modules__ = {
  YUZl(e, t, r) {
    r.d(t, { e: () => o })
    var i = r("alUj"),
      a = r("AApV"),
      n = r("on57"),
      s = r("zZLM")
    let l = ["blue", "red", "green", "light-blue", "yellow", "gray", "orange"],
      o = (e) => {
        let t = d(e.imageUrl)
        return (0, a.createElement)(c, { ...e, imageUrl: t, key: t })
      },
      c = (e) => {
        let {
            className: t,
            size: r,
            overflowCount: o,
            name: c,
            color: d = "secondary",
            colorFrom: m,
            variant: h = "soft",
            imageUrl: g,
            Icon: f,
            tooltipComponent: _,
            ...y
          } = e,
          [x, v] = (0, a.useState)(),
          b = !!(y.onPointerDown || y.onClick),
          w = null == m ? void 0 : l[m.split("").reduce((e, t) => e + t.charCodeAt(0), 0) % l.length],
          k = (0, i.jsx)(b ? "button" : "span", {
            className: (0, n.A)("Avatar-A1x0O_", t),
            style: (0, s.mW)({
              "avatar-size": r,
              "avatar-background-color": null == w ? void 0 : `var(--color-avatar-${w})`,
              "avatar-text-color": null == w ? void 0 : "var(--color-avatar-foreground)",
            }),
            role: b ? void 0 : "presentation",
            "aria-label": b ? c : void 0,
            "data-color": d,
            "data-variant": h,
            type: b ? "button" : void 0,
            ...y,
            children:
              g && "error" !== x
                ? (0, i.jsx)(u, { status: x, url: g, onError: () => v("error"), onLoad: () => v("loaded") })
                : f
                  ? (0, i.jsx)(f, { className: "AvatarIcon-J1c9Aj" })
                  : o
                    ? (0, i.jsx)(p, { count: o })
                    : (0, i.jsx)("span", { className: "AvatarInitial-NmtuzG", children: c?.charAt(0).toUpperCase() }),
          })
        return c && _ ? (0, i.jsx)(_, { content: c, children: k }) : k
      },
      d = (e) => {
        if (e && !(e.includes("gravatar.com") && e.includes("cdn.auth0.com"))) return e
      },
      u = ({ url: e, status: t, onLoad: r, onError: a }) =>
        (0, i.jsx)("span", {
          className: "AvatarImageContainer-reM5jY",
          children: (0, i.jsx)("img", {
            src: e,
            className: "AvatarImage-ADYAGu",
            "data-loaded": "loaded" === t ? "" : void 0,
            onLoad: r,
            onError: a,
            alt: "",
            role: "presentation",
          }),
        }),
      p = ({ count: e }) => {
        let t = new Intl.NumberFormat("en", { notation: "compact", compactDisplay: "short", maximumFractionDigits: 0 })
          .format(e)
          .toLocaleLowerCase()
        return (0, i.jsxs)("span", {
          className: "AvatarOverflowCount-vswaRh",
          "data-letter-count": t.length,
          children: [(0, i.jsx)("span", { className: "AvatarOverflowCountSymbol-B3sJSE", children: "+" }), t],
        })
      }
  },
  iFq6(e, t, r) {
    var i = r("fo2r"),
      a = r("OWtl"),
      n = r("nvO1")
    let s = (0, i.i1)(a.u, (e, { get: t }) => t(n.rN, e)),
      l = (0, i.i1)(a.u, (e, { get: t }) => {
        if (t(s, e)) {
          let { data: r, isError: i, isLoading: a } = t(n.IB, e)
          return { data: r?.filter((t) => t.workspace_id === e), isError: i, isLoading: a }
        }
        return null
      })
    r.d(t, {}, { l: l, w: s })
  },
  PlGU(e, t, r) {
    r.d(
      t,
      {},
      {
        R: function (e) {
          let t = e?.account_user_role
          return "account-admin" === t || "account-owner" === t
        },
      },
    )
  },
  aRS8(e, t, r) {
    var i = r("alUj"),
      a = r("niyd"),
      n = r("Qj3r"),
      s = r("on57"),
      l = r("AApV"),
      o = r("VsZQ"),
      c = r("Uokk"),
      d = r("bVeK"),
      u = r("AOG7"),
      p = r("glqn"),
      m = r("ajGH"),
      h = r("LKbA"),
      g = r("rvFo"),
      f = r("GEsy"),
      _ = r("AEhU")
    function y(e) {
      let t,
        r,
        s,
        l,
        o,
        c,
        d,
        u,
        p = (0, a.c)(35)
      p[0] !== e.query ? ((t = e.query.trim().toLowerCase()), (p[0] = e.query), (p[1] = t)) : (t = p[1])
      let m = t,
        h = (0, f.o)(m, 150)
      p[2] !== e.currentEmail || p[3] !== e.existingEmails || p[4] !== m
        ? ((r = (0, _.on)({ query: m, selected: [], currentEmail: e.currentEmail, existingEmails: e.existingEmails })),
          (p[2] = e.currentEmail),
          (p[3] = e.existingEmails),
          (p[4] = m),
          (p[5] = r))
        : (r = p[5])
      let y = r.selected
      p[6] !== y || p[7] !== e.disabled || p[8] !== e.selected || p[9] !== m
        ? ((s =
            !e.disabled &&
            1 === y.length &&
            y[0]?.isValid === !0 &&
            y[0].label === m &&
            !e.selected.some((e) => {
              let { id: t } = e
              return t === y[0]?.id
            })),
          (p[6] = y),
          (p[7] = e.disabled),
          (p[8] = e.selected),
          (p[9] = m),
          (p[10] = s))
        : (s = p[10])
      let x = s
      p[11] !== e.accountId || p[12] !== e.currentPrincipalId || p[13] !== m
        ? ((l = ["library-sharing-recipient", e.accountId, e.currentPrincipalId, m]),
          (p[11] = e.accountId),
          (p[12] = e.currentPrincipalId),
          (p[13] = m),
          (p[14] = l))
        : (l = p[14])
      let v = x && m === h
      ;(p[15] !== e || p[16] !== m
        ? ((o = (t) => {
            let { signal: r } = t
            return e.resolveRecipient(m, AbortSignal.any([r, AbortSignal.timeout(7e3)]))
          }),
          (p[15] = e),
          (p[16] = m),
          (p[17] = o))
        : (o = p[17]),
        p[18] !== l || p[19] !== v || p[20] !== o
          ? ((c = { queryKey: l, enabled: v, staleTime: g.D.ONE_MINUTE, networkMode: "always", retry: !1, queryFn: o }),
            (p[18] = l),
            (p[19] = v),
            (p[20] = o),
            (p[21] = c))
          : (c = p[21]))
      let { data: b, isFetching: w, isError: k } = (0, n.I)(c)
      p[22] !== x || p[23] !== y || p[24] !== b?.eligible || p[25] !== h || p[26] !== k || p[27] !== w || p[28] !== m
        ? ((d = x && !w && !k && m === h && b?.eligible ? y : []),
          (p[22] = x),
          (p[23] = y),
          (p[24] = b?.eligible),
          (p[25] = h),
          (p[26] = k),
          (p[27] = w),
          (p[28] = m),
          (p[29] = d))
        : (d = p[29])
      let A = x && (w || m !== h)
      return (
        p[30] !== k || p[31] !== e || p[32] !== d || p[33] !== A
          ? ((u = (0, i.jsx)(j, { ...e, options: d, isLoading: A, searchFailed: k })),
            (p[30] = k),
            (p[31] = e),
            (p[32] = d),
            (p[33] = A),
            (p[34] = u))
          : (u = p[34]),
        u
      )
    }
    function x(e) {
      let t,
        r,
        n,
        s,
        l,
        o,
        c,
        d,
        p,
        m,
        h = (0, a.c)(37),
        { data: g, isFetching: f, isPending: _, isError: y } = (0, u.Nv)(e.disabled ? "" : e.query),
        x = `user:${e.currentPrincipalId}`
      h[0] !== e.existingPrincipalKeys || h[1] !== x
        ? ((t = new Set([...e.existingPrincipalKeys, x])), (h[0] = e.existingPrincipalKeys), (h[1] = x), (h[2] = t))
        : (t = h[2])
      let A = t,
        S = e.currentEmail ?? ""
      h[3] !== e.existingEmails || h[4] !== S
        ? ((r = new Set([...e.existingEmails, S].map(k))), (h[3] = e.existingEmails), (h[4] = S), (h[5] = r))
        : (r = h[5])
      let M = r
      h[6] !== e.selected ? ((n = new Set(e.selected.map(w))), (h[6] = e.selected), (h[7] = n)) : (n = h[7])
      let I = n
      h[8] !== e.selected ? ((s = new Set(e.selected.flatMap(b))), (h[8] = e.selected), (h[9] = s)) : (s = h[9])
      let C = s
      if (
        h[10] !== M ||
        h[11] !== A ||
        h[12] !== e.shares?.shares ||
        h[13] !== e.shares?.shares.filter ||
        h[14] !== C ||
        h[15] !== I ||
        h[16] !== g
      ) {
        let t,
          r = e.shares?.shares.filter(v)
        for (let e of ((l = (e, t) => {
          let i
          return (
            A.has(`group:${e}`) &&
              (i = r?.some(
                (t) =>
                  "principal" === t.recipient.recipient_type &&
                  "group" === t.recipient.principal_type &&
                  t.recipient.principal_id === e,
              )
                ? "pending"
                : "existing"),
            {
              id: `group:${e}`,
              label: t,
              accessStatus: i,
              recipient: { recipient_type: "principal", principal_type: "group", principal_id: e },
              isValid: !0,
            }
          )
        }),
        (o = []),
        h[19] !== g ? ((t = g ?? []), (h[19] = g), (h[20] = t)) : (t = h[20]),
        t)) {
          let t,
            i = `user:${e.account_user_id}`
          I.has(i) ||
            (null != e.email && C.has(e.email.trim().toLowerCase())) ||
            ((A.has(i) || (null != e.email && M.has(e.email.trim().toLowerCase()))) &&
              (t = r?.some((t) =>
                "principal" === t.recipient.recipient_type
                  ? (t.recipient.principal_type ?? "user") === "user" && t.recipient.principal_id === e.account_user_id
                  : t.recipient.email.trim().toLowerCase() === e.email?.trim().toLowerCase(),
              )
                ? "pending"
                : "existing"),
            o.push({
              id: i,
              colorKey: e.account_user_id,
              label: e.name || e.email || e.account_user_id,
              secondaryLabel: e.email ?? void 0,
              accessStatus: t,
              recipient: { recipient_type: "principal", principal_type: "user", principal_id: e.account_user_id },
              isValid: !0,
            }))
        }
        ;((h[10] = M),
          (h[11] = A),
          (h[12] = e.shares?.shares),
          (h[13] = e.shares?.shares.filter),
          (h[14] = C),
          (h[15] = I),
          (h[16] = g),
          (h[17] = l),
          (h[18] = o))
      } else ((l = h[17]), (o = h[18]))
      ;(h[21] !== l || h[22] !== e.allowGroups
        ? ((c = e.allowGroups ? (e) => l(e.id, e.name) : void 0), (h[21] = l), (h[22] = e.allowGroups), (h[23] = c))
        : (c = h[23]),
        h[24] !== l ? ((d = (e) => l(e.id, e.name)), (h[24] = l), (h[25] = d)) : (d = h[25]))
      let O = _ || f
      return (
        h[26] !== e.query || h[27] !== C
          ? ((p = "" !== e.query.trim() && C.has(e.query.trim().toLowerCase())),
            (h[26] = e.query),
            (h[27] = C),
            (h[28] = p))
          : (p = h[28]),
        h[29] !== o || h[30] !== e || h[31] !== c || h[32] !== d || h[33] !== O || h[34] !== p || h[35] !== y
          ? ((m = (0, i.jsx)(j, {
              ...e,
              getGroupRecipient: c,
              getTeamRecipient: d,
              options: o,
              isLoading: O,
              queryAlreadyAdded: p,
              searchFailed: y,
            })),
            (h[29] = o),
            (h[30] = e),
            (h[31] = c),
            (h[32] = d),
            (h[33] = O),
            (h[34] = p),
            (h[35] = y),
            (h[36] = m))
          : (m = h[36]),
        m
      )
    }
    function v(e) {
      return "pending" === e.status
    }
    function b(e) {
      return null == e.secondaryLabel ? [] : [e.secondaryLabel.trim().toLowerCase()]
    }
    function w(e) {
      return e.id
    }
    function k(e) {
      return e.trim().toLowerCase()
    }
    function j(e) {
      let t,
        r,
        n,
        d,
        u,
        g,
        f,
        _,
        y,
        x,
        v,
        b,
        w,
        k,
        j,
        O,
        E,
        q,
        U = (0, a.c)(61)
      U[0] !== e
        ? (({
            getGroupRecipient: t,
            getTeamRecipient: r,
            options: n,
            queryAlreadyAdded: u,
            searchFailed: g,
            isLoading: f,
            ...d
          } = e),
          (U[0] = e),
          (U[1] = t),
          (U[2] = r),
          (U[3] = n),
          (U[4] = d),
          (U[5] = u),
          (U[6] = g),
          (U[7] = f))
        : ((t = U[1]), (r = U[2]), (n = U[3]), (d = U[4]), (u = U[5]), (g = U[6]), (f = U[7]))
      let N = void 0 !== u && u,
        L = void 0 !== g && g,
        P = void 0 !== f && f,
        D = (0, o.A)(),
        R = (0, l.useId)(),
        T = d.selected.some(C),
        $ = d.disabled || (d.isWorkspace && !d.canSearchMembers),
        F = null
      if (T) {
        let e
        ;(U[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(c.A, {
              id: "librarySharing.invite.invalidEmails",
              defaultMessage: "Remove invalid email addresses before inviting",
            })),
            (U[8] = e))
          : (e = U[8]),
          (F = e))
      } else if (N) {
        let e
        ;(U[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(c.A, {
              id: "librarySharing.invite.alreadyAdded",
              defaultMessage: "This person already has access or is selected",
            })),
            (U[9] = e))
          : (e = U[9]),
          (F = e))
      }
      U[10] !== F || U[11] !== R || U[12] !== d.ariaDescribedBy
        ? ((_ = [d.ariaDescribedBy, null == F ? void 0 : R].filter(I).join(" ") || void 0),
          (U[10] = F),
          (U[11] = R),
          (U[12] = d.ariaDescribedBy),
          (U[13] = _))
        : (_ = U[13])
      let G = _,
        W = null
      if (d.selected.length > 0 && null != d.role && null != d.allowedRoles) {
        let e
        ;(U[14] !== $ || U[15] !== d.allowedRoles || U[16] !== d.onRoleChange || U[17] !== d.role
          ? ((e =
              d.allowedRoles.length > 1
                ? (0, i.jsx)(p.e, {
                    indicatorVariant: "checkmark",
                    variant: "inline",
                    renderLabel: M,
                    disabled: $,
                    options: d.allowedRoles.map(S),
                    value: d.role,
                    onChange: d.onRoleChange,
                  })
                : (0, i.jsx)("span", {
                    className: (0, s.A)("text-tertiary", $ && "opacity-50"),
                    children: (0, i.jsx)(h.u, { permission: d.role }),
                  })),
            (U[14] = $),
            (U[15] = d.allowedRoles),
            (U[16] = d.onRoleChange),
            (U[17] = d.role),
            (U[18] = e))
          : (e = U[18]),
          (W = e))
      }
      U[19] !== D
        ? ((y = D.formatMessage({ id: "librarySharing.invite.personalPlaceholder", defaultMessage: "Add emails" })),
          (U[19] = D),
          (U[20] = y))
        : (y = U[20])
      let K = y
      U[21] !== D
        ? ((x = (e) =>
            D.formatMessage(
              { id: "librarySharing.invite.removeSelection", defaultMessage: "Remove {name} from the invitation" },
              { name: e.label },
            )),
          (U[21] = D),
          (U[22] = x))
        : (x = U[22])
      let z = x
      return (
        U[23] !== K || U[24] !== d.isWorkspace
          ? ((v = d.isWorkspace ? void 0 : { people: K, peopleAndTeams: K }),
            (U[23] = K),
            (U[24] = d.isWorkspace),
            (U[25] = v))
          : (v = U[25]),
        U[26] !== n ? ((b = n?.map(A)), (U[26] = n), (U[27] = b)) : (b = U[27]),
        U[28] !== D || U[29] !== d.isWorkspace
          ? ((w = d.isWorkspace
              ? D.formatMessage({
                  id: "librarySharing.invite.searching",
                  defaultMessage: "Searching workspace members",
                })
              : D.formatMessage({
                  id: "librarySharing.invite.searchingRecipients",
                  defaultMessage: "Searching for people",
                })),
            (U[28] = D),
            (U[29] = d.isWorkspace),
            (U[30] = w))
          : (w = U[30]),
        U[31] !== d.isWorkspace
          ? ((k = d.isWorkspace
              ? (0, i.jsx)(c.A, {
                  id: "librarySharing.invite.noWorkspaceMatches",
                  defaultMessage: "No matching people or teams",
                })
              : (0, i.jsx)(c.A, {
                  id: "librarySharing.invite.noEligibleRecipient",
                  defaultMessage: "No matching recipients",
                })),
            (U[31] = d.isWorkspace),
            (U[32] = k))
          : (k = U[32]),
        U[33] !== G ||
        U[34] !== $ ||
        U[35] !== t ||
        U[36] !== z ||
        U[37] !== r ||
        U[38] !== P ||
        U[39] !== d.accountId ||
        U[40] !== d.onChange ||
        U[41] !== d.onQueryChange ||
        U[42] !== d.query ||
        U[43] !== d.selected ||
        U[44] !== W ||
        U[45] !== L ||
        U[46] !== k ||
        U[47] !== v ||
        U[48] !== b ||
        U[49] !== w
          ? ((j = (0, i.jsx)(m.B, {
              accountId: d.accountId,
              getTeamRecipient: r,
              getGroupRecipient: t,
              ariaDescribedBy: G,
              disabled: $,
              placeholder: v,
              selectedOptions: d.selected,
              getRemoveLabel: z,
              options: b,
              onChange: d.onChange,
              query: d.query,
              onQueryChange: d.onQueryChange,
              isLoading: P,
              searchFailed: L,
              loadingLabel: w,
              emptyMessage: k,
              trailingContent: W,
            })),
            (U[33] = G),
            (U[34] = $),
            (U[35] = t),
            (U[36] = z),
            (U[37] = r),
            (U[38] = P),
            (U[39] = d.accountId),
            (U[40] = d.onChange),
            (U[41] = d.onQueryChange),
            (U[42] = d.query),
            (U[43] = d.selected),
            (U[44] = W),
            (U[45] = L),
            (U[46] = k),
            (U[47] = v),
            (U[48] = b),
            (U[49] = w),
            (U[50] = j))
          : (j = U[50]),
        U[51] !== F || U[52] !== R
          ? ((O =
              null == F
                ? null
                : (0, i.jsx)("p", { id: R, className: "text-sm text-danger", role: "alert", children: F })),
            (U[51] = F),
            (U[52] = R),
            (U[53] = O))
          : (O = U[53]),
        U[54] !== d.canSearchMembers || U[55] !== d.isWorkspace
          ? ((E =
              d.isWorkspace && !d.canSearchMembers
                ? (0, i.jsx)("p", {
                    className: "text-sm text-codex-description",
                    children: (0, i.jsx)(c.A, {
                      id: "librarySharing.invite.searchRestricted",
                      defaultMessage: "Your workspace doesn't allow searching for members",
                    }),
                  })
                : null),
            (U[54] = d.canSearchMembers),
            (U[55] = d.isWorkspace),
            (U[56] = E))
          : (E = U[56]),
        U[57] !== j || U[58] !== O || U[59] !== E
          ? ((q = (0, i.jsxs)("div", { className: "flex min-w-0 flex-1 flex-col gap-2", children: [j, O, E] })),
            (U[57] = j),
            (U[58] = O),
            (U[59] = E),
            (U[60] = q))
          : (q = U[60]),
        q
      )
    }
    function A(e) {
      return {
        ...e,
        Icon: "principal" === e.recipient.recipient_type && "group" === e.recipient.principal_type ? d.oJq : void 0,
      }
    }
    function S(e) {
      return { value: e }
    }
    function M(e) {
      return (0, i.jsx)(h.u, { permission: e })
    }
    function I(e) {
      return null != e
    }
    function C(e) {
      return !e.isValid
    }
    r.d(
      t,
      {},
      {
        h: function (e) {
          let t,
            r = (0, a.c)(5)
          if (e.isWorkspace && e.canSearchMembers) {
            let t,
              a = `${e.accountId}:${e.allowGroups}`
            return (
              r[0] !== e || r[1] !== a
                ? ((t = (0, i.jsx)(x, { ...e }, a)), (r[0] = e), (r[1] = a), (r[2] = t))
                : (t = r[2]),
              t
            )
          }
          return (
            r[3] !== e
              ? ((t = e.isWorkspace ? (0, i.jsx)(j, { ...e }) : (0, i.jsx)(y, { ...e })), (r[3] = e), (r[4] = t))
              : (t = r[4]),
            t
          )
        },
      },
    )
  },
  AEhU(e, t, r) {
    var i = r("ASxG"),
      a = r("nqea")
    let n = /[\s,;]+/,
      s = i.Rpp()
    r.d(
      t,
      {},
      {
        Go: function (e, t, r) {
          return e.some(({ recipient: e, secondaryLabel: i }) =>
            "email" === e.recipient_type
              ? t.has(e.email.trim().toLowerCase())
              : r.has(`${e.principal_type ?? "user"}:${e.principal_id}`) ||
                (null != i && t.has(i.trim().toLowerCase())),
          )
        },
        Hd: function (e, t, r) {
          return {
            existingPrincipalKeys: new Set([
              (0, a.nD)(e.owner.principal),
              (0, a.nD)(e.viewer.principal),
              ...(t?.shares.flatMap((e) =>
                "principal" === e.recipient.recipient_type
                  ? [`${e.recipient.principal_type ?? "user"}:${e.recipient.principal_id}`]
                  : [],
              ) ?? []),
              ...(r?.collaborators.map(({ principal: e }) => (0, a.nD)(e)) ?? []),
            ]),
            existingEmails: new Set(
              [
                e.owner.email,
                e.viewer.email,
                ...(t?.shares.map((e) =>
                  "email" === e.recipient.recipient_type ? e.recipient.email : e.recipient_email,
                ) ?? []),
                ...(r?.collaborators.map(({ email: e }) => e) ?? []),
              ].flatMap((e) => (null == e ? [] : [e.trim().toLowerCase()])),
            ),
          }
        },
        on: function ({ query: e, selected: t, currentEmail: r, existingEmails: i }) {
          let a = [...t],
            l = new Set([...i, r ?? ""].map((e) => e.trim().toLowerCase())),
            o = new Set(t.map((e) => e.id)),
            c = !1
          for (let t of e.split(n)) {
            let e = t.trim().toLowerCase()
            if ("" === e) continue
            let r = `email:${e}`
            if (l.has(e) || o.has(r)) {
              c = !0
              continue
            }
            ;(o.add(r),
              a.push({
                id: r,
                label: e,
                recipient: { recipient_type: "email", email: e },
                isValid: s.safeParse(e).success,
              }))
          }
          return { selected: a, rejectedExisting: c }
        },
      },
    )
  },
  Te26(e, t, r) {
    var i = r("fo2r"),
      a = r("SPnB"),
      n = r("AOZO"),
      s = r("OWtl"),
      l = r("O666"),
      o = r("UR81"),
      c = r("vw1R")
    let d = (0, i.un)(s.u, ({ get: e }) => (0, o.J8)(e(a.e0))),
      u = (0, i.un)(s.u, ({ get: e }) => {
        let t = e(a.e0)
        return null != t && e(l.H$, { layer: "3331449613", parameter: "enabled", disableExposureLog: (0, c.o)(t) })
      }),
      p = (0, i.un)(
        s.u,
        ({ get: e }) =>
          null != e(a.e0) && e(l.H$, { layer: "3331449613", parameter: "enabled", disableExposureLog: !0 }),
      ),
      m = (0, i.un)(s.u, ({ get: e }) => {
        let t = e(a.e0)
        return (
          null != t && e(l.H$, { layer: "3331449613", parameter: "show_read_only", disableExposureLog: (0, c.o)(t) })
        )
      }),
      h = (0, i.un)(s.u, ({ get: e }) => {
        let t = e(a.e0)
        return (
          null != t &&
          e(u) &&
          e(l.H$, { layer: "3331449613", parameter: "simple_dot_onboarding", disableExposureLog: (0, c.o)(t) })
        )
      }),
      g = (0, i.un)(
        s.u,
        ({ get: e }) =>
          "v2" === e(n.QP) && e(l.H$, { layer: n.rb, parameter: "show_read_only", disableExposureLog: !0 }),
      )
    r.d(
      t,
      {},
      {
        Gb: u,
        Kv: m,
        LK: function (e, t, r, i) {
          return (
            (!!r ||
              ((!t || !!i) &&
                !!e
                  .getLayer(t ? n.rb : "3331449613", { disableExposureLog: !0 })
                  .get("enable_use_case_welcome_exp", !1))) &&
            e.getExperiment("2319799421").get("enabled", !1)
          )
        },
        PN: d,
        Pb: g,
        zD: p,
        zb: h,
      },
    )
  },
  AOZO(e, t, r) {
    var i = r("fo2r"),
      a = r("OWtl"),
      n = r("jBHQ")
    let s = "1920322672",
      l = "1143478332"
    function o(e) {
      return e("2668285766") ? "v2" : e("4240942259") ? "followup" : null
    }
    let c = (0, i.un)(a.u, ({ get: e }) => o((t) => e(n.P, t)))
    r.d(
      t,
      {},
      {
        QP: c,
        lJ: l,
        pH: function (e) {
          let t = o((t) => e.getFeatureGate(t, { disableExposureLog: !0 }).value)
          return null == t ? null : e.getLayer("v2" === t ? s : l, { disableExposureLog: !0 })
        },
        rb: s,
      },
    )
  },
  btiy(e, t, r) {
    var i = r("fo2r"),
      a = r("SPnB"),
      n = r("svjy"),
      s = r("imTH"),
      l = r("uQ1J"),
      o = r("OWtl")
    let c = (0, i.i1)(o.u, ({ workspaceId: e, query: t }, { get: r }) => {
      let i = t.trim().replace(/^@/u, "").toLocaleLowerCase()
      if (!i || null == e || e !== r(a.chatGptAuthenticatedAccountId$)) return []
      let o = r(n.g)
      return r(s.e).flatMap((e) => {
        let t = e.service_account_account_user_id
        if (null == t) return []
        let { title: r, icon: a } = (0, l.k)(e, o, "size-5")
        return r.toLocaleLowerCase().includes(i)
          ? [
              {
                id: `user:${t}`,
                accountUserId: t,
                label: r,
                avatar: a,
                secondaryLabel: o.formatMessage(
                  {
                    id: "sharing.dotLabel",
                    defaultMessage: "{dot}",
                    description:
                      "Label below an agent's name in a team member list or sharing dialog. {dot} is the untranslated product term Dot.",
                  },
                  { dot: "Dot" },
                ),
              },
            ]
          : []
      })
    })
    r.d(t, {}, { $: c })
  },
  B7Bt(e, t, r) {
    var i = r("fo2r"),
      a = r("meUz"),
      n = r("SPnB"),
      s = r("Kwur"),
      l = r("rpnz"),
      o = r("e1xH"),
      c = r("hlkZ"),
      d = r("OWtl"),
      u = r("rvFo")
    let p = (0, i.vU)(d.u, (e, { get: t, scope: r }) => {
      let i = t(c.DO),
        d = t(n.chatGptAuthenticatedUserId$),
        p = null != e.memberPreviewUpdatedAt
      return {
        enabled: t(o.pagesEnabled$) && ("page" !== e.kind || !(0, l.sD)(e.id)) && null != i && null != d,
        queryKey: [
          "space",
          "library-shares",
          d,
          i,
          { type: e.kind, id: e.id, readOnly: !0, memberPreviewUpdatedAt: e.memberPreviewUpdatedAt },
        ],
        gcTime: p ? u.D.THIRTY_SECONDS : 0,
        staleTime: p ? "static" : 0,
        retry: !1,
        queryFn: async ({ signal: t }) => {
          if (("page" === e.kind && (0, c.Ut)(e.id), null == i || null == d || !r.get(o.pagesEnabled$)))
            throw Error("pages_disabled")
          let n = (0, c.hI)(r, i, d),
            l = AbortSignal.any([t, n.signal])
          try {
            let t,
              r,
              i = new Map(),
              n = new Set(),
              o = 20
            for (; o > 0;) {
              l.throwIfAborted()
              let c = { read_only: !0, cursor: t, limit: 100, include_inherited_access: (!p && null == t) || void 0 },
                d = await (0, a._qC)(
                  "page" === e.kind
                    ? s.Request.safeGet("/pages/{page_id}/shares", {
                        parameters: { path: { page_id: e.id }, query: c },
                        signal: l,
                      })
                    : s.Request.safeGet("/spaces/v2/{space_id}/shares", {
                        parameters: { path: { space_id: e.id }, query: c },
                        signal: l,
                      }),
                  l,
                )
              ;(l.throwIfAborted(), (r = r ?? d))
              let u = i.size
              for (let e of d.shares) i.set(e.share_id, e)
              if (null == d.next_cursor)
                return {
                  ...d,
                  shares: [...i.values()],
                  inherited_access: r.inherited_access,
                  inherited_workspace_link_access: r.inherited_workspace_link_access,
                }
              if (n.has(d.next_cursor)) throw Error("space_sharing_cursor_repeated")
              ;((t = d.next_cursor), n.add(t), (o = p && i.size > u ? 20 : o - 1))
            }
            throw Error("space_sharing_pagination_limit_exceeded")
          } finally {
            n.stop()
          }
        },
      }
    })
    r.d(t, {}, { X: p })
  },
  KbJc(e, t, r) {
    r.d(t, { RequestShareForm: () => T })
    var i = r("alUj"),
      a = r("niyd"),
      n = r("Qj3r"),
      s = r("wBBm"),
      l = r("fo2r"),
      o = r("meUz"),
      c = r("AApV"),
      d = r("Uokk"),
      u = r("eKNk"),
      p = r("SPnB"),
      m = r("OFP1"),
      h = r("Kwur"),
      g = r("OAko"),
      f = r("LhhH"),
      _ = r("TjgH"),
      y = r("MM0V"),
      x = r("mUDD"),
      v = r("SGsN"),
      b = r("z0yV"),
      w = r("EqWS"),
      k = r("hlkZ"),
      j = r("OWtl"),
      A = r("wuZu"),
      S = r("IZAr"),
      M = r("jnsB"),
      I = r("glqn"),
      C = r("CFGX"),
      O = r("LKbA"),
      E = r("rvFo"),
      q = r("eShZ"),
      U = r("fkqc"),
      N = r("cfLx"),
      L = r("LxX1"),
      P = r("FwqS")
    function D(e) {
      let t,
        r,
        n,
        s,
        o,
        c,
        u,
        p,
        m,
        h,
        g = (0, a.c)(37),
        {
          target: f,
          pageId: _,
          requestFor: y,
          onClose: x,
          onRequestClose: v,
          onSubmit: b,
          isPending: w,
          isQueued: j,
          linkButton: A,
          children: S,
        } = e,
        M = void 0 !== w && w,
        I = void 0 !== j && j,
        C = (0, l._U)(k.m4, "self" === y ? _ : null)
      g[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, i.jsx)(d.A, { id: "codex.pages.requestShare.send", defaultMessage: "Send request" })), (g[0] = t))
        : (t = g[0])
      let O = t
      if ("self" === y) {
        let e
        ;(g[1] !== M || g[2] !== I
          ? ((e =
              I || M
                ? (0, i.jsx)(d.A, { id: "codex.pages.requestAccess.sending", defaultMessage: "Sending\u2026" })
                : (0, i.jsx)(d.A, { id: "codex.pages.requestAccess.send", defaultMessage: "Send" })),
            (g[1] = M),
            (g[2] = I),
            (g[3] = e))
          : (e = g[3]),
          (O = e))
      }
      ;(g[4] !== y || g[5] !== f.id || g[6] !== f.kind
        ? ((r =
            "self" === y
              ? (0, i.jsx)(d.A, { id: "codex.pages.requestAccess.title", defaultMessage: "Request access" })
              : (0, i.jsx)(L.r, { kind: f.kind, id: f.id, action: "ask" })),
          (g[4] = y),
          (g[5] = f.id),
          (g[6] = f.kind),
          (g[7] = r))
        : (r = g[7]),
        g[8] !== C?.document_type || g[9] !== _ || g[10] !== y || g[11] !== f.kind
          ? ((n =
              "self" === y
                ? (0, i.jsx)(d.A, {
                    id: "codex.pages.requestAccess.descriptionByKind.byDocumentType",
                    defaultMessage:
                      "{kind, select, space {Your request will be sent to the space owner} other {{documentType, select, granola_presentation {Your request will be sent to the slide owner} granola_workbook {Your request will be sent to the sheet owner} other {Your request will be sent to the page owner}}}}",
                    values: { documentType: C?.document_type ?? "page", kind: f.kind },
                  })
                : (0, i.jsx)(N.Z, { kind: f.kind, pageId: _ })),
            (g[8] = C?.document_type),
            (g[9] = _),
            (g[10] = y),
            (g[11] = f.kind),
            (g[12] = n))
          : (n = g[12]),
        g[13] !== b ? ((s = () => b?.()), (g[13] = b), (g[14] = s)) : (s = g[14]),
        g[15] !== A
          ? ((o = (0, i.jsx)("div", { className: "me-auto", children: A })), (g[15] = A), (g[16] = o))
          : (o = g[16]),
        g[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, i.jsx)(d.A, { id: "shareDialog.primaryAction.cancel", defaultMessage: "Cancel" })), (g[17] = c))
          : (c = g[17]),
        g[18] !== M || g[19] !== x
          ? ((u = (0, i.jsx)(U.$, {
              color: "secondary",
              variant: "outline",
              size: "xl",
              type: "button",
              disabled: M,
              onClick: x,
              children: c,
            })),
            (g[18] = M),
            (g[19] = x),
            (g[20] = u))
          : (u = g[20]))
      let E = null == b || M || I,
        q = M && "self" !== y
      return (
        g[21] !== O || g[22] !== E || g[23] !== q
          ? ((p = (0, i.jsx)(U.$, {
              color: "primary",
              disabledTone: "dimmed",
              size: "xl",
              type: "submit",
              disabled: E,
              loading: q,
              children: O,
            })),
            (g[21] = O),
            (g[22] = E),
            (g[23] = q),
            (g[24] = p))
          : (p = g[24]),
        g[25] !== p || g[26] !== o || g[27] !== u
          ? ((m = (0, i.jsxs)(i.Fragment, { children: [o, u, p] })), (g[25] = p), (g[26] = o), (g[27] = u), (g[28] = m))
          : (m = g[28]),
        g[29] !== S || g[30] !== M || g[31] !== v || g[32] !== m || g[33] !== r || g[34] !== n || g[35] !== s
          ? ((h = (0, i.jsx)(P.$t, {
              title: r,
              subtitle: n,
              isDismissalDisabled: M,
              onRequestClose: v,
              onSubmit: s,
              footer: m,
              children: S,
            })),
            (g[29] = S),
            (g[30] = M),
            (g[31] = v),
            (g[32] = m),
            (g[33] = r),
            (g[34] = n),
            (g[35] = s),
            (g[36] = h))
          : (h = g[36]),
        h
      )
    }
    var R = r("Zgpy")
    function T(e) {
      let t,
        r = (0, a.c)(3),
        n = (0, l.Ul)(k.DO),
        s = (0, l.Ul)(p.chatGptAuthenticatedUserId$),
        o = `${n}:${s}:${e.target.kind}:${e.target.id}:${e.pageId}:${e.requestFor}`
      return (
        r[0] !== e || r[1] !== o ? ((t = (0, i.jsx)($, { ...e }, o)), (r[0] = e), (r[1] = o), (r[2] = t)) : (t = r[2]),
        t
      )
    }
    function $(e) {
      let t,
        r,
        U,
        N,
        L,
        P,
        T,
        $,
        er,
        ei,
        ea,
        en,
        es,
        el,
        eo,
        ec,
        ed,
        eu,
        ep,
        em,
        eh,
        eg,
        ef,
        e_,
        ey,
        ex = (0, a.c)(89),
        {
          target: ev,
          pageId: eb,
          requestFor: ew,
          rosterLoaded: ek,
          copyLinkSpaceId: ej,
          copyLinkPageId: eA,
          others: eS,
          onClose: eM,
        } = e,
        eI = void 0 === eA ? eb : eA,
        eC = (0, l.gh)(j.u),
        eO = (0, l.Ul)(k.DO),
        eE = (0, l.Ul)(p.chatGptAuthenticatedUserId$),
        eq = (0, l.Ul)(R.dt),
        { data: eU, isError: eN, refetch: eL } = (0, g.oV)(),
        eP = eU?.accounts?.find((e) => e.id === eO),
        eD = eq && "others" === ew && eP?.structure === "workspace"
      ex[0] !== eD ? ((t = { enabled: eD }), (ex[0] = eD), (ex[1] = t)) : (t = ex[1])
      let { data: eR, isError: eT, refetch: e$ } = (0, l._U)(m.Jk, eO ?? "", t),
        eF = null == eP ? void 0 : (0, C.V)(eP, eR, eT),
        eG = eq && !eN && null != eO && null != eE && ("self" === ew ? (0, R.BI)(eP) : eP?.structure === "workspace"),
        eW = eG && "others" === ew && null != eS && null != eR && !eT && eF?.canSearchMembers === !0
      ex[2] === Symbol.for("react.memo_cache_sentinel") ? ((r = new AbortController()), (ex[2] = r)) : (r = ex[2])
      let eK = (0, c.useRef)(r)
      ;(ex[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((U = () => {
            let e = new AbortController()
            return ((eK.current = e), () => e.abort())
          }),
          (N = []),
          (ex[3] = U),
          (ex[4] = N))
        : ((U = ex[3]), (N = ex[4])),
        (0, c.useLayoutEffect)(U, N))
      let [ez, eV] = (0, c.useState)("viewer"),
        eQ = (0, l._U)(k.m4, "page" === ev.kind || "self" === ew ? eb : null),
        eH = eQ?.access,
        eB = "page" === ev.kind && eQ?.site_project_id != null,
        eX = eB && "commenter" === ez ? "viewer" : ez,
        eY = []
      eH?.can_read &&
        !1 === eH.can_write &&
        !1 === eH.can_share &&
        (eB || !1 !== eH.can_comment || eY.push("commenter"), eY.push("editor"))
      let [eZ, eJ] = (0, c.useState)("self" === ew ? "editor" : void 0),
        [e0, e1] = (0, c.useState)(),
        [e2, e3] = (0, c.useState)(!1),
        e4 = (0, c.useRef)(null)
      ex[5] === Symbol.for("react.memo_cache_sentinel") ? ((L = []), (ex[5] = L)) : (L = ex[5])
      let [e5, e6] = (0, c.useState)(L),
        [e7, e8] = (0, c.useState)("")
      ex[6] !== eO || ex[7] !== ev.id || ex[8] !== ev.kind || ex[9] !== eE
        ? ((P = ["space", "submitted-access", eE, eO, ev.kind, ev.id]),
          (ex[6] = eO),
          (ex[7] = ev.id),
          (ex[8] = ev.kind),
          (ex[9] = eE),
          (ex[10] = P))
        : (P = ex[10])
      let e9 = P
      ex[11] !== e9 || ex[12] !== eC
        ? ((T = () => (eC.queryClient.getQueryData(e9) ?? []).filter(Z)), (ex[11] = e9), (ex[12] = eC), (ex[13] = T))
        : (T = ex[13])
      let { data: te } = (0, n.I)({
        queryKey: e9,
        enabled: eG,
        networkMode: "always",
        staleTime: 0,
        gcTime: E.D.ONE_MINUTE,
        refetchOnMount: "always",
        queryFn: T,
        refetchInterval: Y,
      })
      ex[14] !== te ? (($ = void 0 === te ? [] : te), (ex[14] = te), (ex[15] = $)) : ($ = ex[15])
      let tt = $
      ex[16] !== eO || ex[17] !== ev.id || ex[18] !== ev.kind || ex[19] !== eE
        ? ((er = ["space", "requested-access", eE, eO, ev.kind, ev.id]),
          (ex[16] = eO),
          (ex[17] = ev.id),
          (ex[18] = ev.kind),
          (ex[19] = eE),
          (ex[20] = er))
        : (er = ex[20])
      let tr = er
      ex[21] !== eO || ex[22] !== ew || ex[23] !== eC || ex[24] !== eE
        ? ((ei = function () {
            let e = eC.queryClient.getQueryState(["accounts", "check"]),
              t = e?.data?.accounts?.find((e) => e.id === eO)
            return (
              e?.status === "success" &&
              null != eO &&
              null != eE &&
              eC.get(k.DO) === eO &&
              eC.get(p.chatGptAuthenticatedUserId$) === eE &&
              eC.get(R.dt) &&
              ("self" === ew ? (0, R.BI)(t) : t?.structure === "workspace")
            )
          }),
          (ex[21] = eO),
          (ex[22] = ew),
          (ex[23] = eC),
          (ex[24] = eE),
          (ex[25] = ei))
        : (ei = ex[25])
      let ti = ei
      ex[26] !== eO ||
      ex[27] !== ti ||
      ex[28] !== eb ||
      ex[29] !== e9 ||
      ex[30] !== eC ||
      ex[31] !== ev ||
      ex[32] !== eE
        ? ((ea = async (e) => {
            let { signal: t } = e
            if (null == eO || null == eE || !ti()) throw Error("pages_disabled")
            let r = (0, k.hI)(eC, eO, eE),
              i = AbortSignal.any([t, eK.current.signal, r.signal])
            return (async function (e, t) {
              let r,
                i = [],
                a = new Set()
              for (let n = 0; n < 20; n += 1) {
                t.throwIfAborted()
                let n = await (0, o._qC)(
                  "page" === e.kind
                    ? h.Request.safeGet("/pages/{page_id}/access-requests/requested", {
                        parameters: { path: { page_id: e.id }, query: { cursor: r, limit: 100 } },
                        signal: t,
                      })
                    : h.Request.safeGet("/spaces/v2/{space_id}/access-requests/requested", {
                        parameters: { path: { space_id: e.id }, query: { cursor: r, limit: 100 } },
                        signal: t,
                      }),
                  t,
                )
                if ((t.throwIfAborted(), i.push(...n.requests), null == n.next_cursor)) return { ...n, requests: i }
                if (a.has(n.next_cursor)) throw Error("access_request_cursor_repeated")
                ;((r = n.next_cursor), a.add(r))
              }
              throw Error("access_request_pagination_limit_exceeded")
            })(ev, i)
              .then(async (e) => {
                i.throwIfAborted()
                let t = eC.get(k.m4, eb)?.access,
                  r = "viewer"
                if (
                  (t?.can_write ? (r = "editor") : t?.can_comment && (r = "commenter"),
                  null != e.current_role && null != t && e.current_role !== r)
                ) {
                  let [e] = await (0, o._qC)(
                    Promise.allSettled([
                      eC.get(k.QE, eb).refetch({ throwOnError: !0 }),
                      "space" === ev.kind ? eC.get(b.s, ev.id).refetch({ throwOnError: !0 }) : void 0,
                    ]),
                    i,
                  )
                  if ((i.throwIfAborted(), "fulfilled" === e.status && null != e.value.data)) {
                    let t = e.value.data.metadata
                    ;(0, w.oC)(eC, eO, (e) => (e.page_id === eb ? { ...e, access: t.access } : e), void 0)
                  }
                }
                let a = new Set(e.requests.flatMap(X))
                return (
                  eC.queryClient.setQueryData(e9, (e) =>
                    e?.flatMap((e) => {
                      let t = e.recipients?.filter((t) => !a.has(et(e, t)))
                      return t?.length ? [{ ...e, recipients: t }] : []
                    }),
                  ),
                  e
                )
              })
              .catch((e) => {
                throw (
                  !i.aborted &&
                    e instanceof q.FetchError &&
                    [401, 403, 404, 410].includes(e.status) &&
                    eC.queryClient.setQueryData(e9, []),
                  e
                )
              })
              .finally(r.stop)
          }),
          (ex[26] = eO),
          (ex[27] = ti),
          (ex[28] = eb),
          (ex[29] = e9),
          (ex[30] = eC),
          (ex[31] = ev),
          (ex[32] = eE),
          (ex[33] = ea))
        : (ea = ex[33])
      let {
          data: ta,
          isFetching: tn,
          isError: ts,
          isFetchedAfterMount: tl,
          refetch: to,
        } = (0, n.I)({
          queryKey: tr,
          enabled: eG,
          staleTime: 0,
          gcTime: 0,
          retry: !1,
          refetchOnMount: "always",
          refetchOnWindowFocus: "always",
          queryFn: ea,
        }),
        tc = eG && tl && !ts ? ta : void 0,
        td = tc?.requestable_roles?.filter(B)
      ex[34] !== tc?.requests ? ((en = tc?.requests ?? []), (ex[34] = tc?.requests), (ex[35] = en)) : (en = ex[35])
      let tu = [...en, ...tt],
        tp = null != eZ && null != tc ? J(tc, tu, eZ) : void 0,
        tm =
          ("pending" === e0 ? tp?.status : e0) ??
          (null != eZ && null != td && td.length > 0 && !td.includes(eZ) ? "unavailable" : void 0),
        th = null != eZ && null != tc && tp?.blocker == null,
        tg = new Set(
          tu
            .filter((e) => (e.requested_role ?? "viewer") === eX)
            .flatMap(H)
            .map(Q),
        ),
        tf = Math.max(0, 100 - tg.size - (eZ === eX && th ? 1 : 0))
      ex[36] !== tc
        ? ((es = (null == tc ? [] : [tc.owner, tc.requester]).map(V)), (ex[36] = tc), (ex[37] = es))
        : (es = ex[37])
      let t_ = new Set([...tg, ...es]),
        ty = e5.flatMap((e) => {
          let { recipient: t } = e
          return "principal" !== t.recipient_type ||
            ("user" !== t.principal_type && "group" !== t.principal_type) ||
            t_.has(`${t.principal_type}:${t.principal_id}`)
            ? []
            : [{ principal_type: t.principal_type, principal_id: t.principal_id }]
        }),
        tx = async function (e, t) {
          let r, i
          if (null != e) {
            if ((null == eP && (await (0, o._qC)(eL({ cancelRefetch: !1 }), t)), t.aborted || !ti())) return !1
            let a = eC.queryClient.getQueryCache().find({ queryKey: tr, exact: !0 })
            if (null == a || "error" === a.state.status) return !1
            let n = a.state.data
            if (null == tc || "idle" !== a.state.fetchStatus) {
              let e
              ;(null != a.promise && (eG || "idle" !== a.state.fetchStatus)) || to({ cancelRefetch: !1 })
              do {
                if (null == (e = a.promise) || t.aborted) return !1
                n = await (0, o._qC)(e, t).catch(z)
              } while (a.promise !== e)
            }
            if (null == n || t.aborted || !ti()) return !1
            let s = eC.queryClient.getQueryData(e9) ?? [],
              { blocker: l } = J(n, [...n.requests, ...s], e)
            if (null != l) return (e1(l), !1)
            ;((i = n.requester), (e4.current = "submitting"), e3(!1), (r = { role: e }))
          } else {
            if (!eW || !ti() || null == tc || 0 === e5.length || e5.length !== ty.length || ty.length > tf)
              throw Error("access_request_not_permitted")
            r = { recipients: ty, role: eX }
          }
          let a = await (async function (e, t, r, i) {
            i.throwIfAborted()
            let a = "recipients" in r,
              n = (0, u.l)(
                e,
                "access_request_command",
                {
                  resource_kind: t.kind,
                  decision: a ? "request_others" : "request_self",
                  completion_mode: "submitted",
                },
                i,
              )
            try {
              let e
              e = a
                ? "page" === t.kind
                  ? h.Request.safePost("/pages/{page_id}/access-requests/for-others", {
                      parameters: { path: { page_id: t.id } },
                      requestBody: r,
                      signal: i,
                    })
                  : h.Request.safePost("/spaces/v2/{space_id}/access-requests/for-others", {
                      parameters: { path: { space_id: t.id } },
                      requestBody: r,
                      signal: i,
                    })
                : "page" === t.kind
                  ? h.Request.safePost("/pages/{page_id}/access-requests/for-self", {
                      parameters: { path: { page_id: t.id } },
                      requestBody: r,
                      signal: i,
                    })
                  : h.Request.safePost("/spaces/v2/{space_id}/access-requests/for-self", {
                      parameters: { path: { space_id: t.id } },
                      requestBody: r,
                      signal: i,
                    })
              let s = await (0, o._qC)(e, i)
              return (i.throwIfAborted(), n("success"), s)
            } finally {
              n(i.aborted ? "canceled" : "failure")
            }
          })(eC, ev, r, t)
          if (
            (t.throwIfAborted(), eC.get(k.DO) !== eO || eC.get(p.chatGptAuthenticatedUserId$) !== eE || !eC.get(R.dt))
          )
            throw Error("pages_disabled")
          null != e ? eJ(void 0) : (e6([]), e8(""))
          let n = Date.now() + E.D.ONE_MINUTE
          eC.queryClient.setQueryData(e9, (e) => [...(void 0 === e ? [] : e), { ...a, expiresAt: n }])
          let s = (0, u.l)(
            eC,
            "access_request_refresh",
            { resource_kind: ev.kind, decision: "request", completion_mode: "submitted" },
            eK.current.signal,
          )
          to().then(
            (e) => s(e.isError ? "failure" : "success"),
            () => s("failure"),
          )
          let l = a.recipients?.find((e) => {
            let { principal: t } = e
            return null != i && t.principal_type === i.principal_type && t.principal_id === i.principal_id
          })
          return null == l || "pending" === l.status || (e1(l.status), !1)
        }
      ;(ex[38] !== eO || ex[39] !== eC || ex[40] !== tx || ex[41] !== eE
        ? ((el = async (e) => {
            if (null == eO || null == eE) throw Error("access_request_not_permitted")
            let t = (0, k.hI)(eC, eO, eE),
              r = AbortSignal.any([eK.current.signal, t.signal, ...(null == e ? [] : [e.signal])])
            return tx(e?.role, r)
              .catch((e) => {
                if (r.aborted) return !1
                throw e
              })
              .finally(t.stop)
          }),
          (ex[38] = eO),
          (ex[39] = eC),
          (ex[40] = tx),
          (ex[41] = eE),
          (ex[42] = el))
        : (el = ex[42]),
        ex[43] === Symbol.for("react.memo_cache_sentinel")
          ? ((eo = (e, t, r) => {
              null != r && ((e4.current = null), e3(!1))
            }),
            (ex[43] = eo))
          : (eo = ex[43]),
        ex[44] !== eO || ex[45] !== ew || ex[46] !== eC || ex[47] !== eE
          ? ((ec = (e) => {
              e &&
                !eK.current.signal.aborted &&
                eC.get(k.DO) === eO &&
                eC.get(p.chatGptAuthenticatedUserId$) === eE &&
                eC.get(R.dt) &&
                eC
                  .get(v.Id)
                  .success(
                    "self" === ew
                      ? (0, i.jsx)(d.A, { id: "codex.pages.requestAccess.pending", defaultMessage: "Request pending" })
                      : (0, i.jsx)(d.A, { id: "codex.pages.requestShare.sent", defaultMessage: "Request submitted" }),
                  )
            }),
            (ex[44] = eO),
            (ex[45] = ew),
            (ex[46] = eC),
            (ex[47] = eE),
            (ex[48] = ec))
          : (ec = ex[48]),
        ex[49] !== el || ex[50] !== ec
          ? ((ed = { retry: !1, networkMode: "always", mutationFn: el, onSettled: eo, onSuccess: ec }),
            (ex[49] = el),
            (ex[50] = ec),
            (ex[51] = ed))
          : (ed = ex[51]))
      let { mutate: tv, isPending: tb, isError: tw } = (0, s.n)(ed),
        tk = !eG || null == tc || tn || tb,
        tj =
          !tk &&
          (null != eZ || e5.length > 0) &&
          (null == eZ || th) &&
          (0 === e5.length || (eW && e5.length <= tf && ty.length === e5.length)),
        tA = !ts && !eN && (tn || null == eP),
        tS = "self" === ew && null != eZ && !tb && (null != tc ? th : eq && tA && eY.includes(eZ))
      ex[52] === Symbol.for("react.memo_cache_sentinel")
        ? ((eu = function () {
            return "submitting" === e4.current ? "deny" : (e4.current?.abort(), "allow")
          }),
          (ex[52] = eu))
        : (eu = ex[52])
      let tM = eu
      if ("self" === ew) {
        if (tS && null != eZ) {
          let e
          ;(ex[53] !== tv || ex[54] !== eZ
            ? ((e = () => {
                if (null != e4.current) return
                let e = new AbortController()
                ;((e4.current = e),
                  e1(void 0),
                  e3(!0),
                  tv({ role: eZ, signal: AbortSignal.any([e.signal, eK.current.signal]) }))
              }),
              (ex[53] = tv),
              (ex[54] = eZ),
              (ex[55] = e))
            : (e = ex[55]),
            (ep = e))
        }
      } else if (tj) {
        let e
        ;(ex[56] !== tv ? ((e = () => tv(void 0)), (ex[56] = tv), (ex[57] = e)) : (e = ex[57]), (ep = e))
      }
      let tI = new Map()
      for (let e of tu)
        for (let t of e.recipients ?? []) {
          let r = et(e, t)
          ;(tI.get(r)?.recipient.status !== "pending" && tI.has(r)) || tI.set(r, { request: e, recipient: t })
        }
      let tC = [...tI].filter(K)
      ex[58] !== eM || ex[59] !== tM
        ? ((em = () => {
            "allow" === tM() && eM()
          }),
          (ex[58] = eM),
          (ex[59] = tM),
          (ex[60] = em))
        : (em = ex[60])
      let tO = tb && !e2
      ex[61] !== eI || ex[62] !== ej || ex[63] !== tb || ex[64] !== eS
        ? ((eh = null != eS && (0, i.jsx)(eS.LinkButton, { pageId: eI, spaceId: ej, disabled: tb })),
          (ex[61] = eI),
          (ex[62] = ej),
          (ex[63] = tb),
          (ex[64] = eS),
          (ex[65] = eh))
        : (eh = ex[65])
      let tE =
        "self" === ew &&
        (null == tc ? tA : null != td && null != tc.current_role) &&
        (0, i.jsx)(i.Fragment, {
          children:
            td?.length === 0 && tc?.current_role != null
              ? (0, i.jsx)(O.u, { permission: tc.current_role })
              : (0, i.jsx)(I.e, {
                  variant: "field",
                  value: eZ ?? "editor",
                  disabled: tb || e2 || 0 === (td ?? eY).length,
                  options: (td ?? eY).map((e) => {
                    let t = null == tc ? void 0 : J(tc, tu, e)
                    return {
                      value: e,
                      disabled: t?.blocker != null,
                      tooltipText: t?.full ? (0, i.jsx)(ee, { notice: "full" }) : void 0,
                    }
                  }),
                  renderLabel: W,
                  onChange: (e) => {
                    ;(e1(void 0), eJ(e))
                  },
                }),
        })
      ex[66] !== tm
        ? ((eg =
            null != tm &&
            (0, i.jsx)(y.l, { type: "warning", role: "status", content: (0, i.jsx)(ee, { notice: tm }) })),
          (ex[66] = tm),
          (ex[67] = eg))
        : (eg = ex[67])
      let tq =
        null == tc || null == eO
          ? ("self" !== ew || !tA) &&
            (0, i.jsx)(M.DN, {
              isLoading: tA,
              onRetry: () => {
                ;(eL(), e$(), eG && to())
              },
            })
          : (0, i.jsxs)(i.Fragment, {
              children: [
                "others" === ew &&
                  (0, i.jsx)(y.l, {
                    variant: "privacyNotice",
                    title: (0, i.jsx)(d.A, {
                      id: "codex.pages.requestShare.approvalRequired",
                      defaultMessage: "Owner must approve access first",
                    }),
                    content: (0, i.jsx)(d.A, {
                      id: "codex.pages.requestShare.accessManagedDescription",
                      defaultMessage: "You can\u2019t manage access",
                    }),
                  }),
                eW &&
                  (0, i.jsxs)(i.Fragment, {
                    children: [
                      (0, i.jsx)(eS.RecipientPicker, {
                        accountId: eO,
                        currentPrincipalId: tc.requester.principal_id,
                        currentEmail: void 0,
                        isWorkspace: !0,
                        canSearchMembers: eF?.canSearchMembers === !0,
                        allowGroups: eF?.allowGroups === !0,
                        disabled: tk,
                        existingPrincipalKeys: t_,
                        existingEmails: new Set(),
                        query: e7,
                        onQueryChange: e8,
                        selected: e5,
                        onChange: (e) => {
                          ;(e6(e), "commenter" === eX && e.some(G) && eV("viewer"))
                        },
                        role: eX,
                        allowedRoles: eB || e5.some(F) ? ["viewer", "editor"] : ["viewer", "commenter", "editor"],
                        onRoleChange: eV,
                      }),
                      (0 === tf || e5.length > tf) &&
                        (0, i.jsx)(y.l, {
                          type: "warning",
                          role: "status",
                          content: (0, i.jsx)(d.A, {
                            id: "codex.pages.requestShare.capacity",
                            defaultMessage:
                              "You can request each role for up to 100 people or groups; {remaining, plural, =0 {you\u2019ve reached this role\u2019s limit} one {select at most # more recipient} other {select at most # more recipients}}",
                            values: { remaining: tf },
                          }),
                        }),
                    ],
                  }),
                "others" === ew && (eT || null == eR) && (0, i.jsx)(M.DN, { isLoading: !eT, onRetry: () => void e$() }),
                tw &&
                  (0, i.jsx)(y.l, {
                    type: "error",
                    role: "alert",
                    content: (0, i.jsx)(d.A, {
                      id: "codex.pages.requestShare.failed",
                      defaultMessage: "Couldn\u2019t send the access request. Try again",
                    }),
                  }),
              ],
            })
      ex[68] !== tE || ex[69] !== eg || ex[70] !== tq
        ? ((ef = (0, i.jsxs)(x.OO, { className: "gap-4", children: [tE, eg, tq] })),
          (ex[68] = tE),
          (ex[69] = eg),
          (ex[70] = tq),
          (ex[71] = ef))
        : (ef = ex[71])
      let tU =
        null != eS && (0, i.jsx)(eS.Access, { rosterLoaded: ek, target: ev, workspaceName: eP?.name?.trim() || void 0 })
      return (
        ex[72] !== tc || ex[73] !== tC
          ? ((e_ =
              null != tc &&
              tC.length > 0 &&
              (0, i.jsx)(S.p, {
                title: (0, i.jsx)(d.A, {
                  id: "codex.pages.requestShare.requestsHeading",
                  defaultMessage: "Your requests",
                }),
                children: tC.map((e) => {
                  let [t, r] = e,
                    { request: a, recipient: n } = r
                  return (0, i.jsx)(
                    A.h,
                    {
                      avatar: (0, i.jsx)("span", {
                        className: "opacity-50",
                        children: (0, i.jsx)(f.e, {
                          alt: "",
                          colorKey: n.principal.principal_id,
                          name: n.name ?? n.email ?? "",
                          size: "group",
                          src: null,
                        }),
                      }),
                      label: (0, i.jsx)("span", {
                        className: "opacity-50",
                        children:
                          n.principal.principal_id === tc.requester.principal_id &&
                          n.principal.principal_type === tc.requester.principal_type
                            ? (0, i.jsx)(d.A, { id: "codex.pages.requestShare.you", defaultMessage: "You" })
                            : (n.name ??
                              n.email ??
                              (0, i.jsx)(d.A, {
                                id: "codex.pages.requestShare.person",
                                defaultMessage: "Requested person",
                              })),
                      }),
                      secondaryLabel:
                        null == n.email ? void 0 : (0, i.jsx)("span", { className: "opacity-50", children: n.email }),
                      trailingContent: (0, i.jsxs)("div", {
                        className: "flex shrink-0 items-center gap-3",
                        children: [
                          (0, i.jsx)(_.E, {
                            className: "whitespace-nowrap",
                            children: (0, i.jsx)(d.A, {
                              id: "shareDialog.pendingApproval",
                              defaultMessage: "Pending approval",
                            }),
                          }),
                          (0, i.jsx)("span", {
                            className: "text-sm text-tertiary",
                            children: (0, i.jsx)(O.u, { permission: a.requested_role ?? "viewer" }),
                          }),
                        ],
                      }),
                    },
                    t,
                  )
                }),
              })),
            (ex[72] = tc),
            (ex[73] = tC),
            (ex[74] = e_))
          : (e_ = ex[74]),
        ex[75] !== D ||
        ex[76] !== e2 ||
        ex[77] !== ep ||
        ex[78] !== eb ||
        ex[79] !== tM ||
        ex[80] !== ew ||
        ex[81] !== em ||
        ex[82] !== tO ||
        ex[83] !== eh ||
        ex[84] !== ef ||
        ex[85] !== tU ||
        ex[86] !== e_ ||
        ex[87] !== ev
          ? ((ey = (0, i.jsxs)(D, {
              target: ev,
              pageId: eb,
              requestFor: ew,
              onClose: em,
              onRequestClose: tM,
              onSubmit: ep,
              isQueued: e2,
              isPending: tO,
              linkButton: eh,
              children: [ef, tU, e_],
            })),
            (ex[75] = D),
            (ex[76] = e2),
            (ex[77] = ep),
            (ex[78] = eb),
            (ex[79] = tM),
            (ex[80] = ew),
            (ex[81] = em),
            (ex[82] = tO),
            (ex[83] = eh),
            (ex[84] = ef),
            (ex[85] = tU),
            (ex[86] = e_),
            (ex[87] = ev),
            (ex[88] = ey))
          : (ey = ex[88]),
        ey
      )
    }
    function F(e) {
      let { recipient: t } = e
      return "principal" === t.recipient_type && "group" === t.principal_type
    }
    function G(e) {
      let { recipient: t } = e
      return "principal" === t.recipient_type && "group" === t.principal_type
    }
    function W(e) {
      return (0, i.jsx)(O.u, { permission: e })
    }
    function K(e) {
      let [, t] = e,
        { recipient: r } = t
      return "pending" === r.status
    }
    function z() {}
    function V(e) {
      return `${e.principal_type}:${e.principal_id}`
    }
    function Q(e) {
      let { principal: t } = e
      return `${t.principal_type}:${t.principal_id}`
    }
    function H(e) {
      return e.recipients ?? []
    }
    function B(e) {
      return "commenter" === e || "editor" === e
    }
    function X(e) {
      return (e.recipients ?? []).map((t) => et(e, t))
    }
    function Y(e) {
      var t
      let { state: r } = e
      return ((t = r.data), !!t?.length && Math.max(1, Math.min(...t.map(({ expiresAt: e }) => e)) - Date.now()))
    }
    function Z(e) {
      let { expiresAt: t } = e
      return t > Date.now()
    }
    function J(e, t, r) {
      let i,
        a = new Set()
      for (let n of t)
        if (n.requested_role === r)
          for (let t of n.recipients ?? []) {
            let { principal: r } = t
            ;(a.add(`${r.principal_type}:${r.principal_id}`),
              r.principal_type === e.requester.principal_type &&
                r.principal_id === e.requester.principal_id &&
                (i = t.status))
          }
      let n = a.size >= 100,
        s = i
      return (
        null == s &&
          (n
            ? (s = "full")
            : (null != e.current_role && e.current_role !== r && e.requestable_roles?.includes(r)) ||
              (s = "unavailable")),
        { status: i, full: n, blocker: s }
      )
    }
    function ee(e) {
      let t = (0, a.c)(5),
        { notice: r } = e
      switch (r) {
        case "pending": {
          let e
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(d.A, {
                  id: "codex.pages.requestAccess.alreadyPending",
                  defaultMessage: "Your request is already pending.",
                })),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        }
        case "declined": {
          let e
          return (
            t[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(d.A, {
                  id: "codex.pages.requestAccess.declined",
                  defaultMessage: "Your request for this role was declined.",
                })),
                (t[1] = e))
              : (e = t[1]),
            e
          )
        }
        case "approved":
        case "satisfied": {
          let e
          return (
            t[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(d.A, {
                  id: "codex.pages.requestAccess.alreadyResolved",
                  defaultMessage: "Your previous request for this role has been resolved.",
                })),
                (t[2] = e))
              : (e = t[2]),
            e
          )
        }
        case "full": {
          let e
          return (
            t[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(d.A, {
                  id: "codex.pages.requestShare.selfCapacity",
                  defaultMessage: "Request limit reached for this role",
                })),
                (t[3] = e))
              : (e = t[3]),
            e
          )
        }
        case "unavailable": {
          let e
          return (
            t[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(d.A, {
                  id: "codex.pages.requestAccess.roleUnavailable",
                  defaultMessage: "You can no longer request this role.",
                })),
                (t[4] = e))
              : (e = t[4]),
            e
          )
        }
      }
    }
    function et(e, { principal: t }) {
      return `${e.request_id}:${e.created_at}:${t.principal_type}:${t.principal_id}`
    }
  },
  NEPH(e, t, r) {
    var i = r("alUj"),
      a = r("niyd"),
      n = r("AApV"),
      s = r("Uokk"),
      l = r("ygO2"),
      o = r("fUne"),
      c = r("mUDD")
    let d = {
      sharing: {
        title: (0, i.jsx)(s.A, {
          id: "codex.pages.sharing.discardChanges.title",
          defaultMessage: "Discard sharing changes?",
        }),
        description: (0, i.jsx)(s.A, {
          id: "codex.pages.sharing.discardChanges.description",
          defaultMessage: "Your sharing changes haven\u2019t been saved",
        }),
        keepEditing: (0, i.jsx)(s.A, {
          id: "codex.pages.sharing.discardChanges.keepEditing",
          defaultMessage: "Keep editing",
        }),
        discard: (0, i.jsx)(s.A, {
          id: "codex.pages.sharing.discardChanges.discard",
          defaultMessage: "Discard changes",
        }),
      },
      creation: {
        title: (0, i.jsx)(s.A, { id: "codex.space.creation.discardTitle", defaultMessage: "Discard changes?" }),
        description: (0, i.jsx)(s.A, {
          id: "codex.space.creation.discardDescription",
          defaultMessage: "Your changes will be lost",
        }),
        keepEditing: (0, i.jsx)(s.A, { id: "codex.space.creation.keepEditing", defaultMessage: "Keep editing" }),
        discard: (0, i.jsx)(s.A, { id: "codex.space.creation.discard", defaultMessage: "Discard changes" }),
      },
    }
    r.d(
      t,
      {},
      {
        M: function (e) {
          let t,
            r,
            s,
            u,
            p,
            m,
            h,
            g,
            f,
            _,
            y,
            x,
            v,
            b,
            w = (0, a.c)(42),
            { variant: k, open: j, onOpenChange: A, onDiscard: S, getFallbackFocus: M } = e,
            I = (0, n.useRef)(null),
            { title: C, description: O, keepEditing: E, discard: q } = d[k],
            U = "sharing" === k
          w[0] !== A ? ((t = () => A(!1)), (w[0] = A), (w[1] = t)) : (t = w[1])
          let N = t,
            L = !U
          return (
            w[2] !== U
              ? ((r = () => {
                  let e = document.activeElement
                  I.current = U && e instanceof HTMLElement && e !== document.body ? e : null
                }),
                (w[2] = U),
                (w[3] = r))
              : (r = w[3]),
            w[4] !== M || w[5] !== U
              ? ((s = (e) => {
                  let t = I.current?.isConnected ? I.current : M?.()
                  ;(U && null == t) || (e.preventDefault(), t?.focus({ preventScroll: !0 }))
                }),
                (w[4] = M),
                (w[5] = U),
                (w[6] = s))
              : (s = w[6]),
            w[7] !== N || w[8] !== U
              ? ((u = (e) => {
                  ;(e.stopPropagation(), U || (e.preventDefault(), N()))
                }),
                (w[7] = N),
                (w[8] = U),
                (w[9] = u))
              : (u = w[9]),
            w[10] !== L || w[11] !== r || w[12] !== s || w[13] !== u
              ? ((p = {
                  shouldStopPointerDownPropagation: L,
                  onOpenAutoFocus: r,
                  onCloseAutoFocus: s,
                  onEscapeKeyDown: u,
                }),
                (w[10] = L),
                (w[11] = r),
                (w[12] = s),
                (w[13] = u),
                (w[14] = p))
              : (p = w[14]),
            w[15] !== S || w[16] !== U
              ? ((m = (e) => {
                  ;(e.preventDefault(), U && e.stopPropagation(), S())
                }),
                (w[15] = S),
                (w[16] = U),
                (w[17] = m))
              : (m = w[17]),
            w[18] !== C ? ((h = (0, i.jsx)(o.L3, { children: C })), (w[18] = C), (w[19] = h)) : (h = w[19]),
            w[20] !== O ? ((g = (0, i.jsx)(o.rr, { children: O })), (w[20] = O), (w[21] = g)) : (g = w[21]),
            w[22] !== h || w[23] !== g
              ? ((f = (0, i.jsx)(c.OO, { children: (0, i.jsx)(c.c7, { title: h, subtitle: g }) })),
                (w[22] = h),
                (w[23] = g),
                (w[24] = f))
              : (f = w[24]),
            w[25] !== N || w[26] !== E
              ? ((_ = (0, i.jsx)(l.$, { color: "secondary", type: "button", onClick: N, children: E })),
                (w[25] = N),
                (w[26] = E),
                (w[27] = _))
              : (_ = w[27]),
            w[28] !== q
              ? ((y = (0, i.jsx)(l.$, { color: "danger", type: "submit", children: q })), (w[28] = q), (w[29] = y))
              : (y = w[29]),
            w[30] !== _ || w[31] !== y
              ? ((x = (0, i.jsx)(c.OO, { children: (0, i.jsxs)(c.Es, { children: [_, y] }) })),
                (w[30] = _),
                (w[31] = y),
                (w[32] = x))
              : (x = w[32]),
            w[33] !== f || w[34] !== x || w[35] !== m
              ? ((v = (0, i.jsxs)(c.R4, { as: "form", onSubmit: m, children: [f, x] })),
                (w[33] = f),
                (w[34] = x),
                (w[35] = m),
                (w[36] = v))
              : (v = w[36]),
            w[37] !== A || w[38] !== j || w[39] !== v || w[40] !== p
              ? ((b = (0, i.jsx)(o.lG, {
                  open: j,
                  showDialogClose: !1,
                  size: "compact",
                  onOpenChange: A,
                  contentProps: p,
                  children: v,
                })),
                (w[37] = A),
                (w[38] = j),
                (w[39] = v),
                (w[40] = p),
                (w[41] = b))
              : (b = w[41]),
            b
          )
        },
      },
    )
  },
  F2qw(e, t, r) {
    r.d(t, { k: () => e1 })
    var i = r("alUj"),
      a = r("niyd"),
      n = r("fkqc"),
      s = r("Qj3r"),
      l = r("auml"),
      o = r("wBBm"),
      c = r("N1y6"),
      d = r("KUdL"),
      u = r.n(d),
      p = r("i5ac"),
      m = r.n(p),
      h = r("fo2r"),
      g = r("PGrW"),
      f = r("AApV"),
      _ = r("Uokk"),
      y = r("VsZQ"),
      x = r("H5Qk"),
      v = r("To5n"),
      b = r("XQrv"),
      w = r("PFjh"),
      k = r("SPnB"),
      j = r("AOHi"),
      A = r("Kwur"),
      S = r("OAko"),
      M = r("MM0V"),
      I = r("mUDD"),
      C = r("SGsN"),
      O = r("heYt"),
      E = r("nqea"),
      q = r("McR2"),
      U = r("imTH"),
      N = r("btiy"),
      L = r("B7Bt"),
      P = r("aRS8"),
      D = r("bEcr"),
      R = r("SgPg"),
      T = r("TjgH"),
      $ = r("bVeK"),
      F = r("HNZf"),
      G = r("Erws"),
      W = r("e1xH"),
      K = r("wuZu"),
      z = r("LKbA"),
      V = r("di3x"),
      Q = r("hlkZ")
    function H(e) {
      let t,
        r,
        n,
        s,
        l,
        o = (0, a.c)(20),
        { pageId: c, inheritedAccess: d, loadMissingAppearance: u } = e,
        p = void 0 === u || u,
        { space: g } = (0, h._U)(Q.jU, c),
        f = d?.complete ? d.sources : void 0
      o[0] !== f || o[1] !== g
        ? ((t =
            g?.backing_type === "drive" &&
            "" !== g.name.trim() &&
            f?.some((e) => e.source?.kind === "space" && e.source.id === g.id)
              ? g
              : null),
          (o[0] = f),
          (o[1] = g),
          (o[2] = t))
        : (t = o[2])
      let _ = t
      o[3] !== f || o[4] !== _?.id
        ? ((r = f?.filter((e) => e.source?.kind === "space" && e.source.id === _?.id)),
          (o[3] = f),
          (o[4] = _?.id),
          (o[5] = r))
        : (r = o[5])
      let y = r
      if (
        (o[6] !== p || o[7] !== _ || o[8] !== y
          ? ((n = null != _ && (0, i.jsx)(X, { space: _, grants: y?.length ? y : void 0, loadMissingAppearance: p })),
            (o[6] = p),
            (o[7] = _),
            (o[8] = y),
            (o[9] = n))
          : (n = o[9]),
        o[10] !== f || o[11] !== p || o[12] !== _?.id)
      ) {
        let e
        ;(o[14] !== f || o[15] !== p
          ? ((e = (e) =>
              (0, i.jsx)(
                B,
                {
                  spaceId: e.id,
                  loadMissingAppearance: p,
                  grants: f?.filter((t) => t.source?.kind === "space" && t.source.id === e.id),
                },
                e.id,
              )),
            (o[14] = f),
            (o[15] = p),
            (o[16] = e))
          : (e = o[16]),
          (s = m()(
            f?.flatMap((e) => (e.source?.kind === "space" && e.source.id !== _?.id ? [e.source] : [])),
            "id",
          ).map(e)),
          (o[10] = f),
          (o[11] = p),
          (o[12] = _?.id),
          (o[13] = s))
      } else s = o[13]
      return (
        o[17] !== n || o[18] !== s
          ? ((l = (0, i.jsxs)(i.Fragment, { children: [n, s] })), (o[17] = n), (o[18] = s), (o[19] = l))
          : (l = o[19]),
        l
      )
    }
    function B(e) {
      let t,
        r,
        n,
        s,
        l = (0, a.c)(10),
        { spaceId: o, grants: c, loadMissingAppearance: d } = e
      l[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { enabled: !1 }), (l[0] = t)) : (t = l[0])
      let { data: u, error: p } = (0, h._U)(Q.ZQ, o, t)
      l[1] === Symbol.for("react.memo_cache_sentinel") ? ((r = { enabled: !1 }), (l[1] = r)) : (r = l[1])
      let { data: m } = (0, h.Ul)(Q.sK, r)
      if (null != p) return null
      l[2] !== u || l[3] !== o || l[4] !== m
        ? ((n = u ?? m?.items.find((e) => e.id === o)), (l[2] = u), (l[3] = o), (l[4] = m), (l[5] = n))
        : (n = l[5])
      let g = n
      return null == g
        ? null
        : (l[6] !== c || l[7] !== d || l[8] !== g
            ? ((s = (0, i.jsx)(X, { space: g, grants: c, loadMissingAppearance: d })),
              (l[6] = c),
              (l[7] = d),
              (l[8] = g),
              (l[9] = s))
            : (s = l[9]),
          s)
    }
    function X(e) {
      let t,
        r,
        n,
        s,
        l,
        o = (0, a.c)(15),
        { space: c, grants: d, loadMissingAppearance: u } = e,
        p = d?.[0]?.role
      return (
        o[0] !== u || o[1] !== c.id
          ? ((t = (0, i.jsx)(V.O, { spaceId: c.id, variant: "avatar", loadMissingAppearance: u })),
            (o[0] = u),
            (o[1] = c.id),
            (o[2] = t))
          : (t = o[2]),
        o[3] !== c.name
          ? ((r = (0, i.jsx)(_.A, {
              id: "codex.pages.sharing.spacePeople",
              defaultMessage: "People in {spaceName}",
              values: { spaceName: c.name },
            })),
            (o[3] = c.name),
            (o[4] = r))
          : (r = o[4]),
        o[5] !== d
          ? ((n =
              null != d &&
              (0, i.jsx)(_.A, {
                id: "codex.pages.sharing.inheritedSpaceAccess",
                defaultMessage: "Access inherited from this space",
              })),
            (o[5] = d),
            (o[6] = n))
          : (n = o[6]),
        o[7] !== d || o[8] !== p
          ? ((s = (0, i.jsx)("span", {
              className: "pe-2 text-sm text-tertiary",
              children:
                null != p && d?.every((e) => e.role === p)
                  ? (0, i.jsx)(z.u, { permission: p })
                  : (0, i.jsx)(_.A, { id: "codex.space.page.shareDialog.spaceAccess", defaultMessage: "Has access" }),
            })),
            (o[7] = d),
            (o[8] = p),
            (o[9] = s))
          : (s = o[9]),
        o[10] !== t || o[11] !== r || o[12] !== n || o[13] !== s
          ? ((l = (0, i.jsx)(K.h, { avatar: t, label: r, secondaryLabel: n, trailingContent: s })),
            (o[10] = t),
            (o[11] = r),
            (o[12] = n),
            (o[13] = s),
            (o[14] = l))
          : (l = o[14]),
        l
      )
    }
    var Y = r("OWtl"),
      Z = r("dEsd"),
      J = r("IZAr"),
      ee = r("jnsB"),
      et = r("nvO1")
    let er = (0, h.i1)(Y.u, (e, { get: t }) => {
      let r = t(Q.m4, e)
      if (r?.document_type !== "granola_presentation") return null
      let i = t(Q.DO)
      return null != i && t(et.rN, i) ? i : null
    })
    var ei = r("KbJc")
    let ea = {
      RecipientPicker: P.h,
      LinkButton: D.R,
      Access: function (e) {
        let t,
          r,
          l,
          o,
          c,
          d,
          u,
          p,
          m,
          g,
          f,
          x,
          v,
          b,
          w,
          j,
          A,
          S,
          M,
          C,
          O,
          q = (0, a.c)(83),
          { target: U, rosterLoaded: N, workspaceName: P } = e,
          D = void 0 !== N && N,
          V = (0, h.gh)(Y.u),
          Q = (0, y.A)(),
          B = (0, h.Ul)(k.chatGptAuthenticatedUserId$),
          X = (0, h.Ul)(W.pagesEnabled$),
          et = "page" === U.kind ? U.id : null,
          ei = (0, h._U)(er, et)
        q[0] !== V.query || q[1] !== U
          ? ((t = V.query.getOptions(L.X, U)), (q[0] = V.query), (q[1] = U), (q[2] = t))
          : (t = q[2])
        let ea = !D && "always"
        q[3] !== t || q[4] !== ea
          ? ((r = { ...t, refetchOnMount: ea, staleTime: 0 }), (q[3] = t), (q[4] = ea), (q[5] = r))
          : (r = q[5])
        let { data: en, isError: es, isFetching: el, isFetchedAfterMount: eo, refetch: ec } = (0, s.I)(r, V.queryClient)
        if (!X || null == B) return null
        if (es || (!D && !eo) || null == en) {
          let e,
            t,
            r = !es && el
          return (
            q[6] !== ec ? ((e = () => void ec()), (q[6] = ec), (q[7] = e)) : (e = q[7]),
            q[8] !== r || q[9] !== e
              ? ((t = (0, i.jsx)(I.OO, { children: (0, i.jsx)(ee.DN, { isLoading: r, onRetry: e }) })),
                (q[8] = r),
                (q[9] = e),
                (q[10] = t))
              : (t = q[10]),
            t
          )
        }
        q[11] !== B ? ((l = B.split("__")), (q[11] = B), (q[12] = l)) : (l = q[12])
        let ed = l[0]
        q[13] !== Q || q[14] !== en.owner_display_name
          ? ((o =
              en.owner_display_name?.trim() ||
              Q.formatMessage({ id: "shareDialog.role.owner", defaultMessage: "Owner" })),
            (q[13] = Q),
            (q[14] = en.owner_display_name),
            (q[15] = o))
          : (o = q[15])
        let eu = o
        q[16] !== Q
          ? ((c = Q.formatMessage({ id: "codex.space.driveSharing.self", defaultMessage: "You" })),
            (q[16] = Q),
            (q[17] = c))
          : (c = q[17])
        let ep = c
        ;(en.caller_permissions.includes("library_folder.write")
          ? (d = "editor")
          : en.caller_permissions.includes("library_file.comment")
            ? (d = "commenter")
            : en.caller_permissions.includes("library_folder.read") && (d = "viewer"),
          q[18] !== en ? ((u = (0, G.Ql)(en)), (q[18] = en), (q[19] = u)) : (u = q[19]))
        let em = u
        if (
          q[20] !== em ||
          q[21] !== ec ||
          q[22] !== en.inherited_access ||
          q[23] !== en.inherited_workspace_link_access?.complete ||
          q[24] !== en.shares ||
          q[25] !== en.workspace_id ||
          q[26] !== P
        ) {
          let e, t
          q[31] !== em || q[32] !== en.shares || q[33] !== en.workspace_id
            ? ((e = (e) =>
                e === em ||
                en.shares.some(
                  (t) =>
                    "active" === t.status &&
                    "principal" === t.recipient.recipient_type &&
                    "workspace" === t.recipient.principal_type &&
                    t.recipient.principal_id === en.workspace_id &&
                    t.role_id === e,
                )),
              (q[31] = em),
              (q[32] = en.shares),
              (q[33] = en.workspace_id),
              (q[34] = e))
            : (e = q[34])
          let r = G.DT.findLast(e)
          ;((m = en.inherited_access),
            q[35] !== P
              ? ((t =
                  null == P
                    ? (0, i.jsx)(_.A, {
                        id: "codex.pages.sharing.workspaceLink.audience.unnamedWorkspace.label",
                        defaultMessage: "Anyone in this workspace",
                      })
                    : (0, i.jsx)(_.A, {
                        id: "codex.pages.sharing.workspaceLink.audience.namedWorkspace.label",
                        defaultMessage: "Anyone at {workspaceName}",
                        values: { workspaceName: P },
                      })),
                (q[35] = P),
                (q[36] = t))
              : (t = q[36]))
          let a = t
          ;((p = J.p),
            (f = "link"),
            (g =
              en.inherited_workspace_link_access?.complete !== !0
                ? (0, i.jsxs)("div", {
                    className: "flex items-center justify-between gap-3",
                    children: [
                      (0, i.jsx)("p", {
                        className: "text-sm text-secondary select-none",
                        children: (0, i.jsx)(_.A, {
                          id: "codex.pages.sharing.workspaceLink.unknown.helpText",
                          defaultMessage: "Couldn\u2019t load link access",
                        }),
                      }),
                      (0, i.jsx)(n.$, {
                        color: "secondary",
                        variant: "ghost",
                        size: "sm",
                        onClick: () => void ec(),
                        children: (0, i.jsx)(_.A, {
                          id: "codex.pages.sharing.workspaceLink.retry.action",
                          defaultMessage: "Retry",
                        }),
                      }),
                    ],
                  })
                : (0, i.jsx)(K.h, {
                    avatar: null == r ? (0, i.jsx)($.$Rp, {}) : (0, i.jsx)($.MEe, {}),
                    label:
                      null == r
                        ? (0, i.jsx)(_.A, {
                            id: "codex.pages.sharing.onlyInvited",
                            defaultMessage: "Only those invited",
                          })
                        : a,
                    trailingContent:
                      null != r &&
                      (0, i.jsx)("span", {
                        className: "pe-2 text-sm text-tertiary",
                        children: (0, i.jsx)(z.u, { permission: (0, E.rP)(r, "folder") }),
                      }),
                  })),
            (q[20] = em),
            (q[21] = ec),
            (q[22] = en.inherited_access),
            (q[23] = en.inherited_workspace_link_access?.complete),
            (q[24] = en.shares),
            (q[25] = en.workspace_id),
            (q[26] = P),
            (q[27] = p),
            (q[28] = m),
            (q[29] = g),
            (q[30] = f))
        } else ((p = q[27]), (m = q[28]), (g = q[29]), (f = q[30]))
        q[37] !== p || q[38] !== g || q[39] !== f
          ? ((x = (0, i.jsx)(p, { kind: f, children: g })), (q[37] = p), (q[38] = g), (q[39] = f), (q[40] = x))
          : (x = q[40])
        let eh = `owner:${en.owner.principal_id}`
        if (
          (q[41] === Symbol.for("react.memo_cache_sentinel")
            ? ((v = (0, i.jsx)("span", {
                className: "pe-2 text-sm text-tertiary",
                children: (0, i.jsx)(z.u, { permission: "owner" }),
              })),
              (q[41] = v))
            : (v = q[41]),
          q[42] !== eu || q[43] !== en.owner.principal_id
            ? ((b = (0, i.jsx)(K.h, { colorKey: en.owner.principal_id, label: eu, trailingContent: v })),
              (q[42] = eu),
              (q[43] = en.owner.principal_id),
              (q[44] = b))
            : (b = q[44]),
          q[45] !== eu || q[46] !== eh || q[47] !== b
            ? ((w = { id: eh, label: eu, isOwner: !0, row: b }), (q[45] = eu), (q[46] = eh), (q[47] = b), (q[48] = w))
            : (w = q[48]),
          q[49] !== ed || q[50] !== ep || q[51] !== d || q[52] !== en.owner.principal_id || q[53] !== B
            ? ((j =
                en.owner.principal_id.split("__")[0] === ed
                  ? []
                  : [
                      {
                        id: `self:${B}`,
                        label: ep,
                        isSelf: !0,
                        row: (0, i.jsx)(K.h, {
                          colorKey: B,
                          label: ep,
                          trailingContent: (0, i.jsx)("span", {
                            className: "pe-2 text-sm text-tertiary",
                            children: (0, i.jsx)(z.u, { permission: d }),
                          }),
                        }),
                      },
                    ]),
              (q[49] = ed),
              (q[50] = ep),
              (q[51] = d),
              (q[52] = en.owner.principal_id),
              (q[53] = B),
              (q[54] = j))
            : (j = q[54]),
          q[55] !== Q ||
            q[56] !== ed ||
            q[57] !== en.owner.principal_id ||
            q[58] !== en.shares ||
            q[59] !== en.workspace_id ||
            q[60] !== w ||
            q[61] !== j ||
            q[62] !== ei)
        ) {
          let e, t
          ;(q[64] !== ed || q[65] !== en.owner.principal_id
            ? ((e = (e) =>
                ("active" === e.status || "pending" === e.status) &&
                ("principal" !== e.recipient.recipient_type ||
                  ("workspace" !== e.recipient.principal_type &&
                    ("user" !== e.recipient.principal_type ||
                      (e.recipient.principal_id !== en.owner.principal_id &&
                        e.recipient.principal_id.split("__")[0] !== ed))))),
              (q[64] = ed),
              (q[65] = en.owner.principal_id),
              (q[66] = e))
            : (e = q[66]),
            q[67] !== Q || q[68] !== en.workspace_id || q[69] !== ei
              ? ((t = (e) => {
                  let { recipient: t } = e,
                    r = "principal" === t.recipient_type && "group" === t.principal_type,
                    a = e.recipient_email ?? ("email" === t.recipient_type ? t.email : null),
                    n =
                      e.recipient_display_name?.trim() ||
                      a ||
                      Q.formatMessage({ id: "codex.pages.requestShare.collaborator", defaultMessage: "Collaborator" })
                  return {
                    id: e.share_id,
                    label: n,
                    isTeam: r,
                    row: (0, i.jsx)(K.h, {
                      avatar: (0, i.jsx)(R.T, {
                        avatarUrl: "active" === e.status ? e.recipient_avatar_url : null,
                        colorKey: (0, F.hk)(t),
                        name: n,
                        size: "group",
                      }),
                      label: n,
                      secondaryLabel: a !== n ? a : void 0,
                      team:
                        r && "active" === e.status && null != ei && ei === en.workspace_id
                          ? { accountId: ei, groupId: t.principal_id }
                          : void 0,
                      trailingContent: (0, i.jsxs)("div", {
                        className: "flex shrink-0 items-center gap-3",
                        children: [
                          "pending" === e.status &&
                            (0, i.jsx)(T.E, {
                              className: "whitespace-nowrap",
                              children: (0, i.jsx)(_.A, {
                                id: "codex.pages.requestShare.invitationPending",
                                defaultMessage: "Pending",
                              }),
                            }),
                          (0, i.jsx)("span", {
                            className: "pe-2 text-sm text-tertiary",
                            children: (0, i.jsx)(z.u, { permission: (0, E.rP)(e.role_id, "folder") }),
                          }),
                        ],
                      }),
                    }),
                  }
                }),
                (q[67] = Q),
                (q[68] = en.workspace_id),
                (q[69] = ei),
                (q[70] = t))
              : (t = q[70]),
            (A = (0, i.jsx)(Z.M, { entries: [w, ...j, ...en.shares.filter(e).map(t)] })),
            (q[55] = Q),
            (q[56] = ed),
            (q[57] = en.owner.principal_id),
            (q[58] = en.shares),
            (q[59] = en.workspace_id),
            (q[60] = w),
            (q[61] = j),
            (q[62] = ei),
            (q[63] = A))
        } else A = q[63]
        return (
          q[71] !== m || q[72] !== et
            ? ((S = (0, i.jsx)(H, { pageId: et, inheritedAccess: m })), (q[71] = m), (q[72] = et), (q[73] = S))
            : (S = q[73]),
          q[74] !== m?.complete
            ? ((M =
                m?.complete !== !0 &&
                (0, i.jsx)("p", {
                  className: "text-sm text-secondary select-none",
                  children: (0, i.jsx)(_.A, {
                    id: "codex.pages.requestShare.inheritedIncomplete",
                    defaultMessage: "Some inherited access could not be loaded",
                  }),
                })),
              (q[74] = m?.complete),
              (q[75] = M))
            : (M = q[75]),
          q[76] !== A || q[77] !== S || q[78] !== M
            ? ((C = (0, i.jsxs)(J.p, { children: [A, S, M] })), (q[76] = A), (q[77] = S), (q[78] = M), (q[79] = C))
            : (C = q[79]),
          q[80] !== x || q[81] !== C
            ? ((O = (0, i.jsxs)(i.Fragment, { children: [x, C] })), (q[80] = x), (q[81] = C), (q[82] = O))
            : (O = q[82]),
          O
        )
      },
    }
    function en(e) {
      let t,
        r,
        n,
        s = (0, a.c)(7)
      s[0] !== e ? (({ requestFor: r, ...t } = e), (s[0] = e), (s[1] = t), (s[2] = r)) : ((t = s[1]), (r = s[2]))
      let l = void 0 === r ? "others" : r,
        o = "others" === l ? ea : void 0
      return (
        s[3] !== t || s[4] !== l || s[5] !== o
          ? ((n = (0, i.jsx)(ei.RequestShareForm, { ...t, requestFor: l, others: o })),
            (s[3] = t),
            (s[4] = l),
            (s[5] = o),
            (s[6] = n))
          : (n = s[6]),
        n
      )
    }
    var es = r("NEPH"),
      el = r("Wj4L"),
      eo = r("QUw8"),
      ec = r("UOwN"),
      ed = r("tcwr"),
      eu = r("rTPf"),
      ep = r("tdE2"),
      em = r("QBk8"),
      eh = r("yGJW"),
      eg = r("NRR1"),
      ef = r("Bktt"),
      e_ = r("cfLx"),
      ey = r("DHW4"),
      ex = r("lCk8"),
      ev = r("WFY2")
    function eb(e, t, r, i, a, n) {
      null != i &&
        ev.v.info("Pages sharing phase", {
          safe: { ...t, buildFlavor: "prod", ...(null == a ? {} : { durationMs: a }), host: "electron", state: e },
          sensitive: { attemptId: r, ...(null == n ? {} : { requestId: n }), traceId: i.traceparent.split("-")[1] },
        })
    }
    function ew(e) {
      switch (e) {
        case "current_access":
          return "access_failed"
        case "recipient_lookup":
          return "search_failed"
        case "preflight":
          return "preflight_failed"
        case "mutation":
          return "request_failed"
        case "durable_completion":
        case "roster_refresh":
        case "required_reconciliation":
          return "reconciliation_failed"
      }
    }
    function ek(e) {
      return null == e ? "unknown" : 0 === e ? "empty" : e <= 10 ? "1_10" : e <= 100 ? "11_100" : "101_plus"
    }
    function ej(e, t) {
      return { "sharing.attempt_id": t, "sharing.backing_type": e.backing_type, "sharing.target_type": e.target_type }
    }
    var eA = r("GP5B"),
      eS = r("LxX1"),
      eM = r("dJBt"),
      eI = r("Yqxh"),
      eC = r("qCmE"),
      eO = r("JGmX"),
      eE = r("glqn"),
      eq = r("ajGH"),
      eU = r("Rxyo"),
      eN = r("OMIV"),
      eL = r("Wuyk"),
      eP = r("rvFo"),
      eD = r("GEsy"),
      eR = r("eShZ"),
      eT = r("ygO2"),
      e$ = r("fUne")
    function eF(e) {
      let t,
        r,
        n,
        s,
        l,
        o,
        c,
        d,
        u,
        p,
        m,
        g = (0, a.c)(25),
        { target: f, teamName: y, onCancel: x, onConfirm: v } = e,
        b = (0, h._U)(Q.m4, "page" === f.type ? f.id : null)
      ;(g[0] !== x
        ? ((t = (e) => {
            e || x()
          }),
          (g[0] = x),
          (g[1] = t))
        : (t = g[1]),
        g[2] !== v
          ? ((r = (e) => {
              ;(e.preventDefault(), e.stopPropagation(), v())
            }),
            (g[2] = v),
            (g[3] = r))
          : (r = g[3]),
        g[4] !== y
          ? ((n = (0, i.jsx)(e$.L3, {
              className: "text-heading-lg leading-7 font-semibold wrap-anywhere select-none",
              variant: "promotional",
              children: y
                ? (0, i.jsx)(_.A, {
                    id: "codex.space.driveSharing.reduceTeamAccessTitle",
                    defaultMessage: "Change access for the \u2018{teamName}\u2019 team?",
                    values: { teamName: y },
                  })
                : (0, i.jsx)(_.A, {
                    id: "codex.space.driveSharing.reduceAccessTitle",
                    defaultMessage: "Change access?",
                  }),
            })),
            (g[4] = y),
            (g[5] = n))
          : (n = g[5]))
      let w = b?.document_type ?? "page"
      return (
        g[6] !== w || g[7] !== f.type
          ? ((s = (0, i.jsx)(e$.rr, {
              className: "text-onboarding-body text-secondary select-none",
              children: (0, i.jsx)(_.A, {
                id: "codex.space.driveSharing.reduceOwnEditingAccessDescription.byDocumentType",
                defaultMessage:
                  "You may lose editing access to this {kind, select, page {{documentType, select, granola_presentation {slide} granola_workbook {sheet} other {page}}} entry {item} other {space}} and items that inherit access from it. Do you want to continue?",
                values: { documentType: w, kind: f.type },
              }),
            })),
            (g[6] = w),
            (g[7] = f.type),
            (g[8] = s))
          : (s = g[8]),
        g[9] !== n || g[10] !== s
          ? ((l = (0, i.jsxs)("div", { className: "flex flex-col gap-4", children: [n, s] })),
            (g[9] = n),
            (g[10] = s),
            (g[11] = l))
          : (l = g[11]),
        g[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, i.jsx)(eT.$, {
              className: "w-full",
              color: "primary",
              size: "promotionalAction",
              type: "submit",
              children: (0, i.jsx)(_.A, {
                id: "codex.space.driveSharing.confirmReduceAccess",
                defaultMessage: "Update access",
              }),
            })),
            (g[12] = o))
          : (o = g[12]),
        g[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, i.jsx)(_.A, { id: "codex.space.driveSharing.cancelReduceAccess", defaultMessage: "Cancel" })),
            (g[13] = c))
          : (c = g[13]),
        g[14] !== x
          ? ((d = (0, i.jsxs)(I.Es, {
              className: "flex-col",
              children: [
                o,
                (0, i.jsx)(eT.$, {
                  className: "w-full",
                  color: "ghostSecondary",
                  size: "promotionalLink",
                  type: "button",
                  onClick: x,
                  children: c,
                }),
              ],
            })),
            (g[14] = x),
            (g[15] = d))
          : (d = g[15]),
        g[16] !== l || g[17] !== d
          ? ((u = (0, i.jsxs)("div", {
              className: "flex flex-col gap-8 p-6 pt-14 text-center sm:p-10",
              children: [l, d],
            })),
            (g[16] = l),
            (g[17] = d),
            (g[18] = u))
          : (u = g[18]),
        g[19] !== u || g[20] !== r
          ? ((p = (0, i.jsx)(I.R4, { as: "form", variant: "chatgpt", onSubmit: r, children: u })),
            (g[19] = u),
            (g[20] = r),
            (g[21] = p))
          : (p = g[21]),
        g[22] !== t || g[23] !== p
          ? ((m = (0, i.jsx)(e$.lG, {
              open: !0,
              variant: "centeredText",
              size: "feature",
              onOpenChange: t,
              children: p,
            })),
            (g[22] = t),
            (g[23] = p),
            (g[24] = m))
          : (m = g[24]),
        m
      )
    }
    var eG = r("Adh7")
    function eW(e) {
      let t,
        r,
        n,
        s,
        l,
        o,
        c,
        d,
        u,
        p = (0, a.c)(21)
      return (
        p[0] !== e
          ? (({ accountUserId: t, avatar: r, label: n, labelSuffix: s, ...l } = e),
            (p[0] = e),
            (p[1] = t),
            (p[2] = r),
            (p[3] = n),
            (p[4] = s),
            (p[5] = l))
          : ((t = p[1]), (r = p[2]), (n = p[3]), (s = p[4]), (l = p[5])),
        p[6] !== t || p[7] !== r || p[8] !== n
          ? ((o = (0, i.jsx)(eG.c$, { accountUserId: t, label: n, variant: "avatar", children: r })),
            (p[6] = t),
            (p[7] = r),
            (p[8] = n),
            (p[9] = o))
          : (o = p[9]),
        p[10] !== t || p[11] !== n
          ? ((c = (0, i.jsx)(eG.c$, { accountUserId: t, label: n, children: n })),
            (p[10] = t),
            (p[11] = n),
            (p[12] = c))
          : (c = p[12]),
        p[13] !== s || p[14] !== c
          ? ((d = (0, i.jsxs)(i.Fragment, { children: [c, s] })), (p[13] = s), (p[14] = c), (p[15] = d))
          : (d = p[15]),
        p[16] !== n || p[17] !== l || p[18] !== o || p[19] !== d
          ? ((u = (0, i.jsx)(K.h, { ...l, avatar: o, avatarLabel: n, label: d })),
            (p[16] = n),
            (p[17] = l),
            (p[18] = o),
            (p[19] = d),
            (p[20] = u))
          : (u = p[20]),
        u
      )
    }
    var eK = r("xrkS"),
      ez = r("LNpE"),
      eV = r("Pqk8"),
      eQ = r("PItM")
    function eH(e) {
      let t,
        r,
        n,
        s,
        l,
        o,
        c,
        d,
        u,
        p = (0, a.c)(67),
        {
          sharing: m,
          supportsCommenter: g,
          loading: f,
          directRole: y,
          verifiedDirectRole: x,
          hasDirectOverride: b,
          disabled: w,
          isWorkspace: k,
          workspaceName: j,
          newSharingPaused: A,
          workspaceLinkSharingAvailable: S,
          onChange: M,
          onVerify: I,
          onClose: C,
        } = e,
        O = void 0 !== A && A,
        q = (0, v.Zp)()
      if (!(0, h.Ul)(W.i$)) return null
      let U = m.inherited_workspace_link_access,
        N = k && U?.complete !== !0
      if (N && f) {
        let e
        return (
          p[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(J.p, { kind: "link", children: (0, i.jsx)(ee.gE, {}) })), (p[0] = e))
            : (e = p[0]),
          e
        )
      }
      p[1] !== x ? ((t = null == x ? void 0 : (0, E.rP)(x, "folder")), (p[1] = x), (p[2] = t)) : (t = p[2])
      let L = t,
        P = !w && !N && null == I
      if (
        p[3] !== P ||
        p[4] !== L ||
        p[5] !== y ||
        p[6] !== w ||
        p[7] !== b ||
        p[8] !== U?.sources ||
        p[9] !== U?.sources.filter ||
        p[10] !== k ||
        p[11] !== q ||
        p[12] !== O ||
        p[13] !== M ||
        p[14] !== C ||
        p[15] !== I ||
        p[16] !== m ||
        p[17] !== g ||
        p[18] !== N ||
        p[19] !== S ||
        p[20] !== j
      ) {
        let e,
          t,
          a,
          d,
          u,
          h,
          f,
          x = (0, G.Ql)(m),
          v = null == x ? void 0 : (0, E.rP)(x, "folder"),
          A = U?.sources.filter((e) => e.role === v),
          D = (A?.find(eZ) ?? A?.[0])?.source
        null != D &&
          (e =
            "entry" === D.kind
              ? `/space/d/${encodeURIComponent(`libdir_${D.id}`)}`
              : `/${"page" === D.kind ? "space" : "spaces"}/${encodeURIComponent(D.id)}`)
        let R =
            null == x
              ? void 0
              : (0, i.jsxs)(i.Fragment, {
                  children: [
                    (0, i.jsx)(eV.W1.Separator, {}),
                    (0, i.jsx)(eV.W1.Item, {
                      children: (0, i.jsx)("span", {
                        className: "flex max-w-64 min-w-0 flex-1 flex-col",
                        children: (0, i.jsx)(eV.W1.Description, {
                          children:
                            null == j
                              ? (0, i.jsx)(_.A, {
                                  id: "codex.pages.sharing.workspaceLink.minimum.unnamedWorkspace.helpText",
                                  defaultMessage:
                                    "People in your workspace can still {role, select, viewer {view} commenter {comment} other {edit}} through {kind, select, space {this space} page {a parent page} other {a parent}}",
                                  values: { role: v, kind: D?.kind },
                                })
                              : (0, i.jsx)(_.A, {
                                  id: "codex.pages.sharing.workspaceLink.minimum.namedWorkspace.helpText",
                                  defaultMessage:
                                    "People at {workspaceName} can still {role, select, viewer {view} commenter {comment} other {edit}} through {kind, select, space {this space} page {a parent page} other {a parent}}",
                                  values: { workspaceName: j, role: v, kind: D?.kind },
                                }),
                        }),
                      }),
                    }),
                    null != e &&
                      (0, i.jsx)(eV.W1.Item, {
                        onSelect: () => {
                          ;(C(), q(e))
                        },
                        children: (0, i.jsx)(_.A, {
                          id: "codex.pages.sharing.workspaceLink.source.open.label",
                          defaultMessage:
                            "{kind, select, space {Open space} entry {Open parent folder} other {Open parent page}}",
                          values: { kind: D?.kind },
                        }),
                      }),
                  ],
                }),
          T = G.DT.findLast((e) => e === y || e === x),
          F = G.DT.filter(
            (e) => (g || "role-library-folder-commenter" !== e) && (m.allowed_roles.includes(e) || e === x),
          ).map((e) => ({
            value: e,
            disabled:
              !P ||
              !S ||
              (O && G.DT.indexOf(e) > G.DT.findIndex((e) => e === y)) ||
              (null != x && G.DT.indexOf(e) < G.DT.indexOf(x)),
          }))
        ;((r = J.p),
          (o = "link"),
          p[27] !== L || p[28] !== N
            ? ((c =
                N &&
                null != L &&
                (0, i.jsx)("p", {
                  className: "text-xs text-secondary select-none",
                  children: (0, i.jsx)(_.A, {
                    id: "codex.pages.sharing.workspaceLink.directRole",
                    defaultMessage: "Direct workspace access ({role})",
                    values: { role: (0, i.jsx)(z.u, { permission: L }) },
                  }),
                })),
              (p[27] = L),
              (p[28] = N),
              (p[29] = c))
            : (c = p[29]),
          (n = "flex items-center justify-between gap-3"),
          p[30] !== N
            ? ((t = N
                ? (0, i.jsx)(_.A, {
                    id: "codex.pages.sharing.workspaceLink.unavailable.label",
                    defaultMessage: "Link access unavailable",
                  })
                : (0, i.jsx)(_.A, { id: "codex.pages.sharing.onlyInvited", defaultMessage: "Only those invited" })),
              (p[30] = N),
              (p[31] = t))
            : (t = p[31]))
        let W = w || N,
          K = N ? void 0 : R
        p[32] !== N ? ((a = N ? (0, i.jsx)($.ibM, {}) : (0, i.jsx)($.$Rp, {})), (p[32] = N), (p[33] = a)) : (a = p[33])
        let V = !P || null != x
        p[34] !== a || p[35] !== V
          ? ((d = { value: "restricted", mode: "restricted", icon: a, disabled: V }),
            (p[34] = a),
            (p[35] = V),
            (p[36] = d))
          : (d = p[36])
        let Q = k
          ? [{ value: "workspace", mode: "workspace", icon: (0, i.jsx)($.MEe, {}), disabled: F.every(eY), hidden: !S }]
          : []
        p[37] !== d || p[38] !== Q ? ((u = [d, ...Q]), (p[37] = d), (p[38] = Q), (p[39] = u)) : (u = p[39])
        let H = N || null == T ? "restricted" : "workspace"
        ;(p[40] !== j
          ? ((h =
              null == j
                ? (0, i.jsx)(_.A, {
                    id: "codex.pages.sharing.workspaceLink.audience.unnamedWorkspace.label",
                    defaultMessage: "Anyone in this workspace",
                  })
                : (0, i.jsx)(_.A, {
                    id: "codex.pages.sharing.workspaceLink.audience.namedWorkspace.label",
                    defaultMessage: "Anyone at {workspaceName}",
                    values: { workspaceName: j },
                  })),
            (p[40] = j),
            (p[41] = h))
          : (h = p[41]),
          p[42] !== P || p[43] !== y || p[44] !== x || p[45] !== M || p[46] !== F
            ? ((f = (e) => {
                P &&
                  ("restricted" === e
                    ? null == x && M(null)
                    : null == x && F.some(eX) && M(F.find((e) => e.value === y)?.value ?? F[0]?.value ?? null))
              }),
              (p[42] = P),
              (p[43] = y),
              (p[44] = x),
              (p[45] = M),
              (p[46] = F),
              (p[47] = f))
            : (f = p[47]),
          p[48] !== I ||
          p[49] !== K ||
          p[50] !== u ||
          p[51] !== H ||
          p[52] !== h ||
          p[53] !== f ||
          p[54] !== t ||
          p[55] !== W ||
          p[56] !== j
            ? ((s = (0, i.jsx)(eQ.d, {
                restrictedLabel: t,
                disabled: W,
                footer: K,
                onOpen: I,
                options: u,
                value: H,
                workspaceName: j,
                workspaceLabel: h,
                onChange: f,
              })),
              (p[48] = I),
              (p[49] = K),
              (p[50] = u),
              (p[51] = H),
              (p[52] = h),
              (p[53] = f),
              (p[54] = t),
              (p[55] = W),
              (p[56] = j),
              (p[57] = s))
            : (s = p[57]),
          (l =
            !N &&
            null != T &&
            (S || (null != x && b)
              ? (0, i.jsx)(eE.e, {
                  disabled: w || N,
                  footer: R,
                  onOpen: I,
                  variant: "inline",
                  options: F,
                  value: T,
                  renderLabel: eB,
                  onChange: (e) => {
                    P && F.some((t) => t.value === e && !t.disabled) && M(e === x ? null : e)
                  },
                  removeLabel: (0, i.jsx)(_.A, {
                    id: "codex.pages.sharing.workspaceLink.source.useAccess.action",
                    defaultMessage:
                      "{kind, select, space {Use space access} page {Use parent page access} other {Use parent access}} ({role, select, viewer {Viewer} commenter {Commenter} editor {Editor} other {Owner}})",
                    values: { kind: D?.kind, role: v },
                  }),
                  onRemoveAccess: P && null != x && b ? () => M(null) : void 0,
                })
              : (0, i.jsx)(z.u, { permission: (0, E.rP)(T, "folder") }))),
          (p[3] = P),
          (p[4] = L),
          (p[5] = y),
          (p[6] = w),
          (p[7] = b),
          (p[8] = U?.sources),
          (p[9] = U?.sources.filter),
          (p[10] = k),
          (p[11] = q),
          (p[12] = O),
          (p[13] = M),
          (p[14] = C),
          (p[15] = I),
          (p[16] = m),
          (p[17] = g),
          (p[18] = N),
          (p[19] = S),
          (p[20] = j),
          (p[21] = r),
          (p[22] = n),
          (p[23] = s),
          (p[24] = l),
          (p[25] = o),
          (p[26] = c))
      } else ((r = p[21]), (n = p[22]), (s = p[23]), (l = p[24]), (o = p[25]), (c = p[26]))
      return (
        p[58] !== n || p[59] !== s || p[60] !== l
          ? ((d = (0, i.jsxs)("div", { className: n, children: [s, l] })),
            (p[58] = n),
            (p[59] = s),
            (p[60] = l),
            (p[61] = d))
          : (d = p[61]),
        p[62] !== r || p[63] !== o || p[64] !== c || p[65] !== d
          ? ((u = (0, i.jsxs)(r, { kind: o, children: [c, d] })),
            (p[62] = r),
            (p[63] = o),
            (p[64] = c),
            (p[65] = d),
            (p[66] = u))
          : (u = p[66]),
        u
      )
    }
    function eB(e) {
      return (0, i.jsx)(z.u, { permission: (0, E.rP)(e, "folder") })
    }
    function eX(e) {
      return !e.disabled
    }
    function eY(e) {
      return e.disabled
    }
    function eZ(e) {
      return null != e.source
    }
    let eJ = ["role-library-folder-viewer", "role-library-folder-commenter", "role-library-folder-editor"],
      e0 = (0, h.i1)(Y.u, (e, { get: t }) => {
        let r = t(Q.m4, e)
        return r?.site_project_id != null ? "site" : null == r ? "page" : (0, el.th)(r)
      })
    function e1(e) {
      let t,
        r,
        n,
        l,
        o,
        c,
        d,
        u,
        p,
        m,
        g = (0, a.c)(62),
        {
          target: f,
          pageId: y,
          itemName: x,
          copyLink: v,
          loadingAccessRows: b,
          comments: w,
          additionalSettings: j,
          copyLinkSpaceId: A,
          copyLinkPageId: S,
          requestAccess: M,
          confirmRequestOwner: I,
          onClose: C,
        } = e,
        E = void 0 === S ? y : S,
        q = void 0 !== M && M,
        U = (0, h.gh)(Y.u),
        N = (0, h.Ul)(Q.DO),
        P = (0, h.Ul)(k.chatGptAuthenticatedUserId$),
        R = (0, h.Ul)(O.v0)
      g[0] !== U.query ? ((t = U.query.getOptions(O.Qv)), (g[0] = U.query), (g[1] = t)) : (t = g[1])
      let T = t
      ;(g[2] !== T
        ? ((r = { ...T, staleTime: T.staleTime, refetchOnMount: "always" }), (g[2] = T), (g[3] = r))
        : (r = g[3]),
        (0, s.I)(r, U.queryClient))
      let $ = (0, h.Ul)(k.Kw),
        F = q && void 0 !== I && I && "page" === f.type && f.id === y
      g[4] !== U.query || g[5] !== f.id || g[6] !== f.type
        ? ((n = U.query.getOptions(L.X, { kind: "space" === f.type ? "space" : "page", id: f.id })),
          (g[4] = U.query),
          (g[5] = f.id),
          (g[6] = f.type),
          (g[7] = n))
        : (n = g[7])
      let G = n,
        W = F && G.enabled
      g[8] !== G || g[9] !== W
        ? ((l = { ...G, enabled: W, staleTime: G.staleTime, refetchOnMount: "always" }),
          (g[8] = G),
          (g[9] = W),
          (g[10] = l))
        : (l = g[10])
      let K = (0, s.I)(l, U.queryClient)
      if (null == N || null == P) return null
      g[11] !== x || g[12] !== f.id || g[13] !== f.type
        ? ((o =
            "entry" === f.type
              ? (0, i.jsx)(_.A, {
                  id: "librarySharing.fileTitle",
                  defaultMessage: "Share {fileName}",
                  values: { fileName: x },
                })
              : (0, i.jsx)(eS.r, { kind: f.type, id: f.id })),
          (g[11] = x),
          (g[12] = f.id),
          (g[13] = f.type),
          (g[14] = o))
        : (o = g[14])
      let z = o
      g[15] !== y || g[16] !== f.type
        ? ((c = "entry" !== f.type && null != y ? (0, i.jsx)(e_.Z, { kind: f.type, pageId: y }) : void 0),
          (g[15] = y),
          (g[16] = f.type),
          (g[17] = c))
        : (c = g[17])
      let V = c
      g[18] !== v || g[19] !== E || g[20] !== A
        ? ((d = v ?? (null != E ? (0, i.jsx)(D.R, { pageId: E, spaceId: A }) : void 0)),
          (g[18] = v),
          (g[19] = E),
          (g[20] = A),
          (g[21] = d))
        : (d = g[21])
      let H = d
      if (F && (K.isError || null == K.data || !K.isFetchedAfterMount)) {
        let e, t
        return (
          g[22] !== K
            ? ((e = !K.isFetching && (0, i.jsx)(ee.DN, { isLoading: !1, onRetry: () => void K.refetch() })),
              (g[22] = K),
              (g[23] = e))
            : (e = g[23]),
          g[24] !== K.isFetching || g[25] !== e || g[26] !== z
            ? ((t = (0, i.jsx)(e_.U, { title: z, isLoading: K.isFetching, children: e })),
              (g[24] = K.isFetching),
              (g[25] = e),
              (g[26] = z),
              (g[27] = t))
            : (t = g[27]),
          t
        )
      }
      g[28] !== P ? ((u = P.split("__")), (g[28] = P), (g[29] = u)) : (u = g[29])
      let B = u[0]
      g[30] !== N || g[31] !== $ || g[32] !== B
        ? ((p = (e) => "user" === e.principal_type && (e.principal_id === ($ ?? `${B}__${N}`) || e.principal_id === B)),
          (g[30] = N),
          (g[31] = $),
          (g[32] = B),
          (g[33] = p))
        : (p = g[33])
      let X = p,
        Z = F && null != K.data && X(K.data.owner)
      if (q && !Z && "entry" !== f.type && null != y) {
        let e,
          t,
          r = `${N}:${P}:${f.type}:${f.id}`
        return (
          g[34] !== f.id || g[35] !== f.type
            ? ((e = { kind: f.type, id: f.id }), (g[34] = f.id), (g[35] = f.type), (g[36] = e))
            : (e = g[36]),
          g[37] !== E || g[38] !== A || g[39] !== C || g[40] !== y || g[41] !== F || g[42] !== r || g[43] !== e
            ? ((t = (0, i.jsx)(
                en,
                { target: e, pageId: y, copyLinkSpaceId: A, copyLinkPageId: E, rosterLoaded: F, onClose: C },
                r,
              )),
              (g[37] = E),
              (g[38] = A),
              (g[39] = C),
              (g[40] = y),
              (g[41] = F),
              (g[42] = r),
              (g[43] = e),
              (g[44] = t))
            : (t = g[44]),
          t
        )
      }
      if ("unavailable" === R) {
        let e
        return (
          g[45] !== H || g[46] !== C || g[47] !== V || g[48] !== z
            ? ((e = (0, i.jsx)(e2, { title: z, subtitle: V, copyLink: H, onClose: C })),
              (g[45] = H),
              (g[46] = C),
              (g[47] = V),
              (g[48] = z),
              (g[49] = e))
            : (e = g[49]),
          e
        )
      }
      let J = `${N}:${P}:${f.type}:${f.id}`
      return (
        g[50] !== j ||
        g[51] !== w ||
        g[52] !== X ||
        g[53] !== H ||
        g[54] !== b ||
        g[55] !== C ||
        g[56] !== y ||
        g[57] !== V ||
        g[58] !== J ||
        g[59] !== f ||
        g[60] !== z
          ? ((m = (0, i.jsx)(
              e3,
              {
                isSharingOwner: X,
                comments: w,
                additionalSettings: j,
                target: f,
                pageId: y,
                title: z,
                subtitle: V,
                copyLink: H,
                loadingAccessRows: b,
                onClose: C,
              },
              J,
            )),
            (g[50] = j),
            (g[51] = w),
            (g[52] = X),
            (g[53] = H),
            (g[54] = b),
            (g[55] = C),
            (g[56] = y),
            (g[57] = V),
            (g[58] = J),
            (g[59] = f),
            (g[60] = z),
            (g[61] = m))
          : (m = g[61]),
        m
      )
    }
    function e2(e) {
      let t,
        r,
        n,
        s,
        l,
        o = (0, a.c)(21),
        {
          title: c,
          subtitle: d,
          copyLink: u,
          loadingAccessRows: p,
          onClose: m,
          onRequestClose: g,
          onPortalContainerChange: f,
          confirmation: y,
        } = e,
        x = (0, h.gh)(Y.u),
        v = (0, h.Ul)(O.v0)
      o[0] !== m || o[1] !== g
        ? ((t = () => {
            g?.() !== "deny" && m()
          }),
          (o[0] = m),
          (o[1] = g),
          (o[2] = t))
        : (t = o[2])
      let b = t,
        w = "loading" === v,
        k = "unavailable" === v ? null : u
      return (
        o[3] !== b || o[4] !== k
          ? ((r = (0, i.jsx)(eO.r, {
              onCancel: b,
              onClose: b,
              hasPendingAccessChange: !1,
              hasPendingInvitees: !1,
              isSaving: !1,
              copyLink: k,
            })),
            (o[3] = b),
            (o[4] = k),
            (o[5] = r))
          : (r = o[5]),
        o[6] !== y || o[7] !== r
          ? ((n = (0, i.jsxs)(i.Fragment, { children: [r, y] })), (o[6] = y), (o[7] = r), (o[8] = n))
          : (n = o[8]),
        o[9] !== x || o[10] !== v
          ? ((s = (0, i.jsx)(I.OO, {
              children:
                "unavailable" === v
                  ? (0, i.jsx)(M.l, {
                      role: "status",
                      content: (0, i.jsx)(_.A, {
                        id: "codex.space.driveSharing.managementUnavailable",
                        defaultMessage:
                          "Your admin has turned off sharing for your account. Ask your admin to enable sharing.",
                      }),
                    })
                  : (0, i.jsx)(ee.DN, {
                      isLoading: "loading" === v,
                      onRetry: () => {
                        x.get(O.Qv).refetch()
                      },
                    }),
            })),
            (o[9] = x),
            (o[10] = v),
            (o[11] = s))
          : (s = o[11]),
        o[12] !== p ||
        o[13] !== f ||
        o[14] !== g ||
        o[15] !== d ||
        o[16] !== w ||
        o[17] !== n ||
        o[18] !== s ||
        o[19] !== c
          ? ((l = (0, i.jsx)(e_.U, {
              isLoading: w,
              loadingAccessRows: p,
              title: c,
              subtitle: d,
              onRequestClose: g,
              onPortalContainerChange: f,
              footer: n,
              children: s,
            })),
            (o[12] = p),
            (o[13] = f),
            (o[14] = g),
            (o[15] = d),
            (o[16] = w),
            (o[17] = n),
            (o[18] = s),
            (o[19] = c),
            (o[20] = l))
          : (l = o[20]),
        l
      )
    }
    function e3(e) {
      let t,
        r,
        d,
        p,
        g,
        x,
        b,
        A,
        N,
        L,
        P,
        D,
        R,
        T,
        $,
        K,
        V,
        B,
        X,
        et,
        er,
        ei,
        ea,
        en,
        el,
        eo,
        ed,
        eu,
        ep,
        ev,
        eS,
        eq,
        eL,
        eD,
        eT,
        e$,
        eG,
        eK,
        eV,
        eQ,
        eB,
        eX,
        eY,
        eZ,
        e1,
        e3,
        tx,
        tv,
        tb,
        tw,
        tA,
        tS,
        tC,
        tO,
        tE,
        tq,
        tU,
        tN,
        tL,
        tP,
        tD = (0, a.c)(227),
        {
          isSharingOwner: tR,
          target: tT,
          pageId: t$,
          title: tF,
          subtitle: tG,
          copyLink: tW,
          loadingAccessRows: tK,
          comments: tz,
          additionalSettings: tV,
          onClose: tQ,
        } = e,
        tH = (0, h.gh)(Y.u),
        tB = (0, y.A)(),
        { data: tX } = (0, S.oV)(),
        tY = (0, h.Ul)(W.pagesEnabled$),
        tZ = "entry" === tT.type || tY,
        tJ = (0, h.Ul)(O.v0),
        t0 = (0, h.Ul)(W.i$),
        t1 = (0, h.Ul)(O.Uw),
        t2 = (0, h.Ul)(Q.DO),
        t3 = (0, h.Ul)(k.chatGptAuthenticatedUserId$),
        t4 = tX?.accounts?.find((e) => e.id === t2 && "workspace" === e.structure),
        t5 = { ...tT, includeInheritedAccess: !0, inheritedOnly: !0 }
      tD[0] !== tH.query || tD[1] !== tT
        ? ((t = tH.query.getOptions(F.e2, tT)), (tD[0] = tH.query), (tD[1] = tT), (tD[2] = t))
        : (t = tD[2])
      let t6 = t
      tD[3] !== t2 || tD[4] !== tT || tD[5] !== t3
        ? ((r = { accountId: t2, userId: t3, target: tT }), (tD[3] = t2), (tD[4] = tT), (tD[5] = t3), (tD[6] = r))
        : (r = tD[6])
      let t7 = (0, h.uO)(ez.C, r),
        t8 = (0, h.Ul)(t7.unconfirmed$),
        t9 = (0, h.Ul)(t7.acceptedPageChanges$)
      tD[7] !== t2 || tD[8] !== tT || tD[9] !== t3
        ? ((d = { accountId: t2, userId: t3, target: tT }), (tD[7] = t2), (tD[8] = tT), (tD[9] = t3), (tD[10] = d))
        : (d = tD[10])
      let re = (0, h._U)(ez.y, d),
        rt = (0, h.Ul)(t7.completedSpaceChanges$),
        rr = tZ && "available" === tJ && null != t2 && null != t3
      ;(tD[11] !== rt
        ? ((p = () => (!(rt.length > 0) && !!l.t.isOnline()) || "always"), (tD[11] = rt), (tD[12] = p))
        : (p = tD[12]),
        tD[13] !== t6 || tD[14] !== rr || tD[15] !== p
          ? ((g = { ...t6, enabled: rr, staleTime: eP.D.THIRTY_SECONDS, refetchOnMount: p }),
            (tD[13] = t6),
            (tD[14] = rr),
            (tD[15] = p),
            (tD[16] = g))
          : (g = tD[16]))
      let {
          data: ri,
          isPending: ra,
          fetchStatus: rn,
          isStale: rs,
          isError: rl,
          isFetchedAfterMount: ro,
          error: rc,
          refetch: rd,
        } = (0, s.I)(g),
        [ru, rp] = (0, f.useState)(),
        [rm, rh] = (0, f.useState)(),
        [rg, rf] = (0, f.useState)(!1),
        r_ = tH.query.getOptions(F.e2, t5),
        ry = tZ && "available" === tJ && t6.enabled && null != ri && !rl
      ;(tD[17] !== ri || tD[18] !== tT.type
        ? ((x = (e) =>
            "page" !== tT.type || null == ri || null == e.state.data || (0, F.Vv)(ri, e.state.data)
              ? eP.D.THIRTY_SECONDS
              : 0),
          (tD[17] = ri),
          (tD[18] = tT.type),
          (tD[19] = x))
        : (x = tD[19]),
        tD[20] !== tT.type
          ? ((b = "page" === tT.type && { refetchOnMount: !0 }), (tD[20] = tT.type), (tD[21] = b))
          : (b = tD[21]),
        tD[22] !== b || tD[23] !== r_ || tD[24] !== ry || tD[25] !== x
          ? ((A = { ...r_, enabled: ry, staleTime: x, ...b, refetchOnWindowFocus: !1 }),
            (tD[22] = b),
            (tD[23] = r_),
            (tD[24] = ry),
            (tD[25] = x),
            (tD[26] = A))
          : (A = tD[26]))
      let {
        data: rx,
        isSuccess: rv,
        isPending: rb,
        isFetchedAfterMount: rw,
        error: rk,
        isStale: rj,
        fetchStatus: rA,
        refetch: rS,
      } = (0, s.I)(A)
      tD[27] !== ri || tD[28] !== rx || tD[29] !== tT.type
        ? ((N = "page" === tT.type && null != rx && !(0, F.Vv)(ri, rx)),
          (tD[27] = ri),
          (tD[28] = rx),
          (tD[29] = tT.type),
          (tD[30] = N))
        : (N = tD[30])
      let rM = N,
        rI = rv && !rM,
        rC = "page" === tT.type && rI && !rw,
        rO = rI && !rC
      tD[31] !== tZ || tD[32] !== rw || tD[33] !== rk || tD[34] !== rc || tD[35] !== ro
        ? ((L = !tZ || [ro ? rc : null, rw ? rk : null].some(t_)),
          (tD[31] = tZ),
          (tD[32] = rw),
          (tD[33] = rk),
          (tD[34] = rc),
          (tD[35] = ro),
          (tD[36] = L))
        : (L = tD[36])
      let rE = L,
        rq = rE || !rO || rj || "idle" !== rA ? void 0 : rx,
        rU = rq?.inherited_workspace_link_access
      "page" === tT.type && (null != rq || rE || rM) && rm !== rU && rh(rU)
      let rN = rx?.inherited_workspace_link_access,
        rL =
          !rE &&
          !rM &&
          ((rI && ("idle" === rA || rC)) || (rw && (rg || null != rk) && ("page" !== tT.type || rm === rN)))
            ? rN
            : void 0
      tD[37] !== rU || tD[38] !== rL
        ? ((P = rU ?? (rL && { ...rL, sources: rL.sources.map(tf) })), (tD[37] = rU), (tD[38] = rL), (tD[39] = P))
        : (P = tD[39])
      let rP = P,
        rD = ra || "paused" === rn || (rs && "idle" !== rn)
      tD[40] !== ri || tD[41] !== rl || tD[42] !== ra || tD[43] !== tJ || tD[44] !== tT.type
        ? ((D =
            "available" === tJ && !ra && !rl && ("page" === tT.type || (null != ri && (0, F.TO)(ri))) ? ri : void 0),
          (tD[40] = ri),
          (tD[41] = rl),
          (tD[42] = ra),
          (tD[43] = tJ),
          (tD[44] = tT.type),
          (tD[45] = D))
        : (D = tD[45])
      let rR = D
      tD[46] !== rR ? ((R = (0, eA.x)(rR)), (tD[46] = rR), (tD[47] = R)) : (R = tD[47])
      let rT = R,
        r$ = rq?.inherited_access,
        rF = r$
      if ("page" === tT.type) {
        let e = ru
        if (rE) e = "denied"
        else if (rR && rq) {
          let t = rq.inherited_access
          e = t?.complete ? t : void 0
        } else "denied" !== e && rM && (e = void 0)
        ;(e !== ru && rp(e), (r$ = "denied" === e ? void 0 : e), (rF = "denied" !== e && rI ? rx.inherited_access : r$))
      }
      ;(rR || ((r$ = void 0), (rF = void 0)),
        tD[48] !== rR || tD[49] !== t3
          ? ((T = null == rR ? null : (0, F.f9)(rR)),
            ($ = t3?.split("__")[0]),
            (K = T?.principal_id.split("__")[0]),
            (tD[48] = rR),
            (tD[49] = t3),
            (tD[50] = T),
            (tD[51] = $),
            (tD[52] = K))
          : ((T = tD[50]), ($ = tD[51]), (K = tD[52])))
      let rG = K
      tD[53] !== rw || tD[54] !== tB || tD[55] !== t5 || tD[56] !== tH || tD[57] !== tT
        ? ((V = function (e, t) {
            if ((0, eA.d)(t))
              return void tH
                .get(C.Id)
                .danger(
                  "invite" === e.action
                    ? tB.formatMessage({
                        id: "codex.pages.sharing.paused.invite",
                        defaultMessage: "Your invitation wasn\u2019t sent. New sharing is temporarily paused.",
                      })
                    : tB.formatMessage({
                        id: "codex.pages.sharing.paused.update",
                        defaultMessage: "New sharing is temporarily paused. Try again later.",
                      }),
                  { errorAnalytics: { toastId: "sharingDialog.mutate.paused" } },
                )
            let r = t instanceof eR.FetchError && 409 === t.status ? (0, j.pZ)(t) : null,
              i =
                (t instanceof Error && "space_sharing_inherited_access" === t.message) ||
                "This recipient already inherits this access from an ancestor. Edit sharing at that source." === r ||
                r?.startsWith("This recipient already inherits equal or stronger access"),
              a = tH.get(F.e2, t5),
              n = tH.query.getData(F.e2, tT),
              s =
                i &&
                a.isSuccess &&
                ("page" !== tT.type || (rw && (0, F.Vv)(n, a.data))) &&
                !a.isStale &&
                "idle" === a.fetchStatus &&
                "available" === tH.get(O.v0)
                  ? tk(
                      a.data,
                      "invite" === e.action ? e.recipient : n?.shares.find((t) => t.share_id === e.shareId)?.recipient,
                    )
                  : void 0
            tH.get(C.Id).danger(
              null != s
                ? tB.formatMessage(
                    {
                      id: "codex.space.driveSharing.inheritedAccessConflictSource",
                      defaultMessage:
                        "This recipient already has access through {kind, select, page {a parent page} entry {a parent folder} other {the space}}",
                    },
                    { kind: s.kind },
                  )
                : (!i && r) || tB.formatMessage(tI.saveError),
              { errorAnalytics: { toastId: "sharingDialog.mutate.saveError" } },
            )
          }),
          (tD[53] = rw),
          (tD[54] = tB),
          (tD[55] = t5),
          (tD[56] = tH),
          (tD[57] = tT),
          (tD[58] = V))
        : (V = tD[58])
      let rW = V
      ;(tD[59] !== t2 || tD[60] !== t3
        ? ((B = ["space", "save-library-sharing", t3, t2]), (tD[59] = t2), (tD[60] = t3), (tD[61] = B))
        : (B = tD[61]),
        tD[62] !== t2 || tD[63] !== tH || tD[64] !== rW || tD[65] !== tT.type || tD[66] !== t3
          ? ((X = async (e) => {
              let {
                changes: t,
                signal: r,
                telemetry: i,
                initialSharing: a,
                workspaceChangeIndex: n,
                workspaceChange: s,
              } = e
              r.throwIfAborted()
              let l = await (0, F.X5)(
                tH,
                t,
                i,
                a,
                r,
                void 0,
                (e, t) => {
                  t.catch((t) => {
                    tH.get(Q.DO) === t2 &&
                      tH.get(k.chatGptAuthenticatedUserId$) === t3 &&
                      ("entry" === tT.type || tH.get(W.pagesEnabled$)) &&
                      !(t instanceof Error && "AbortError" === t.name) &&
                      rW(e, t)
                  })
                },
                void 0,
                s,
              )
              r.aborted || tH.queryClient.invalidateQueries({ queryKey: ["pages-sharing-recent-recipients", t2, t3] })
              let o = l[n],
                c = !1
              if (
                !r.aborted &&
                ("entry" === tT.type || tH.get(W.pagesEnabled$)) &&
                o?.status === "rejected" &&
                ((o.reason instanceof eR.FetchError && [403, 404].includes(o.reason.status)) ||
                  (o.reason instanceof Error && "sharing_access_unavailable" === o.reason.message))
              ) {
                let { data: e, isSuccess: t } = await tH.get(O.Qv).refetch()
                c =
                  t &&
                  e?.includes("library_sharing_management_available") === !0 &&
                  !e.includes("library_workspace_link_sharing_available")
              }
              return { results: l, workspaceSharingDisabled: c }
            }),
            (tD[62] = t2),
            (tD[63] = tH),
            (tD[64] = rW),
            (tD[65] = tT.type),
            (tD[66] = t3),
            (tD[67] = X))
          : (X = tD[67]),
        tD[68] !== B || tD[69] !== X
          ? ((et = { mutationKey: B, mutationFn: X, networkMode: "always" }), (tD[68] = B), (tD[69] = X), (tD[70] = et))
          : (et = tD[70]))
      let rK = (0, o.n)(et, tH.queryClient)
      tD[71] !== t2 || tD[72] !== t3
        ? ((er = {
            filters: { mutationKey: ["space", "save-library-sharing", t3, t2], status: "pending", exact: !0 },
            select: tg,
          }),
          (tD[71] = t2),
          (tD[72] = t3),
          (tD[73] = er))
        : (er = tD[73])
      let rz = (0, c.S)(er, tH.queryClient)
      tD[74] !== tT.id || tD[75] !== tT.type
        ? ((ei = (e) => (e?.changes ?? []).filter((e) => e.target.type === tT.type && e.target.id === tT.id)),
          (tD[74] = tT.id),
          (tD[75] = tT.type),
          (tD[76] = ei))
        : (ei = tD[76])
      let rV = rz.flatMap(ei)
      tD[77] === Symbol.for("react.memo_cache_sentinel")
        ? ((ea = { draft: new Map(), invitees: [] }), (tD[77] = ea))
        : (ea = tD[77])
      let [rQ, rH] = (0, f.useState)(ea),
        { draft: rB, invitees: rX } = rQ,
        [rY, rZ] = (0, f.useState)(null),
        [rJ, r0] = (0, f.useState)(!1),
        [r1, r2] = (0, f.useState)(!1),
        r3 = (0, f.useRef)(null),
        r4 = (0, f.useRef)(null),
        r5 = (0, f.useRef)(!1),
        r6 = (0, f.useRef)(null),
        r7 = (0, f.useRef)(null)
      ;(tD[78] !== tH || tD[79] !== tT.type
        ? ((en = () => {
            var e, t
            let r, i, a, n, s, l, o, c
            if ("entry" === tT.type) return
            let d =
              ((e = (0, w.dj)(tH)),
              (t = { target_type: tT.type, backing_type: "drive" }),
              (r = crypto.randomUUID()),
              (i = (0, ex.m7)({ attributes: ej(t, r), name: "pages.sharing.attempt" })),
              (a = i?.trace ?? void 0),
              (n = { current_access: 0, confirmation: 0 }),
              (s = 0),
              (l = !1),
              (o = !1),
              (c = () => {
                l && 0 === s && !o && ((o = !0), i?.finish(void 0, { outcome: "expected", reason: "dialog_closed" }))
              }),
              {
                dispose: () => {
                  ;((l = !0), c())
                },
                nextRetryOrdinal: (e) => {
                  var t
                  let r = 0 === (t = n[e]) ? "initial" : 1 === t ? "retry_1" : "retry_2_plus"
                  return ((n[e] += 1), r)
                },
                startPhase: ({ operation: i, phase: n, retryOrdinal: l, searchMode: o, recipientLookupScope: d }) => {
                  var u, p, m, h, g, f, _, y
                  let x,
                    v = performance.now(),
                    b = {
                      ...t,
                      operation: i,
                      phase: n,
                      retry_ordinal: l,
                      search_mode: o,
                      ...(null == d ? {} : { recipient_lookup_scope: d }),
                    },
                    w = {
                      backingType: t.backing_type,
                      operation: i,
                      phase: n,
                      retryOrdinal: l,
                      searchMode: o,
                      targetType: t.target_type,
                      ...(null == d ? {} : { recipientLookupScope: d }),
                    }
                  e.count("codex_pages", "sharing_phase_started", b)
                  let k =
                      ((u = a),
                      (p = t),
                      (m = r),
                      (h = i),
                      (g = n),
                      (f = l),
                      (_ = o),
                      (y = d),
                      null == u
                        ? null
                        : (0, ex.m7)({
                            attributes: {
                              ...ej(p, m),
                              "sharing.operation": h,
                              "sharing.phase": g,
                              "sharing.retry_ordinal": f,
                              "sharing.search_mode": _,
                              ...(null == y ? {} : { "sharing.recipient_lookup_scope": y }),
                            },
                            name: `pages.sharing.${g}`,
                            trace: u,
                          })),
                    j =
                      k?.trace ??
                      (function (e) {
                        let t = e?.traceparent.split("-")[1]
                        if (null != t)
                          return {
                            traceparent: `00-${t}-${[...crypto.getRandomValues(new Uint8Array(8))].map((e) => e.toString(16).padStart(2, "0")).join("")}-01`,
                            tracestate: e?.tracestate,
                          }
                      })(a),
                    A = !1
                  ;((s += 1), eb("started", w, r, j))
                  let S = (t, i, a, n) => {
                      var l
                      if (A) return
                      ;((A = !0), (s -= 1))
                      let o = Math.max(0, performance.now() - v),
                        d = {
                          ...b,
                          ambiguous_commit: a ? "true" : "false",
                          outcome: t,
                          reason: i,
                          roster_size_bucket: ek(n),
                        }
                      ;(e.count("codex_pages", "sharing_phase_result", d),
                        e.hist("codex_pages", "sharing_phase_latency_ms", d, o),
                        eb(
                          "finished",
                          { ...w, ambiguousCommit: a, outcome: t, reason: i, rosterSizeBucket: ek(n) },
                          r,
                          j,
                          o,
                          x,
                        ),
                        k?.finish(void 0, {
                          outcome: "success" === (l = t) ? "success" : "cancelled" === l ? "aborted" : "failure",
                          reason: i,
                        }),
                        c())
                    },
                    M = (function (e) {
                      if (null != e)
                        return {
                          traceparent: e.traceparent,
                          ...(null == e.tracestate ? {} : { tracestate: e.tracestate }),
                        }
                    })(j)
                  return {
                    requestOptions:
                      null == M
                        ? {}
                        : {
                            additionalHeaders: M,
                            onResponseHeaders: (e) => {
                              null != (x = e.get("x-request-id") ?? void 0) &&
                                eb("request_correlated", w, r, j, void 0, x)
                            },
                          },
                    complete: (e) => S("success", "none", !1, e),
                    fail: (e, t = !1) => S("failure", e, t),
                    cancel: (e = "dialog_closed", t = !1) => S("cancelled", e, t),
                  }
                },
              })
            return (
              (r4.current = d),
              (r6.current = d.startPhase({
                operation: "read_current_access",
                phase: "current_access",
                retryOrdinal: d.nextRetryOrdinal("current_access"),
                searchMode: "none",
              })),
              () => {
                ;(r6.current?.cancel(), d.dispose(), r4.current === d && (r4.current = null))
              }
            )
          }),
          (tD[78] = tH),
          (tD[79] = tT.type),
          (tD[80] = en))
        : (en = tD[80]),
        tD[81] !== tH || tD[82] !== tT.id || tD[83] !== tT.type
          ? ((el = [tH, tT.id, tT.type]), (tD[81] = tH), (tD[82] = tT.id), (tD[83] = tT.type), (tD[84] = el))
          : (el = tD[84]),
        (0, f.useLayoutEffect)(en, el),
        tD[85] === Symbol.for("react.memo_cache_sentinel")
          ? ((eo = () => () => {
              r7.current?.cancel()
            }),
            (tD[85] = eo))
          : (eo = tD[85]),
        tD[86] !== t2 || tD[87] !== tZ || tD[88] !== tT.id || tD[89] !== tT.type || tD[90] !== t3
          ? ((ed = [t2, t3, tT.id, tT.type, tZ]),
            (tD[86] = t2),
            (tD[87] = tZ),
            (tD[88] = tT.id),
            (tD[89] = tT.type),
            (tD[90] = t3),
            (tD[91] = ed))
          : (ed = tD[91]),
        (0, f.useLayoutEffect)(eo, ed),
        tD[92] !== tH.node.graph
          ? ((eu = () => tH.node.graph.signal$(null, "")), (tD[92] = tH.node.graph), (tD[93] = eu))
          : (eu = tD[93]))
      let [r8] = (0, f.useState)(eu),
        r9 = (0, f.useRef)(null),
        [ie, it] = (0, f.useState)(),
        ir = (0, f.useRef)("role-library-folder-viewer"),
        ii = (0, h._U)(e0, "page" === tT.type ? tT.id : null),
        ia = "site" === ii,
        is = !ia && "granola_presentation" !== ii,
        il = rR?.allowed_roles.filter((e) => "role-library-folder-commenter" !== e || is)
      tD[94] !== tZ || tD[95] !== rl || tD[96] !== rD || tD[97] !== tJ || tD[98] !== rR
        ? ((ep = tZ && !rD && "available" === tJ && !rl && null != rR && (0, F.TO)(rR)),
          (tD[94] = tZ),
          (tD[95] = rl),
          (tD[96] = rD),
          (tD[97] = tJ),
          (tD[98] = rR),
          (tD[99] = ep))
        : (ep = tD[99])
      let io = ep,
        ic = (0, h.Ul)(!!io && "entry" !== tT.type && eU.A),
        id = (0, h._U)(eN.JW, "2259660874") && "entry" !== tT.type,
        iu = (0, h.Ul)(rR?.workspace_id != null && rR.workspace_id === t2 ? U.e : null)
      tD[100] !== rS
        ? ((ev = function () {
            rS({ cancelRefetch: !1 })
          }),
          (tD[100] = rS),
          (tD[101] = ev))
        : (ev = tD[101])
      let ip = ev
      if (
        (tD[102] !== rl || tD[103] !== rD || tD[104] !== rR
          ? ((eS = () => {
              if (rD) {
                if (null == r6.current) {
                  let e = r4.current
                  r6.current =
                    e?.startPhase({
                      operation: "read_current_access",
                      phase: "current_access",
                      retryOrdinal: e.nextRetryOrdinal("current_access") ?? "initial",
                      searchMode: "none",
                    }) ?? null
                }
                return
              }
              let e = r6.current
              null != e &&
                ((r6.current = null), rl || null == rR ? e.fail("access_failed") : e.complete(rR.shares.length + 1))
            }),
            (eq = [rl, rD, rR]),
            (tD[102] = rl),
            (tD[103] = rD),
            (tD[104] = rR),
            (tD[105] = eS),
            (tD[106] = eq))
          : ((eS = tD[105]), (eq = tD[106])),
        (0, f.useLayoutEffect)(eS, eq),
        null == t2 || null == t3 || !tZ)
      )
        return null
      tD[107] !== rB.size || tD[108] !== rX
        ? ((eL = () => (rB.size > 0 || rX.length > 0 ? (r2(!0), "deny") : "allow")),
          (tD[107] = rB.size),
          (tD[108] = rX),
          (tD[109] = eL))
        : (eL = tD[109])
      let im = eL
      tD[110] === Symbol.for("react.memo_cache_sentinel")
        ? ((eD = (e) => {
            r3.current = e
          }),
          (tD[110] = eD))
        : (eD = tD[110])
      let ih = eD
      tD[111] !== r1 || tD[112] !== tQ
        ? ((eT = r1
            ? (0, i.jsx)(es.M, {
                variant: "sharing",
                open: !0,
                getFallbackFocus: () => r3.current?.closest('[role="dialog"]') ?? null,
                onOpenChange: r2,
                onDiscard: tQ,
              })
            : null),
          (tD[111] = r1),
          (tD[112] = tQ),
          (tD[113] = eT))
        : (eT = tD[113])
      let ig = eT
      if ("available" !== tJ) {
        let e
        return (
          tD[114] !== tW ||
          tD[115] !== ig ||
          tD[116] !== tK ||
          tD[117] !== tQ ||
          tD[118] !== im ||
          tD[119] !== ih ||
          tD[120] !== tG ||
          tD[121] !== tF
            ? ((e = (0, i.jsx)(e2, {
                title: tF,
                subtitle: tG,
                copyLink: tW,
                loadingAccessRows: tK,
                onClose: tQ,
                onRequestClose: im,
                onPortalContainerChange: ih,
                confirmation: ig,
              })),
              (tD[114] = tW),
              (tD[115] = ig),
              (tD[116] = tK),
              (tD[117] = tQ),
              (tD[118] = im),
              (tD[119] = ih),
              (tD[120] = tG),
              (tD[121] = tF),
              (tD[122] = e))
            : (e = tD[122]),
          e
        )
      }
      let i_ = rV.length > 0
      tD[123] !== rR?.shares || tD[124] !== rR?.shares.some
        ? ((e$ = (e) => {
            let { change: t, share: r } = e
            return "invite" === t.action && !rR?.shares.some((e) => (0, F.hk)(e.recipient) === (0, F.hk)(r.recipient))
          }),
          (tD[123] = rR?.shares),
          (tD[124] = rR?.shares.some),
          (tD[125] = e$))
        : (e$ = tD[125])
      let iy = t9.filter(e$),
        ix = new Map([...rV, ...iy.map(th)].filter(tm).reverse().map(tp)),
        iv = [...rB.values()].some(
          (e) =>
            "invite" === e.action &&
            iy.some((t) => {
              let { share: r } = t
              return (0, F.hk)(r.recipient) === (0, F.hk)(e.recipient)
            }),
        ),
        ib = eJ.filter((e) => il?.includes(e)).map(tu)
      tD[126] !== rR?.shares || tD[127] !== rR?.shares.find
        ? ((eG = function (e, t) {
            let r = rR?.shares.find((t) => t.share_id === e)
            return r?.status !== "active" || eJ.indexOf(t) > eJ.findIndex((e) => e === r.role_id)
          }),
          (tD[126] = rR?.shares),
          (tD[127] = rR?.shares.find),
          (tD[128] = eG))
        : (eG = tD[128])
      let iw = eG
      tD[129] !== rB || tD[130] !== rX || tD[131] !== iw || tD[132] !== rT
        ? ((eK =
            rT &&
            (rX.length > 0 ||
              [...rB.values()].some(
                (e) => "invite" === e.action || ("update" === e.action && iw(e.shareId, e.roleId)),
              ))),
          (tD[129] = rB),
          (tD[130] = rX),
          (tD[131] = iw),
          (tD[132] = rT),
          (tD[133] = eK))
        : (eK = tD[133])
      let ik = eK,
        ij = new Map(rR?.shares.map(td))
      for (let { change: e, share: t } of [...rt, ...re]) {
        if (null == rR) break
        if ("remove" === e.action) {
          ij.delete(e.shareId)
          continue
        }
        let r = ij.get(t.share_id)
        if (null == r && [...ij.values()].some((e) => (0, F.hk)(e.recipient) === (0, F.hk)(t.recipient))) continue
        let i = "invite" === e.action ? e.invitee : void 0
        ij.set(t.share_id, {
          ...t,
          ...r,
          role_id: e.roleId,
          recipient_display_name: r?.recipient_display_name ?? t.recipient_display_name ?? i?.label,
          recipient_email: r?.recipient_email ?? t.recipient_email ?? i?.secondaryLabel,
          recipient_avatar_url: r?.recipient_avatar_url ?? t.recipient_avatar_url,
        })
      }
      let iA = new Set()
      for (let e of [...[...rB.values()].filter(tc), ...rV])
        if ("invite" === e.action && null != rR) {
          let t = (0, F.hk)(e.recipient),
            r = [...ij.values()].find((e) => (0, F.hk)(e.recipient) === t),
            i = r?.share_id ?? e.invitee?.id ?? t
          ;(ij.set(i, {
            ...r,
            share_id: i,
            inviter: r?.inviter ?? rR.owner,
            recipient: e.recipient,
            role_id: e.roleId,
            status: r?.status ?? "pending",
            recipient_display_name: r?.recipient_display_name ?? e.invitee?.label,
            recipient_email: r?.recipient_email ?? e.invitee?.secondaryLabel,
          }),
            rV.includes(e) && iA.add(i))
        } else if ("remove" === e.action) (ij.delete(e.shareId), iA.add(e.shareId))
        else if ("update" === e.action) {
          let t = ij.get(e.shareId)
          ;(null != t && ij.set(e.shareId, { ...t, role_id: e.roleId }), iA.add(e.shareId))
        }
      let iS = new Map(),
        iM = new Map()
      for (let e of ij.values()) {
        let t = (0, F.hk)(e.recipient)
        ;(iS.has(t) || iS.set(t, e), iM.set(t, "pending" === e.status ? "pending" : "existing"))
      }
      let iI = iS.get(`workspace:${t2}`)
      tD[134] !== t2 || tD[135] !== rR?.shares || tD[136] !== rR?.shares.find
        ? ((eV = rR?.shares.find(
            (e) =>
              "active" === e.status &&
              "principal" === e.recipient.recipient_type &&
              "workspace" === e.recipient.principal_type &&
              e.recipient.principal_id === t2,
          )?.role_id),
          (tD[134] = t2),
          (tD[135] = rR?.shares),
          (tD[136] = rR?.shares.find),
          (tD[137] = eV))
        : (eV = tD[137])
      let iC = eV
      if (tD[138] !== re || tD[139] !== rR) {
        let e
        ;(tD[141] !== rR
          ? ((e = (e) => !rR?.shares.some((t) => t.share_id === e.share.share_id)), (tD[141] = rR), (tD[142] = e))
          : (e = tD[142]),
          (eQ = new Set(re.filter(e).map(to))),
          (tD[138] = re),
          (tD[139] = rR),
          (tD[140] = eQ))
      } else eQ = tD[140]
      let iO = eQ
      tD[143] !== t9 || tD[144] !== t2 || tD[145] !== rR
        ? ((eB = (e) => {
            let t =
              "invite" === e.action
                ? e.recipient
                : (rR?.shares.find((t) => t.share_id === e.shareId)?.recipient ??
                  t9.find((t) => t.share.share_id === e.shareId)?.share.recipient)
            return t?.recipient_type === "principal" && "workspace" === t.principal_type && t.principal_id === t2
          }),
          (tD[143] = t9),
          (tD[144] = t2),
          (tD[145] = rR),
          (tD[146] = eB))
        : (eB = tD[146])
      let iE = rV.some(eB),
        iq = rB.get("workspace"),
        iU = iq?.action === "remove" ? null : (iq?.roleId ?? iI?.role_id),
        iN = null != iq && rR?.workspace_id != null && (!rO || !(0, G.kH)(rx, iq)),
        iL = iN && 1 === rB.size && 0 === rX.length,
        iP = new Map()
      for (let [e, t] of rB) {
        let r = "invite" === t.action ? (iS.get((0, F.hk)(t.recipient))?.share_id ?? e) : t.shareId
        iP.set(r, { key: e, change: t })
      }
      let iD = [...ij.values()],
        iR = iD.filter(
          (e) =>
            e !== iI &&
            iP.get(e.share_id)?.change.action !== "remove" &&
            ("principal" !== e.recipient.recipient_type ||
              "user" !== e.recipient.principal_type ||
              (e.recipient.principal_id.split("__")[0] !== t3?.split("__")[0] &&
                e.recipient.principal_id.split("__")[0] !== rR?.owner.principal_id.split("__")[0])),
        ),
        iT = iR.find((e) => (0, F.hk)(e.recipient) === `user:${T?.principal_id}`),
        i$ = rR?.workspace_id != null || null != t4,
        iF = "page" === tT.type && (!rI || rx.inherited_access?.complete !== !0),
        iG = t0 && i$ && (!rI || rP?.complete !== !0),
        iW = rb || "idle" !== rA,
        iK = rg || "idle" !== rA
      tD[147] !== rI || tD[148] !== rx || tD[149] !== rR
        ? ((eX = null != rR && rI && rx.workspace_id === rR.workspace_id ? (0, G.Ql)(rx) : void 0),
          (tD[147] = rI),
          (tD[148] = rx),
          (tD[149] = rR),
          (tD[150] = eX))
        : (eX = tD[150])
      let iz = eX,
        iV =
          id && rR?.workspace_id === t2
            ? (eJ.findLast((e) => e === iU || e === iz) ??
              ("page" !== tT.type || (rO && rx.inherited_workspace_link_access?.complete === !0)
                ? void 0
                : "role-library-folder-viewer"))
            : void 0,
        iQ = function (e) {
          let t = ie ?? iV ?? E.F2.folder[(0, eI.x)(e.some(tl))]
          return il?.includes(t) ? t : (eJ.find((e) => il?.includes(e)) ?? t)
        },
        iH = iQ(rX)
      tD[151] === Symbol.for("react.memo_cache_sentinel")
        ? ((eY = function (e) {
            ;((ir.current = e ?? "role-library-folder-viewer"), it(e))
          }),
          (tD[151] = eY))
        : (eY = tD[151])
      let iB = eY,
        iX = iD.find(
          (e) =>
            "principal" === e.recipient.recipient_type &&
            "user" === e.recipient.principal_type &&
            e.recipient.principal_id.split("__")[0] === t3?.split("__")[0],
        ),
        iY =
          iX?.recipient.recipient_type === "principal" && "user" === iX.recipient.principal_type
            ? iX.recipient.principal_id
            : (t4?.account_user_id ?? null)
      tD[152] !== tB ? ((eZ = tB.formatMessage(tI.self)), (tD[152] = tB), (tD[153] = eZ)) : (eZ = tD[153])
      let iZ = eZ
      rR?.caller_permissions.includes("library_folder.write")
        ? (e1 = "editor")
        : rR?.caller_permissions.includes("library_file.comment")
          ? (e1 = "commenter")
          : rR?.caller_permissions.includes("library_folder.read") && (e1 = "viewer")
      let iJ = rR?.shares.filter((e) => iP.get(e.share_id)?.change.action === "remove")
      for (let e of (tD[154] !== rR?.shares
        ? ((e3 = rR?.shares ?? []), (tD[154] = rR?.shares), (tD[155] = e3))
        : (e3 = tD[155]),
      e3))
        iA.has(e.share_id) && iM.set((0, F.hk)(e.recipient), "existing")
      tD[156] !== iQ || tD[157] !== rC || tD[158] !== ip
        ? ((tx = function (e) {
            ;(e.length > 0 && rC && ip(), rH((t) => ({ ...t, invitees: e })), (ir.current = iQ(e)))
          }),
          (tD[156] = iQ),
          (tD[157] = rC),
          (tD[158] = ip),
          (tD[159] = tx))
        : (tx = tD[159])
      let i0 = tx
      tD[160] !== rC || tD[161] !== ip
        ? ((tv = function (e, t) {
            ;(t?.action === "remove" && rC && ip(),
              rH((r) => {
                let i = new Map(r.draft)
                return (null == t ? i.delete(e) : i.set(e, t), { ...r, draft: i })
              }))
          }),
          (tD[160] = rC),
          (tD[161] = ip),
          (tD[162] = tv))
        : (tv = tD[162])
      let i1 = tv
      tD[163] !== rR
        ? ((tb = function (e) {
            let t = rR?.shares.find((t) =>
              "invite" === e.action
                ? null != e.invitee && (0, F.hk)(t.recipient) === (0, F.hk)(e.recipient)
                : t.share_id === e.shareId,
            )
            return t?.role_id === "role-library-folder-editor" &&
              "principal" === t.recipient.recipient_type &&
              ("group" === t.recipient.principal_type || "workspace" === t.recipient.principal_type) &&
              ("remove" === e.action || "role-library-folder-editor" !== e.roleId)
              ? t
              : void 0
          }),
          (tD[163] = rR),
          (tD[164] = tb))
        : (tb = tD[164])
      let i2 = tb,
        i3 = [...rB.values()].map(i2).filter(ts),
        i4 = 1 === i3.length ? i3[0] : void 0,
        i5 = (e) => {
          let t, r, i
          if (
            !io ||
            "available" !== tH.get(O.v0) ||
            i_ ||
            ik ||
            iv ||
            iL ||
            (0 === rB.size && 0 === rX.length) ||
            (rX.length > 0 && !ib.some((e) => e.value === iH)) ||
            tH.get(Q.DO) !== t2 ||
            tH.get(k.chatGptAuthenticatedUserId$) !== t3
          )
            return
          if (
            !(void 0 !== e && e) &&
            rR?.owner.principal_id.split("__")[0] !== t3.split("__")[0] &&
            (iX?.status !== "active" || "role-library-folder-editor" !== iX.role_id) &&
            i3.length > 0
          )
            return void r0(!0)
          let a = !1,
            n = (0, Q.hI)(tH, t2, t3),
            s = n.signal,
            l = new Map(rB)
          for (let [e, t] of l) {
            if ("invite" !== t.action || null == t.invitee) continue
            let r = rR?.shares.find((e) => (0, F.hk)(e.recipient) === (0, F.hk)(t.recipient))
            null != r &&
              (l.delete(e), l.set(r.share_id, { action: "update", shareId: r.share_id, roleId: t.roleId, target: tT }))
          }
          for (let e of rX)
            l.set(e.id, { action: "invite", recipient: e.recipient, invitee: e, roleId: id ? iH : iQ([e]), target: tT })
          let o = u()(
            [...l],
            (e) => {
              let [, t] = e
              return !!i2(t)
            },
            tn,
            ta,
          )
          r7.current?.cancel("superseded")
          let c =
            "entry" === tT.type
              ? void 0
              : (function (e, t, r, i, a = []) {
                  let n,
                    s = performance.now(),
                    l = [...new Set(a)].map((r) =>
                      (0, ey.r)(e, {
                        action: r,
                        documentType: t.target_type,
                        backingType: t.backing_type,
                        completionMilestone: "ui_confirmed",
                        startedAtMs: s,
                      }),
                    ),
                    o = !1,
                    c = [],
                    d = !1,
                    u = !1,
                    p = !1,
                    m = r?.telemetry.nextRetryOrdinal("confirmation"),
                    h = new Set(),
                    g = (e) => {
                      if (("mutation" === e && (p = !0), null == r || null == m)) return null
                      let t = r.telemetry.startPhase({
                          operation: r.operation,
                          phase: e,
                          retryOrdinal: m,
                          searchMode: "none",
                        }),
                        i = { measurement: t, phase: e }
                      return (
                        h.add(i),
                        {
                          requestOptions: t.requestOptions,
                          complete: (e) => {
                            ;(h.delete(i), t.complete(e))
                          },
                          fail: (r, a) => {
                            ;(h.delete(i), "roster_refresh" !== e && (n = r), t.fail(r, a))
                          },
                          cancel: (e, r) => {
                            ;(h.delete(i), t.cancel(e, r))
                          },
                        }
                      )
                    },
                    f = g("durable_completion"),
                    _ = (r, i) => {
                      if (u) return
                      ;((u = !0),
                        clearTimeout(v),
                        document.removeEventListener("visibilitychange", y),
                        document.removeEventListener("freeze", x),
                        window.removeEventListener("pagehide", x, !0))
                      let a = Math.max(0, performance.now() - s),
                        n = { ...t, outcome: r, reason: i, completion_mode: o ? "submitted" : "completed" }
                      for (let t of ("visible" !== document.visibilityState
                        ? ((n.outcome = "excluded"), (n.reason = "backgrounded"))
                        : "excluded" !== r && a >= 3e4 && ((n.outcome = "timeout"), (n.reason = "deadline")),
                      e.count("codex_pages", "sharing_change_result", n),
                      l))
                        "timeout" === n.outcome || "excluded" === n.outcome
                          ? t.finish(n.outcome)
                          : "failure" === n.outcome
                            ? t.finish("failure")
                            : "partial_failure" === n.outcome
                              ? t.finish("unobserved")
                              : "cancelled" === n.outcome &&
                                ("superseded" === i
                                  ? t.finish("superseded")
                                  : "no_changes" === i
                                    ? t.finish("excluded")
                                    : t.finish("unobserved"))
                      "success" === n.outcome && e.hist("codex_pages", "sharing_change_latency_ms", n, a)
                    },
                    y = () => {
                      "visible" !== document.visibilityState && _("excluded", "backgrounded")
                    },
                    x = () => _("excluded", "suspended"),
                    v = setTimeout(() => _("timeout", "deadline"), 3e4)
                  return (
                    document.addEventListener("visibilitychange", y),
                    document.addEventListener("freeze", x),
                    window.addEventListener("pagehide", x, !0),
                    e.count("codex_pages", "sharing_change_started", t),
                    y(),
                    {
                      markSubmitted: () => {
                        for (let e of l)
                          try {
                            e.milestone("operation_accepted")
                          } catch {}
                      },
                      markAccepted: (e) => {
                        for (let e of ((o = !0), l)) e.milestone("operation_accepted")
                        null == e ? f?.cancel("accepted_only", !0) : c.push(e)
                      },
                      complete: () => {
                        for (let e of ((d = !o), l)) o ? e.finish("unobserved") : e.milestone("operation_committed")
                        ;(i?.(o ? "unknown" : "confirmed"),
                          c.length > 0
                            ? Promise.allSettled(c).then((e) => {
                                let t = e.find((e) => "rejected" === e.status)
                                t?.reason instanceof Error && "AbortError" === t.reason.name
                                  ? f?.cancel("context_changed", !0)
                                  : null != t
                                    ? f?.fail("request_failed", !0)
                                    : f?.complete()
                              })
                            : f?.complete(),
                          _("success", "none"))
                      },
                      paintOpportunity: () => {
                        if (d) for (let e of l) e.milestone("ui_confirmed")
                      },
                      fail: (e = !1) => {
                        for (let t of (i?.(e ? "partially_confirmed" : "unknown"), h))
                          "durable_completion" !== t.phase &&
                            "roster_refresh" !== t.phase &&
                            (t.measurement.fail(ew(t.phase), p && "preflight" !== t.phase),
                            (n = ew(t.phase)),
                            h.delete(t))
                        ;(f?.fail(n ?? (p ? "request_failed" : "preflight_failed"), p),
                          _(e ? "partial_failure" : "failure", "save_failed"))
                      },
                      cancel: (e = "dialog_closed") => {
                        if ("dialog_closed" === e || "context_changed" === e) for (let e of l) e.dispose()
                        else if ("superseded" === e) for (let e of l) e.finish("superseded")
                        if ("dialog_closed" !== e && "superseded" !== e) {
                          for (let t of h) (t.measurement.cancel(e, p), h.delete(t))
                          i?.("cancelled")
                        }
                        _("cancelled", e)
                      },
                      startPhase: g,
                    }
                  )
                })(
                  (0, w.dj)(tH),
                  { target_type: tT.type, backing_type: "drive" },
                  null == r4.current ? void 0 : { operation: "permission_mutation", telemetry: r4.current },
                  ((r =
                    null == (t = tH.get(eg.DO)) ? null : (0, eg.hI)(tH, t, void 0, tH.get(k.PO).accountUserId ?? null)),
                  (i = !1),
                  r?.signal.addEventListener("abort", () => r.stop(), { once: !0 }),
                  (e) => {
                    if (!i && ((i = !0), r?.stop(), null != r && !r.signal.aborted))
                      try {
                        ;(0, eh.yy)(tH, em.CodexSpacesSharingChangeCompleted, {
                          target:
                            "page" === tT.type
                              ? em.CodexSpacesCreationTarget.CODEX_SPACES_CREATION_TARGET_PAGE
                              : em.CodexSpacesCreationTarget.CODEX_SPACES_CREATION_TARGET_SPACE,
                          operation: {
                            permission_mutation:
                              em.CodexSpacesSharingOperation.CODEX_SPACES_SHARING_OPERATION_PERMISSIONS,
                            link_policy_mutation:
                              em.CodexSpacesSharingOperation.CODEX_SPACES_SHARING_OPERATION_LINK_POLICY,
                            mixed_mutation: em.CodexSpacesSharingOperation.CODEX_SPACES_SHARING_OPERATION_MIXED,
                          }.permission_mutation,
                          outcome: {
                            confirmed: em.CodexSpacesSharingOutcome.CODEX_SPACES_SHARING_OUTCOME_CONFIRMED,
                            unknown: em.CodexSpacesSharingOutcome.CODEX_SPACES_SHARING_OUTCOME_UNKNOWN,
                            partially_confirmed:
                              em.CodexSpacesSharingOutcome.CODEX_SPACES_SHARING_OUTCOME_PARTIALLY_CONFIRMED,
                            cancelled: em.CodexSpacesSharingOutcome.CODEX_SPACES_SHARING_OUTCOME_CANCELLED,
                          }[e],
                          ...("page" === tT.type ? (0, ef.UZ)(tH, tT.id) : { spaceId: tT.id }),
                        })
                      } catch {}
                  }),
                  o.map((e) => {
                    let [, t] = e
                    return "remove" === t.action
                      ? "revoke_access"
                      : "update" === t.action
                        ? "change_role"
                        : "space" === tT.type
                          ? "invite_space"
                          : "share_page"
                  }),
                )
          r7.current = c ?? null
          let d = () => {
            ;(c?.complete(), rZ({ id: crypto.randomUUID(), measurement: c, changes: o.map(ti) }))
          }
          ;(rH({ draft: new Map(), invitees: [] }),
            r8.set(""),
            null != r9.current && r9.current.scrollIntoView({ block: "start" }))
          let p = (e) => {
              let { data: t, isSuccess: r } = tH.get(F.e2, tT),
                { queryKey: i } = tH.query.snapshot(F.e2, tT)
              return r && tH.queryClient.getQueryState(i)?.isInvalidated === !1
                ? e.filter((e) => {
                    let [, r] = e
                    return (
                      "invite" !== r.action ||
                      !t.shares.some((e) => (0, F.hk)(e.recipient) === (0, F.hk)(r.recipient) && e.role_id === r.roleId)
                    )
                  })
                : e
            },
            m = (e) => {
              let t = id || ir.current !== iH
              rH((r) => {
                let i = new Map(r.draft)
                for (let [r, a] of e) ("invite" !== a.action || rB.has(r) || t) && !i.has(r) && i.set(r, a)
                return {
                  draft: i,
                  invitees: t
                    ? r.invitees
                    : [
                        ...r.invitees,
                        ...rX.filter(
                          (t) =>
                            e.some((e) => {
                              let [r] = e
                              return r === t.id
                            }) &&
                            !i.has(t.id) &&
                            !r.invitees.some((e) => e.id === t.id),
                        ),
                      ],
                }
              })
            }
          rK.mutateAsync({
            changes: o.map(tr),
            signal: s,
            telemetry: c,
            initialSharing: 0 !== rV.length || r5.current ? void 0 : rR,
            workspaceChange: rR?.workspace_id != null ? iq : void 0,
            workspaceChangeIndex: o.findIndex(tt),
          })
            .then((e) => {
              let { results: t, workspaceSharingDisabled: r } = e
              if ((t.some(te) && (r5.current = !0), s.aborted || !("entry" === tT.type || tH.get(W.pagesEnabled$))))
                return void c?.cancel("context_changed")
              let i = p(o.filter((e, r) => "rejected" === t[r].status)),
                n = r && i.some(e9)
              if (((a = i.length < o.length), i.length > 0)) {
                if ((m(n ? i.filter(e8) : i), c?.fail(a), n))
                  return void tH
                    .get(C.Id)
                    .danger(
                      tB.formatMessage({
                        id: "codex.space.driveSharing.workspaceLinksUnavailable",
                        defaultMessage:
                          "Your admin has turned off workspace-link sharing for your account. Ask your admin to enable workspace links.",
                      }),
                      { errorAnalytics: { toastId: "sharingDialog.mutate.saveError" } },
                    )
                let e = i[0][1],
                  r = t[o.indexOf(i[0])]
                rW(e, "rejected" === r.status ? r.reason : null)
              } else d()
            })
            .catch(() => {
              if (((r5.current = !0), !s.aborted && ("entry" === tT.type || tH.get(W.pagesEnabled$)))) {
                let e = p(o)
                if (0 === e.length) return void d()
                ;(m(e),
                  c?.fail(a || e.length < o.length),
                  tH
                    .get(C.Id)
                    .danger(tB.formatMessage(tI.saveError), {
                      errorAnalytics: { toastId: "sharingDialog.mutate.saveError" },
                    }))
              } else c?.cancel("context_changed")
            })
            .finally(() => n.stop())
        },
        i6 = e_.U,
        i7 =
          ra || rl || null == rR
            ? null
            : (0, i.jsxs)(I.OO, {
                className: "gap-2",
                children: [
                  !rE &&
                    (rg || (!iW && (iG || iF))) &&
                    (0, i.jsx)(M.l, {
                      variant: "privacyNotice",
                      role: "status",
                      content: (0, i.jsx)(_.A, {
                        id: "codex.pages.sharing.settingsUnavailable",
                        defaultMessage: "There was a problem loading sharing settings",
                      }),
                      trailingAction: (0, i.jsx)(n.$, {
                        type: "button",
                        color: "secondary",
                        variant: "outline",
                        size: "sm",
                        "aria-disabled": iK || void 0,
                        onClick: () => {
                          iK || (rf(!0), rS({ cancelRefetch: !1 }).finally(() => rf(!1)))
                        },
                        children: rg
                          ? (0, i.jsx)(_.A, {
                              id: "codex.pages.sharing.settingsRetrying",
                              defaultMessage: "Retrying\u2026",
                            })
                          : (0, i.jsx)(_.A, { id: "codex.pages.sharing.settingsRetry", defaultMessage: "Retry" }),
                      }),
                    }),
                  rT &&
                    (0, i.jsx)(M.l, {
                      role: "status",
                      primaryCtaText: (0, i.jsx)(_.A, {
                        id: "codex.pages.sharing.paused.check",
                        defaultMessage: "Check again",
                      }),
                      onPrimaryCtaClick: () => void rd(),
                      content: (0, i.jsx)(_.A, {
                        id: "codex.pages.sharing.paused.notice",
                        defaultMessage:
                          "New sharing is temporarily paused. People who already have access can still open this {kind, select, space {space} other {page}}. Try again later.",
                        values: { kind: tT.type },
                      }),
                    }),
                  (0, F.TO)(rR) &&
                    (0, i.jsx)(ty, {
                      query$: r8,
                      accountId: t2,
                      userId: t3,
                      target: tT,
                      pageId: t$,
                      comments: tz,
                      sharing: rR,
                      inheritedSharing: rq,
                      existingRecipients: iM,
                      canManage: io,
                      allowGroups: null != t4,
                      improvedSuggestions: ic,
                      invitees: rX,
                      changeInvitees: i0,
                      verifyInheritance: rC ? ip : void 0,
                      sharingTelemetry: r4,
                      trailingContent:
                        rX.length > 0 &&
                        (0, i.jsx)(eE.e, {
                          disabled: !io || rT,
                          options: ib,
                          value: iH,
                          variant: "inline",
                          renderLabel: e7,
                          onChange: iB,
                        }),
                    }),
                ],
              })
      ;(tD[165] !== i5 ? ((tw = () => i5()), (tD[165] = i5), (tD[166] = tw)) : (tw = tD[166]),
        tD[167] !== r8
          ? ((tA = () => {
              ;(rH({ draft: new Map(), invitees: [] }), iB(void 0), r8.set(""))
            }),
            (tD[167] = r8),
            (tD[168] = tA))
          : (tA = tD[168]))
      let i8 = rB.size > 0,
        i9 = rX.length > 0
      ;(tD[169] === Symbol.for("react.memo_cache_sentinel")
        ? ((tS = (0, i.jsx)(_.A, { id: "codex.pages.sharing.share", defaultMessage: "Share" })), (tD[169] = tS))
        : (tS = tD[169]),
        tD[170] !== io ||
        tD[171] !== ik ||
        tD[172] !== iv ||
        tD[173] !== rX.length ||
        tD[174] !== i_ ||
        tD[175] !== iL ||
        tD[176] !== iH ||
        tD[177] !== ib
          ? ((tC = i_ || ik || iv || iL || !io || (rX.length > 0 && !ib.some((e) => e.value === iH))),
            (tD[170] = io),
            (tD[171] = ik),
            (tD[172] = iv),
            (tD[173] = rX.length),
            (tD[174] = i_),
            (tD[175] = iL),
            (tD[176] = iH),
            (tD[177] = ib),
            (tD[178] = tC))
          : (tC = tD[178]),
        tD[179] !== tW || tD[180] !== tQ || tD[181] !== tA || tD[182] !== i8 || tD[183] !== i9 || tD[184] !== tC
          ? ((tO = (0, i.jsx)(eO.r, {
              onCancel: tA,
              onClose: tQ,
              hasPendingAccessChange: i8,
              hasPendingInvitees: i9,
              inviteLabel: tS,
              isSaving: !1,
              disabled: tC,
              copyLink: tW,
            })),
            (tD[179] = tW),
            (tD[180] = tQ),
            (tD[181] = tA),
            (tD[182] = i8),
            (tD[183] = i9),
            (tD[184] = tC),
            (tD[185] = tO))
          : (tO = tD[185]),
        tD[186] !== ig || tD[187] !== tO
          ? ((tE = (0, i.jsxs)(i.Fragment, { children: [tO, ig] })), (tD[186] = ig), (tD[187] = tO), (tD[188] = tE))
          : (tE = tD[188]))
      let ae =
        rJ &&
        io &&
        (0, i.jsx)(eF, {
          target: tT,
          teamName:
            (i4?.recipient.recipient_type === "principal" &&
              "group" === i4.recipient.principal_type &&
              i4.recipient_display_name?.trim()) ||
            void 0,
          onCancel: () => r0(!1),
          onConfirm: () => {
            ;(r0(!1), i5(!0))
          },
        })
      ;(tD[189] !== t7 || tD[190] !== t8.length
        ? ((tq =
            t8.length > 0 &&
            (0, i.jsx)(I.OO, {
              children: (0, i.jsx)(M.l, {
                role: "status",
                content: (0, i.jsx)(_.A, {
                  id: "codex.space.driveSharing.confirmationUnknown",
                  defaultMessage: "We couldn\u2019t confirm these sharing changes yet",
                }),
                primaryCtaText: (0, i.jsx)(_.A, {
                  id: "codex.space.driveSharing.checkAgain",
                  defaultMessage: "Check again",
                }),
                onPrimaryCtaClick: () => t7.checkAgain(),
              }),
            })),
          (tD[189] = t7),
          (tD[190] = t8.length),
          (tD[191] = tq))
        : (tq = tD[191]),
        tD[192] !== rt.length || tD[193] !== rd
          ? ((tU =
              rt.length > 0 &&
              (0, i.jsx)(I.OO, {
                children: (0, i.jsx)(M.l, {
                  role: "status",
                  content: (0, i.jsx)(_.A, {
                    id: "codex.space.driveSharing.completedAwaitingRoster",
                    defaultMessage: "Changes saved. The permissions list hasn\u2019t refreshed yet",
                  }),
                  primaryCtaText: (0, i.jsx)(_.A, {
                    id: "codex.space.driveSharing.refreshSpacePermissions",
                    defaultMessage: "Refresh permissions",
                  }),
                  onPrimaryCtaClick: () => void rd(),
                }),
              })),
            (tD[192] = rt.length),
            (tD[193] = rd),
            (tD[194] = tU))
          : (tU = tD[194]),
        tD[195] !== rl || tD[196] !== ra || tD[197] !== r8 || tD[198] !== rd || tD[199] !== rR
          ? ((tN =
              (ra || rl || null == rR) &&
              (0, i.jsx)(I.OO, {
                children: (0, i.jsx)(ee.DN, {
                  isLoading: ra,
                  onRetry: () => {
                    ;(rH({ draft: new Map(), invitees: [] }), r8.set(""), rd())
                  },
                }),
              })),
            (tD[195] = rl),
            (tD[196] = ra),
            (tD[197] = r8),
            (tD[198] = rd),
            (tD[199] = rR),
            (tD[200] = tN))
          : (tN = tD[200]))
      let at =
        !ra &&
        !rl &&
        null != rR &&
        (0, i.jsxs)(i.Fragment, {
          children: [
            (0, i.jsx)(eH, {
              sharing: {
                ...rR,
                allowed_roles: ia ? rR.allowed_roles.filter(e6) : rR.allowed_roles,
                inherited_workspace_link_access: rP,
              },
              supportsCommenter: is,
              isWorkspace: i$,
              loading: iW && !rg,
              directRole: iU,
              verifiedDirectRole: iC,
              hasDirectOverride: (null != iI || iq?.action === "invite") && iq?.action !== "remove",
              disabled: !io || (ia && !tR(rR.owner)) || (i$ && !rI) || iE || (null != iI && iO.has(iI.share_id)),
              workspaceName: t4?.name?.trim() || void 0,
              newSharingPaused: rT,
              workspaceLinkSharingAvailable: t1,
              onChange: (e) => {
                e !== (iI?.role_id ?? null) || t9.some((e) => e.share.share_id === iI?.share_id)
                  ? null == e
                    ? i1("workspace", null == iI ? null : { action: "remove", shareId: iI.share_id, target: tT })
                    : i1(
                        "workspace",
                        null == iI
                          ? {
                              action: "invite",
                              recipient: { recipient_type: "principal", principal_type: "workspace", principal_id: t2 },
                              roleId: e,
                              target: tT,
                            }
                          : { action: "update", shareId: iI.share_id, roleId: e, target: tT },
                      )
                  : i1("workspace", null)
              },
              onVerify: rC && rP?.complete ? ip : void 0,
              onClose: tQ,
            }),
            iN &&
              rq?.inherited_workspace_link_access?.complete &&
              (0, i.jsx)(I.OO, {
                children: (0, i.jsx)("p", {
                  className: "text-sm text-secondary",
                  children: (0, i.jsx)(_.A, {
                    id: "codex.pages.sharing.workspaceLink.changed.helpText",
                    defaultMessage: "Parent access changed. Choose a higher role or use parent access before saving",
                  }),
                }),
              }),
            (0, i.jsx)(J.p, {
              children: (0, i.jsxs)("div", {
                ref: r9,
                className: "flex flex-col gap-1",
                children: [
                  (0, i.jsx)(Z.M, {
                    entries: [
                      ...(null == T || null != iT
                        ? []
                        : [
                            {
                              id: T.principal_id,
                              label: tB.formatMessage(tI.owner),
                              isOwner: !0,
                              row: (0, i.jsx)(tM, {
                                accountUserId: T.principal_id,
                                displayName: T.display_name,
                                permission: "owner",
                              }),
                            },
                          ]),
                      ...(rR.owner.principal_id !== T?.principal_id && rR.owner.principal_id.split("__")[0] !== $
                        ? [
                            {
                              id: rR.owner.principal_id,
                              label: rR.owner_display_name ?? "",
                              row: (0, i.jsx)(tM, {
                                accountUserId: rR.owner.principal_id,
                                displayName: rR.owner_display_name,
                                permission: "editor",
                              }),
                            },
                          ]
                        : []),
                      ...(rG === $
                        ? []
                        : [
                            {
                              id: `self:${t3}`,
                              label: tB.formatMessage(tI.self),
                              isSelf: !0,
                              row: (0, i.jsx)(eW, {
                                accountUserId: iY,
                                avatar: (0, i.jsx)(ec.Y, { accountUserId: t3, name: iZ, size: "group" }),
                                label: iZ,
                                secondaryLabel: iX?.status === "pending" ? (0, i.jsx)(_.A, { ...tI.pending }) : void 0,
                                trailingContent: (0, i.jsx)("span", {
                                  className: "pe-2 text-sm text-tertiary",
                                  children: (0, i.jsx)(z.u, { permission: e1 }),
                                }),
                              }),
                            },
                          ]),
                      ...iR.map((e) => {
                        let t = 0 === ix.size ? void 0 : ix.get((0, F.hk)(e.recipient)),
                          { key: r, change: a } = iP.get(e.share_id) ?? {
                            key: t?.invitee?.id ?? e.share_id,
                            change: void 0,
                          },
                          n = iu?.find(
                            (t) =>
                              "principal" === e.recipient.recipient_type &&
                              "user" === e.recipient.principal_type &&
                              t.service_account_account_user_id === e.recipient.principal_id,
                          ),
                          s =
                            null == rR.workspace_id && "pending" === e.status
                              ? (e.recipient_email ??
                                ("email" === e.recipient.recipient_type
                                  ? e.recipient.email
                                  : tB.formatMessage(tI.pending)))
                              : (e.recipient_display_name ??
                                e.recipient_email ??
                                ("email" === e.recipient.recipient_type
                                  ? e.recipient.email
                                  : e.recipient.principal_id)),
                          l = !iA.has(e.share_id) && a?.action !== "invite" && "pending" === e.status,
                          o = e.recipient_email ?? void 0
                        l
                          ? (o = tB.formatMessage(tI.pending))
                          : (null != n || null != e.recipient_dot_id) &&
                            (o = (0, i.jsx)(_.A, {
                              id: "sharing.dotLabel",
                              defaultMessage: "{dot}",
                              values: { dot: "Dot" },
                            }))
                        let c =
                            "principal" === e.recipient.recipient_type && "group" === e.recipient.principal_type
                              ? e.recipient.principal_id
                              : null,
                          d =
                            "principal" === e.recipient.recipient_type && "user" === e.recipient.principal_type
                              ? e.recipient.principal_id
                              : null,
                          u = (0, q.xF)(n) ?? ("active" === e.status && null != d ? e.recipient_avatar_url : null),
                          p = e === iT
                        return {
                          id: e.share_id,
                          label: s,
                          isOwner: p,
                          isTeam: null != c,
                          row: (0, i.jsx)(eW, {
                            accountUserId: d,
                            avatar:
                              null != c
                                ? (0, i.jsx)(eC.K, { groupId: c })
                                : (0, i.jsx)(ec.Y, { accountUserId: d, avatarUrl: u, name: s, size: "group" }),
                            label: s,
                            labelSuffix: p
                              ? (0, i.jsx)("span", {
                                  className: "ms-2 font-normal text-token-text-tertiary",
                                  children: tB.formatMessage(tI.owner),
                                })
                              : void 0,
                            secondaryLabel: o,
                            team: null == c || l ? void 0 : { accountId: t2, groupId: c },
                            trailingContent: (0, i.jsx)(eE.e, {
                              disabled: !io || !(0, F.wX)(rR, e.recipient, t3, t2),
                              variant: "inline",
                              options: rT ? ib.map((t) => ({ ...t, disabled: iw(e.share_id, t.value) })) : ib,
                              value: null != a && "remove" !== a.action ? a.roleId : e.role_id,
                              renderLabel: e5,
                              onChange: (i) => {
                                let n = ib.find((e) => e.value === i)?.value
                                if (null != n) {
                                  let i = a?.action === "invite" ? a : t
                                  if (null != i)
                                    return void i1(
                                      r,
                                      n === (t?.roleId ?? rR.shares.find((t) => t.share_id === e.share_id)?.role_id)
                                        ? null
                                        : { ...i, roleId: n },
                                    )
                                  i1(
                                    r,
                                    n !== e.role_id ||
                                      rt.some((t) => t.share.share_id === e.share_id) ||
                                      t9.some((t) => t.share.share_id === e.share_id)
                                      ? { action: "update", roleId: n, shareId: e.share_id, target: tT }
                                      : null,
                                  )
                                }
                              },
                              removeLabel: (0, i.jsx)(_.A, {
                                id: "codex.space.driveSharing.remove",
                                defaultMessage: "Remove access",
                              }),
                              onRemoveAccess:
                                iA.has(e.share_id) || iO.has(e.share_id) || null != t
                                  ? void 0
                                  : () =>
                                      i1(
                                        r,
                                        a?.action !== "invite" || rR.shares.some((t) => t.share_id === e.share_id)
                                          ? { action: "remove", shareId: e.share_id, target: tT }
                                          : null,
                                      ),
                            }),
                          }),
                        }
                      }),
                    ],
                  }),
                  (0, i.jsx)(H, {
                    pageId: "page" === tT.type ? (t$ ?? null) : null,
                    inheritedAccess: rF,
                    loadMissingAppearance: null != r$,
                  }),
                ],
              }),
            }),
            tV,
            m()(iJ, e4).map((e) => {
              let t = tj(r$, e.recipient),
                r = e.recipient_display_name?.trim() || e.recipient_email?.trim()
              return null != t && r
                ? (0, i.jsx)(
                    I.OO,
                    {
                      children: (0, i.jsx)("p", {
                        className: "text-xs text-secondary select-none",
                        children: (0, i.jsx)(_.A, {
                          id: "codex.space.driveSharing.remainingAccess",
                          defaultMessage:
                            "{name} will still have access through <source>{kind, select, page {a parent page} entry {a parent folder} other {the space}}</source>",
                          values: {
                            name: r,
                            kind: t.kind,
                            source: (e) =>
                              (0, i.jsx)(v.N_, {
                                className: "cursor-interaction text-link-primary! underline underline-offset-2",
                                to:
                                  "entry" === t.kind
                                    ? `/space/d/${encodeURIComponent(`libdir_${t.id}`)}`
                                    : `/${"page" === t.kind ? "space" : "spaces"}/${encodeURIComponent(t.id)}`,
                                onClick: tQ,
                                children: e,
                              }),
                          },
                        }),
                      }),
                    },
                    (0, F.hk)(e.recipient),
                  )
                : null
            }),
          ],
        })
      return (
        tD[201] !== rt.length ||
        tD[202] !== rY ||
        tD[203] !== rl ||
        tD[204] !== ra ||
        tD[205] !== i_ ||
        tD[206] !== rV ||
        tD[207] !== rR
          ? ((tL =
              rY?.measurement != null &&
              !i_ &&
              0 === rt.length &&
              !ra &&
              !rl &&
              0 === rV.length &&
              null != rR &&
              rY.changes.every((e) => {
                if ("invite" === e.action)
                  return rR.shares.some(
                    (t) => (0, F.hk)(t.recipient) === (0, F.hk)(e.recipient) && t.role_id === e.roleId,
                  )
                let t = rR.shares.find((t) => t.share_id === e.shareId)
                return "remove" === e.action ? null == t : t?.role_id === e.roleId
              }) &&
              (0, i.jsx)(eM.X, { requireVisibleAtPaint: !0, onPaint: rY.measurement.paintOpportunity }, rY.id)),
            (tD[201] = rt.length),
            (tD[202] = rY),
            (tD[203] = rl),
            (tD[204] = ra),
            (tD[205] = i_),
            (tD[206] = rV),
            (tD[207] = rR),
            (tD[208] = tL))
          : (tL = tD[208]),
        tD[209] !== i6 ||
        tD[210] !== ic ||
        tD[211] !== ra ||
        tD[212] !== tK ||
        tD[213] !== im ||
        tD[214] !== ih ||
        tD[215] !== tG ||
        tD[216] !== i7 ||
        tD[217] !== tw ||
        tD[218] !== tE ||
        tD[219] !== ae ||
        tD[220] !== tq ||
        tD[221] !== tU ||
        tD[222] !== tN ||
        tD[223] !== at ||
        tD[224] !== tL ||
        tD[225] !== tF
          ? ((tP = (0, i.jsxs)(i6, {
              containSuggestions: ic,
              headerContent: i7,
              isLoading: ra,
              loadingAccessRows: tK,
              onSubmit: tw,
              onRequestClose: im,
              onPortalContainerChange: ih,
              title: tF,
              subtitle: tG,
              footer: tE,
              children: [ae, tq, tU, tN, at, tL],
            })),
            (tD[209] = i6),
            (tD[210] = ic),
            (tD[211] = ra),
            (tD[212] = tK),
            (tD[213] = im),
            (tD[214] = ih),
            (tD[215] = tG),
            (tD[216] = i7),
            (tD[217] = tw),
            (tD[218] = tE),
            (tD[219] = ae),
            (tD[220] = tq),
            (tD[221] = tU),
            (tD[222] = tN),
            (tD[223] = at),
            (tD[224] = tL),
            (tD[225] = tF),
            (tD[226] = tP))
          : (tP = tD[226]),
        tP
      )
    }
    function e4(e) {
      return (0, F.hk)(e.recipient)
    }
    function e5(e) {
      return (0, i.jsx)(z.u, { permission: (0, E.rP)(e, "folder") })
    }
    function e6(e) {
      return "role-library-folder-viewer" === e
    }
    function e7(e) {
      return (0, i.jsx)(z.u, { permission: (0, E.rP)(e, "folder") })
    }
    function e8(e) {
      let [t] = e
      return "workspace" !== t
    }
    function e9(e) {
      let [t] = e
      return "workspace" === t
    }
    function te(e) {
      return "rejected" === e.status
    }
    function tt(e) {
      let [t, r] = e
      return "workspace" === t && "remove" !== r.action
    }
    function tr(e) {
      let [, t] = e
      return t
    }
    function ti(e) {
      let [, t] = e
      return t
    }
    function ta(e) {
      let [, t] = e
      return "invite" !== t.action
    }
    function tn(e) {
      let [t] = e
      return "workspace" === t
    }
    function ts(e) {
      return null != e
    }
    function tl(e) {
      return "group" === e.recipient.principal_type
    }
    function to(e) {
      return e.share.share_id
    }
    function tc(e) {
      return "invite" === e.action && null != e.invitee
    }
    function td(e) {
      return [e.share_id, e]
    }
    function tu(e) {
      return { value: e }
    }
    function tp(e) {
      return [(0, F.hk)(e.recipient), e]
    }
    function tm(e) {
      return "invite" === e.action
    }
    function th(e) {
      let { change: t } = e
      return t
    }
    function tg(e) {
      return e.state.variables
    }
    function tf(e) {
      let { role: t } = e
      return { role: t, source: null }
    }
    function t_(e) {
      return e instanceof eR.FetchError && [403, 404].includes(e.status)
    }
    function ty(e) {
      let t,
        r,
        n,
        l,
        o,
        c,
        d,
        u,
        p,
        m,
        x,
        v,
        b,
        w,
        k,
        j,
        S,
        M,
        I,
        C,
        O,
        E,
        q,
        U,
        L,
        P,
        D,
        R,
        T,
        $,
        G,
        W,
        K,
        z,
        V = (0, a.c)(153),
        {
          query$: Q,
          accountId: H,
          userId: B,
          target: X,
          pageId: Z,
          comments: J,
          sharing: ee,
          inheritedSharing: et,
          existingRecipients: er,
          canManage: ei,
          allowGroups: ea,
          improvedSuggestions: en,
          invitees: es,
          trailingContent: el,
          changeInvitees: ec,
          verifyInheritance: eu,
          sharingTelemetry: em,
        } = e,
        eh = (0, h.gh)(Y.u),
        eg = (0, y.A)(),
        ef = (0, g.L7)(Q),
        e_ = (0, f.useRef)(null)
      V[0] !== ee ? ((t = (0, eA.x)(ee)), (V[0] = ee), (V[1] = t)) : (t = V[1])
      let ey = t,
        ex = (0, F.f9)(ee),
        ev = (0, h._U)(eN.JW, "2832056708"),
        eb = "entry" !== X.type && ei && !ey && void 0 !== ee.workspace_id
      V[2] !== eb ? ((r = { enabled: eb }), (V[2] = eb), (V[3] = r)) : (r = V[3])
      let { data: ew, isError: ek, isFetching: ej, fetchStatus: eS } = (0, h._U)(eK.G, X, r),
        eM = ei && !ey ? tA(ef) : ""
      V[4] !== ee.workspace_id
        ? ((n = "unknown"),
          void 0 !== ee.workspace_id && (n = null == ee.workspace_id ? "consumer_email" : "workspace_directory"),
          (V[4] = ee.workspace_id),
          (V[5] = n))
        : (n = V[5])
      let eI = !ey && "workspace_directory" === n,
        eO = ei && eI && "page" === X.type && X.id === Z && null != J,
        eE = (0, f.useSyncExternalStore)(
          eO ? J.subscribe : ep.aW,
          eO ? J.getSnapshot : ep.tb,
          J?.getServerSnapshot ?? ep.tb,
        ),
        eU =
          "page" === X.type && ei && eI
            ? {
                ...X,
                sharing: ee,
                query: eM,
                commenters: (0, ep.Qk)(eE),
                excludeUserIds: [
                  ee.owner.principal_id,
                  ...(null == ex ? [] : [ex.principal_id]),
                  B,
                  ...ee.shares.flatMap(tw),
                  ...es.flatMap(tb),
                ].map(tv),
              }
            : null,
        eR = (0, h._U)(ed.K, eU),
        eT = "space" === X.type && "workspace_directory" === n ? tS(eM) : null,
        e$ = eT ?? eM,
        eF = (0, eD.o)(e$, 150),
        eG = ei && "entry" !== X.type ? ee.workspace_id : null
      V[6] !== eM || V[7] !== eG
        ? ((l = { workspaceId: eG, query: eM }), (V[6] = eM), (V[7] = eG), (V[8] = l))
        : (l = V[8])
      let eW = (0, h._U)(N.$, l)
      ;(V[9] !== eM || V[10] !== ee.workspace_id || V[11] !== eT
        ? ((o = null == eT ? eM : { workspaceId: ee.workspace_id, email: eT }),
          (V[9] = eM),
          (V[10] = ee.workspace_id),
          (V[11] = eT),
          (V[12] = o))
        : (o = V[12]),
        V[13] !== H || V[14] !== o || V[15] !== X.id || V[16] !== X.type || V[17] !== B
          ? ((c = {
              queryKey: ["pages-sharing-recipients", H, B, X.type, X.id, o],
              networkMode: "always",
              retry: eL.kh,
            }),
            (V[13] = H),
            (V[14] = o),
            (V[15] = X.id),
            (V[16] = X.type),
            (V[17] = B),
            (V[18] = c))
          : (c = V[18]))
      let ez = c
      V[19] !== X.id || V[20] !== X.type
        ? ((d = function (e, t) {
            return A.Request.safePost("/pages/sharing/recipients", {
              requestBody: {
                entry_id: "entry" === X.type ? X.id : void 0,
                page_id: "page" === X.type ? X.id : void 0,
                space_id: "space" === X.type ? X.id : void 0,
                query: e,
                limit: 10,
              },
              signal: AbortSignal.any([t, AbortSignal.timeout(15e3)]),
            })
          }),
          (V[19] = X.id),
          (V[20] = X.type),
          (V[21] = d))
        : (d = V[21])
      let eV = d
      V[22] !== eM || V[23] !== eV
        ? ((u = (e) => {
            let { signal: t } = e
            return eV(eM, t)
          }),
          (V[22] = eM),
          (V[23] = eV),
          (V[24] = u))
        : (u = V[24])
      let eQ = ei && eM.length > 0 && e$ === eF
      V[25] !== ez || V[26] !== eQ || V[27] !== u
        ? ((p = { ...ez, refetchOnReconnect: !0, staleTime: eP.D.ONE_MINUTE, queryFn: u, enabled: eQ }),
          (V[25] = ez),
          (V[26] = eQ),
          (V[27] = u),
          (V[28] = p))
        : (p = V[28])
      let { data: eH, isPending: eB, isFetching: eX, isError: eY, failureCount: eZ } = (0, s.I)(p)
      V[29] !== eM || V[30] !== Q || V[31] !== ez || V[32] !== eh || V[33] !== eV || V[34] !== eu || V[35] !== eT
        ? ((m = function (e) {
            if ((Q.set(e), "" !== e.trim() && eu?.(), null == eT)) return
            let t = tA(e)
            if (t === eM || tS(t) !== eT) return
            let r = eh.queryClient.getQueryState(ez.queryKey)
            r?.fetchStatus === "idle" &&
              "pending" !== r.status &&
              eh.queryClient.prefetchQuery({
                ...ez,
                staleTime: "error" === r.status ? 0 : eP.D.ONE_MINUTE,
                queryFn: (e) => {
                  let { signal: r } = e
                  return eV(t, r)
                },
              })
          }),
          (V[29] = eM),
          (V[30] = Q),
          (V[31] = ez),
          (V[32] = eh),
          (V[33] = eV),
          (V[34] = eu),
          (V[35] = eT),
          (V[36] = m))
        : (m = V[36])
      let eJ = m
      V[37] !== eH?.items || V[38] !== eH?.items.filter
        ? ((x = eH?.items.filter(tx)), (V[37] = eH?.items), (V[38] = eH?.items.filter), (V[39] = x))
        : (x = V[39])
      let e0 = x
      V[40] !== eY || V[41] !== eH?.unavailable_types
        ? ((v = eY || eH?.unavailable_types?.includes("user")),
          (V[40] = eY),
          (V[41] = eH?.unavailable_types),
          (V[42] = v))
        : (v = V[42])
      let e1 = v,
        e2 = e1 || eZ > 0,
        e3 = (0, h._U)(
          eo.matchingVisitedPeople$,
          "entry" !== X.type && ei && eI && ee.workspace_id === H && (eB || en) && !e2 ? eM : "",
        ),
        e4 = ei && eM.length > 0 && (eB || eX)
      V[43] !== n || V[44] !== em.current
        ? ((b = () =>
            em.current?.startPhase({
              operation: "recipient_lookup",
              phase: "recipient_lookup",
              retryOrdinal: "initial",
              searchMode: "text_query",
              recipientLookupScope: n,
            }) ?? null),
          (V[43] = n),
          (V[44] = em.current),
          (V[45] = b))
        : (b = V[45])
      let e5 = (0, f.useEffectEvent)(b)
      ;(V[46] !== eM.length || V[47] !== e5
        ? ((w = () => {
            ;(e_.current?.cancel("superseded"), (e_.current = 0 === eM.length ? null : e5()))
          }),
          (V[46] = eM.length),
          (V[47] = e5),
          (V[48] = w))
        : (w = V[48]),
        V[49] !== eM ? ((k = [eM]), (V[49] = eM), (V[50] = k)) : (k = V[50]),
        (0, f.useLayoutEffect)(w, k),
        V[51] !== e4 || V[52] !== eM.length || V[53] !== e0?.length || V[54] !== e1
          ? ((j = () => {
              let e = e_.current
              null == e ||
                0 === eM.length ||
                e4 ||
                ((e_.current = null), e1 ? e.fail("search_failed") : e.complete(e0?.length ?? 0))
            }),
            (V[51] = e4),
            (V[52] = eM.length),
            (V[53] = e0?.length),
            (V[54] = e1),
            (V[55] = j))
          : (j = V[55]))
      let e6 = e0?.length
      ;(V[56] !== e4 || V[57] !== eM || V[58] !== e6 || V[59] !== e1
        ? ((S = [e4, eM, e6, e1]), (V[56] = e4), (V[57] = eM), (V[58] = e6), (V[59] = e1), (V[60] = S))
        : (S = V[60]),
        (0, f.useLayoutEffect)(j, S),
        V[61] === Symbol.for("react.memo_cache_sentinel")
          ? ((M = () => () => {
              e_.current?.cancel()
            }),
            (I = []),
            (V[61] = M),
            (V[62] = I))
          : ((M = V[61]), (I = V[62])),
        (0, f.useLayoutEffect)(M, I),
        V[63] !== er
          ? ((C = function (e, t) {
              return {
                id: `group:${e}`,
                label: t,
                accessStatus: er.get(`group:${e}`),
                avatar: (0, i.jsx)(eC.K, { groupId: e, size: "sm" }),
                recipient: { recipient_type: "principal", principal_type: "group", principal_id: e },
              }
            }),
            (V[63] = er),
            (V[64] = C))
          : (C = V[64]))
      let e7 = C
      V[65] !== er || V[66] !== eM || V[67] !== ee.owner || V[68] !== ee.workspace_id || V[69] !== B
        ? ((O = function (e, t, r) {
            let i = `user:${e}`
            return {
              id: i,
              colorKey: e,
              label: null == ee.workspace_id ? (r ?? eM) : t,
              secondaryLabel: r ?? void 0,
              accessStatus:
                e === ee.owner.principal_id || e.split("__")[0] === B.split("__")[0] ? "existing" : er.get(i),
              recipient: { recipient_type: "principal", principal_type: "user", principal_id: e },
            }
          }),
          (V[65] = er),
          (V[66] = eM),
          (V[67] = ee.owner),
          (V[68] = ee.workspace_id),
          (V[69] = B),
          (V[70] = O))
        : (O = V[70])
      let e8 = O
      V[71] !== er || V[72] !== eR || V[73] !== e8 || V[74] !== eI
        ? ((E = eI
            ? eR.picks.map((e) =>
                e
                  .filter((e) => !er.has(`user:${e.account_user_id}`))
                  .map((e) => e8(e.account_user_id, e.name ?? e.email ?? e.account_user_id, e.email)),
              )
            : void 0),
          (V[71] = er),
          (V[72] = eR),
          (V[73] = e8),
          (V[74] = eI),
          (V[75] = E))
        : (E = V[75])
      let e9 = E
      V[76] !== es || V[77] !== eM || V[78] !== e8 || V[79] !== e0
        ? ((q = e0
            ?.map((e) => e8(e.id, e.display_name, e.detail))
            .filter((e) => !es.some((t) => t.id === e.id) && ("" !== eM || null == e.accessStatus))),
          (V[76] = es),
          (V[77] = eM),
          (V[78] = e8),
          (V[79] = e0),
          (V[80] = q))
        : (q = V[80])
      let te = q
      if (V[81] !== e8 || V[82] !== e3) {
        let e
        ;(V[84] !== e8
          ? ((e = (e) => e8(e.account_user_id, e.name ?? e.email ?? e.account_user_id, e.email)),
            (V[84] = e8),
            (V[85] = e))
          : (e = V[85]),
          (U = e3.map(e)),
          (V[81] = e8),
          (V[82] = e3),
          (V[83] = U))
      } else U = V[83]
      let tt = U
      if (V[86] !== eW || V[87] !== e8) {
        let e
        ;(V[89] !== e8
          ? ((e = (e) => {
              let { accountUserId: t, ...r } = e
              return { ...e8(t, r.label, null), ...r }
            }),
            (V[89] = e8),
            (V[90] = e))
          : (e = V[90]),
          (L = eW.map(e)),
          (V[86] = eW),
          (V[87] = e8),
          (V[88] = L))
      } else L = V[88]
      let tr = L
      V[91] !== ei ||
      V[92] !== e7 ||
      V[93] !== en ||
      V[94] !== et ||
      V[95] !== e8 ||
      V[96] !== ew ||
      V[97] !== ev ||
      V[98] !== ek ||
      V[99] !== eS ||
      V[100] !== ej ||
      V[101] !== ee.workspace_id ||
      V[102] !== X.type
        ? ((P =
            "entry" !== X.type &&
            ei &&
            (en ? ew?.suggestions == null : ev) &&
            void 0 !== ee.workspace_id &&
            !ek &&
            (!ej || en) &&
            "paused" !== eS
              ? ew?.items
                  .filter(
                    (e) =>
                      (!en || "user" === e.type || "workspace_group" === e.type) &&
                      (null != ee.workspace_id || ("user" === e.type && !!e.detail?.trim())),
                  )
                  .map((e) =>
                    "workspace_group" === e.type ? e7(e.id, e.display_name) : e8(e.id, e.display_name, e.detail),
                  )
                  .filter((e) => null == tk(et, e.recipient))
              : void 0),
          (V[91] = ei),
          (V[92] = e7),
          (V[93] = en),
          (V[94] = et),
          (V[95] = e8),
          (V[96] = ew),
          (V[97] = ev),
          (V[98] = ek),
          (V[99] = eS),
          (V[100] = ej),
          (V[101] = ee.workspace_id),
          (V[102] = X.type),
          (V[103] = P))
        : (P = V[103])
      let ti = P
      V[104] !== ei ||
      V[105] !== e7 ||
      V[106] !== en ||
      V[107] !== e8 ||
      V[108] !== ew?.suggestions ||
      V[109] !== ek ||
      V[110] !== eS ||
      V[111] !== ee ||
      V[112] !== X.type
        ? ((D =
            "entry" !== X.type && ei && en && void 0 !== ee.workspace_id && !ek && "paused" !== eS
              ? ew?.suggestions
                  ?.filter(
                    (e) =>
                      ("user" === e.type || "workspace_group" === e.type) &&
                      (null != ee.workspace_id || ("user" === e.type && !!e.detail?.trim())),
                  )
                  .map((e) => ({
                    ...("user" === e.type ? e8(e.id, e.display_name, e.detail) : e7(e.id, e.display_name)),
                    suggestion: e,
                  }))
                  .filter((e) => null == tk(ee, e.recipient))
              : void 0),
          (V[104] = ei),
          (V[105] = e7),
          (V[106] = en),
          (V[107] = e8),
          (V[108] = ew?.suggestions),
          (V[109] = ek),
          (V[110] = eS),
          (V[111] = ee),
          (V[112] = X.type),
          (V[113] = D))
        : (D = V[113])
      let ta = D,
        tn = !ei || ey
      ;(V[114] !== ea || V[115] !== e7
        ? ((R = ea ? (e) => e7(e.id, e.name) : void 0), (V[114] = ea), (V[115] = e7), (V[116] = R))
        : (R = V[116]),
        V[117] !== ea || V[118] !== e7
          ? ((T = ea ? (e) => e7(e.id, e.name) : void 0), (V[117] = ea), (V[118] = e7), (V[119] = T))
          : (T = V[119]),
        V[120] !== et || V[121] !== e8 || V[122] !== eI
          ? (($ = eI
              ? (e) => {
                  let t = e8(e.account_user_id, e.name ?? e.email ?? e.account_user_id, e.email)
                  return null == tk(et, t.recipient) ? t : void 0
                }
              : void 0),
            (V[120] = et),
            (V[121] = e8),
            (V[122] = eI),
            (V[123] = $))
          : ($ = V[123]))
      let ts = (en && "" === eM && ej) || (!e2 && !eR.isError && (e4 || eR.isLoading)),
        tl = e2 || eR.isError
      ;(V[124] !== eg
        ? ((G = eg.formatMessage({
            id: "codex.space.driveSharing.searching",
            defaultMessage: "Searching for people or teams",
          })),
          (V[124] = eg),
          (V[125] = G))
        : (G = V[125]),
        V[126] === Symbol.for("react.memo_cache_sentinel")
          ? ((W = (0, i.jsx)(_.A, {
              id: "codex.space.driveSharing.noMatchingRecipients",
              defaultMessage: "No matching people or teams",
            })),
            (V[126] = W))
          : (W = V[126]))
      let to = ew?.suggestions_as_of
      return (
        V[127] !== eg
          ? ((K = (e) =>
              eg.formatMessage(
                { id: "shareDialog.removeInvitee", defaultMessage: "Remove {name} from the invitation" },
                { name: e.label },
              )),
            (V[127] = eg),
            (V[128] = K))
          : (K = V[128]),
        V[129] !== H ||
        V[130] !== ec ||
        V[131] !== eJ ||
        V[132] !== e9 ||
        V[133] !== tr ||
        V[134] !== en ||
        V[135] !== es ||
        V[136] !== eM ||
        V[137] !== te ||
        V[138] !== ef ||
        V[139] !== ti ||
        V[140] !== ta ||
        V[141] !== tn ||
        V[142] !== R ||
        V[143] !== T ||
        V[144] !== $ ||
        V[145] !== ts ||
        V[146] !== tl ||
        V[147] !== G ||
        V[148] !== to ||
        V[149] !== K ||
        V[150] !== el ||
        V[151] !== tt
          ? ((z = (0, i.jsx)(eq.B, {
              accountId: H,
              autoFocus: !1,
              disabled: tn,
              getGroupRecipient: R,
              getTeamRecipient: T,
              getPersonRecipient: $,
              isLoading: ts,
              searchFailed: tl,
              contextualPicks: e9,
              loadingLabel: G,
              emptyMessage: W,
              query: ef,
              peopleQuery: eM,
              options: te,
              visitedOptions: tt,
              dotOptions: tr,
              recentOptions: ti,
              suggestedOptions: ta,
              suggestionsAsOf: to,
              improvedSuggestions: en,
              getRemoveLabel: K,
              selectedOptions: es,
              trailingContent: el,
              onQueryChange: eJ,
              onChange: ec,
            })),
            (V[129] = H),
            (V[130] = ec),
            (V[131] = eJ),
            (V[132] = e9),
            (V[133] = tr),
            (V[134] = en),
            (V[135] = es),
            (V[136] = eM),
            (V[137] = te),
            (V[138] = ef),
            (V[139] = ti),
            (V[140] = ta),
            (V[141] = tn),
            (V[142] = R),
            (V[143] = T),
            (V[144] = $),
            (V[145] = ts),
            (V[146] = tl),
            (V[147] = G),
            (V[148] = to),
            (V[149] = K),
            (V[150] = el),
            (V[151] = tt),
            (V[152] = z))
          : (z = V[152]),
        z
      )
    }
    function tx(e) {
      return "user" === e.type
    }
    function tv(e) {
      return e.split("__")[0]
    }
    function tb(e) {
      let { recipient: t } = e
      return "user" === t.principal_type ? [t.principal_id] : []
    }
    function tw(e) {
      let { recipient: t } = e
      return "principal" === t.recipient_type && "user" === t.principal_type ? [t.principal_id] : []
    }
    function tk(e, t) {
      return tj(e?.inherited_access, t)
    }
    function tj(e, t) {
      if (e?.complete && t?.recipient_type === "principal")
        return e.sources.find((e) => null != e.recipient && null != e.source && (0, F.hk)(e.recipient) === (0, F.hk)(t))
          ?.source
    }
    function tA(e) {
      return e.trim().replace(/^@/u, "")
    }
    function tS(e) {
      if (e.length > 254 || !b.email.test(e)) return null
      let t = e.slice(e.indexOf("@") + 1)
      return !b.domain.test(t) || /(?:^|\.)..--/.test(t) || /\.(?:arpa|invalid|local|localhost|onion|test)$/i.test(t)
        ? null
        : e.toLowerCase()
    }
    function tM(e) {
      let t,
        r,
        n,
        s,
        l,
        o = (0, a.c)(19),
        { accountUserId: c, displayName: d, permission: u } = e,
        p = (0, y.A)()
      o[0] !== d ? ((t = d?.trim() || null), (o[0] = d), (o[1] = t)) : (t = o[1])
      let m = t,
        g = (0, h._U)(eu.ik, null == m ? c : null),
        { data: f } = (0, h._U)(eu.Ks, c)
      o[2] !== g || o[3] !== p || o[4] !== u || o[5] !== f?.email || o[6] !== m
        ? ((r = m ?? g ?? f?.email ?? p.formatMessage("owner" === u ? tI.owner : tI.person)),
          (o[2] = g),
          (o[3] = p),
          (o[4] = u),
          (o[5] = f?.email),
          (o[6] = m),
          (o[7] = r))
        : (r = o[7])
      let _ = r
      o[8] !== c || o[9] !== _
        ? ((n = (0, i.jsx)(ec.Y, { accountUserId: c, name: _, size: "group" })), (o[8] = c), (o[9] = _), (o[10] = n))
        : (n = o[10])
      let x = f?.email
      return (
        o[11] !== u
          ? ((s = (0, i.jsx)("span", {
              className: "pe-2 text-sm text-tertiary",
              children: (0, i.jsx)(z.u, { permission: u }),
            })),
            (o[11] = u),
            (o[12] = s))
          : (s = o[12]),
        o[13] !== c || o[14] !== _ || o[15] !== n || o[16] !== x || o[17] !== s
          ? ((l = (0, i.jsx)(eW, { accountUserId: c, avatar: n, label: _, secondaryLabel: x, trailingContent: s })),
            (o[13] = c),
            (o[14] = _),
            (o[15] = n),
            (o[16] = x),
            (o[17] = s),
            (o[18] = l))
          : (l = o[18]),
        l
      )
    }
    let tI = (0, x.YK)({
      person: { id: "codex.space.driveSharing.person", defaultMessage: "Person" },
      self: { id: "codex.space.driveSharing.self", defaultMessage: "You" },
      owner: { id: "codex.space.driveSharing.owner", defaultMessage: "Owner" },
      pending: { id: "codex.space.driveSharing.pending", defaultMessage: "Invitation pending" },
      saveError: { id: "codex.space.librarySharing.saveError", defaultMessage: "Could not update sharing" },
    })
  },
  bEcr(e, t, r) {
    var i = r("alUj"),
      a = r("niyd"),
      n = r("fkqc"),
      s = r("fo2r"),
      l = r("AApV"),
      o = r("Uokk"),
      c = r("SPnB"),
      d = r("bVeK"),
      u = r("OWtl"),
      p = r("akkX"),
      m = r("e1xH"),
      h = r("M14h")
    r.d(
      t,
      {},
      {
        R: function (e) {
          let t,
            r,
            g,
            f,
            _ = (0, a.c)(12),
            { disabled: y, pageId: x, spaceId: v } = e,
            b = (0, s.gh)(u.u),
            w = (0, s._U)(h.Xw, x),
            [k, j] = (0, l.useState)(!1),
            A = y || null == x
          return (
            _[0] !== k || _[1] !== w || _[2] !== x || _[3] !== b || _[4] !== v
              ? ((t = () => {
                  let e = b.get(c.chatGptAuthenticatedAccountId$)
                  null != e &&
                    null != x &&
                    !k &&
                    b.get(m.pagesEnabled$) &&
                    (j(!0),
                    (0, h.LE)(b, w, void 0, { spaceId: v, useDeckTitle: !0 }).then((t) => {
                      ;(j(!1),
                        t && b.get(m.pagesEnabled$) && b.get(c.chatGptAuthenticatedAccountId$) === e && (0, p.o)(b))
                    }))
                }),
                (_[0] = k),
                (_[1] = w),
                (_[2] = x),
                (_[3] = b),
                (_[4] = v),
                (_[5] = t))
              : (t = _[5]),
            _[6] === Symbol.for("react.memo_cache_sentinel")
              ? ((r = (0, i.jsx)(d.ibM, {})),
                (g = (0, i.jsx)(o.A, { id: "codex.pages.sharing.copyLink", defaultMessage: "Copy link" })),
                (_[6] = r),
                (_[7] = g))
              : ((r = _[6]), (g = _[7])),
            _[8] !== k || _[9] !== A || _[10] !== t
              ? ((f = (0, i.jsxs)(n.$, {
                  color: "secondary",
                  variant: "outline",
                  disabled: A,
                  loading: k,
                  size: "xl",
                  type: "button",
                  onClick: t,
                  children: [r, g],
                })),
                (_[8] = k),
                (_[9] = A),
                (_[10] = t),
                (_[11] = f))
              : (f = _[11]),
            f
          )
        },
      },
    )
  },
  UOwN(e, t, r) {
    var i = r("alUj"),
      a = r("niyd"),
      n = r("fo2r"),
      s = r("SgPg"),
      l = r("LhhH"),
      o = r("ISnp"),
      c = r("oXsw"),
      d = r("rTPf")
    r.d(
      t,
      {},
      {
        Y: function (e) {
          let t,
            r,
            u,
            p,
            m = (0, a.c)(18),
            {
              accountUserId: h,
              avatarUrl: g,
              fadeIn: f,
              initialsAppearance: _,
              loading: y,
              showPlaceholder: x,
              muted: v,
              name: b,
              profileQueryEnabled: w,
              size: k,
            } = e,
            j = void 0 === w || w,
            A = void 0 === k ? "sm" : k,
            { isProfileVisible: S } = (0, o.D)()
          m[0] !== h || m[1] !== S ? ((t = S && null != h ? [h] : []), (m[0] = h), (m[1] = S), (m[2] = t)) : (t = m[2])
          let M = (0, n._U)(c.H, t)
          m[3] !== j ? ((r = { enabled: j }), (m[3] = j), (m[4] = r)) : (r = m[4])
          let I = (0, n._U)(d.tg, null == M.url && null == g ? h : null, r),
            C = M.url ?? g ?? I,
            O = h ?? void 0,
            E = y || (M.loading && null == g)
          return (
            m[5] !== x || m[6] !== A
              ? ((u = x ? (0, i.jsx)(l.V, { size: A }) : void 0), (m[5] = x), (m[6] = A), (m[7] = u))
              : (u = m[7]),
            m[8] !== f ||
            m[9] !== _ ||
            m[10] !== v ||
            m[11] !== b ||
            m[12] !== A ||
            m[13] !== C ||
            m[14] !== O ||
            m[15] !== E ||
            m[16] !== u
              ? ((p = (0, i.jsx)(s.T, {
                  avatarUrl: C,
                  colorKey: O,
                  fadeIn: f,
                  initialsAppearance: _,
                  loading: E,
                  loadingFallback: u,
                  muted: v,
                  name: b,
                  size: A,
                })),
                (m[8] = f),
                (m[9] = _),
                (m[10] = v),
                (m[11] = b),
                (m[12] = A),
                (m[13] = C),
                (m[14] = O),
                (m[15] = E),
                (m[16] = u),
                (m[17] = p))
              : (p = m[17]),
            p
          )
        },
      },
    )
  },
  ExVD(e, t, r) {
    var i = r("iRMi"),
      a = r("SPnB"),
      n = r("yGJW")
    function s(e, t) {
      if (null != t)
        return e === t ? i.CodexProfileOwner.CODEX_PROFILE_OWNER_SELF : i.CodexProfileOwner.CODEX_PROFILE_OWNER_OTHER
    }
    r.d(
      t,
      {},
      {
        H5: function (e, t, r) {
          return e && null != t && t !== r ? t : null
        },
        MF: function (e, t) {
          ;(0, n.yy)(e, i.CodexProfileCardAction, {
            action: i.CodexProfileCardActionType.CODEX_PROFILE_CARD_ACTION_TYPE_VIEW_PROFILE_CLICKED,
            context: { profileOwner: s(t, e.get(a.Kw)), viewedAccountUserId: t },
          })
        },
        rM: function (e, t) {
          ;(0, n.yy)(e, i.CodexProfileCardShown, {
            context: null == t ? void 0 : { profileOwner: s(t, e.get(a.Kw)), viewedAccountUserId: t },
          })
        },
      },
    )
  },
  vSFv(e, t, r) {
    var i = r("fo2r"),
      a = r("SPnB"),
      n = r("OFP1"),
      s = r("hlkZ"),
      l = r("OWtl"),
      o = r("O666"),
      c = r("VSSi")
    let d = "616940475",
      u = (0, i.un)(l.u, ({ get: e }) => {
        let t = e(a.kf),
          r = e(s.DO)
        if ("loaded" !== t.status || "workspace" !== t.structure || null == r || e(c.Q) !== r) return !1
        let { data: i } = e(n.Jk, r)
        return (
          i?.member_profiles_enabled !== !1 &&
          i?.member_profiles_sharing === "workspace" &&
          e(o.H$, { layer: d, parameter: "enabled" })
        )
      }),
      p = (0, i.un)(l.u, ({ get: e }) => e(o.H$, { layer: d, parameter: "show_usage_stats" })),
      m = (0, i.un)(l.u, ({ get: e }) => e(u) && e(o.H$, { layer: d, parameter: "enabled_in_share_dialog" }))
    r.d(t, {}, { JG: u, XC: p, sX: m })
  },
  Adh7(e, t, r) {
    var i = r("alUj"),
      a = r("niyd"),
      n = r("c4JK"),
      s = r("JyQW"),
      l = r("kjzf"),
      o = r("Qj3r"),
      c = r("on57"),
      d = r("fo2r"),
      u = r("meUz"),
      p = r("AApV"),
      m = r("VsZQ"),
      h = r("Uokk"),
      g = r("E8Sp"),
      f = r("ZU27"),
      _ = r("SPnB"),
      y = r("ygO2"),
      x = r("uuN8"),
      v = r("Ot7V"),
      b = r("X6Vn"),
      w = r("X3K1"),
      k = r("aAWW"),
      j = r("UOwN"),
      A = r("ExVD"),
      S = r("vSFv"),
      M = r("rTPf"),
      I = r("hlkZ"),
      C = r("elmM"),
      O = r("vNsB"),
      E = r("AOG7"),
      q = r("OWtl"),
      U = r("tSEg"),
      N = r("nBky"),
      L = r("gqQv"),
      P = r("dHX4"),
      D = r("pZMh"),
      R = r("sMz9"),
      T = r("rvFo")
    let $ = {
        id: "pages.personHoverCard.profileCardLabel",
        defaultMessage: "Profile for {name}",
        description: "Accessible label for a workspace person's profile card",
      },
      F = "min-w-0 max-w-full rounded-sm text-start text-inherit! underline-offset-2",
      G = { avatar: "shrink-0 rounded-full", name: (0, c.A)(F, "hover:underline"), owner: F },
      W = (0, d.T1)(
        U.GD,
        ({ pathname: e, tabId: t }, { derived: r }) => ({
          isActive$: r(
            (r, { scope: i }) =>
              i.get(g.gM).pathname === e &&
              ("content" === i.get(D.Em) ? (i.get(f.It.activeTab$)?.tabId ?? null) : null) === t,
          ),
        }),
        { autoDispose: !0 },
      )
    function K(e) {
      let t,
        r,
        n,
        s = (0, a.c)(15),
        { accountUserId: l, children: o, className: c, label: u, onOpenProfile: p, tabIndex: h } = e,
        g = (0, m.A)(),
        { data: f } = (0, d._U)(M.Ks, l)
      s[0] !== f?.profile_url ? ((t = f?.profile_url?.trim()), (s[0] = f?.profile_url), (s[1] = t)) : (t = s[1])
      let _ = t
      if (!_) {
        let e
        return (s[2] !== o ? ((e = (0, i.jsx)(i.Fragment, { children: o })), (s[2] = o), (s[3] = e)) : (e = s[3]), e)
      }
      return (
        s[4] !== g || s[5] !== u
          ? ((r = g.formatMessage($, { name: u.replace(/^@/, "") })), (s[4] = g), (s[5] = u), (s[6] = r))
          : (r = s[6]),
        s[7] !== l || s[8] !== o || s[9] !== c || s[10] !== p || s[11] !== _ || s[12] !== r || s[13] !== h
          ? ((n = (0, i.jsx)(Y, {
              accountUserId: l,
              "aria-label": r,
              className: c,
              onOpenProfile: p,
              profileUrl: _,
              tabIndex: h,
              unstyled: !0,
              children: o,
            })),
            (s[7] = l),
            (s[8] = o),
            (s[9] = c),
            (s[10] = p),
            (s[11] = _),
            (s[12] = r),
            (s[13] = h),
            (s[14] = n))
          : (n = s[14]),
        n
      )
    }
    function z(e) {
      return e.stopPropagation()
    }
    function V(e) {
      let t,
        r,
        n,
        s,
        c,
        u,
        m,
        h,
        g,
        f,
        y,
        x,
        v = (0, a.c)(41),
        { avatarUrl: b, email: k, isOpen: M, label: C, onOpenProfile: O, onViewProfile: U } = e,
        N = (0, d.gh)(q.u),
        L = (0, d.Ul)(I.DO),
        P = (0, d.Ul)(_.chatGptAuthenticatedUserId$),
        D = (0, d.Ul)(S.XC),
        R = (0, p.useRef)(null)
      ;(v[0] !== L || v[1] !== k || v[2] !== P
        ? ((t = ["space-person-by-email", L, P, k]), (v[0] = L), (v[1] = k), (v[2] = P), (v[3] = t))
        : (t = v[3]),
        v[4] !== L || v[5] !== k
          ? ((r =
              null != L
                ? async (e) => {
                    let { signal: t } = e
                    return (await (0, E.C4)(L, k, t)) ?? null
                  }
                : l.hT),
            (v[4] = L),
            (v[5] = k),
            (v[6] = r))
          : (r = v[6]),
        v[7] !== t || v[8] !== r
          ? ((n = { queryKey: t, queryFn: r, staleTime: T.D.TEN_MINUTES, retry: !1 }),
            (v[7] = t),
            (v[8] = r),
            (v[9] = n))
          : (n = v[9]))
      let { data: $, isLoading: F } = (0, o.I)(n)
      if (
        (v[10] !== $ || v[11] !== M || v[12] !== N
          ? ((s = () => {
              if (!M) {
                R.current = null
                return
              }
              let e = (0, A.H5)(M, $ ?? null, R.current)
              null != e && ((0, A.rM)(N, e), (R.current = e))
            }),
            (c = [$, M, N]),
            (v[10] = $),
            (v[11] = M),
            (v[12] = N),
            (v[13] = s),
            (v[14] = c))
          : ((s = v[13]), (c = v[14])),
        (0, p.useEffect)(s, c),
        null != $)
      ) {
        let e
        return (
          v[15] !== $ || v[16] !== b || v[17] !== C || v[18] !== O || v[19] !== U
            ? ((e = (0, i.jsx)(Q, { accountUserId: $, avatarUrl: b, label: C, onOpenProfile: O, onViewProfile: U })),
              (v[15] = $),
              (v[16] = b),
              (v[17] = C),
              (v[18] = O),
              (v[19] = U),
              (v[20] = e))
            : (e = v[20]),
          e
        )
      }
      return (
        v[21] !== b || v[22] !== C
          ? ((u = (0, i.jsx)(j.Y, {
              accountUserId: null,
              avatarUrl: b,
              name: C,
              profileQueryEnabled: !1,
              size: "row",
            })),
            (v[21] = b),
            (v[22] = C),
            (v[23] = u))
          : (u = v[23]),
        v[24] !== C
          ? ((m = (0, i.jsx)("div", { className: "truncate text-sm leading-5 font-medium", children: C })),
            (v[24] = C),
            (v[25] = m))
          : (m = v[25]),
        v[26] !== k || v[27] !== F
          ? ((h = (0, i.jsx)("div", {
              className: "flex h-4.5 items-center truncate text-xs leading-4.5 text-codex-description",
              children: F ? (0, i.jsx)(w.X, { className: "w-32", size: "sm" }) : (0, i.jsx)(ee, { email: k }),
            })),
            (v[26] = k),
            (v[27] = F),
            (v[28] = h))
          : (h = v[28]),
        v[29] !== m || v[30] !== h
          ? ((g = (0, i.jsxs)("div", { className: "min-w-0 flex-1", children: [m, h] })),
            (v[29] = m),
            (v[30] = h),
            (v[31] = g))
          : (g = v[31]),
        v[32] !== u || v[33] !== g
          ? ((f = (0, i.jsxs)("div", { className: "flex h-10 items-start gap-3", children: [u, g] })),
            (v[32] = u),
            (v[33] = g),
            (v[34] = f))
          : (f = v[34]),
        v[35] !== F || v[36] !== D
          ? ((y =
              F && D
                ? (0, i.jsxs)("div", {
                    className: "flex h-5 items-center gap-5",
                    children: [
                      (0, i.jsx)(w.X, { className: "w-16", size: "sm" }),
                      (0, i.jsx)(w.X, { className: "w-12", size: "sm" }),
                    ],
                  })
                : null),
            (v[35] = F),
            (v[36] = D),
            (v[37] = y))
          : (y = v[37]),
        v[38] !== f || v[39] !== y
          ? ((x = (0, i.jsxs)("div", { className: "flex w-56 max-w-full flex-col gap-2 p-4", children: [f, y] })),
            (v[38] = f),
            (v[39] = y),
            (v[40] = x))
          : (x = v[40]),
        x
      )
    }
    function Q(e) {
      let t,
        r,
        n,
        s = (0, a.c)(9),
        { accountUserId: l } = e,
        { data: o, isLoading: c } = (0, d._U)(M.Ks, l)
      return (
        s[0] !== o?.profile_url
          ? ((t = o?.profile_url?.trim() || null), (s[0] = o?.profile_url), (s[1] = t))
          : (t = s[1]),
        s[2] !== o?.profile_username
          ? ((r = o?.profile_username?.trim() || null), (s[2] = o?.profile_username), (s[3] = r))
          : (r = s[3]),
        s[4] !== c || s[5] !== e || s[6] !== t || s[7] !== r
          ? ((n = (0, i.jsx)(H, { ...e, isLoading: c, profileUrl: t, profileUsername: r })),
            (s[4] = c),
            (s[5] = e),
            (s[6] = t),
            (s[7] = r),
            (s[8] = n))
          : (n = s[8]),
        n
      )
    }
    function H(e) {
      let t,
        r,
        n,
        s,
        l,
        u,
        p,
        g,
        f,
        y = (0, a.c)(64),
        {
          accountUserId: x,
          avatarUrl: v,
          isLoading: b,
          label: k,
          onOpenProfile: A,
          onViewProfile: M,
          profileUrl: C,
          profileUsername: E,
        } = e,
        q = (0, m.A)(),
        U = (0, d.Ul)(I.DO),
        P = (0, d.Ul)(_.chatGptAuthenticatedUserId$),
        D = (0, d.Ul)(S.XC)
      y[0] !== U || y[1] !== C || y[2] !== E || y[3] !== P
        ? ((t = null == C ? null : (0, O.G)(C)),
          (n = o.I),
          (r = (0, N.Pc)(U, P, t?.username ?? E ?? void 0, !1, void 0, t?.workspaceSlug)),
          (y[0] = U),
          (y[1] = C),
          (y[2] = E),
          (y[3] = P),
          (y[4] = t),
          (y[5] = r),
          (y[6] = n))
        : ((t = y[4]), (r = y[5]), (n = y[6]))
      let R = D && null != t
      y[7] !== r || y[8] !== R
        ? ((s = { ...r, enabled: R, staleTime: T.D.TEN_MINUTES, retry: !1 }), (y[7] = r), (y[8] = R), (y[9] = s))
        : (s = y[9])
      let { data: F, isLoading: W } = n(s)
      y[10] !== k || y[11] !== F?.profile_details.display_name
        ? ((l = F?.profile_details.display_name?.trim() || k.replace(/^@/, "")),
          (y[10] = k),
          (y[11] = F?.profile_details.display_name),
          (y[12] = l))
        : (l = y[12])
      let K = l
      y[13] !== F?.profile_details.username || y[14] !== E
        ? ((u = F?.profile_details.username?.trim() || E),
          (y[13] = F?.profile_details.username),
          (y[14] = E),
          (y[15] = u))
        : (u = y[15])
      let z = u
      y[16] !== q || y[17] !== z
        ? ((p =
            null == z
              ? null
              : q.formatMessage({ id: "profile.usernameValue", defaultMessage: "@{username}" }, { username: z })),
          (y[16] = q),
          (y[17] = z),
          (y[18] = p))
        : (p = y[18])
      let V = p,
        Q = F?.page.display_settings
      y[19] !== Q ? ((g = (0, N.Dm)(Q)), (y[19] = Q), (y[20] = g)) : (g = y[20])
      let H = g
      if (
        y[21] !== x ||
        y[22] !== v ||
        y[23] !== H ||
        y[24] !== q ||
        y[25] !== b ||
        y[26] !== W ||
        y[27] !== K ||
        y[28] !== A ||
        y[29] !== M ||
        y[30] !== F ||
        y[31] !== C ||
        y[32] !== D ||
        y[33] !== z ||
        y[34] !== V
      ) {
        let e,
          t,
          r,
          a,
          n,
          s,
          l,
          o,
          d = D && null != F && H.showUsageStatistics ? (0, N.Gr)(F).summary : null,
          u = d?.totalTextTokens,
          p = d?.currentStreakDays
        y[36] !== V
          ? ((e = V ?? (0, i.jsx)("span", { className: "block h-lh" })), (y[36] = V), (y[37] = e))
          : (e = y[37])
        let m = e,
          g = b || (D && W),
          _ = !b && null != z && null != C,
          k = v ?? F?.profile_details.profile_picture_url
        ;(y[38] !== x || y[39] !== K || y[40] !== k
          ? ((t = (0, i.jsx)(j.Y, { accountUserId: x, avatarUrl: k, fadeIn: !0, name: K, size: "row" })),
            (y[38] = x),
            (y[39] = K),
            (y[40] = k),
            (y[41] = t))
          : (t = y[41]),
          y[42] !== x || y[43] !== _ || y[44] !== q || y[45] !== K || y[46] !== A || y[47] !== M || y[48] !== C
            ? ((r = _
                ? (0, i.jsx)(Y, {
                    accountUserId: x,
                    "aria-label": q.formatMessage($, { name: K }),
                    className: (0, c.A)(G.name, "block truncate text-sm leading-5 font-medium"),
                    onOpenProfile: A,
                    onViewProfile: M,
                    profileUrl: C,
                    unstyled: !0,
                    children: K,
                  })
                : (0, i.jsx)("div", { className: "truncate text-sm leading-5 font-medium", children: K })),
              (y[42] = x),
              (y[43] = _),
              (y[44] = q),
              (y[45] = K),
              (y[46] = A),
              (y[47] = M),
              (y[48] = C),
              (y[49] = r))
            : (r = y[49]),
          y[50] !== b || y[51] !== m
            ? ((a = b ? (0, i.jsx)(w.X, { className: "w-32", size: "sm" }) : m), (y[50] = b), (y[51] = m), (y[52] = a))
            : (a = y[52]),
          y[53] !== a
            ? ((n = (0, i.jsx)("div", {
                className: "flex h-4.5 items-center truncate text-xs leading-4.5 text-codex-description",
                children: a,
              })),
              (y[53] = a),
              (y[54] = n))
            : (n = y[54]),
          y[55] !== r || y[56] !== n
            ? ((s = (0, i.jsxs)("div", { className: "min-w-0 flex-1", children: [r, n] })),
              (y[55] = r),
              (y[56] = n),
              (y[57] = s))
            : (s = y[57]),
          y[58] !== t || y[59] !== s
            ? ((l = (0, i.jsxs)("div", { className: "flex h-10 items-start gap-3", children: [t, s] })),
              (y[58] = t),
              (y[59] = s),
              (y[60] = l))
            : (l = y[60]),
          y[61] !== g || y[62] !== D
            ? ((o =
                D && g
                  ? (0, i.jsxs)("div", {
                      className: "flex h-5 items-center gap-5",
                      children: [
                        (0, i.jsx)(w.X, { className: "w-16", size: "sm" }),
                        (0, i.jsx)(w.X, { className: "w-12", size: "sm" }),
                      ],
                    })
                  : null),
              (y[61] = g),
              (y[62] = D),
              (y[63] = o))
            : (o = y[63]),
          (f = (0, i.jsxs)("div", {
            className: "flex w-56 max-w-full flex-col gap-2 p-4",
            children: [
              l,
              o,
              g || (null == u && null == p)
                ? null
                : (0, i.jsxs)("div", {
                    className: "flex h-5 items-center gap-5 text-sm leading-5 text-secondary select-none",
                    children: [
                      null == u
                        ? null
                        : (0, i.jsx)("span", {
                            children: (0, i.jsx)(h.A, {
                              id: "pages.personMention.profileTokensWithEmphasis",
                              defaultMessage: "<value>{tokens}</value> tokens",
                              values: { tokens: (0, L.eX)(q, u), value: X },
                            }),
                          }),
                      null == p
                        ? null
                        : (0, i.jsx)("span", {
                            children: (0, i.jsx)(h.A, {
                              id: "pages.personMention.profileStreakWithEmphasis",
                              defaultMessage: "<value>{days}d</value> streak",
                              values: { days: p, value: B },
                            }),
                          }),
                    ],
                  }),
            ],
          })),
          (y[21] = x),
          (y[22] = v),
          (y[23] = H),
          (y[24] = q),
          (y[25] = b),
          (y[26] = W),
          (y[27] = K),
          (y[28] = A),
          (y[29] = M),
          (y[30] = F),
          (y[31] = C),
          (y[32] = D),
          (y[33] = z),
          (y[34] = V),
          (y[35] = f))
      } else f = y[35]
      return f
    }
    function B(e) {
      return (0, i.jsx)("strong", { className: "font-medium text-default", children: e })
    }
    function X(e) {
      return (0, i.jsx)("strong", { className: "font-medium text-default", children: e })
    }
    function Y(e) {
      let t,
        r,
        n,
        s,
        l,
        o,
        c,
        p,
        m = (0, a.c)(18)
      m[0] !== e
        ? (({ accountUserId: t, onOpenProfile: r, onViewProfile: n, profileUrl: s, ...l } = e),
          (m[0] = e),
          (m[1] = t),
          (m[2] = r),
          (m[3] = n),
          (m[4] = s),
          (m[5] = l))
        : ((t = m[1]), (r = m[2]), (n = m[3]), (s = m[4]), (l = m[5]))
      let h = (0, d.gh)(q.u)
      return (
        m[6] !== t || m[7] !== n || m[8] !== h
          ? ((o = () => {
              ;(n?.(), (0, k.e)(), (0, A.MF)(h, t))
            }),
            (m[6] = t),
            (m[7] = n),
            (m[8] = h),
            (m[9] = o))
          : (o = m[9]),
        m[10] !== s
          ? ((c = (e) => {
              ;(0, v.PQ)({
                event: e,
                href: new URL(s, u.WaA).href,
                initiator: "open_in_browser_bridge",
                openTarget: "external-browser",
                disposition: "new-tab",
              })
            }),
            (m[10] = s),
            (m[11] = c))
          : (c = m[11]),
        m[12] !== r || m[13] !== s || m[14] !== l || m[15] !== o || m[16] !== c
          ? ((p = (0, i.jsx)(Z, { ...l, to: s, onOpenProfile: r, onViewProfileClicked: o, profileUrl: s, onClick: c })),
            (m[12] = r),
            (m[13] = s),
            (m[14] = l),
            (m[15] = o),
            (m[16] = c),
            (m[17] = p))
          : (p = m[17]),
        p
      )
    }
    function Z(e) {
      let t,
        r,
        n,
        s,
        l,
        o,
        c = (0, a.c)(17)
      if (
        (c[0] !== e
          ? (({ onOpenProfile: t, onViewProfileClicked: r, profileUrl: n, ...s } = e),
            (c[0] = e),
            (c[1] = t),
            (c[2] = r),
            (c[3] = n),
            (c[4] = s))
          : ((t = c[1]), (r = c[2]), (n = c[3]), (s = c[4])),
        null == t)
      ) {
        let e
        return (
          c[5] !== r || c[6] !== n || c[7] !== s
            ? ((e = (0, i.jsx)(P.MO, { children: (0, i.jsx)(J, { ...s, onViewProfileClicked: r, profileUrl: n }) })),
              (c[5] = r),
              (c[6] = n),
              (c[7] = s),
              (c[8] = e))
            : (e = c[8]),
          e
        )
      }
      return (
        c[9] !== t || c[10] !== r || c[11] !== n || c[12] !== s
          ? ((l = (e) => {
              ;(r(), null != t ? (e.preventDefault(), t(n)) : s.onClick?.(e))
            }),
            (c[9] = t),
            (c[10] = r),
            (c[11] = n),
            (c[12] = s),
            (c[13] = l))
          : (l = c[13]),
        c[14] !== s || c[15] !== l
          ? ((o = (0, i.jsx)(y.z, { ...s, onClick: l })), (c[14] = s), (c[15] = l), (c[16] = o))
          : (o = c[16]),
        o
      )
    }
    function J(e) {
      let t,
        r,
        n,
        s,
        l,
        o = (0, a.c)(11)
      o[0] !== e
        ? (({ onViewProfileClicked: t, profileUrl: r, ...n } = e), (o[0] = e), (o[1] = t), (o[2] = r), (o[3] = n))
        : ((t = o[1]), (r = o[2]), (n = o[3]))
      let c = (0, d.gh)(U.GD)
      return (
        o[4] !== t || o[5] !== r || o[6] !== c
          ? ((s = (e) => {
              ;(t(), e.preventDefault())
              let i = c.get(b.O0)
                ? c.get(W, {
                    pathname: c.get(g.gM).pathname,
                    tabId: "content" === c.get(D.Em) ? (c.get(f.It.activeTab$)?.tabId ?? null) : null,
                  })
                : null
              ;(0, C.openProfileTab)(c, r) && null != i && (0, b.qz)(c, i.isActive$)
            }),
            (o[4] = t),
            (o[5] = r),
            (o[6] = c),
            (o[7] = s))
          : (s = o[7]),
        o[8] !== n || o[9] !== s
          ? ((l = (0, i.jsx)(y.z, { ...n, onClick: s })), (o[8] = n), (o[9] = s), (o[10] = l))
          : (l = o[10]),
        l
      )
    }
    function ee(e) {
      let t,
        r,
        n,
        s = (0, a.c)(10),
        { email: l } = e,
        o = (0, m.A)()
      if (!l) {
        let e
        return (
          s[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)("span", { className: "block h-lh" })), (s[0] = e))
            : (e = s[0]),
          e
        )
      }
      return (
        s[1] !== l || s[2] !== o
          ? ((t = o.formatMessage(
              { id: "pages.personMention.copyEmail", defaultMessage: "Copy email address: {email}" },
              { email: l },
            )),
            (s[1] = l),
            (s[2] = o),
            (s[3] = t))
          : (t = s[3]),
        s[4] !== l ? ((r = (e) => (0, R.lW)(l, e)), (s[4] = l), (s[5] = r)) : (r = s[5]),
        s[6] !== l || s[7] !== t || s[8] !== r
          ? ((n = (0, i.jsx)(x.i, { ariaLabel: t, buttonText: l, onCopy: r, variant: "inline" })),
            (s[6] = l),
            (s[7] = t),
            (s[8] = r),
            (s[9] = n))
          : (n = s[9]),
        n
      )
    }
    r.d(
      t,
      {},
      {
        BF: function (e) {
          let t,
            r,
            n,
            s,
            l = (0, a.c)(13),
            { accountUserId: o, label: c, onViewProfile: u } = e
          l[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { enabled: !1 }), (l[0] = t)) : (t = l[0])
          let { data: p, isLoading: m } = (0, d._U)(M.Ks, o, t),
            h = p?.avatar_url
          return (
            l[1] !== p?.profile_url
              ? ((r = p?.profile_url?.trim() || null), (l[1] = p?.profile_url), (l[2] = r))
              : (r = l[2]),
            l[3] !== p?.profile_username
              ? ((n = p?.profile_username?.trim() || null), (l[3] = p?.profile_username), (l[4] = n))
              : (n = l[4]),
            l[5] !== o || l[6] !== m || l[7] !== c || l[8] !== u || l[9] !== h || l[10] !== r || l[11] !== n
              ? ((s = (0, i.jsx)(H, {
                  accountUserId: o,
                  avatarUrl: h,
                  onViewProfile: u,
                  isLoading: m,
                  label: c,
                  profileUrl: r,
                  profileUsername: n,
                })),
                (l[5] = o),
                (l[6] = m),
                (l[7] = c),
                (l[8] = u),
                (l[9] = h),
                (l[10] = r),
                (l[11] = n),
                (l[12] = s))
              : (s = l[12]),
            s
          )
        },
        Lz: ee,
        Ve: function (e) {
          let t,
            r,
            l,
            o,
            u,
            h,
            g,
            f,
            _,
            y,
            x = (0, a.c)(54),
            {
              accountUserId: v,
              accountUserEmail: b,
              avatarUrl: w,
              children: k,
              fallbackTooltip: j,
              inShareDialog: I,
              inline: C,
              label: O,
              labelEmail: E,
              onClick: U,
              onOpenProfile: N,
              openOnClick: L,
              triggerDescriptionId: P,
              triggerIsFocusable: D,
            } = e,
            R = void 0 !== C && C,
            T = void 0 !== D && D,
            F = (0, d.gh)(q.u),
            G = (0, m.A)(),
            W = (0, d.Ul)(void 0 !== I && I ? S.sX : S.JG),
            [K, H] = (0, p.useState)(!1)
          if (!W || (null == v && !b)) {
            let e
            return (
              x[0] !== k || x[1] !== j
                ? ((e =
                    null == j ? (0, i.jsx)(i.Fragment, { children: k }) : (0, i.jsx)(s.m, { content: j, children: k })),
                  (x[0] = k),
                  (x[1] = j),
                  (x[2] = e))
                : (e = x[2]),
              e
            )
          }
          x[3] !== G || x[4] !== O
            ? ((t = G.formatMessage($, { name: O.replace(/^@/, "") })), (x[3] = G), (x[4] = O), (x[5] = t))
            : (t = x[5])
          let B = t
          x[6] !== G || x[7] !== O || x[8] !== E || x[9] !== B
            ? ((r =
                null == E || E === O
                  ? B
                  : G.formatMessage(
                      {
                        id: "pages.personHoverCard.profileCardLabelWithEmail",
                        defaultMessage: "Profile for {name}, {email}",
                      },
                      { name: O.replace(/^@/, ""), email: E },
                    )),
              (x[6] = G),
              (x[7] = O),
              (x[8] = E),
              (x[9] = B),
              (x[10] = r))
            : (r = x[10])
          let X = r,
            Y = null
          if (null != v) {
            let e, t
            ;(x[11] === Symbol.for("react.memo_cache_sentinel") ? ((e = () => H(!1)), (x[11] = e)) : (e = x[11]),
              x[12] !== v || x[13] !== w || x[14] !== O || x[15] !== N
                ? ((t = (0, i.jsx)(Q, {
                    accountUserId: v,
                    avatarUrl: w,
                    label: O,
                    onOpenProfile: N,
                    onViewProfile: e,
                  })),
                  (x[12] = v),
                  (x[13] = w),
                  (x[14] = O),
                  (x[15] = N),
                  (x[16] = t))
                : (t = x[16]),
              (Y = t))
          } else if (b) {
            let e, t
            ;(x[17] === Symbol.for("react.memo_cache_sentinel") ? ((e = () => H(!1)), (x[17] = e)) : (e = x[17]),
              x[18] !== b || x[19] !== w || x[20] !== K || x[21] !== O || x[22] !== N
                ? ((t = (0, i.jsx)(V, {
                    avatarUrl: w,
                    email: b,
                    isOpen: K,
                    label: O,
                    onOpenProfile: N,
                    onViewProfile: e,
                  })),
                  (x[18] = b),
                  (x[19] = w),
                  (x[20] = K),
                  (x[21] = O),
                  (x[22] = N),
                  (x[23] = t))
                : (t = x[23]),
              (Y = t))
          }
          return (
            x[24] !== v || x[25] !== F
              ? ((l = (e) => {
                  ;(H(e), e && null != v && (0, A.rM)(F, v))
                }),
                (x[24] = v),
                (x[25] = F),
                (x[26] = l))
              : (l = x[26]),
            x[27] !== v || x[28] !== F
              ? ((o = (e) => {
                  if (null != v && "touch" !== e.pointerType && 0 === e.buttons) {
                    let e = F.query.snapshot(M.Ks, v).getOptions()
                    !0 === e.enabled && F.queryClient.prefetchQuery({ ...e, retry: !1 })
                  }
                }),
                (x[27] = v),
                (x[28] = F),
                (x[29] = o))
              : (o = x[29]),
            x[30] !== U || x[31] !== L || x[32] !== T
              ? ((u = (e) => {
                  ;(U?.(e), (L ?? !T) || "A" === e.currentTarget.tagName || (e.preventDefault(), H(!1)))
                }),
                (x[30] = U),
                (x[31] = L),
                (x[32] = T),
                (x[33] = u))
              : (u = x[33]),
            x[34] !== k || x[35] !== R || x[36] !== P || x[37] !== T || x[38] !== X
              ? ((h = T
                  ? k
                  : (0, i.jsx)("button", {
                      "aria-describedby": P,
                      "aria-label": X,
                      className: (0, c.A)(
                        "min-w-0 cursor-interaction rounded-sm text-start outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        R && "align-baseline",
                      ),
                      type: "button",
                      onClick: z,
                      children: k,
                    })),
                (x[34] = k),
                (x[35] = R),
                (x[36] = P),
                (x[37] = T),
                (x[38] = X),
                (x[39] = h))
              : (h = x[39]),
            x[40] !== u || x[41] !== h
              ? ((g = (0, i.jsx)(n.A.Trigger, { onClick: u, children: h })), (x[40] = u), (x[41] = h), (x[42] = g))
              : (g = x[42]),
            x[43] !== g || x[44] !== o
              ? ((f = (0, i.jsx)("span", { className: "contents", onPointerEnter: o, children: g })),
                (x[43] = g),
                (x[44] = o),
                (x[45] = f))
              : (f = x[45]),
            x[46] !== Y || x[47] !== B
              ? ((_ = (0, i.jsx)(n.A.Content, {
                  "aria-label": B,
                  side: "bottom",
                  sideOffset: 4,
                  minWidth: "auto",
                  className: "rounded-3xl! p-0!",
                  children: Y,
                })),
                (x[46] = Y),
                (x[47] = B),
                (x[48] = _))
              : (_ = x[48]),
            x[49] !== K || x[50] !== f || x[51] !== _ || x[52] !== l
              ? ((y = (0, i.jsxs)(n.A, {
                  showOnHover: !0,
                  hoverOpenDelay: 400,
                  open: K,
                  onOpenChange: l,
                  children: [f, _],
                })),
                (x[49] = K),
                (x[50] = f),
                (x[51] = _),
                (x[52] = l),
                (x[53] = y))
              : (y = x[53]),
            y
          )
        },
        c$: function (e) {
          let t,
            r,
            n = (0, a.c)(12),
            { accountUserId: s, children: l, className: o, label: d, onOpenProfile: u, tabIndex: p, variant: m } = e
          if (null == s) {
            let e
            return (
              n[0] !== l ? ((e = (0, i.jsx)(i.Fragment, { children: l })), (n[0] = l), (n[1] = e)) : (e = n[1]),
              e
            )
          }
          let h = G[void 0 === m ? "name" : m]
          return (
            n[2] !== o || n[3] !== h ? ((t = (0, c.A)(h, o)), (n[2] = o), (n[3] = h), (n[4] = t)) : (t = n[4]),
            n[5] !== s || n[6] !== l || n[7] !== d || n[8] !== u || n[9] !== t || n[10] !== p
              ? ((r = (0, i.jsx)(K, {
                  accountUserId: s,
                  className: t,
                  label: d,
                  onOpenProfile: u,
                  tabIndex: p,
                  children: l,
                })),
                (n[5] = s),
                (n[6] = l),
                (n[7] = d),
                (n[8] = u),
                (n[9] = t),
                (n[10] = p),
                (n[11] = r))
              : (r = n[11]),
            r
          )
        },
      },
    )
  },
  oXsw(e, t, r) {
    var i = r("fo2r"),
      a = r("SPnB"),
      n = r("wVQa"),
      s = r("bvo3"),
      l = r("OWtl")
    let o = (0, i.vU)(l.u, (e, { get: t }) => {
        let r = t(a.chatGptAuthenticatedAccountId$)
        return (0, s.PS)({
          accountId: r,
          userId: t(a.chatGptAuthenticatedUserId$),
          isProfileVisible: t(n.H),
          enabled: null != r,
        })
      }),
      c = (0, i.i1)(l.u, (e, { get: t }) => {
        let r = t(a.chatGptAuthenticatedUserId$),
          i = e.find((e) => null != r && e.split("__")[0] === r.split("__")[0]) ?? null
        if (null == i) return { accountUserId: i, url: null, loading: !1 }
        let n = t(o, null),
          s = n.data?.imageUrl
        return {
          accountUserId: i,
          url: s?.startsWith("https://cdn.auth0.com/avatars/") ? null : (s ?? null),
          loading: n.isLoading,
        }
      })
    r.d(t, {}, { H: c })
  },
  rTPf(e, t, r) {
    var i = r("CpsU"),
      a = r.n(i),
      n = r("fo2r"),
      s = r("meUz"),
      l = r("SPnB"),
      o = r("Kwur"),
      c = r("hlkZ"),
      d = r("AOG7"),
      u = r("OWtl"),
      p = r("Wuyk"),
      m = r("rvFo")
    let h = (0, n.T1)(u.u, ({ accountId: e, userId: t, namesOnly: r = !1 }, { scope: i }) => {
        let n = null
        return (l, d) => {
          d.throwIfAborted()
          let u = (0, s.udX)()
          if (n?.account?.signal.aborted || null == n) {
            let s = { lookups: [{ accountUserId: l, signal: d, result: u }] }
            n = s
            let p = (0, c.hI)(i, e, t)
            ;((s.account = p),
              setTimeout(() => {
                n === s && (n = null)
                let t = s.lookups.filter((e) => !e.signal.aborted || (e.result.reject(e.signal.reason), !1))
                Promise.all(
                  a()(t, 50).map(async (t) => {
                    try {
                      p.signal.throwIfAborted()
                      let i = await o.Request.safeGet("/spaces/people", {
                        parameters: {
                          query: {
                            account_id: e,
                            ...(r ? { names_only: !0 } : { include_profile_details: !0 }),
                            account_user_ids: t.map((e) => e.accountUserId),
                            limit: t.length,
                          },
                        },
                        signal: p.signal,
                      })
                      for (let e of (p.signal.throwIfAborted(), t))
                        e.result.resolve(i.items.find((t) => t.account_user_id === e.accountUserId) ?? null)
                    } catch (e) {
                      for (let r of t) r.result.reject(e)
                    }
                  }),
                ).finally(p.stop)
              }, 0))
          } else n.lookups.push({ accountUserId: l, signal: d, result: u })
          return u.promise
        }
      }),
      g = (0, n.vU)(u.u, (e, { get: t }) => {
        let r = t(c.DO),
          i = t(l.chatGptAuthenticatedUserId$),
          a = t(l.kf),
          n = null == r ? null : t(h, { accountId: r, userId: i })
        return {
          enabled: null != r && null != i && "loaded" === a.status && "workspace" === a.structure,
          queryKey: ["space-person", r, i, e],
          staleTime: 3e5,
          retry: p.kh,
          refetchOnMount: !0,
          queryFn: async ({ signal: t }) => {
            if (null == n) throw Error("account id is required")
            let r = await n(e, t)
            return (t.throwIfAborted(), r)
          },
        }
      }),
      f = (0, n.vU)(u.u, (e, { get: t }) => {
        let r = t(c.DO),
          i = t(l.chatGptAuthenticatedUserId$),
          a = t(l.kf),
          n =
            "loaded" === a.status
              ? "workspace" === a.structure
              : "workspace" === a.structureAtLogin && r === t(l.chatGptAuthenticatedAccountId$)
        return {
          enabled: null != r && null != i && n,
          queryKey: ["space-person-name", r, i, e],
          staleTime: 3e5,
          retry: !1,
          queryFn: async ({ signal: a }) => {
            if (null == r) return null
            let n = t(h, { accountId: r, userId: i, namesOnly: !0 }),
              s = await n(e, a)
            return (a.throwIfAborted(), s?.name?.trim() || null)
          },
        }
      }),
      _ = (0, n.i1)(u.u, (e, { get: t }) => {
        if (null == e) return null
        let r = t(g, e, { enabled: !1 }).data?.name?.trim()
        if (r) return r
        let i = t(f, e)
        return i.isError ? t(g, e).data?.name?.trim() || null : (i.data ?? null)
      }),
      y = (0, n.vU)(u.u, (e, { get: t, scope: r }) => {
        let i = t(c.DO),
          a = t(l.chatGptAuthenticatedUserId$)
        return {
          enabled: null != i && i === t(l.Ys) && e.length > 0,
          queryKey: ["space-people", i, a, e],
          staleTime: m.D.THIRTY_SECONDS,
          gcTime: m.D.ONE_MINUTE,
          retry: p.kh,
          refetchOnMount: !0,
          queryFn: async ({ signal: t }) => {
            if (
              (await new Promise((e, r) => {
                let i = () => {
                    ;(clearTimeout(a), r(new DOMException("Aborted", "AbortError")))
                  },
                  a = setTimeout(() => {
                    ;(t.removeEventListener("abort", i), e())
                  }, 150)
                ;(t.addEventListener("abort", i, { once: !0 }), t.aborted && i())
              }),
              null == i)
            )
              throw Error("account id is required")
            let n = (0, c.hI)(r, i, a),
              s = AbortSignal.any([t, n.signal])
            try {
              s.throwIfAborted()
              let t = await (0, d.We)(i, e, s)
              for (let e of (s.throwIfAborted(), t)) {
                let t = r.query.snapshot(g, e.account_user_id),
                  i = t.getData(),
                  a = e.profile_username === i?.profile_username,
                  n = {
                    ...i,
                    ...e,
                    name: e.name ?? i?.name ?? null,
                    profile_username: a ? i?.profile_username : null,
                    profile_url: a ? i?.profile_url : null,
                  }
                ;((n.avatar_url = n.avatar_url ?? i?.avatar_url),
                  t.setData(n, { updatedAt: a ? (r.queryClient.getQueryState(t.queryKey)?.dataUpdatedAt ?? 0) : 0 }))
              }
              return t.map((e) => ({ ...e, name: e.name ?? null }))
            } finally {
              n.stop()
            }
          },
        }
      }),
      x = (0, n.i1)(u.u, (e, { get: t }) => (null == e || null == t(c.DO) ? null : (t(g, e).data?.avatar_url ?? null))),
      v = (0, n.i1)(u.u, (e, { get: t }) => (null == e ? null : t(g, e).data?.name?.trim() || null))
    r.d(t, {}, { DC: y, Ks: g, ik: v, tg: x, xW: _ })
  },
  GP5B(e, t, r) {
    var i = r("AOHi"),
      a = r("VDGE")
    r.d(
      t,
      {},
      {
        d: function (e) {
          return e instanceof a.fk && 409 === e.status && "pages_new_sharing_paused" === (0, i.pZ)(e)
        },
        x: function (e) {
          return null != e && "new_sharing_paused" in e && !0 === e.new_sharing_paused
        },
      },
    )
  },
  elmM(e, t, r) {
    r.r(t)
    var i = r("ZU27"),
      a = r("q5VV"),
      n = r("XXJV"),
      s = r("vNsB")
    let l = (0, a.Y)({ open: o })
    function o(e, t, { tabId: r, insertPosition: a, revealAndFocus: c = !0 } = {}) {
      return (
        !!l.isAvailable(e) &&
        null != (0, s.G)(t) &&
        ((0, i.AP)(e, l, {
          kind: l.kind,
          id: r ?? `profile:${crypto.randomUUID()}`,
          insertPosition: a,
          props: { profileUrl: t },
          revealAndFocus: c,
        }),
        c && (0, n.yI)(e),
        !0)
      )
    }
    r.d(t, {}, { openProfileTab: o })
  },
  AOG7(e, t, r) {
    var i = r("niyd"),
      a = r("Qj3r"),
      n = r("jwbD"),
      s = r("h6fL"),
      l = r("rvFo"),
      o = r("kK7d"),
      c = r("GEsy"),
      d = r("eShZ")
    async function u(e, t, r, { includeProfilePhotos: i = !1, includeTotal: a, limit: n = 10 } = {}) {
      return (
        await o.CodexRequest.safeGet("/accounts/{account_id}/users", {
          parameters: {
            path: { account_id: e },
            query: { limit: n, offset: 0, query: t, include_profile_photos: i, include_total: a },
          },
          signal: r,
        })
      ).items
    }
    r.d(
      t,
      {},
      {
        AB: u,
        C4: async function (e, t, r) {
          let i = t.trim().toLowerCase(),
            a = await u(e, i, r)
          return a.find((e) => e.email?.trim().toLowerCase() === i)?.account_user_id
        },
        Nc: function (e, t) {
          let r,
            d,
            u,
            p,
            m,
            h,
            g,
            f = (0, i.c)(23)
          f[0] !== t ? ((r = void 0 === t ? {} : t), (f[0] = t), (f[1] = r)) : (r = f[1])
          let { includeMemberCounts: _ } = r,
            y = void 0 !== _ && _,
            { accountId: x, authMethod: v } = (0, s.As)()
          f[2] !== e ? ((d = e.trim()), (f[2] = e), (f[3] = d)) : (d = f[3])
          let b = d,
            w = (0, c.o)(b, 150)
          return (
            f[4] !== y ? ((u = y ? ["member-counts"] : []), (f[4] = y), (f[5] = u)) : (u = f[5]),
            f[6] !== x || f[7] !== b || f[8] !== u
              ? ((p = ["workspace-groups", x, b, ...u]), (f[6] = x), (f[7] = b), (f[8] = u), (f[9] = p))
              : (p = f[9]),
            f[10] !== x || f[11] !== v || f[12] !== w || f[13] !== b
              ? ((m = (0, n.TE)(v) && null != x && b.length > 0 && b === w),
                (f[10] = x),
                (f[11] = v),
                (f[12] = w),
                (f[13] = b),
                (f[14] = m))
              : (m = f[14]),
            f[15] !== x || f[16] !== y || f[17] !== b
              ? ((h = async (e) => {
                  let { signal: t } = e
                  if (null == x) throw Error("account id is required")
                  return (
                    await o.CodexRequest.safeGet("/accounts/{account_id}/groups", {
                      parameters: {
                        path: { account_id: x },
                        query: { limit: 10, offset: 0, query: b, include_member_counts: y, include_total: !1 },
                      },
                      signal: AbortSignal.any([t, AbortSignal.timeout(15e3)]),
                    })
                  ).items
                }),
                (f[15] = x),
                (f[16] = y),
                (f[17] = b),
                (f[18] = h))
              : (h = f[18]),
            f[19] !== p || f[20] !== m || f[21] !== h
              ? ((g = {
                  queryKey: p,
                  enabled: m,
                  networkMode: "always",
                  refetchOnReconnect: !0,
                  retry: !1,
                  queryFn: h,
                  staleTime: l.D.ONE_MINUTE,
                }),
                (f[19] = p),
                (f[20] = m),
                (f[21] = h),
                (f[22] = g))
              : (g = f[22]),
            (0, a.I)(g)
          )
        },
        Nv: function (e, t) {
          let r,
            o,
            d,
            p,
            m,
            h,
            g,
            f = (0, i.c)(23)
          f[0] !== t ? ((r = void 0 === t ? {} : t), (f[0] = t), (f[1] = r)) : (r = f[1])
          let { includeProfilePhotos: _ } = r,
            y = void 0 !== _ && _,
            { accountId: x, authMethod: v } = (0, s.As)()
          f[2] !== e ? ((o = e.trim()), (f[2] = e), (f[3] = o)) : (o = f[3])
          let b = o,
            w = (0, c.o)(b, 150)
          return (
            f[4] !== y ? ((d = y ? ["profile-photos"] : []), (f[4] = y), (f[5] = d)) : (d = f[5]),
            f[6] !== x || f[7] !== b || f[8] !== d
              ? ((p = ["workspace-users", x, b, ...d]), (f[6] = x), (f[7] = b), (f[8] = d), (f[9] = p))
              : (p = f[9]),
            f[10] !== x || f[11] !== v || f[12] !== w || f[13] !== b
              ? ((m = (0, n.TE)(v) && null != x && b.length > 0 && b === w),
                (f[10] = x),
                (f[11] = v),
                (f[12] = w),
                (f[13] = b),
                (f[14] = m))
              : (m = f[14]),
            f[15] !== x || f[16] !== y || f[17] !== b
              ? ((h = (e) => {
                  let { signal: t } = e
                  if (null == x) throw Error("account id is required")
                  return u(x, b, AbortSignal.any([t, AbortSignal.timeout(15e3)]), { includeProfilePhotos: y })
                }),
                (f[15] = x),
                (f[16] = y),
                (f[17] = b),
                (f[18] = h))
              : (h = f[18]),
            f[19] !== p || f[20] !== m || f[21] !== h
              ? ((g = {
                  queryKey: p,
                  enabled: m,
                  networkMode: "always",
                  refetchOnReconnect: !0,
                  retry: !1,
                  queryFn: h,
                  staleTime: l.D.ONE_MINUTE,
                }),
                (f[19] = p),
                (f[20] = m),
                (f[21] = h),
                (f[22] = g))
              : (g = f[22]),
            (0, a.I)(g)
          )
        },
        We: async function (e, t, r) {
          try {
            return (
              await o.CodexRequest.safeGet("/spaces/people", {
                parameters: { query: { account_id: e, query: t, limit: 10, offset: 0 } },
                signal: r,
              })
            ).items
          } catch (e) {
            if (!(e instanceof d.FetchError && 404 === e.status)) throw e
          }
          return u(e, t, r)
        },
      },
    )
  },
  dEsd(e, t, r) {
    var i = r("alUj"),
      a = r("niyd"),
      n = r("AApV"),
      s = r("VsZQ")
    function l(e) {
      return (0, i.jsx)(n.Fragment, { children: e.row }, e.id)
    }
    r.d(
      t,
      {},
      {
        M: function (e) {
          let t,
            r,
            n = (0, a.c)(5),
            { entries: o } = e,
            { locale: c } = (0, s.A)()
          if (n[0] !== o || n[1] !== c) {
            let e = new Intl.Collator(c, { sensitivity: "base" })
            ;((t = o
              .toSorted(
                (t, r) =>
                  Number(!!t.isTeam) - Number(!!r.isTeam) ||
                  Number(!!r.isOwner) - Number(!!t.isOwner) ||
                  Number(!!r.isSelf) - Number(!!t.isSelf) ||
                  e.compare(t.label, r.label),
              )
              .map(l)),
              (n[0] = o),
              (n[1] = c),
              (n[2] = t))
          } else t = n[2]
          return (n[3] !== t ? ((r = (0, i.jsx)(i.Fragment, { children: t })), (n[3] = t), (n[4] = r)) : (r = n[4]), r)
        },
      },
    )
  },
  Yqxh(e, t, r) {
    r.d(
      t,
      {},
      {
        x: function (e, t) {
          return t ?? (e ? "editor" : "viewer")
        },
      },
    )
  },
  qCmE(e, t, r) {
    var i = r("alUj"),
      a = r("niyd"),
      n = r("fo2r"),
      s = r("iFq6"),
      l = r("h6fL"),
      o = r("MFZ6")
    r.d(
      t,
      {},
      {
        K: function (e) {
          let t,
            r,
            c = (0, a.c)(6),
            { groupId: d, size: u } = e,
            { accountId: p } = (0, l.As)(),
            { data: m } = (0, n._U)(s.l, p ?? "", { enabled: null != p }) ?? {}
          c[0] !== d || c[1] !== m ? ((t = m?.find((e) => e.id === d)), (c[0] = d), (c[1] = m), (c[2] = t)) : (t = c[2])
          let h = t,
            g = h?.avatar
          return (
            c[3] !== u || c[4] !== g
              ? ((r = (0, i.jsx)(o.y, { avatar: g, size: u })), (c[3] = u), (c[4] = g), (c[5] = r))
              : (r = c[5]),
            r
          )
        },
      },
    )
  },
  Vzcd(e, t, r) {
    var i = r("alUj"),
      a = r("niyd"),
      n = r("fkqc"),
      s = r("Uokk"),
      l = r("RNul")
    r.d(
      t,
      {},
      {
        r: function (e) {
          let t,
            r,
            o,
            c,
            d,
            u,
            p,
            m = (0, a.c)(30),
            {
              copyLink: h,
              disabled: g,
              hasPendingAccessChange: f,
              hasPendingInvitees: _,
              isSaving: y,
              isBusy: x,
              isCancelDisabled: v,
              inviteLabel: b,
              saveLabel: w,
              variant: k,
              onCancel: j,
              onClose: A,
            } = e,
            S = void 0 === x ? y : x,
            M = void 0 === v ? S : v,
            I = void 0 === k ? "default" : k,
            C = f || _
          if (y) {
            let e
            ;(m[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(s.A, { id: "shareDialog.primaryAction.saving", defaultMessage: "Saving" })),
                (m[0] = e))
              : (e = m[0]),
              (t = e))
          } else if (_) {
            let e
            ;(m[1] !== b
              ? ((e = b ?? (0, i.jsx)(s.A, { id: "shareDialog.primaryAction.invite", defaultMessage: "Invite" })),
                (m[1] = b),
                (m[2] = e))
              : (e = m[2]),
              (t = e))
          } else if (C) {
            let e
            ;(m[3] !== w
              ? ((e = w ?? (0, i.jsx)(s.A, { id: "shareDialog.primaryAction.save", defaultMessage: "Save" })),
                (m[3] = w),
                (m[4] = e))
              : (e = m[4]),
              (t = e))
          } else {
            let e
            ;(m[5] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(s.A, { id: "shareDialog.done", defaultMessage: "Done" })), (m[5] = e))
              : (e = m[5]),
              (t = e))
          }
          ;(m[6] !== h
            ? ((r = (0, i.jsx)("div", { className: "me-auto", children: h })), (m[6] = h), (m[7] = r))
            : (r = m[7]),
            m[8] !== C || m[9] !== M || m[10] !== j || m[11] !== I
              ? ((o =
                  C &&
                  (0, i.jsx)(n.$, {
                    color: "secondary",
                    variant: "outline",
                    size: "xl",
                    gutterSize: "audienceReview" === I ? "sm" : void 0,
                    type: "button",
                    disabled: M,
                    onClick: j,
                    children: (0, i.jsx)(s.A, { id: "shareDialog.primaryAction.cancel", defaultMessage: "Cancel" }),
                  })),
                (m[8] = C),
                (m[9] = M),
                (m[10] = j),
                (m[11] = I),
                (m[12] = o))
              : (o = m[12]))
          let O = "audienceReview" === I ? "sm" : void 0,
            E = C ? "submit" : "button",
            q = y || S || (C && g),
            U = C ? void 0 : A
          return (
            m[13] !== y || m[14] !== t
              ? ((c = y ? (0, i.jsx)("span", { role: "status", children: t }) : t),
                (m[13] = y),
                (m[14] = t),
                (m[15] = c))
              : (c = m[15]),
            m[16] !== y
              ? ((d = y && (0, i.jsx)(l.y, { className: "icon-2xs" })), (m[16] = y), (m[17] = d))
              : (d = m[17]),
            m[18] !== y || m[19] !== c || m[20] !== d || m[21] !== O || m[22] !== E || m[23] !== q || m[24] !== U
              ? ((u = (0, i.jsxs)(n.$, {
                  color: "primary",
                  size: "xl",
                  gutterSize: O,
                  type: E,
                  disabled: q,
                  "aria-busy": y,
                  onClick: U,
                  children: [c, d],
                })),
                (m[18] = y),
                (m[19] = c),
                (m[20] = d),
                (m[21] = O),
                (m[22] = E),
                (m[23] = q),
                (m[24] = U),
                (m[25] = u))
              : (u = m[25]),
            m[26] !== u || m[27] !== r || m[28] !== o
              ? ((p = (0, i.jsxs)(i.Fragment, { children: [r, o, u] })),
                (m[26] = u),
                (m[27] = r),
                (m[28] = o),
                (m[29] = p))
              : (p = m[29]),
            p
          )
        },
      },
    )
  },
  aAsK(e, t, r) {
    var i = r("alUj"),
      a = r("niyd"),
      n = r("fkqc"),
      s = r("Pqk8"),
      l = r("JyQW"),
      o = r("on57"),
      c = r("Uokk"),
      d = r("bVeK"),
      u = r("mg5E")
    function p(e) {
      return e.stopPropagation()
    }
    r.d(
      t,
      {},
      {
        e: function (e) {
          let t,
            r,
            m,
            h,
            g,
            f,
            _,
            y,
            x,
            v,
            b,
            w = (0, a.c)(53),
            {
              alignOffset: k,
              options: j,
              disabled: A,
              footer: S,
              indicatorVariant: M,
              renderLabel: I,
              mixed: C,
              opticallyAlign: O,
              removeDisabledReason: E,
              removeLabel: q,
              sideOffset: U,
              size: N,
              variant: L,
              value: P,
              onChange: D,
              onOpen: R,
              onClose: T,
              onRemoveAccess: $,
            } = e,
            F = void 0 !== A && A,
            G = void 0 === M ? "checkmark" : M,
            W = void 0 !== C && C,
            K = void 0 === L ? "default" : L,
            z = void 0 === N ? "sm" : N
          "field" === K ? (z = "xl") : "audienceReview" === K && (z = "lg")
          let V = "audienceReview" === K && u.A.permission
          w[0] !== V ? ((t = (0, o.A)(V, "enabled:text-default")), (w[0] = V), (w[1] = t)) : (t = w[1])
          let Q = "field" === K ? "outline" : "ghost",
            H = "field" !== K,
            B = "inline" === K ? "2xs" : void 0
          w[2] !== W || w[3] !== I || w[4] !== P
            ? ((r = W ? (0, i.jsx)(c.A, { id: "shareDialog.mixedRoles", defaultMessage: "Mixed" }) : I(P)),
              (w[2] = W),
              (w[3] = I),
              (w[4] = P),
              (w[5] = r))
            : (r = w[5])
          let X = "field" === K ? "-me-0.5" : void 0
          ;(w[6] !== X ? ((m = (0, i.jsx)(d.Aq_, { className: X })), (w[6] = X), (w[7] = m)) : (m = w[7]),
            w[8] !== F ||
            w[9] !== O ||
            w[10] !== B ||
            w[11] !== r ||
            w[12] !== m ||
            w[13] !== t ||
            w[14] !== Q ||
            w[15] !== H ||
            w[16] !== z
              ? ((h = (0, i.jsxs)(n.$, {
                  className: t,
                  color: "secondary",
                  variant: Q,
                  size: z,
                  iconSize: "sm",
                  pill: H,
                  gutterSize: B,
                  opticallyAlign: O,
                  disabled: F,
                  children: [r, m],
                })),
                (w[8] = F),
                (w[9] = O),
                (w[10] = B),
                (w[11] = r),
                (w[12] = m),
                (w[13] = t),
                (w[14] = Q),
                (w[15] = H),
                (w[16] = z),
                (w[17] = h))
              : (h = w[17]),
            w[18] !== F || w[19] !== h
              ? ((g = (0, i.jsx)(s.W1.Trigger, { disabled: F, children: h })), (w[18] = F), (w[19] = h), (w[20] = g))
              : (g = w[20]))
          let Y = W ? "" : P
          if (
            (w[21] !== D || w[22] !== j
              ? ((f = (e) => {
                  let t = j.find((t) => t.value === e)
                  null == t || t.disabled || D?.(t.value)
                }),
                (w[21] = D),
                (w[22] = j),
                (w[23] = f))
              : (f = w[23]),
            w[24] !== F || w[25] !== G || w[26] !== j || w[27] !== I)
          ) {
            let e
            ;(w[29] !== F || w[30] !== G || w[31] !== I
              ? ((e = (e) => {
                  let t = (0, i.jsx)(
                    s.W1.RadioItem,
                    {
                      indicatorVariant: G,
                      value: e.value,
                      ...(!F && e.disabled && e.focusableWhenDisabled
                        ? { "aria-disabled": !0, onSelect: (e) => e.preventDefault() }
                        : { disabled: F || e.disabled }),
                      "aria-label": e.ariaLabel,
                      "aria-description": e.description,
                      children: (0, i.jsxs)("span", {
                        className: "flex max-w-64 min-w-0 flex-1 flex-col",
                        children: [
                          (0, i.jsx)("span", { children: I(e.value) }),
                          null == e.description
                            ? null
                            : (0, i.jsx)("span", {
                                className: "text-sm text-pretty whitespace-normal text-secondary",
                                children: e.description,
                              }),
                        ],
                      }),
                    },
                    e.value,
                  )
                  return null != e.tooltipText || e.focusableWhenDisabled
                    ? (0, i.jsx)(
                        l.m,
                        {
                          content: e.tooltipText,
                          side: e.focusableWhenDisabled ? "right" : void 0,
                          preventDismissOnFastClick: e.focusableWhenDisabled,
                          children: e.focusableWhenDisabled ? (0, i.jsx)("div", { children: t }) : t,
                        },
                        e.value,
                      )
                    : t
                }),
                (w[29] = F),
                (w[30] = G),
                (w[31] = I),
                (w[32] = e))
              : (e = w[32]),
              (_ = j.map(e)),
              (w[24] = F),
              (w[25] = G),
              (w[26] = j),
              (w[27] = I),
              (w[28] = _))
          } else _ = w[28]
          return (
            w[33] !== Y || w[34] !== f || w[35] !== _
              ? ((y = (0, i.jsx)(s.W1.RadioGroup, { value: Y, onChange: f, children: _ })),
                (w[33] = Y),
                (w[34] = f),
                (w[35] = _),
                (w[36] = y))
              : (y = w[36]),
            w[37] !== F || w[38] !== $ || w[39] !== E || w[40] !== q
              ? ((x =
                  null == $
                    ? null
                    : (0, i.jsxs)(i.Fragment, {
                        children: [
                          (0, i.jsx)(s.W1.Separator, {}),
                          null == E
                            ? (0, i.jsx)(s.W1.Item, { color: "danger", disabled: F, onSelect: $, children: q })
                            : (0, i.jsx)(l.m, {
                                content: E,
                                side: "bottom",
                                children: (0, i.jsx)(s.W1.Item, {
                                  disabled: !0,
                                  focusableWhenDisabled: !0,
                                  children: q,
                                }),
                              }),
                        ],
                      })),
                (w[37] = F),
                (w[38] = $),
                (w[39] = E),
                (w[40] = q),
                (w[41] = x))
              : (x = w[41]),
            w[42] !== k || w[43] !== S || w[44] !== U || w[45] !== y || w[46] !== x
              ? ((v = (0, i.jsxs)(s.W1.Content, {
                  align: "end",
                  alignOffset: k,
                  minWidth: "auto",
                  sideOffset: U,
                  children: [y, x, S],
                })),
                (w[42] = k),
                (w[43] = S),
                (w[44] = U),
                (w[45] = y),
                (w[46] = x),
                (w[47] = v))
              : (v = w[47]),
            w[48] !== T || w[49] !== R || w[50] !== g || w[51] !== v
              ? ((b = (0, i.jsx)("span", {
                  className: "inline-flex",
                  role: "presentation",
                  onMouseDown: p,
                  children: (0, i.jsxs)(s.W1, { onOpen: R, onClose: T, children: [g, v] }),
                })),
                (w[48] = T),
                (w[49] = R),
                (w[50] = g),
                (w[51] = v),
                (w[52] = b))
              : (b = w[52]),
            b
          )
        },
      },
    )
  },
  PItM(e, t, r) {
    var i = r("alUj"),
      a = r("niyd"),
      n = r("Uokk"),
      s = r("YYxE")
    function l(e) {
      let t = (0, a.c)(10),
        { mode: r, restrictedLabel: s, workspaceName: l, workspaceLabel: o } = e
      switch (r) {
        case "workspace": {
          let e, r
          return (
            t[0] !== o || t[1] !== l
              ? ((e = o ?? l ?? (0, i.jsx)(n.A, { id: "librarySharing.workspace", defaultMessage: "Workspace" })),
                (t[0] = o),
                (t[1] = l),
                (t[2] = e))
              : (e = t[2]),
            t[3] !== e ? ((r = (0, i.jsx)(i.Fragment, { children: e })), (t[3] = e), (t[4] = r)) : (r = t[4]),
            r
          )
        }
        case "link": {
          let e
          return (
            t[5] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(n.A, {
                  id: "codex.space.shareDialog.accessLink",
                  defaultMessage: "Anyone with the link",
                })),
                (t[5] = e))
              : (e = t[5]),
            e
          )
        }
        case "restricted": {
          let e, r
          return (
            t[6] !== s
              ? ((e =
                  s ??
                  (0, i.jsx)(n.A, { id: "librarySharing.link.collaborators", defaultMessage: "Only those invited" })),
                (t[6] = s),
                (t[7] = e))
              : (e = t[7]),
            t[8] !== e ? ((r = (0, i.jsx)(i.Fragment, { children: e })), (t[8] = e), (t[9] = r)) : (r = t[9]),
            r
          )
        }
      }
    }
    r.d(
      t,
      {},
      {
        d: function (e) {
          let t,
            r,
            o,
            c = (0, a.c)(18),
            {
              disabled: d,
              footer: u,
              options: p,
              restrictedLabel: m,
              value: h,
              workspaceName: g,
              workspaceLabel: f,
              onChange: _,
              onOpen: y,
            } = e,
            x = void 0 !== d && d
          if (c[0] !== p || c[1] !== g) {
            let e
            ;(c[3] !== g
              ? ((e = (e) => {
                  let t
                  return (
                    "restricted" === e.mode
                      ? (t = (0, i.jsx)(n.A, {
                          id: "librarySharing.link.collaboratorsDescription",
                          defaultMessage: "People who already have access can use this link",
                        }))
                      : "workspace" === e.mode &&
                        (t =
                          null == g
                            ? (0, i.jsx)(n.A, {
                                id: "librarySharing.link.unnamedWorkspaceDescription",
                                defaultMessage: "Anyone in this workspace with the link",
                              })
                            : (0, i.jsx)(n.A, {
                                id: "librarySharing.link.workspaceDescription",
                                defaultMessage: "Anyone at {workspaceName} with the link",
                                values: { workspaceName: g },
                              })),
                    { ...e, description: t }
                  )
                }),
                (c[3] = g),
                (c[4] = e))
              : (e = c[4]),
              (t = p.map(e)),
              (c[0] = p),
              (c[1] = g),
              (c[2] = t))
          } else t = c[2]
          return (
            c[5] !== p || c[6] !== m || c[7] !== f || c[8] !== g
              ? ((r = (e) => {
                  let t = p.find((t) => t.value === e)
                  return null == t
                    ? null
                    : (0, i.jsx)(l, { mode: t.mode, restrictedLabel: m, workspaceName: g, workspaceLabel: f })
                }),
                (c[5] = p),
                (c[6] = m),
                (c[7] = f),
                (c[8] = g),
                (c[9] = r))
              : (r = c[9]),
            c[10] !== x || c[11] !== u || c[12] !== _ || c[13] !== y || c[14] !== t || c[15] !== r || c[16] !== h
              ? ((o = (0, i.jsx)(s.d, {
                  disabled: x,
                  footer: u,
                  iconVariant: "thumbnail",
                  options: t,
                  value: h,
                  renderLabel: r,
                  onChange: _,
                  onOpen: y,
                })),
                (c[10] = x),
                (c[11] = u),
                (c[12] = _),
                (c[13] = y),
                (c[14] = t),
                (c[15] = r),
                (c[16] = h),
                (c[17] = o))
              : (o = c[17]),
            o
          )
        },
      },
    )
  },
  JGmX(e, t, r) {
    var i = r("Vzcd")
    r.d(t, { r: () => i.r })
  },
  glqn(e, t, r) {
    var i = r("aAsK")
    r.d(t, { e: () => i.e })
  },
  ajGH(e, t, r) {
    r.d(t, { B: () => q })
    var i = r("alUj"),
      a = r("niyd"),
      n = r("YUZl"),
      s = r("i5ac"),
      l = r.n(s),
      o = r("fo2r"),
      c = r("AApV"),
      d = r("VsZQ"),
      u = r("Uokk"),
      p = r("iFq6"),
      m = r("OFP1"),
      h = r("h6fL"),
      g = r("OAko"),
      f = r("LhhH"),
      _ = r("AOG7"),
      y = r("SPnB"),
      x = r("hlkZ"),
      v = r("OWtl"),
      b = r("bQW7"),
      w = r("Rxyo"),
      k = r("rvFo")
    let j = (0, o.vU)(v.u, (e, { get: t, scope: r }) => {
      let i = t(y.PO),
        a = i.authenticatedUserId ?? null,
        n = t(y.chatGptAuthenticatedUserId$),
        s = t(y.kf),
        l =
          null != e &&
          i.authenticatedAccountId === e &&
          i.accountId === e &&
          null != a &&
          "loaded" === s.status &&
          "workspace" === s.structure &&
          t(w.y)
      return {
        enabled: l,
        queryKey: ["workspace-people-suggestions", e, a],
        staleTime: k.D.ONE_MINUTE,
        gcTime: k.D.ONE_MINUTE,
        retry: !1,
        networkMode: "always",
        queryFn: async ({ signal: t }) => {
          if (!l || null == e) throw Error("workspace suggestions are unavailable")
          let i = (0, x.hI)(r, e, n, void 0, a),
            s = AbortSignal.any([t, i.signal, AbortSignal.timeout(15e3)])
          try {
            s.throwIfAborted()
            let t = await (0, _.AB)(e, "", s, { includeTotal: !1, limit: 20 })
            return (s.throwIfAborted(), (0, b.Jk)(t) ?? [])
          } finally {
            i.stop()
          }
        },
      }
    })
    var A = r("qCmE"),
      S = r("ENs9"),
      M = r("pLRu"),
      I = r("CMOE"),
      C = r("MFZ6"),
      O = r("CFGX"),
      E = r("LiNd")
    function q(e) {
      let t,
        r,
        n,
        s,
        u,
        f,
        y,
        x,
        v,
        w,
        k,
        q,
        W,
        K,
        z,
        V,
        Q = (0, a.c)(62),
        {
          accountId: H,
          ariaDescribedBy: B,
          disabled: X,
          emptyMessage: Y,
          getRemoveLabel: Z,
          getGroupRecipient: J,
          getPersonRecipient: ee,
          getTeamRecipient: et,
          isLoading: er,
          loadingLabel: ei,
          options: ea,
          visitedOptions: en,
          dotOptions: es,
          placeholder: el,
          query: eo,
          peopleQuery: ec,
          recentOptions: ed,
          suggestedOptions: eu,
          suggestionsAsOf: ep,
          improvedSuggestions: em,
          autoFocus: eh,
          searchFailed: eg,
          contextualPicks: ef,
          peopleFirst: e_,
          selectionDisplay: ey,
          selectedOptions: ex,
          trailingContent: ev,
          onChange: eb,
          onQueryChange: ew,
        } = e,
        ek = void 0 === ec ? eo : ec,
        ej = void 0 !== em && em,
        eA = void 0 === eh ? ej : eh,
        eS = void 0 === ey ? "input" : ey,
        eM = (0, d.A)(),
        [eI, eC] = (0, c.useState)(),
        { data: eO } = (0, g.oV)(),
        { accountId: eE } = (0, h.As)(),
        eq = eO?.accounts?.find((e) => e.id === H),
        eU = (0, o._U)(p.w, H ?? ""),
        eN = (eU && null != et) || null != J || (ej && null != ee)
      Q[0] !== eN ? ((t = { enabled: eN }), (Q[0] = eN), (Q[1] = t)) : (t = Q[1])
      let { data: eL, isError: eP } = (0, o._U)(m.Jk, H ?? "", t),
        eD = null == eq ? void 0 : (0, O.V)(eq, eL, eP),
        eR = eE === H && null != J && eD?.allowGroups === !0
      Q[2] === Symbol.for("react.memo_cache_sentinel") ? ((r = { includeMemberCounts: !0 }), (Q[2] = r)) : (r = Q[2])
      let { data: eT, isError: e$, isPending: eF, isFetching: eG } = (0, _.Nc)(eR && !X ? eo : "", r),
        eW = eU && null != et && eD?.canSearchMembers === !0,
        { data: eK, isError: ez, isLoading: eV } = (0, o._U)(p.l, H ?? "", { enabled: eW && !X }) ?? {}
      Q[3] !== eW || Q[4] !== eM || Q[5] !== el?.people || Q[6] !== el?.peopleAndTeams
        ? ((n = eW
            ? (el?.peopleAndTeams ??
              eM.formatMessage({
                id: "shareRecipientPicker.peopleAndTeamsLabel",
                defaultMessage: "Add people or teams",
              }))
            : (el?.people ??
              eM.formatMessage({ id: "shareRecipientPicker.peopleLabel", defaultMessage: "Add people" }))),
          (Q[3] = eW),
          (Q[4] = eM),
          (Q[5] = el?.people),
          (Q[6] = el?.peopleAndTeams),
          (Q[7] = n))
        : (n = Q[7])
      let eQ = n,
        eH = eo.trim().toLocaleLowerCase()
      Q[8] !== ek ? ((s = ek.trim()), (Q[8] = ek), (Q[9] = s)) : (s = Q[9])
      let eB = s,
        eX = null != ef,
        eY = e_ ?? eX,
        eZ = eW && !ez ? (eK ?? []).map((e) => ({ team: e, recipient: et(e) })) : [],
        eJ = new Set(ex.map(F)),
        e0 =
          "" !== eH || X
            ? []
            : l()(
                (ed ?? []).filter((e) => {
                  let { id: t, accessStatus: r } = e
                  return null == r && !eJ.has(t)
                }),
                "id",
              ).slice(0, 5),
        e1 = new Set(e0.map($))
      Q[10] !== eM
        ? ((u = (e) => {
            let { team: t, recipient: r } = e
            return {
              ...r,
              isActorTeamMember: !0,
              secondaryLabel: (0, M.D)(eM, t.member_count),
              avatar: (0, i.jsx)(C.y, { avatar: t.avatar, size: "sm" }),
            }
          }),
          (Q[10] = eM),
          (Q[11] = u))
        : (u = Q[11])
      let e2 = eZ
          .filter((e) => {
            let { team: t } = e
            return ej || t.name.toLocaleLowerCase().includes(eH)
          })
          .map(u)
          .filter((e) => {
            let { id: t, accessStatus: r } = e
            return ("" !== eH || null == r) && !eJ.has(t) && (ej || !e1.has(t))
          }),
        e3 = new Set(e2.map(T)),
        e4 =
          "" === eH || !eR || X || e$
            ? []
            : l()(
                (eT ?? [])
                  .filter((e) => null == e.system_use_case && (eD?.allowScimGroups || !e.is_scim_managed))
                  .map((e) => ({
                    ...J(e),
                    secondaryLabel: (0, M.D)(eM, e.num_members),
                    avatar: (0, i.jsx)(A.K, { groupId: e.id, size: "sm" }),
                  }))
                  .filter((e) => {
                    let { id: t } = e
                    return (ej || !e3.has(t)) && !eJ.has(t)
                  }),
                "id",
              ),
        e5 = (e) =>
          e?.filter((e) => {
            let { id: t } = e
            return !e3.has(t) && !eJ.has(t) && !e1.has(t)
          }),
        e6 = "" === eB ? [] : (e5(ea) ?? [])
      if (null != ef)
        e6 = (0, b.KZ)(
          ek,
          [...ef, ea].map((e) => e5(e)?.map(R)),
        ).map(D)
      else if ("" !== eB) {
        let e
        ;(Q[12] !== ek
          ? ((e = (e, t) =>
              Number(4 === (0, I.f)({ name: t.label, email: t.secondaryLabel }, ek)) -
              Number(4 === (0, I.f)({ name: e.label, email: e.secondaryLabel }, ek))),
            (Q[12] = ek),
            (Q[13] = e))
          : (e = Q[13]),
          e6.sort(e))
      }
      let e7 =
          0 === e0.length && 0 === e2.length && 0 === e4.length
            ? void 0
            : [
                {
                  id: "recent",
                  label: eM.formatMessage({ id: "shareRecipientPicker.recent", defaultMessage: "Recent" }),
                  options: e0.map(G),
                },
                {
                  id: "teams",
                  label:
                    "" === eH
                      ? eM.formatMessage({ id: "shareRecipientPicker.yourTeams", defaultMessage: "Your teams" })
                      : eM.formatMessage({ id: "shareRecipientPicker.teams", defaultMessage: "Teams" }),
                  options: e2.map(G),
                },
                {
                  id: "groups",
                  label: eM.formatMessage({ id: "shareRecipientPicker.groups", defaultMessage: "Groups" }),
                  options: e4.map(G),
                },
                {
                  id: "people",
                  label: eM.formatMessage({ id: "shareRecipientPicker.people", defaultMessage: "People" }),
                  options: e6.map(G),
                },
              ],
        e8 =
          ej && !X
            ? (0, E.s)(ek, [...(ef ?? []), e2, eu, ed, e4, "" === eB ? void 0 : ea], {
                selectedIds: eJ,
                suggestionsAsOf: ep,
              })
            : [],
        e9 =
          ej &&
          !X &&
          "" === eH &&
          "" === eB &&
          null != ee &&
          eE === H &&
          eD?.canSearchMembers === !0 &&
          !er &&
          !eV &&
          e8.length < 10
      Q[14] !== e9 ? ((f = { enabled: e9 }), (Q[14] = e9), (Q[15] = f)) : (f = Q[15])
      let { data: te, isEnabled: tt, isLoading: tr, isError: ti } = (0, o._U)(j, H ?? null, f),
        ta = e9 && tt
      if (ej) {
        let e = ta
          ? (0, E.s)(
              "",
              [
                te?.flatMap((e) => {
                  let t = ee?.(e)
                  return null == t ? [] : [t]
                }),
              ],
              { selectedIds: new Set([...eJ, ...e8.map(P)]), limit: 3 },
            )
          : []
        e7 = [
          {
            id: "suggested",
            label: eM.formatMessage({ id: "shareRecipientPicker.suggested", defaultMessage: "Suggested" }),
            options: [...e8, ...e].slice(0, 10).map(G),
          },
        ]
      }
      if ((eY && e7?.sort(L), !X && eB && en?.length)) {
        let e = new Set([...(e7?.flatMap(N) ?? e6), ...(es ?? [])].map(U)),
          t = (0, E.s)(ek, [en], { selectedIds: new Set([...e, ...eJ]), limit: Math.min(3, Math.max(0, 10 - e.size)) })
        t.length &&
          (null == e7
            ? (e6 = [...e6, ...t])
            : ej
              ? e7[0].options.push(...t.map(G))
              : e7.push({ id: "visited", label: "", options: t.map(G) }))
      }
      let tn = eg && ("" !== eB || eX),
        ts = eW && ez,
        tl = "" !== eH && eR && e$,
        to = tn || ts || tl,
        tc = (("" !== eB || eX) && er) || ("" !== eH && eR && (eF || eG)) || (eW && eV),
        td = Y
      ;("" === eH ? (td = ta && null != te && !ti ? Y : null) : tc ? (td = ei) : (er || to) && (td = null),
        Q[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = (e) => {
              eC(e?.closest('[role="dialog"]') ?? null)
            }),
            (Q[16] = y))
          : (y = Q[16]))
      let tu = S.X,
        tp = !eY || "user",
        tm = ej || eA,
        th = (eX && er && !tn) || (ta && tr),
        tg = ta && ti
      ;(Q[17] !== tl || Q[18] !== th || Q[19] !== tg || Q[20] !== ts
        ? ((x = { peopleLoading: th, peopleError: tg, groupsError: tl, teamsError: ts }),
          (Q[17] = tl),
          (Q[18] = th),
          (Q[19] = tg),
          (Q[20] = ts),
          (Q[21] = x))
        : (x = Q[21]),
        Q[22] !== ex || Q[23] !== eS
          ? ((v = "external" === eS ? [] : ex.map(G)), (Q[22] = ex), (Q[23] = eS), (Q[24] = v))
          : (v = Q[24]),
        Q[25] !== Z
          ? ((w = (e) => {
              let { recipient: t } = e
              return Z(t)
            }),
            (Q[25] = Z),
            (Q[26] = w))
          : (w = Q[26]))
      let tf = e6.map(G),
        t_ = es
          ?.filter((e) => {
            let { id: t } = e
            return !eJ.has(t)
          })
          .map(G)
      return (
        Q[27] !== eb || Q[28] !== ex
          ? ((k = (e) => {
              let { recipient: t } = e
              eb(l()([...ex, t], "id"))
            }),
            (q = (e) => {
              let { id: t } = e
              eb(ex.filter((e) => e.id !== t))
            }),
            (Q[27] = eb),
            (Q[28] = ex),
            (Q[29] = k),
            (Q[30] = q))
          : ((k = Q[29]), (q = Q[30])),
        Q[31] !== ei || Q[32] !== tc
          ? ((W = tc
              ? (0, i.jsx)("span", { className: "sr-only", role: "status", "aria-label": ei, children: ei })
              : null),
            (Q[31] = ei),
            (Q[32] = tc),
            (Q[33] = W))
          : (W = Q[33]),
        Q[34] !== W || Q[35] !== ev
          ? ((K = (0, i.jsxs)(i.Fragment, { children: [W, ev] })), (Q[34] = W), (Q[35] = ev), (Q[36] = K))
          : (K = Q[36]),
        Q[37] !== tu ||
        Q[38] !== B ||
        Q[39] !== eA ||
        Q[40] !== X ||
        Q[41] !== ej ||
        Q[42] !== eQ ||
        Q[43] !== ew ||
        Q[44] !== e7 ||
        Q[45] !== eI ||
        Q[46] !== eo ||
        Q[47] !== td ||
        Q[48] !== tp ||
        Q[49] !== tm ||
        Q[50] !== x ||
        Q[51] !== v ||
        Q[52] !== w ||
        Q[53] !== tf ||
        Q[54] !== t_ ||
        Q[55] !== k ||
        Q[56] !== q ||
        Q[57] !== K
          ? ((z = (0, i.jsx)(tu, {
              preserveHighlightOnItemsChange: tp,
              autoFocus: eA,
              waitForDialogEntrance: tm,
              preserveEmptyQueryOrder: ej,
              ariaLabel: eQ,
              ariaDescribedBy: B,
              searchStatus: x,
              disabled: X,
              selectedOptions: v,
              getRemoveLabel: w,
              options: tf,
              dotOptions: t_,
              optionSections: e7,
              portalContainer: eI,
              query: eo,
              onQueryChange: ew,
              showLoadingDropdown: !1,
              showSuggestionsOnFocus: !0,
              showSuggestionsOnQueryChange: ej,
              onSelectOption: k,
              onRemoveOption: q,
              placeholder: eQ,
              trailingContent: K,
              emptyMessage: td,
            })),
            (Q[37] = tu),
            (Q[38] = B),
            (Q[39] = eA),
            (Q[40] = X),
            (Q[41] = ej),
            (Q[42] = eQ),
            (Q[43] = ew),
            (Q[44] = e7),
            (Q[45] = eI),
            (Q[46] = eo),
            (Q[47] = td),
            (Q[48] = tp),
            (Q[49] = tm),
            (Q[50] = x),
            (Q[51] = v),
            (Q[52] = w),
            (Q[53] = tf),
            (Q[54] = t_),
            (Q[55] = k),
            (Q[56] = q),
            (Q[57] = K),
            (Q[58] = z))
          : (z = Q[58]),
        Q[59] !== y || Q[60] !== z
          ? ((V = (0, i.jsx)("div", { ref: y, className: "flex min-w-0 flex-1 flex-col gap-2", children: z })),
            (Q[59] = y),
            (Q[60] = z),
            (Q[61] = V))
          : (V = Q[61]),
        V
      )
    }
    function U(e) {
      let { id: t } = e
      return t
    }
    function N(e) {
      return e.options
    }
    function L(e, t) {
      return "people" === e.id ? -1 : +("people" === t.id)
    }
    function P(e) {
      let { id: t } = e
      return t
    }
    function D(e) {
      let { recipient: t } = e
      return t
    }
    function R(e) {
      return { id: e.id, name: e.label, email: e.secondaryLabel, recipient: e }
    }
    function T(e) {
      let { id: t } = e
      return t
    }
    function $(e) {
      let { id: t } = e
      return t
    }
    function F(e) {
      let { id: t } = e
      return t
    }
    function G(e) {
      let t
      return (
        "pending" === e.accessStatus
          ? (t = (0, i.jsx)(u.A, {
              id: "shareRecipientPicker.invitationPending",
              defaultMessage: "Invitation pending",
            }))
          : "existing" === e.accessStatus &&
            (t = (0, i.jsx)(u.A, {
              id: "shareRecipientPicker.alreadyHasAccess",
              defaultMessage: "Already has access",
            })),
        {
          id: e.id,
          label: e.label,
          secondaryLabel: e.secondaryLabel,
          avatar: (0, i.jsx)("span", {
            "aria-hidden": "true",
            children:
              e.avatar ??
              (null == e.Icon
                ? (0, i.jsx)(f.e, { alt: "", colorKey: e.colorKey, name: e.label, size: "sm", src: null })
                : (0, i.jsx)(n.e, { name: e.label, colorFrom: e.id, Icon: e.Icon })),
          }),
          disabledReason: t,
          recipient: e,
        }
      )
    }
  },
  CFGX(e, t, r) {
    var i = r("PlGU"),
      a = r("vw1R")
    r.d(
      t,
      {},
      {
        V: function (e, t, r) {
          let n = "workspace" === e.structure,
            s = (0, a.o)(e.plan_type),
            l =
              n && (!s || (0, i.R)(e) || (!r && t?.permissions?.includes("chatgpt.workspace.member.role.view") === !0))
          return {
            isWorkspace: n,
            canSearchMembers: l,
            allowGroups: s && l,
            allowScimGroups: !r && t?.beta_settings?.allow_scim_group_sharing_for_projects_and_gpts !== !1,
          }
        },
      },
    )
  },
  LKbA(e, t, r) {
    var i = r("alUj"),
      a = r("niyd"),
      n = r("Uokk")
    r.d(
      t,
      {},
      {
        u: function (e) {
          let t = (0, a.c)(5),
            { permission: r } = e
          switch (r) {
            case "viewer": {
              let e
              return (
                t[0] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, i.jsx)(n.A, { id: "shareDialog.role.viewer", defaultMessage: "Viewer" })), (t[0] = e))
                  : (e = t[0]),
                e
              )
            }
            case "commenter": {
              let e
              return (
                t[1] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, i.jsx)(n.A, { id: "shareDialog.role.commenter", defaultMessage: "Commenter" })),
                    (t[1] = e))
                  : (e = t[1]),
                e
              )
            }
            case "editor": {
              let e
              return (
                t[2] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, i.jsx)(n.A, { id: "shareDialog.role.editor", defaultMessage: "Editor" })), (t[2] = e))
                  : (e = t[2]),
                e
              )
            }
            case "owner": {
              let e
              return (
                t[3] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, i.jsx)(n.A, { id: "shareDialog.role.owner", defaultMessage: "Owner" })), (t[3] = e))
                  : (e = t[3]),
                e
              )
            }
            case void 0: {
              let e
              return (
                t[4] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, i.jsx)(n.A, { id: "shareDialog.role.unknown", defaultMessage: "Unknown access" })),
                    (t[4] = e))
                  : (e = t[4]),
                e
              )
            }
          }
        },
      },
    )
  },
  MFZ6(e, t, r) {
    var i = r("alUj"),
      a = r("niyd"),
      n = r("on57"),
      s = r("oyQi")
    r.d(
      t,
      {},
      {
        y: function (e) {
          let t,
            r,
            l,
            o = (0, a.c)(7),
            { avatar: c, size: d } = e,
            u = void 0 === d ? "md" : d
          return (
            o[0] !== u
              ? ((t = (0, n.A)(
                  "flex shrink-0 items-center justify-center rounded-full bg-secondary-soft",
                  { xs: "icon-sm", sm: "size-6", md: "size-7" }[u],
                )),
                (o[0] = u),
                (o[1] = t))
              : (t = o[1]),
            o[2] !== c ? ((r = (0, i.jsx)(s.n, { avatar: c, size: "small" })), (o[2] = c), (o[3] = r)) : (r = o[3]),
            o[4] !== t || o[5] !== r
              ? ((l = (0, i.jsx)("span", { className: t, children: r })), (o[4] = t), (o[5] = r), (o[6] = l))
              : (l = o[6]),
            l
          )
        },
      },
    )
  },
}
//# sourceMappingURL=732309.6c0005c10b.js.map
