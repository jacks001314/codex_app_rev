export const __rspack_esm_ids = [977514]
export const __webpack_modules__ = {
  ujF8(e, a, t) {
    t.d(a, { T: () => o })
    var s = t("alUj"),
      i = t("on57"),
      l = t("AApV"),
      n = t("UIGa"),
      r = t("zZLM")
    let o = (e) => {
      let a = (0, l.useRef)(null),
        t = (0, l.useId)(),
        o = `search-ui-input-${t}`,
        {
          id: c,
          name: d,
          variant: u = "outline",
          size: p = "md",
          gutterSize: m,
          className: f,
          autoComplete: h,
          disabled: x = !1,
          readOnly: _ = !1,
          invalid: g = !1,
          allowAutofillExtensions: b = !!d || (!!h && "off" !== h),
          onFocus: A,
          onBlur: y,
          onAnimationStart: j,
          onAutofill: v,
          autoSelect: w,
          rows: S = 3,
          maxRows: T,
          autoResize: N,
          maxHeight: I,
          resize: C = "none",
          ref: k,
          onChange: P,
          __isWidget: E,
          ...M
        } = e,
        [R, O] = (0, l.useState)(!1),
        L = N ? Math.max(T ?? 10, S) : S,
        D = "none" !== C
      ;(0, l.useEffect)(() => {
        w && a.current?.select()
      }, [w])
      let W = (0, l.useCallback)(() => {
        if (!N || !a.current || void 0 === L) return
        a.current.style.height = "0px"
        let e = a.current.scrollHeight
        a.current.style.height = e + "px"
      }, [N, L])
      return (
        (0, l.useEffect)(() => {
          W()
        }, [e.value, S, W]),
        (0, s.jsx)("div", {
          className: (0, i.A)("Container-DlbkjP", f),
          "data-w-component": E ? "textarea" : "",
          "data-variant": u,
          "data-size": p,
          "data-gutter-size": m,
          "data-focused": R,
          "data-disabled": x ? "" : void 0,
          "data-readonly": _ ? "" : void 0,
          "data-invalid": g ? "" : void 0,
          style: (0, r.mW)({
            "textarea-min-rows": `${S}`,
            "textarea-max-rows": `${L}`,
            "textarea-max-height": I,
            ...(D ? { "textarea-resize": C, "textarea-resizer-visibility": "visible" } : null),
          }),
          children: (0, s.jsx)("textarea", {
            ...M,
            onChange: (e) => {
              ;(P?.(e), W())
            },
            ref: (0, n.P)([a, k]),
            id: c || (b ? void 0 : o),
            className: "Textarea-_fosA7",
            name: d,
            autoComplete: h,
            readOnly: _,
            disabled: x,
            rows: S,
            onFocus: (e) => {
              ;(O(!0), A?.(e))
            },
            onBlur: (e) => {
              ;(O(!1), y?.(e))
            },
            onAnimationStart: (e) => {
              ;(j?.(e), "native-autofill-in" === e.animationName && v?.())
            },
            "data-lpignore": !b || void 0,
            "data-1p-ignore": !b || void 0,
          }),
        })
      )
    }
  },
  hXxx(e, a, t) {
    var s = t("H5Qk")
    let i = (0, s.zR)({ id: "pricing.comparison.title", defaultMessage: "Upgrade your plan" }),
      l = (0, s.YK)({
        free: { id: "pricingPlanConstants.free.name", defaultMessage: "Free" },
        plus: { id: "pricingPlanConstants.plus.name", defaultMessage: "Plus" },
        go: { id: "pricingPlanConstants.go.name", defaultMessage: "Go" },
        team: { id: "pricingPlanConstants.teams.teamPlanName", defaultMessage: "Business" },
        pro: { id: "pricingPlanConstants.pro.name", defaultMessage: "Pro" },
      })
    t.d(a, {}, { V: i, c: l })
  },
  XYwl(e, a, t) {
    var s = t("H5Qk"),
      i = t("UR81"),
      l = t("vw1R"),
      n = t("hXxx")
    let r = (0, s.YK)({
      clinicians: { id: "navigation.cfcLabel", defaultMessage: "ChatGPT for Clinicians" },
      academicResearchers: { id: "navigation.academicResearchersLabel", defaultMessage: "Academic Researchers" },
      businessFree: { id: "useWorkspaces.freeWorkspacePlanName", defaultMessage: "Business Free" },
      k12: { id: "useWorkspaces.k12PlanName", defaultMessage: "ChatGPT for Teachers" },
      education: { id: "navigation.eduLabel", defaultMessage: "EDU" },
      enterprise: { id: "navigation.enterpriseLabel", defaultMessage: "Enterprise" },
    })
    function o(e) {
      if (null == e) return null
      if ((0, i.R2)(e)) return r.academicResearchers
      switch (e) {
        case "quorum":
          return r.clinicians
        case "free_workspace":
          return r.businessFree
        case "k12":
          return r.k12
      }
      return (0, i.V$)(e) ? r.education : (0, l.o)(e) ? r.enterprise : (0, i.Hw)(e) ? n.c.team : null
    }
    t.d(
      a,
      {},
      {
        $: o,
        a: function (e) {
          return "workspace" !== e.structure.toLowerCase() ? null : o(e.plan_type)
        },
      },
    )
  },
  dMvT(e, a, t) {
    var s = t("NwSQ"),
      i = t("meUz"),
      l = t("T5JX"),
      n = t("Kwur"),
      r = t("ilGw")
    t.d(
      a,
      {},
      {
        M: async function ({
          accountId: e,
          requestBody: a,
          appearance: t,
          cancelUrl: o,
          purchaseAttemptId: c,
          isSitesPurchase: d,
          signal: u,
          expectedIdentity: p,
          assertCurrent: m,
          isExpectedError: f,
        }) {
          ;(u.throwIfAborted(), m?.())
          let h = new URLSearchParams(window.location.search),
            x = (0, r.f)(h),
            [_, g] = await Promise.all([a, (0, l.Xn)("chatgpt_checkout")])
          ;(u.throwIfAborted(), m?.())
          let b = _.checkout_source ?? ("unknown" === x ? null : x),
            A = await n.Request.safePost("/payments/checkout", {
              additionalHeaders: { ...g, "ChatGPT-Account-ID": e, [i.zBc]: e },
              signal: u,
              expectedIdentity: p,
              assertRequestCurrent: m,
              isExpectedError: f,
              requestBody: { ..._, checkout_source: b, checkout_appearance: t, cancel_url: o, purchase_attempt_id: c },
            })
          return (
            u.throwIfAborted(),
            m?.(),
            "checkout_session_id" in A && (0, s.FU)(A.checkout_session_id, b, h.get("checkout_from"), _, d),
            A
          )
        },
      },
    )
  },
  iG8t(e, a, t) {
    var s = t("zoXj"),
      i = t("Kwur"),
      l = t("rvFo")
    t.d(
      a,
      {},
      {
        S: function (e) {
          return (0, s.j)({
            enabled: null != e,
            queryKey: ["workspace-invitation-member-count", e],
            staleTime: l.D.FIVE_MINUTES,
            retry: !1,
            queryFn: async ({ signal: a }) => {
              let t = { account_id: e?.workspaceId ?? "" },
                { total_count: s } = await i.Request.safeGet("/accounts/{account_id}/users/owner_count", {
                  additionalHeaders: { "ChatGPT-Account-ID": t.account_id },
                  expectedIdentity: e?.identity,
                  expectedErrorStatuses: [403, 404],
                  parameters: { path: t },
                  signal: a,
                })
              return s
            },
          })
        },
      },
    )
  },
  P7IX(e, a, t) {
    t.d(a, { RosalindApplicationRoute: () => tQ })
    var s = t("alUj"),
      i = t("niyd"),
      l = t("fo2r"),
      n = t("AApV"),
      r = t("To5n"),
      o = t("h6fL"),
      c = t("OAko"),
      d = t("Ot7V"),
      u = t("zOE4"),
      p = t("OMIV"),
      m = t("UR81"),
      f = t("AGJY"),
      h = t("VsZQ"),
      x = t("SPnB"),
      _ = t("SGsN"),
      g = t("vV6o"),
      b = t("yGJW"),
      A = t("vlmc"),
      y = t("KJsA"),
      j = t("a6Zv"),
      v = t("UgNy"),
      w = t("xvF4")
    let S = (0, w.a)({
      name: "arrow-right-md-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 3.474609, y: 4.14209, width: 8.843018, height: 7.716309 },
        visualBounds: { x: 3.474609, y: 4.14209, width: 8.843018, height: 7.716309 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.474609, y: 4.14209, width: 8.843018, height: 7.716309 },
        center: { x: 7.896118, y: 8.000244 },
        insets: { top: 4.14209, right: 3.682373, bottom: 4.141601, left: 3.474609 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.896118, y: 8.000244 }, foreground: { x: 7.896118, y: 8.000244 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8.3 4.3c0.2-0.2125 0.5375-0.2125 0.7375 0l2.975 2.975c0.4 0.4 0.4 1.05 0 1.45l-2.975 2.975c-0.2 0.2125-0.5375 0.2125-0.7375 0-0.2125-0.2-0.2125-0.5375 0-0.7375l2.4375-2.4375h-6.7375c-0.2875 0-0.525-0.2375-0.525-0.525 0-0.2875 0.2375-0.525 0.525-0.525h6.7375l-2.4375-2.4375c-0.2125-0.2-0.2125-0.5375 0-0.7375z" fill="currentColor"/>',
      ],
    })
    var T = t("Uokk"),
      N = t("qpPf"),
      I = t("ygO2"),
      C = t("HOLv")
    let k = (0, w.a)({
        name: "minus-md-bold-12",
        canvas: {
          width: 12,
          height: 12,
          viewBox: "0 0 12 12",
          frame: { x: 0, y: 0, width: 12, height: 12 },
          inkBounds: { x: 1.299805, y: 5.299805, width: 9.400391, height: 1.400391 },
          visualBounds: { x: 1.299805, y: 5.299805, width: 9.400391, height: 1.400391 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 1.299805, y: 5.299805, width: 9.400391, height: 1.400391 },
          center: { x: 6.000001, y: 6.000001 },
          insets: { top: 5.299805, right: 1.299804, bottom: 5.299804, left: 1.299805 },
          anchors: {
            frame: { x: 6, y: 6 },
            ink: { x: 6.000001, y: 6.000001 },
            foreground: { x: 6.000001, y: 6.000001 },
          },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M10.003125 6.703125h-8.00625c-0.384375 0-0.69375-0.31875-0.69375-0.703125 0-0.384375 0.309375-0.703125 0.69375-0.703125h8.00625c0.384375 0 0.69375 0.31875 0.69375 0.703125 0 0.384375-0.309375 0.703125-0.69375 0.703125z" fill="currentColor"/>',
        ],
      }),
      P = (0, w.a)({
        name: "plus-md-bold-12",
        canvas: {
          width: 12,
          height: 12,
          viewBox: "0 0 12 12",
          frame: { x: 0, y: 0, width: 12, height: 12 },
          inkBounds: { x: 1.299805, y: 1.299805, width: 9.400391, height: 9.400391 },
          visualBounds: { x: 1.299805, y: 1.299805, width: 9.400391, height: 9.400391 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 1.299805, y: 1.299805, width: 9.400391, height: 9.400391 },
          center: { x: 6.000001, y: 6.000001 },
          insets: { top: 1.299805, right: 1.299804, bottom: 1.299804, left: 1.299805 },
          anchors: {
            frame: { x: 6, y: 6 },
            ink: { x: 6.000001, y: 6.000001 },
            foreground: { x: 6.000001, y: 6.000001 },
          },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M6 1.303125c0.384375 0 0.703125 0.309375 0.703125 0.69375v3.3h3.3c0.384375 0 0.69375 0.31875 0.69375 0.703125 0 0.384375-0.309375 0.703125-0.69375 0.703125h-3.3v3.3c0 0.384375-0.31875 0.69375-0.703125 0.69375-0.384375 0-0.703125-0.309375-0.703125-0.69375v-3.3h-3.3c-0.384375 0-0.69375-0.31875-0.69375-0.703125 0-0.384375 0.309375-0.703125 0.69375-0.703125h3.3v-3.3c0-0.384375 0.31875-0.69375 0.703125-0.69375z" fill="currentColor"/>',
        ],
      })
    var E = t("H5Qk"),
      M = t("TjgH"),
      R = t("CtJU"),
      O = t("GGiG"),
      L = t("tvcH"),
      D = t("ojzF")
    function W(e) {
      let a = (0, i.c)(8),
        { status: t } = e
      switch (t) {
        case "created":
        case "pending": {
          let e
          return (
            a[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(T.A, { id: "rosalind.personaStatus.inProgress", defaultMessage: "In progress" })),
                (a[0] = e))
              : (e = a[0]),
            e
          )
        }
        case "completed": {
          let e
          return (
            a[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(T.A, {
                  id: "rosalind.personaStatus.submitted",
                  defaultMessage: "Information submitted",
                })),
                (a[1] = e))
              : (e = a[1]),
            e
          )
        }
        case "needs_review": {
          let e
          return (
            a[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(T.A, { id: "rosalind.personaStatus.underReview", defaultMessage: "Under review" })),
                (a[2] = e))
              : (e = a[2]),
            e
          )
        }
        case "approved": {
          let e
          return (
            a[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(T.A, {
                  id: "rosalind.personaStatus.approved",
                  defaultMessage: "Verification approved",
                })),
                (a[3] = e))
              : (e = a[3]),
            e
          )
        }
        case "declined": {
          let e
          return (
            a[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(T.A, {
                  id: "rosalind.personaStatus.declined",
                  defaultMessage: "Verification declined",
                })),
                (a[4] = e))
              : (e = a[4]),
            e
          )
        }
        case "failed": {
          let e
          return (
            a[5] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(T.A, { id: "rosalind.personaStatus.failed", defaultMessage: "Verification failed" })),
                (a[5] = e))
              : (e = a[5]),
            e
          )
        }
        case "expired": {
          let e
          return (
            a[6] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(T.A, {
                  id: "rosalind.personaStatus.expired",
                  defaultMessage: "Verification expired",
                })),
                (a[6] = e))
              : (e = a[6]),
            e
          )
        }
        default: {
          let e
          return (
            a[7] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(T.A, { id: "rosalind.personaStatus.notConfirmed", defaultMessage: "Not confirmed" })),
                (a[7] = e))
              : (e = a[7]),
            e
          )
        }
      }
    }
    var U = t("sgGK"),
      B = t("OWtl")
    let G = ["lab", "research", "members", "locations", "review"],
      $ = (0, l.z8)("LabApplicationScope", { parent: B.u }),
      F = (0, l.vP)($, () => null),
      z = (0, l.vP)($, () => null),
      H = (0, l.vP)($, ""),
      q = (0, l.vP)($, ""),
      Y = (0, l.vP)($, ""),
      V = (0, l.vP)($, ""),
      K = (0, l.vP)($, () => []),
      X = (0, l.vP)($, () => ["chatgpt-codex"]),
      Z = (0, l.vP)($, () => []),
      J = (0, l.vP)($, ""),
      Q = (0, l.i1)($, (e, { get: a }) => ec([e, ...a(Z), a(J)].join("\n"))),
      ee = (0, l.vP)($, ""),
      ea = (0, l.vP)($, ""),
      et = (0, l.vP)($, ""),
      es = (0, l.vP)($, ""),
      ei = (0, l.vP)($, () => null),
      el = (0, l.vP)($, () => []),
      en = (0, l.vP)($, () => []),
      er = (0, l.vP)($, "")
    function eo(e, a) {
      let t = e.get(F),
        s = a?.answers
      ;(0, l.Y)(e, (e) => {
        ;(e.set(F, null != a && t?.id === a.id ? { ...a, persona_status: t.persona_status } : a),
          e.set(z, null),
          e.set(H, s?.lab_name ?? ""),
          e.set(q, s?.lab_website ?? ""),
          e.set(Y, s?.lab_lead_responsibilities ?? ""),
          e.set(V, s?.research_purpose ?? ""),
          e.set(K, s?.research_scopes ?? []),
          e.set(X, null == a || "draft" === a.state ? ["chatgpt-codex"] : (s?.products ?? [])),
          e.set(Z, s?.member_emails ?? []),
          e.set(J, ""),
          e.set(ee, s?.biosafety_contact?.name ?? ""),
          e.set(ea, s?.biosafety_contact?.email ?? ""),
          e.set(et, s?.biosafety_contact?.role ?? ""),
          e.set(es, s?.primary_country ?? ""),
          e.set(ei, s?.additional_locations ?? null),
          e.set(el, s?.additional_countries ?? []),
          e.set(en, s?.selected_safeguards ?? []),
          e.set(er, s?.other_safeguard_details ?? ""))
      })
    }
    function ec(e) {
      return [
        ...new Set(
          e
            .split(/[,;\n\r]+/)
            .map((e) => e.trim().toLowerCase())
            .filter((e) => "" !== e),
        ),
      ]
    }
    function ed(e) {
      let a,
        t,
        l,
        n,
        r,
        o,
        c,
        d,
        u,
        p = (0, i.c)(25),
        { application: m, onEdit: f } = e
      return (
        p[0] !== f ? ((a = null == f ? void 0 : () => f("lab")), (p[0] = f), (p[1] = a)) : (a = p[1]),
        p[2] !== m || p[3] !== a
          ? ((t = (0, s.jsx)(eu, { application: m, onEdit: a })), (p[2] = m), (p[3] = a), (p[4] = t))
          : (t = p[4]),
        p[5] !== f ? ((l = null == f ? void 0 : () => f("research")), (p[5] = f), (p[6] = l)) : (l = p[6]),
        p[7] !== m || p[8] !== l
          ? ((n = (0, s.jsx)(ep, { application: m, onEdit: l })), (p[7] = m), (p[8] = l), (p[9] = n))
          : (n = p[9]),
        p[10] !== f ? ((r = null == f ? void 0 : () => f("members")), (p[10] = f), (p[11] = r)) : (r = p[11]),
        p[12] !== m || p[13] !== r
          ? ((o = (0, s.jsx)(eh, { application: m, onEdit: r })), (p[12] = m), (p[13] = r), (p[14] = o))
          : (o = p[14]),
        p[15] !== f ? ((c = null == f ? void 0 : () => f("locations")), (p[15] = f), (p[16] = c)) : (c = p[16]),
        p[17] !== m || p[18] !== c
          ? ((d = (0, s.jsx)(e_, { application: m, onEdit: c })), (p[17] = m), (p[18] = c), (p[19] = d))
          : (d = p[19]),
        p[20] !== t || p[21] !== n || p[22] !== o || p[23] !== d
          ? ((u = (0, s.jsxs)("div", { className: "flex flex-col gap-4", children: [t, n, o, d] })),
            (p[20] = t),
            (p[21] = n),
            (p[22] = o),
            (p[23] = d),
            (p[24] = u))
          : (u = p[24]),
        u
      )
    }
    function eu(e) {
      let a,
        t,
        n,
        r,
        c,
        d,
        u,
        p,
        m,
        f,
        h,
        x,
        _,
        g,
        b,
        A,
        y,
        j = (0, i.c)(39),
        { application: v, onEdit: w } = e,
        S = (0, l.Ul)(null == v ? H : (v.answers.lab_name ?? "")),
        N = (0, l.Ul)(null == v ? q : (v.answers.lab_website ?? "")),
        I = (0, l.Ul)(null == v ? Y : (v.answers.lab_lead_responsibilities ?? "")),
        C = (0, l.Ul)(v ?? F),
        k = C?.answers.lab_lead_name,
        P = C?.answers.lab_lead_email,
        { accountId: E, userId: O, email: D } = (0, o.As)()
      j[0] !== E || j[1] !== O ? ((a = { accountId: E, userId: O }), (j[0] = E), (j[1] = O), (j[2] = a)) : (a = j[2])
      let B = null == v
      j[3] !== B ? ((t = { enabled: B }), (j[3] = B), (j[4] = t)) : (t = j[4])
      let { data: G } = (0, l._U)(L.km, a, t),
        $ = null == v && void 0 === k ? G?.name : k,
        z = null == v && void 0 === P ? D : P
      return (
        j[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsx)(T.A, { id: "rosalind.review.lab", defaultMessage: "Lab" })), (j[5] = n))
          : (n = j[5]),
        j[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, s.jsx)(T.A, { id: "rosalind.review.labName", defaultMessage: "Lab name" })), (j[6] = r))
          : (r = j[6]),
        j[7] !== S ? ((c = S.trim() || (0, s.jsx)(eb, {})), (j[7] = S), (j[8] = c)) : (c = j[8]),
        j[9] !== c
          ? ((d = (0, s.jsx)(R.l, { align: "start", spacing: "relaxed", label: r, children: c })),
            (j[9] = c),
            (j[10] = d))
          : (d = j[10]),
        j[11] !== C
          ? ((u =
              null != C &&
              (0, s.jsx)(R.l, {
                align: "start",
                spacing: "relaxed",
                label: (0, s.jsx)(T.A, { id: "rosalind.review.organization", defaultMessage: "Organization" }),
                children:
                  C.associated_workspace_name ??
                  (null == C.associated_workspace_id
                    ? (0, s.jsx)(T.A, {
                        id: "rosalind.review.noOrganization",
                        defaultMessage: "No organization associated",
                      })
                    : (0, s.jsx)(T.A, {
                        id: "rosalind.review.organizationNameUnavailable",
                        defaultMessage: "Organization name unavailable",
                      })),
              })),
            (j[11] = C),
            (j[12] = u))
          : (u = j[12]),
        j[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, s.jsx)(T.A, { id: "rosalind.review.labWebsite", defaultMessage: "Research page" })), (j[13] = p))
          : (p = j[13]),
        j[14] !== N ? ((m = N.trim() || (0, s.jsx)(eb, {})), (j[14] = N), (j[15] = m)) : (m = j[15]),
        j[16] !== m
          ? ((f = (0, s.jsx)(R.l, { align: "start", spacing: "relaxed", label: p, children: m })),
            (j[16] = m),
            (j[17] = f))
          : (f = j[17]),
        j[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, s.jsx)(T.A, { id: "rosalind.review.labLead", defaultMessage: "Lab lead" })), (j[18] = h))
          : (h = j[18]),
        j[19] !== $ ? ((x = null != $ && (0, s.jsx)("p", { children: $ })), (j[19] = $), (j[20] = x)) : (x = j[20]),
        j[21] !== z ? ((_ = null != z && (0, s.jsx)("p", { children: z })), (j[21] = z), (j[22] = _)) : (_ = j[22]),
        j[23] !== I
          ? ((g = "" !== I.trim() && (0, s.jsx)("p", { className: "pt-1 whitespace-pre-wrap", children: I })),
            (j[23] = I),
            (j[24] = g))
          : (g = j[24]),
        j[25] !== x || j[26] !== _ || j[27] !== g
          ? ((b = (0, s.jsx)(R.l, {
              align: "start",
              spacing: "relaxed",
              label: h,
              children: (0, s.jsxs)("div", { className: "flex min-w-0 flex-col", children: [x, _, g] }),
            })),
            (j[25] = x),
            (j[26] = _),
            (j[27] = g),
            (j[28] = b))
          : (b = j[28]),
        j[29] !== v || j[30] !== C?.persona_status
          ? ((A =
              null == v &&
              (0, s.jsx)(R.l, {
                align: "start",
                spacing: "relaxed",
                label: (0, s.jsx)(T.A, {
                  id: "rosalind.review.verification",
                  defaultMessage: "Applicant verification",
                }),
                children: (0, s.jsx)(M.E, {
                  variant: "outlinePill",
                  children: (0, s.jsx)(W, { status: C?.persona_status }),
                }),
              })),
            (j[29] = v),
            (j[30] = C?.persona_status),
            (j[31] = A))
          : (A = j[31]),
        j[32] !== w || j[33] !== f || j[34] !== b || j[35] !== A || j[36] !== d || j[37] !== u
          ? ((y = (0, s.jsxs)(U.e, { onEdit: w, title: n, children: [d, u, f, b, A] })),
            (j[32] = w),
            (j[33] = f),
            (j[34] = b),
            (j[35] = A),
            (j[36] = d),
            (j[37] = u),
            (j[38] = y))
          : (y = j[38]),
        y
      )
    }
    function ep(e) {
      let a,
        t,
        n,
        r,
        o,
        c,
        d,
        u,
        p,
        m = (0, i.c)(17),
        { application: f, onEdit: h } = e,
        x = (0, l.Ul)(null == f ? V : (f.answers.research_purpose ?? "")),
        _ = (0, l.Ul)(null == f ? K : f.answers.research_scopes),
        g = (0, l.Ul)(null == f ? X : f.answers.products)
      return (
        m[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)(T.A, { id: "rosalind.review.research", defaultMessage: "Research" })), (m[0] = a))
          : (a = m[0]),
        m[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(T.A, { id: "rosalind.review.researchPurpose", defaultMessage: "Research purpose" })),
            (m[1] = t))
          : (t = m[1]),
        m[2] !== x ? ((n = x.trim() || (0, s.jsx)(eb, {})), (m[2] = x), (m[3] = n)) : (n = m[3]),
        m[4] !== n
          ? ((r = (0, s.jsx)(R.l, {
              align: "start",
              spacing: "relaxed",
              label: t,
              children: (0, s.jsx)("span", { className: "whitespace-pre-wrap", children: n }),
            })),
            (m[4] = n),
            (m[5] = r))
          : (r = m[5]),
        m[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, s.jsx)(T.A, { id: "rosalind.review.researchScope", defaultMessage: "Research scope" })),
            (m[6] = o))
          : (o = m[6]),
        m[7] !== _
          ? ((c = (0, s.jsx)(R.l, {
              align: "start",
              spacing: "relaxed",
              label: o,
              children:
                null == _ || 0 === _.length
                  ? (0, s.jsx)(eA, {})
                  : (0, s.jsx)("span", {
                      children: (0, s.jsx)(E.dT, {
                        type: "unit",
                        value: D.WZ.filter((e) => {
                          let { value: a } = e
                          return _.includes(a)
                        }).map(ef),
                      }),
                    }),
            })),
            (m[7] = _),
            (m[8] = c))
          : (c = m[8]),
        m[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, s.jsx)(T.A, { id: "rosalind.review.requestedAccess", defaultMessage: "Requested access" })),
            (m[9] = d))
          : (d = m[9]),
        m[10] !== g
          ? ((u = (0, s.jsx)(R.l, {
              align: "start",
              spacing: "relaxed",
              label: d,
              children:
                null == g || 0 === g.length
                  ? (0, s.jsx)(eA, {})
                  : (0, s.jsx)("span", {
                      children: (0, s.jsx)(E.dT, {
                        type: "unit",
                        value: D.P2.filter((e) => {
                          let { value: a } = e
                          return g.includes(a)
                        }).map(em),
                      }),
                    }),
            })),
            (m[10] = g),
            (m[11] = u))
          : (u = m[11]),
        m[12] !== h || m[13] !== r || m[14] !== c || m[15] !== u
          ? ((p = (0, s.jsxs)(U.e, { onEdit: h, title: a, children: [r, c, u] })),
            (m[12] = h),
            (m[13] = r),
            (m[14] = c),
            (m[15] = u),
            (m[16] = p))
          : (p = m[16]),
        p
      )
    }
    function em(e) {
      let { label: a } = e
      return a
    }
    function ef(e) {
      let { label: a } = e
      return a
    }
    function eh(e) {
      let a,
        t,
        n,
        r,
        c,
        d,
        u,
        p = (0, i.c)(15),
        { application: m, onEdit: f } = e,
        { email: h } = (0, o.As)()
      p[0] !== m
        ? ((a = null == m ? Q : ec([m.answers.lab_lead_email, ...(m.answers.member_emails ?? [])].join("\n"))),
          (p[0] = m),
          (p[1] = a))
        : (a = p[1])
      let x = (0, l._U)(a, h),
        _ = (0, l.Ul)(null == m ? ee : (m.answers.biosafety_contact?.name ?? "")),
        g = (0, l.Ul)(null == m ? ea : (m.answers.biosafety_contact?.email ?? "")),
        b = (0, l.Ul)(null == m ? et : (m.answers.biosafety_contact?.role ?? ""))
      return (
        p[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(T.A, { id: "rosalind.review.members", defaultMessage: "Members" })), (p[2] = t))
          : (t = p[2]),
        p[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsx)(T.A, { id: "rosalind.review.proposedMembers", defaultMessage: "Proposed members" })),
            (p[3] = n))
          : (n = p[3]),
        p[4] !== x
          ? ((r = (0, s.jsx)(R.l, {
              align: "start",
              spacing: "relaxed",
              label: n,
              children:
                0 === x.length
                  ? (0, s.jsx)(eb, {})
                  : (0, s.jsx)("ul", { className: "flex min-w-0 flex-col", children: x.map(ex) }),
            })),
            (p[4] = x),
            (p[5] = r))
          : (r = p[5]),
        p[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, s.jsx)(T.A, { id: "rosalind.review.biosafetyContact", defaultMessage: "Biosafety contact" })),
            (p[6] = c))
          : (c = p[6]),
        p[7] !== g || p[8] !== _ || p[9] !== b
          ? ((d = (0, s.jsx)(R.l, {
              align: "start",
              spacing: "relaxed",
              label: c,
              children:
                "" === _.trim() && "" === g.trim() && "" === b.trim()
                  ? (0, s.jsx)(eb, {})
                  : (0, s.jsxs)("div", {
                      className: "flex min-w-0 flex-col",
                      children: [
                        "" !== _.trim() && (0, s.jsx)("p", { children: _ }),
                        "" !== g.trim() && (0, s.jsx)("p", { children: g }),
                        "" !== b.trim() && (0, s.jsx)("p", { className: "pt-1 whitespace-pre-wrap", children: b }),
                      ],
                    }),
            })),
            (p[7] = g),
            (p[8] = _),
            (p[9] = b),
            (p[10] = d))
          : (d = p[10]),
        p[11] !== f || p[12] !== r || p[13] !== d
          ? ((u = (0, s.jsxs)(U.e, { onEdit: f, title: t, children: [r, d] })),
            (p[11] = f),
            (p[12] = r),
            (p[13] = d),
            (p[14] = u))
          : (u = p[14]),
        u
      )
    }
    function ex(e) {
      return (0, s.jsx)("li", { children: e }, e)
    }
    function e_(e) {
      let a,
        t,
        n,
        r,
        o,
        c,
        d,
        u,
        p,
        m,
        f = (0, i.c)(29),
        { application: x, onEdit: _ } = e,
        g = (0, h.A)(),
        b = (0, l.Ul)(null == x ? es : (x.answers.primary_country ?? "")),
        A = (0, l.Ul)(null == x ? ei : x.answers.additional_locations),
        y = (0, l.Ul)(null == x ? el : x.answers.additional_countries),
        j = (0, l.Ul)(null == x ? en : x.answers.selected_safeguards),
        v = (0, l.Ul)(null == x ? er : (x.answers.other_safeguard_details ?? ""))
      f[0] === Symbol.for("react.memo_cache_sentinel") ? ((a = (0, s.jsx)(eA, {})), (f[0] = a)) : (a = f[0])
      let w = a
      if ("yes" === A && null != y && y.length > 0) {
        let e, a
        if (f[1] !== y || f[2] !== g) {
          let a
          ;(f[4] !== g ? ((a = (e) => g.formatDisplayName(e, { type: "region" })), (f[4] = g), (f[5] = a)) : (a = f[5]),
            (e = y.map(a)),
            (f[1] = y),
            (f[2] = g),
            (f[3] = e))
        } else e = f[3]
        ;(f[6] !== e
          ? ((a = (0, s.jsx)("span", { children: (0, s.jsx)(E.dT, { type: "unit", value: e }) })),
            (f[6] = e),
            (f[7] = a))
          : (a = f[7]),
          (w = a))
      } else if ("yes" !== A) {
        let e
        ;(f[8] !== A
          ? ((e =
              D.tp.find((e) => {
                let { id: a } = e
                return a === A
              })?.label ?? (0, s.jsx)(eA, {})),
            (f[8] = A),
            (f[9] = e))
          : (e = f[9]),
          (w = e))
      }
      return (
        f[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(T.A, { id: "rosalind.review.locations", defaultMessage: "Locations and safeguards" })),
            (f[10] = t))
          : (t = f[10]),
        f[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsx)(T.A, { id: "rosalind.review.primaryCountry", defaultMessage: "Primary access location" })),
            (f[11] = n))
          : (n = f[11]),
        f[12] !== g || f[13] !== b
          ? ((r = "" === b ? (0, s.jsx)(eb, {}) : g.formatDisplayName(b, { type: "region" })),
            (f[12] = g),
            (f[13] = b),
            (f[14] = r))
          : (r = f[14]),
        f[15] !== r
          ? ((o = (0, s.jsx)(R.l, { align: "start", spacing: "relaxed", label: n, children: r })),
            (f[15] = r),
            (f[16] = o))
          : (o = f[16]),
        f[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, s.jsx)(T.A, {
              id: "rosalind.review.additionalCountries",
              defaultMessage: "Additional countries or regions",
            })),
            (f[17] = c))
          : (c = f[17]),
        f[18] !== w
          ? ((d = (0, s.jsx)(R.l, { align: "start", spacing: "relaxed", label: c, children: w })),
            (f[18] = w),
            (f[19] = d))
          : (d = f[19]),
        f[20] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, s.jsx)(T.A, { id: "rosalind.review.safeguards", defaultMessage: "Safeguards" })), (f[20] = u))
          : (u = f[20]),
        f[21] !== v || f[22] !== j
          ? ((p = (0, s.jsx)(R.l, {
              align: "start",
              spacing: "relaxed",
              label: u,
              children:
                null == j || 0 === j.length
                  ? (0, s.jsx)(eA, {})
                  : (0, s.jsxs)("div", {
                      className: "flex min-w-0 flex-col gap-2",
                      children: [
                        (0, s.jsx)("ul", {
                          className: "flex min-w-0 flex-col gap-1",
                          children: D.Rs.filter((e) => {
                            let { value: a } = e
                            return j.includes(a)
                          }).map(eg),
                        }),
                        j.includes("other") &&
                          "" !== v.trim() &&
                          (0, s.jsx)("p", { className: "whitespace-pre-wrap", children: v }),
                      ],
                    }),
            })),
            (f[21] = v),
            (f[22] = j),
            (f[23] = p))
          : (p = f[23]),
        f[24] !== _ || f[25] !== o || f[26] !== d || f[27] !== p
          ? ((m = (0, s.jsxs)(U.e, { onEdit: _, title: t, children: [o, d, p] })),
            (f[24] = _),
            (f[25] = o),
            (f[26] = d),
            (f[27] = p),
            (f[28] = m))
          : (m = f[28]),
        m
      )
    }
    function eg(e) {
      let { value: a, label: t } = e
      return (0, s.jsx)("li", { children: t }, a)
    }
    function eb() {
      let e,
        a = (0, i.c)(1)
      return (
        a[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(T.A, { id: "rosalind.review.notProvided", defaultMessage: "Not provided" })), (a[0] = e))
          : (e = a[0]),
        e
      )
    }
    function eA() {
      let e,
        a = (0, i.c)(1)
      return (
        a[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(T.A, { id: "rosalind.review.notSpecified", defaultMessage: "Not specified" })), (a[0] = e))
          : (e = a[0]),
        e
      )
    }
    var ey = t("MM0V"),
      ej = t("fUne"),
      ev = t("mUDD")
    function ew(e) {
      let a,
        t,
        l,
        n,
        r,
        o,
        c,
        d = (0, i.c)(12),
        { onClose: u } = e
      return (
        d[0] !== u
          ? ((a = (e) => {
              e || u()
            }),
            (d[0] = u),
            (d[1] = a))
          : (a = d[1]),
        d[2] !== u
          ? ((t = (e) => {
              ;(e.preventDefault(), u())
            }),
            (d[2] = u),
            (d[3] = t))
          : (t = d[3]),
        d[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, s.jsx)(ev.OO, {
              children: (0, s.jsx)(ev.c7, {
                variant: "chatgptConfirmation",
                title: (0, s.jsx)(ej.L3, {
                  children: (0, s.jsx)(T.A, {
                    id: "rosalind.labVerificationReminder.title",
                    defaultMessage: "Check your email",
                  }),
                }),
              }),
            })),
            (d[4] = l))
          : (l = d[4]),
        d[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsx)(ev.OO, {
              children: (0, s.jsx)(ej.rr, {
                className: "text-sm leading-5 text-secondary",
                children: (0, s.jsx)(T.A, {
                  id: "rosalind.labVerificationReminder.dialogDescription",
                  defaultMessage:
                    "Your application has been submitted. To verify your identity, follow the instructions in the email from Persona.",
                }),
              }),
            })),
            (d[5] = n))
          : (n = d[5]),
        d[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, s.jsx)(ev.OO, {
              children: (0, s.jsx)(ev.Es, {
                variant: "chatgptConfirmation",
                children: (0, s.jsx)(I.$, {
                  color: "primary",
                  size: "dialogAction",
                  radius: "full",
                  type: "submit",
                  children: (0, s.jsx)(T.A, {
                    id: "rosalind.labVerificationReminder.dismiss",
                    defaultMessage: "Got it",
                  }),
                }),
              }),
            })),
            (d[6] = r))
          : (r = d[6]),
        d[7] !== t
          ? ((o = (0, s.jsxs)(ev.R4, { as: "form", variant: "chatgptConfirmation", onSubmit: t, children: [l, n, r] })),
            (d[7] = t),
            (d[8] = o))
          : (o = d[8]),
        d[9] !== a || d[10] !== o
          ? ((c = (0, s.jsx)(ej.lG, {
              open: !0,
              size: "compact",
              variant: "chatgptConfirmation",
              onOpenChange: a,
              children: o,
            })),
            (d[9] = a),
            (d[10] = o),
            (d[11] = c))
          : (c = d[11]),
        c
      )
    }
    function eS() {
      let e,
        a = (0, i.c)(1)
      return (
        a[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(ey.l, {
              type: "warning",
              variant: "callout",
              layout: "warningCallout",
              role: "status",
              title: (0, s.jsx)(T.A, {
                id: "rosalind.labVerificationReminder.bannerTitle",
                defaultMessage: "Verify your identity",
              }),
              content: (0, s.jsx)(T.A, {
                id: "rosalind.labVerificationReminder.bannerInstructions",
                defaultMessage:
                  "Look for an email from Persona at the address you used to apply. If you can\u2019t find it, check your spam or junk folder.",
              }),
            })),
            (a[0] = e))
          : (e = a[0]),
        e
      )
    }
    var eT = t("ZtSy"),
      eN = t("JIuM"),
      eI = t("LhhH")
    function eC() {
      let e,
        a,
        t,
        l,
        n,
        r = (0, i.c)(11)
      r[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = { preview: !1 }), (r[0] = e)) : (e = r[0])
      let { data: o } = (0, c.YL)(void 0, e),
        d = (0, eN.Dv)(o?.structure === "workspace" ? o.profile_picture_url : null)
      if (o?.structure !== "workspace") return null
      r[1] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = (0, s.jsx)("h2", {
            className: "text-xs text-secondary",
            children: (0, s.jsx)(T.A, {
              id: "account.currentOrganization.heading",
              defaultMessage: "Current organization:",
            }),
          })),
          (r[1] = a))
        : (a = r[1])
      let u = o.name ?? null
      return (
        r[2] !== o.id || r[3] !== d || r[4] !== u
          ? ((t = (0, s.jsx)(eI.e, { alt: "", colorKey: o.id, name: u, size: "md", shape: "square", src: d })),
            (r[2] = o.id),
            (r[3] = d),
            (r[4] = u),
            (r[5] = t))
          : (t = r[5]),
        r[6] !== o.name
          ? ((l = (0, s.jsx)("span", { className: "min-w-0 text-base break-words", children: o.name })),
            (r[6] = o.name),
            (r[7] = l))
          : (l = r[7]),
        r[8] !== t || r[9] !== l
          ? ((n = (0, s.jsxs)("section", {
              className: "flex flex-col gap-4 border-b border-default pb-6 select-text",
              children: [a, (0, s.jsxs)("div", { className: "flex min-w-0 items-center gap-2", children: [t, l] })],
            })),
            (r[8] = t),
            (r[9] = l),
            (r[10] = n))
          : (n = r[10]),
        n
      )
    }
    function ek(e) {
      return (
        e?.structure === "workspace" &&
        ("account-owner" === e.account_user_role || "account-admin" === e.account_user_role)
      )
    }
    var eP = t("vAZv")
    function eE(e) {
      return (0, s.jsx)(
        eT.G,
        { appearance: "primary", href: eP.n3, initiator: "external_link", underline: "always", children: e },
        "learn-more",
      )
    }
    function eM(e) {
      let a,
        t,
        l,
        n,
        r,
        o,
        d = (0, i.c)(12),
        { awaitingReview: u } = e
      d[0] === Symbol.for("react.memo_cache_sentinel") ? ((a = { preview: !1 }), (d[0] = a)) : (a = d[0])
      let { data: p } = (0, c.YL)(void 0, a)
      d[1] !== p ? ((t = ek(p)), (d[1] = p), (d[2] = t)) : (t = d[2])
      let m = t
      if (void 0 !== u && u) {
        let e
        ;(d[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(T.A, {
              id: "rosalind.applicationStatus.submittedIntroductionWithLinks",
              defaultMessage:
                "Thanks for submitting your application for extended <model>GPT-Rosalind</model> access. <learnMore>Learn more</learnMore>",
              values: { model: eR, learnMore: eE },
            })),
            (d[3] = e))
          : (e = d[3]),
          (l = e))
      } else {
        let e
        ;(d[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(T.A, {
              id: "rosalind.labEntrypoint.introduction",
              defaultMessage:
                "Apply for expanded access to <model>GPT-Rosalind</model> for scientific research in ChatGPT, Codex, or the API. You\u2019ll be listed as your lab\u2019s principal investigator or lab lead.",
              values: { model: eR },
            })),
            (d[4] = e))
          : (e = d[4]),
          (l = e))
      }
      return (
        d[5] !== m ? ((n = m && (0, s.jsx)(eC, {})), (d[5] = m), (d[6] = n)) : (n = d[6]),
        d[7] !== l
          ? ((r = (0, s.jsx)("p", { className: "text-base leading-relaxed text-secondary", children: l })),
            (d[7] = l),
            (d[8] = r))
          : (r = d[8]),
        d[9] !== n || d[10] !== r
          ? ((o = (0, s.jsxs)(s.Fragment, { children: [n, r] })), (d[9] = n), (d[10] = r), (d[11] = o))
          : (o = d[11]),
        o
      )
    }
    function eR(e) {
      return (0, s.jsx)(
        eT.G,
        {
          appearance: "primary",
          href: "https://openai.com/rosalind/",
          initiator: "external_link",
          underline: "always",
          children: e,
        },
        "model",
      )
    }
    function eO(e) {
      return (
        ("submitted" === e.state || "in_progress" === e.state || "action_required" === e.state) &&
        ("completed" === e.persona_status || "needs_review" === e.persona_status)
      )
    }
    function eL(e) {
      let a,
        t,
        l,
        n,
        r,
        o,
        c,
        d,
        u,
        p,
        m,
        f,
        x,
        _,
        g,
        b,
        A,
        y,
        j,
        v,
        w,
        S,
        N = (0, i.c)(57),
        { application: O, onCancel: L, actions: D, statusContent: W, progress: U, detailsOpen: B } = e,
        G = (0, h.A)(),
        { answers: $, state: F, submitted_at: z } = O,
        H = "submitting" === F ? "submitting" : "submitted",
        q = "info"
      ;("in_progress" === F || "action_required" === F
        ? (H = "in_progress")
        : ("approved" === F || "denied" === F || "canceled" === F) && (H = "decision"),
        "approved" === F
          ? (q = "success")
          : "denied" === F
            ? (q = "danger")
            : "action_required" === F && (q = "warning"),
        N[0] !== G
          ? ((a = G.formatMessage({
              id: "rosalind.applicationStatus.label",
              defaultMessage: "Lab application status",
            })),
            (N[0] = G),
            (N[1] = a))
          : (a = N[1]),
        N[2] !== F ? ((t = (0, s.jsx)(eM, { awaitingReview: "submitted" === F })), (N[2] = F), (N[3] = t)) : (t = N[3]),
        N[4] !== H || N[5] !== U
          ? ((l = U ?? (0, s.jsx)(eD, { currentStep: H })), (N[4] = H), (N[5] = U), (N[6] = l))
          : (l = N[6]),
        N[7] !== O || N[8] !== F || N[9] !== W
          ? ((n =
              W ??
              (eO(O)
                ? (0, s.jsx)(eS, {})
                : (0, s.jsx)("p", {
                    className: "leading-relaxed text-secondary",
                    role: "status",
                    children: (0, s.jsx)(T.A, {
                      id: "rosalind.applicationStatus.description",
                      defaultMessage:
                        "{state, select, submitting {Your application is saved, but submission isn\u2019t complete} submitted {Your lab\u2019s application is awaiting review} in_progress {We\u2019re reviewing your lab\u2019s application. No action is required from you right now.} action_required {Your lab\u2019s application requires additional action before review can continue} approved {Your lab\u2019s application has been approved. Workspace setup is pending.} denied {Your application has been denied} canceled {Your application has been canceled} other {Your application has not been submitted}}",
                      values: { state: F },
                    }),
                  }))),
            (N[7] = O),
            (N[8] = F),
            (N[9] = W),
            (N[10] = n))
          : (n = N[10]),
        N[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, s.jsx)(T.A, { id: "rosalind.applicationStatus.status", defaultMessage: "Status" })), (N[11] = r))
          : (r = N[11]))
      let Y = eW[F]
      return (
        N[12] !== Y ? ((o = (0, s.jsx)(T.A, { ...Y })), (N[12] = Y), (N[13] = o)) : (o = N[13]),
        N[14] !== q || N[15] !== o
          ? ((c = (0, s.jsx)(R.l, {
              align: "start",
              spacing: "relaxed",
              label: r,
              children: (0, s.jsx)(M.E, { variant: q, children: o }),
            })),
            (N[14] = q),
            (N[15] = o),
            (N[16] = c))
          : (c = N[16]),
        N[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, s.jsx)(T.A, { id: "rosalind.applicationStatus.lab", defaultMessage: "Lab" })), (N[17] = d))
          : (d = N[17]),
        N[18] !== $.lab_name
          ? ((u = (0, s.jsx)(R.l, { align: "start", spacing: "relaxed", label: d, children: $.lab_name })),
            (N[18] = $.lab_name),
            (N[19] = u))
          : (u = N[19]),
        N[20] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, s.jsx)(T.A, {
              id: "rosalind.applicationStatus.reference",
              defaultMessage: "Application reference",
            })),
            (N[20] = p))
          : (p = N[20]),
        N[21] !== O.id
          ? ((m = (0, s.jsx)(R.l, {
              align: "start",
              spacing: "relaxed",
              label: p,
              children: (0, s.jsx)("span", { className: "font-mono", children: O.id }),
            })),
            (N[21] = O.id),
            (N[22] = m))
          : (m = N[22]),
        N[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, s.jsx)(T.A, { id: "rosalind.applicationStatus.applicant", defaultMessage: "Applicant" })),
            (N[23] = f))
          : (f = N[23]),
        N[24] !== $.lab_lead_name
          ? ((x = null != $.lab_lead_name && (0, s.jsx)("p", { children: $.lab_lead_name })),
            (N[24] = $.lab_lead_name),
            (N[25] = x))
          : (x = N[25]),
        N[26] !== $.lab_lead_email
          ? ((_ = null != $.lab_lead_email && (0, s.jsx)("p", { children: $.lab_lead_email })),
            (N[26] = $.lab_lead_email),
            (N[27] = _))
          : (_ = N[27]),
        N[28] !== x || N[29] !== _
          ? ((g = (0, s.jsx)(R.l, {
              align: "start",
              spacing: "relaxed",
              label: f,
              children: (0, s.jsxs)("div", { className: "flex min-w-0 flex-col", children: [x, _] }),
            })),
            (N[28] = x),
            (N[29] = _),
            (N[30] = g))
          : (g = N[30]),
        N[31] !== z
          ? ((b =
              null != z &&
              (0, s.jsx)(R.l, {
                align: "start",
                spacing: "relaxed",
                label: (0, s.jsx)(T.A, { ...eW.submitted }),
                children: (0, s.jsx)(E.XU, { value: z, year: "numeric", month: "short", day: "numeric" }),
              })),
            (N[31] = z),
            (N[32] = b))
          : (b = N[32]),
        N[33] !== u || N[34] !== m || N[35] !== g || N[36] !== b || N[37] !== c
          ? ((A = (0, s.jsxs)("dl", {
              className:
                "@container divide-y divide-border border-t border-default select-text [--detail-property-label-width:theme(spacing.32)] [--detail-row-font-size:var(--text-sm)]",
              children: [c, u, m, g, b],
            })),
            (N[33] = u),
            (N[34] = m),
            (N[35] = g),
            (N[36] = b),
            (N[37] = c),
            (N[38] = A))
          : (A = N[38]),
        N[39] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = (0, s.jsxs)("summary", {
              className:
                "flex cursor-interaction list-none items-center justify-between gap-4 font-medium select-none marker:hidden",
              children: [
                (0, s.jsx)(T.A, { id: "rosalind.applicationStatus.details", defaultMessage: "Application details" }),
                (0, s.jsx)(C.I, { className: "shrink-0 group-open:hidden", asset: P }),
                (0, s.jsx)(C.I, { className: "hidden shrink-0 group-open:block", asset: k }),
              ],
            })),
            (N[39] = y))
          : (y = N[39]),
        N[40] !== O
          ? ((j = (0, s.jsx)("div", { className: "pt-4", children: (0, s.jsx)(ed, { application: O }) })),
            (N[40] = O),
            (N[41] = j))
          : (j = N[41]),
        N[42] !== B || N[43] !== j
          ? ((v = (0, s.jsxs)("details", {
              className: "group rounded-xl border border-default p-4",
              open: B,
              children: [y, j],
            })),
            (N[42] = B),
            (N[43] = j),
            (N[44] = v))
          : (v = N[44]),
        N[45] !== L || N[46] !== F
          ? ((w =
              null != L &&
              ("submitting" === F || "submitted" === F || "in_progress" === F || "action_required" === F) &&
              (0, s.jsx)(I.$, {
                className: "w-full self-start sm:w-auto",
                color: "outline",
                onClick: L,
                size: "beaconAction",
                type: "button",
                children: (0, s.jsx)(T.A, {
                  id: "rosalind.applicationStatus.cancel",
                  defaultMessage: "Cancel application",
                }),
              })),
            (N[45] = L),
            (N[46] = F),
            (N[47] = w))
          : (w = N[47]),
        N[48] !== D ||
        N[49] !== a ||
        N[50] !== A ||
        N[51] !== t ||
        N[52] !== v ||
        N[53] !== w ||
        N[54] !== l ||
        N[55] !== n
          ? ((S = (0, s.jsxs)("section", {
              className:
                "flex flex-col gap-6 rounded-2xl border border-default bg-surface p-4.5 text-sm text-default select-text sm:p-6",
              "aria-label": a,
              children: [t, l, n, A, v, w, D],
            })),
            (N[48] = D),
            (N[49] = a),
            (N[50] = A),
            (N[51] = t),
            (N[52] = v),
            (N[53] = w),
            (N[54] = l),
            (N[55] = n),
            (N[56] = S))
          : (S = N[56]),
        S
      )
    }
    function eD(e) {
      let a,
        t,
        l,
        n,
        r,
        o,
        c = (0, i.c)(18),
        { currentStep: d } = e,
        u = (0, h.A)(),
        p = "submitting" === d ? eW.submitting : eW.submitted
      if (
        (c[0] !== p
          ? ((a = { id: "submitted", label: (0, s.jsx)(T.A, { ...p }) }), (c[0] = p), (c[1] = a))
          : (a = c[1]),
        c[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = { id: "in_progress", label: (0, s.jsx)(T.A, { ...eW.in_progress }) }), (c[2] = t))
          : (t = c[2]),
        c[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = { id: "decision", label: (0, s.jsx)(T.A, { ...eW.decision }) }), (c[3] = l))
          : (l = c[3]),
        c[4] !== d || c[5] !== a)
      ) {
        if (((n = [a, t, l]), "activation" === d || "complete" === d)) {
          let e,
            a,
            t = eW[d]
          ;(c[7] !== t ? ((e = (0, s.jsx)(T.A, { ...t })), (c[7] = t), (c[8] = e)) : (e = c[8]),
            c[9] !== d || c[10] !== e ? ((a = { id: d, label: e }), (c[9] = d), (c[10] = e), (c[11] = a)) : (a = c[11]),
            n.push(a))
        }
        ;((c[4] = d), (c[5] = a), (c[6] = n))
      } else n = c[6]
      let m = "submitting" === d ? "submitted" : d
      return (
        c[12] !== u
          ? ((r = u.formatMessage({
              id: "rosalind.applicationStatus.progress",
              defaultMessage: "Application progress",
            })),
            (c[12] = u),
            (c[13] = r))
          : (r = c[13]),
        c[14] !== n || c[15] !== m || c[16] !== r
          ? ((o = (0, s.jsx)(O.K, { currentStep: m, distribute: !0, ariaLabel: r, steps: n })),
            (c[14] = n),
            (c[15] = m),
            (c[16] = r),
            (c[17] = o))
          : (o = c[17]),
        o
      )
    }
    let eW = (0, E.YK)({
      draft: { id: "rosalind.applicationStatus.draft", defaultMessage: "Draft" },
      submitting: { id: "rosalind.applicationStatus.submitting", defaultMessage: "Submission incomplete" },
      submitted: { id: "rosalind.applicationStatus.submitted", defaultMessage: "Submitted" },
      in_progress: { id: "rosalind.applicationStatus.inReview", defaultMessage: "In review" },
      action_required: { id: "rosalind.applicationStatus.actionRequired", defaultMessage: "Action required" },
      approved: { id: "rosalind.applicationStatus.approved", defaultMessage: "Approved" },
      denied: { id: "rosalind.applicationStatus.denied", defaultMessage: "Denied" },
      canceled: { id: "rosalind.applicationStatus.canceled", defaultMessage: "Canceled" },
      decision: { id: "rosalind.applicationStatus.decision", defaultMessage: "Decision" },
      activation: { id: "rosalind.labActivation.step.activation", defaultMessage: "Activation" },
      complete: { id: "rosalind.labActivation.step.complete", defaultMessage: "Complete" },
    })
    var eU = t("wgaZ")
    let eB = "rosalind-lab-activation-2026-10-20-v1",
      eG = "https://cdn.openai.com/pdf/5e26898a-24de-4ae7-90ba-002fe4389593/openai-gpt-rosalind-terms.pdf",
      e$ = "https://cdn.openai.com/pdf/ce33e19d-51e5-4d93-8769-908ac6217678/rosalind-edu-biosafety-one-pager.pdf",
      eF =
        "https://cdn.openai.com/pdf/ce33e19d-51e5-4d93-8769-908ac6217678/rosalind-edu-safe-deployment-best-practices.pdf"
    function ez(e) {
      let a = e.activation_acceptance,
        t = a?.consent
      return (
        t?.version === eB &&
        t.application_fingerprint === e.activation_fingerprint &&
        a?.terms_url === eG &&
        a.biosafety_guidance_url === e$ &&
        a.safe_deployment_guidance_url === eF
      )
    }
    function eH(e, a = !1) {
      let t = e.activation_version === eB && ez(e)
      return (
        "approved" === e.state &&
        null == e.created_workspace_id &&
        !e.workspace_group?.completed &&
        ((null != e.selected_existing_workspace_id && (!0 !== e.can_start_activation || t)) ||
          ((!0 === e.can_select_existing_workspace || (a && !0 === e.can_start_checkout)) && t))
      )
    }
    var eq = t("T1PX"),
      eY = t("zLIa"),
      eV = t("NXhR")
    function eK(e) {
      let a,
        t,
        l,
        n,
        r,
        o = (0, i.c)(18),
        { id: c, checked: d, onCheckedChange: u, label: p, description: m, invalid: f } = e,
        h = null == m ? void 0 : `${c}-description`
      return (
        o[0] !== d || o[1] !== c || o[2] !== f || o[3] !== u || o[4] !== h
          ? ((a = (0, s.jsx)(eV.S, {
              id: c,
              className: "mt-0.5",
              "aria-describedby": h,
              "aria-invalid": f,
              checked: d,
              onCheckedChange: u,
              size: "sm",
              variant: "choice",
            })),
            (o[0] = d),
            (o[1] = c),
            (o[2] = f),
            (o[3] = u),
            (o[4] = h),
            (o[5] = a))
          : (a = o[5]),
        o[6] !== c || o[7] !== p
          ? ((t = (0, s.jsx)("label", {
              className: "cursor-interaction text-sm leading-4.5 select-none",
              htmlFor: c,
              children: p,
            })),
            (o[6] = c),
            (o[7] = p),
            (o[8] = t))
          : (t = o[8]),
        o[9] !== m || o[10] !== c
          ? ((l = null != m && (0, s.jsx)(eU.Rr, { id: `${c}-description`, size: "body", children: m })),
            (o[9] = m),
            (o[10] = c),
            (o[11] = l))
          : (l = o[11]),
        o[12] !== t || o[13] !== l
          ? ((n = (0, s.jsxs)("div", { className: "flex min-w-0 flex-col gap-0.5", children: [t, l] })),
            (o[12] = t),
            (o[13] = l),
            (o[14] = n))
          : (n = o[14]),
        o[15] !== a || o[16] !== n
          ? ((r = (0, s.jsxs)("div", { className: "relative flex items-start gap-2.5", children: [a, n] })),
            (o[15] = a),
            (o[16] = n),
            (o[17] = r))
          : (r = o[17]),
        r
      )
    }
    var eX = t("WFY2")
    function eZ() {
      let e,
        a,
        t,
        l,
        n,
        r,
        o,
        c,
        d = (0, i.c)(8)
      return (
        d[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(eU.I3, {
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labActivation.responsibilities.title",
                defaultMessage: "Your responsibilities",
              }),
            })),
            (d[0] = e))
          : (e = d[0]),
        d[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsxs)("ul", {
              className: "flex list-disc flex-col gap-2.5 ps-4.5 text-secondary",
              children: [
                (0, s.jsx)("li", {
                  children: (0, s.jsx)(T.A, {
                    id: "rosalind.labActivation.responsibilities.membersSummary",
                    defaultMessage:
                      "Manage access for up to 30 eligible lab members: faculty, staff, postdocs, and supervised graduate students",
                  }),
                }),
                (0, s.jsx)("li", {
                  children: (0, s.jsx)(T.A, {
                    id: "rosalind.labActivation.responsibilities.rosterSummary",
                    defaultMessage:
                      "Keep lab membership and your institutional safety contact current, and remove ineligible members",
                  }),
                }),
                (0, s.jsx)("li", {
                  children: (0, s.jsx)(T.A, {
                    id: "rosalind.labActivation.responsibilities.researchSummary",
                    defaultMessage: "Follow applicable research, security, and data-handling requirements",
                  }),
                }),
                (0, s.jsx)("li", {
                  children: (0, s.jsx)(T.A, {
                    id: "rosalind.labActivation.responsibilities.reportingSummary",
                    defaultMessage:
                      "Report suspected misuse or security incidents within 24 hours and cooperate with follow-up",
                  }),
                }),
              ],
            })),
            (d[1] = a))
          : (a = d[1]),
        d[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsxs)("summary", {
              className:
                "flex cursor-interaction list-none items-center justify-between gap-4 font-medium select-none marker:hidden",
              children: [
                (0, s.jsx)(T.A, {
                  id: "rosalind.labActivation.responsibilities.expand",
                  defaultMessage: "View all lab responsibilities and safety guidance",
                }),
                (0, s.jsx)(C.I, { className: "shrink-0 group-open:hidden", asset: P }),
                (0, s.jsx)(C.I, { className: "hidden shrink-0 group-open:block", asset: k }),
              ],
            })),
            (d[2] = t))
          : (t = d[2]),
        d[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, s.jsx)(eU.Rr, {
              size: "body",
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labActivation.responsibilities.safetyDocuments",
                defaultMessage:
                  "Review the <biosafety>biosafety overview</biosafety> and <deployment>safe deployment best practices</deployment> before accepting",
                values: { biosafety: eQ, deployment: eJ },
              }),
            })),
            (d[3] = l))
          : (l = d[3]),
        d[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsxs)("ul", {
              className: "flex list-disc flex-col gap-2.5 ps-4.5 text-secondary",
              children: [
                (0, s.jsx)("li", {
                  children: (0, s.jsx)(T.A, {
                    id: "rosalind.labActivation.responsibilities.members",
                    defaultMessage:
                      "Limit access to 30 named members, including the lab lead, using institutional email addresses. Eligible members include faculty, staff, postdocs, and supervised graduate students; undergraduates are not eligible by default.",
                  }),
                }),
                (0, s.jsx)("li", {
                  children: (0, s.jsx)(T.A, {
                    id: "rosalind.labActivation.responsibilities.roster",
                    defaultMessage:
                      "Maintain an accurate roster and appropriate supervision, promptly remove departed or ineligible members, and revalidate membership annually",
                  }),
                }),
                (0, s.jsx)("li", {
                  children: (0, s.jsx)(T.A, {
                    id: "rosalind.labActivation.responsibilities.research",
                    defaultMessage:
                      "Follow approved research, security, geography, and data-handling requirements, never share credentials, and ensure qualified human review of outputs",
                  }),
                }),
                (0, s.jsx)("li", {
                  children: (0, s.jsx)(T.A, {
                    id: "rosalind.labActivation.responsibilities.safety",
                    defaultMessage:
                      "Maintain an institutional safety contact, share these responsibilities with members, and maintain controls for misconduct and insider risks",
                  }),
                }),
                (0, s.jsx)("li", {
                  children: (0, s.jsx)(T.A, {
                    id: "rosalind.labActivation.responsibilities.reporting",
                    defaultMessage:
                      "Notify OpenAI within 24 hours of suspected misuse, unauthorized access, account compromise, or policy violations, cooperate with follow-up, and report material changes to research scope or oversight",
                  }),
                }),
              ],
            })),
            (d[4] = n))
          : (n = d[4]),
        d[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, s.jsx)(eU.Rr, {
              size: "body",
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labActivation.responsibilities.affiliation",
                defaultMessage:
                  "Confirm each member\u2019s institutional affiliation and explain permitted uses, supervision, and how to report concerns, including concerns involving a supervisor. Remove access when affiliation or supervision ends, or access is no longer needed.",
              }),
            })),
            (d[5] = r))
          : (r = d[5]),
        d[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, s.jsx)(eU.Rr, {
              size: "body",
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labActivation.responsibilities.humanReview",
                defaultMessage:
                  "Consequential outputs require qualified human review before they inform research decisions or actions",
              }),
            })),
            (d[6] = o))
          : (o = d[6]),
        d[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, s.jsxs)("section", {
              className: "flex flex-col gap-3 rounded-2xl border border-default p-5",
              children: [
                e,
                a,
                (0, s.jsxs)("details", {
                  className: "group rounded-xl border border-default p-4",
                  children: [
                    t,
                    (0, s.jsxs)("div", {
                      className: "flex flex-col gap-3 pt-4",
                      children: [
                        l,
                        n,
                        r,
                        o,
                        (0, s.jsx)(eU.Rr, {
                          size: "body",
                          children: (0, s.jsx)(T.A, {
                            id: "rosalind.labActivation.responsibilities.authority",
                            defaultMessage:
                              "Institutional authorization and any required Responsible Official approval are separate from the principal investigator\u2019s confirmation",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            })),
            (d[7] = c))
          : (c = d[7]),
        c
      )
    }
    function eJ(e) {
      return (0, s.jsx)(eT.G, { href: eF, initiator: "external_link", underline: "always", children: e }, "deployment")
    }
    function eQ(e) {
      return (0, s.jsx)(eT.G, { href: e$, initiator: "external_link", underline: "always", children: e }, "biosafety")
    }
    function e0(e) {
      let a,
        t,
        l,
        r,
        o,
        c,
        d,
        u,
        p,
        m,
        f,
        h,
        x,
        _,
        g,
        b,
        A,
        y,
        j,
        v,
        w,
        S,
        N,
        C,
        k,
        P,
        E,
        M,
        R,
        O,
        L,
        D,
        W,
        U,
        B,
        G,
        $,
        F,
        z = (0, i.c)(113),
        {
          checkoutFailed: H,
          checkoutPending: q,
          onAccept: Y,
          application: V,
          onBack: K,
          onSaveRetentionRequest: X,
        } = e,
        Z = void 0 !== H && H,
        J = void 0 !== q && q,
        Q = (0, n.useId)(),
        ee = !0 === V.uses_workspace_group || null != V.workspace_group,
        ea = !ee && (!0 === V.can_select_existing_workspace || null != V.selected_existing_workspace_id),
        et = !ee && !ea,
        es = V.activation_acceptance?.consent,
        ei = ez(V) ? es : void 0,
        el = null != ei,
        en = V.activation_version === eB,
        er = V.activation_fingerprint,
        eo = (0, n.useRef)(null)
      ;(z[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = () => {
            let e = new AbortController()
            return ((eo.current = e), () => e.abort())
          }),
          (t = []),
          (z[0] = a),
          (z[1] = t))
        : ((a = z[0]), (t = z[1])),
        (0, n.useEffect)(a, t))
      let [ec, ed] = (0, n.useState)(ei?.responsibilities_accepted ?? !1),
        [eu, ep] = (0, n.useState)(ei?.terms_accepted ?? !1),
        [em, ef] = (0, n.useState)(
          null != es ? null != es.enhanced_retention_reason : (V.enhanced_retention_request?.requested ?? !1),
        ),
        [eh, ex] = (0, n.useState)(
          null != es ? (es.enhanced_retention_reason ?? "") : (V.enhanced_retention_request?.reason ?? ""),
        ),
        [e_, eg] = (0, n.useState)(!1),
        eb = (0, n.useRef)(null),
        eA = null != es || null != X,
        ey = ec && eu
      z[2] !== eh ? ((r = Array.from((l = eh.trim()))), (z[2] = eh), (z[3] = l), (z[4] = r)) : ((l = z[3]), (r = z[4]))
      let ej = r.length,
        ev = em && (0 === ej || ej > 4e3)
      z[5] !== eA ||
      z[6] !== J ||
      z[7] !== ey ||
      z[8] !== en ||
      z[9] !== em ||
      z[10] !== er ||
      z[11] !== ev ||
      z[12] !== Y ||
      z[13] !== X ||
      z[14] !== e_ ||
      z[15] !== es ||
      z[16] !== l ||
      z[17] !== ec ||
      z[18] !== ei ||
      z[19] !== eu
        ? ((o = async function () {
            if (!eA || !ey || !en || null == er || e_ || J || null == Y) return
            if (ev) return void eb.current?.focus()
            let e = ei ?? {
              version: eB,
              application_fingerprint: er,
              responsibilities_accepted: ec,
              terms_accepted: eu,
              enhanced_retention_reason: es?.enhanced_retention_reason ?? (em ? l : null),
            }
            if ((eg(!0), null != es)) {
              ;(eg(!1), Y(e))
              return
            }
            null != X &&
              (await X({ requested: em, reason: em ? l : null })
                .then(() => {
                  eo.current?.signal.aborted || Y(e)
                })
                .catch(e5)
                .finally(() => {
                  eg(!1)
                }))
          }),
          (z[5] = eA),
          (z[6] = J),
          (z[7] = ey),
          (z[8] = en),
          (z[9] = em),
          (z[10] = er),
          (z[11] = ev),
          (z[12] = Y),
          (z[13] = X),
          (z[14] = e_),
          (z[15] = es),
          (z[16] = l),
          (z[17] = ec),
          (z[18] = ei),
          (z[19] = eu),
          (z[20] = o))
        : (o = z[20])
      let ew = o,
        eS = `${Q}-title`,
        eT = `${Q}-title`
      ;(z[21] === Symbol.for("react.memo_cache_sentinel")
        ? ((c = (0, s.jsx)(T.A, {
            id: "rosalind.labActivation.terms.title",
            defaultMessage: "Terms and confirmations",
          })),
          (z[21] = c))
        : (c = z[21]),
        z[22] !== eT
          ? ((d = (0, s.jsx)(eU.VO, { children: (0, s.jsx)("span", { id: eT, children: c }) })),
            (z[22] = eT),
            (z[23] = d))
          : (d = z[23]),
        z[24] !== ee
          ? ((u =
              ee &&
              (0, s.jsx)(T.A, {
                id: "rosalind.labActivation.edu.setup",
                defaultMessage:
                  "When you confirm, we\u2019ll set up a group for your lab in your university workspace and make you the group manager.",
              })),
            (z[24] = ee),
            (z[25] = u))
          : (u = z[25]),
        z[26] !== ea
          ? ((p =
              ea &&
              (0, s.jsx)(T.A, {
                id: "rosalind.labActivation.terms.workspaceChoiceNotice",
                defaultMessage: "After you confirm, choose where your lab will use Rosalind",
              })),
            (z[26] = ea),
            (z[27] = p))
          : (p = z[27]),
        z[28] !== et
          ? ((m =
              et &&
              (0, s.jsx)(T.A, {
                id: "rosalind.labActivation.terms.previewNotice",
                defaultMessage:
                  "Your confirmations are saved before checkout for a new Rosalind Academic workspace. You\u2019ll review the promotion and provide a payment method at checkout.",
              })),
            (z[28] = et),
            (z[29] = m))
          : (m = z[29]),
        z[30] !== u || z[31] !== p || z[32] !== m
          ? ((f = (0, s.jsxs)(eU.Rr, { size: "body", children: [u, p, m] })),
            (z[30] = u),
            (z[31] = p),
            (z[32] = m),
            (z[33] = f))
          : (f = z[33]),
        z[34] !== d || z[35] !== f
          ? ((h = (0, s.jsxs)("div", { className: "flex flex-col gap-2", children: [d, f] })),
            (z[34] = d),
            (z[35] = f),
            (z[36] = h))
          : (h = z[36]),
        z[37] !== et
          ? ((x =
              et &&
              (0, s.jsx)(eU.Rr, {
                size: "body",
                children: (0, s.jsx)(T.A, {
                  id: "rosalind.labActivation.terms.workspaceDescription",
                  defaultMessage: "You\u2019ll create a new lab workspace with the Rosalind Academic Plan promotion",
                }),
              })),
            (z[37] = et),
            (z[38] = x))
          : (x = z[38]),
        z[39] === Symbol.for("react.memo_cache_sentinel") ? ((_ = (0, s.jsx)(eZ, {})), (z[39] = _)) : (_ = z[39]))
      let eN = el || e_ || J,
        eI = null != es,
        eC = `${Q}-retention-title`,
        ek = `${Q}-retention-title`
      ;(z[40] === Symbol.for("react.memo_cache_sentinel")
        ? ((g = (0, s.jsx)(T.A, { id: "rosalind.labActivation.retention.title", defaultMessage: "Data retention" })),
          (z[40] = g))
        : (g = z[40]),
        z[41] !== ek ? ((b = (0, s.jsx)(eU.I3, { id: ek, children: g })), (z[41] = ek), (z[42] = b)) : (b = z[42]),
        z[43] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = (0, s.jsx)(eU.Rr, {
              size: "body",
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labActivation.retention.description",
                defaultMessage:
                  "Standard Data Retention applies by default. Enhanced retention requires separate approval; Zero Data Retention is unavailable.",
              }),
            })),
            (z[43] = A))
          : (A = z[43]))
      let eP = `${Q}-enhanced-retention`
      ;(z[44] === Symbol.for("react.memo_cache_sentinel")
        ? ((y = (0, s.jsx)(T.A, {
            id: "rosalind.labActivation.retention.request",
            defaultMessage: "Request enhanced data retention (optional)",
          })),
          (z[44] = y))
        : (y = z[44]),
        z[45] !== em || z[46] !== eP
          ? ((j = (0, s.jsx)(eK, { id: eP, checked: em, onCheckedChange: ef, label: y })),
            (z[45] = em),
            (z[46] = eP),
            (z[47] = j))
          : (j = z[47]),
        z[48] !== em || z[49] !== Q || z[50] !== eh
          ? ((v =
              em &&
              (0, s.jsxs)("div", {
                className: "flex flex-col gap-2",
                children: [
                  (0, s.jsx)(eU.l1, {
                    htmlFor: `${Q}-retention-reason`,
                    children: (0, s.jsx)(T.A, {
                      id: "rosalind.labActivation.retention.reason",
                      defaultMessage: "Why do you need enhanced data retention? (required)",
                    }),
                  }),
                  (0, s.jsx)(eU.Rr, {
                    id: `${Q}-retention-help`,
                    size: "body",
                    children: (0, s.jsx)(T.A, {
                      id: "rosalind.labActivation.retention.reasonHelp",
                      defaultMessage:
                        "Describe the institutional policy or research requirement (up to 4,000 characters)",
                    }),
                  }),
                  (0, s.jsx)(eY.TM, {
                    id: `${Q}-retention-reason`,
                    ref: eb,
                    "aria-describedby": `${Q}-retention-help ${Q}-retention-status`,
                    value: eh,
                    onChange: (e) => ex(e.target.value),
                    rows: 4,
                    required: !0,
                    variant: "feedback",
                  }),
                  (0, s.jsx)(eU.Rr, {
                    id: `${Q}-retention-status`,
                    size: "body",
                    children: (0, s.jsx)(T.A, {
                      id: "rosalind.labActivation.retention.separateReview",
                      defaultMessage:
                        "Continuing saves your reason with the application for separate review. Standard retention remains in place unless an alternative is approved and activated.",
                    }),
                  }),
                ],
              })),
            (z[48] = em),
            (z[49] = Q),
            (z[50] = eh),
            (z[51] = v))
          : (v = z[51]),
        z[52] !== eI || z[53] !== eC || z[54] !== b || z[55] !== j || z[56] !== v
          ? ((w = (0, s.jsxs)("fieldset", {
              disabled: eI,
              className: "flex flex-col gap-3",
              "aria-labelledby": eC,
              children: [b, A, j, v],
            })),
            (z[52] = eI),
            (z[53] = eC),
            (z[54] = b),
            (z[55] = j),
            (z[56] = v),
            (z[57] = w))
          : (w = z[57]))
      let eE = `${Q}-responsibilities`
      ;(z[58] === Symbol.for("react.memo_cache_sentinel")
        ? ((S = (0, s.jsx)(T.A, {
            id: "rosalind.labActivation.terms.responsibilitiesConfirmationWithLinks",
            defaultMessage:
              "I have reviewed the <responsibilities>lab responsibilities</responsibilities> and <safety>safety guidance</safety> and agree to uphold them",
            values: { responsibilities: e3, safety: e2 },
          })),
          (z[58] = S))
        : (S = z[58]),
        z[59] !== ec || z[60] !== eE
          ? ((N = (0, s.jsx)(eK, { id: eE, checked: ec, onCheckedChange: ed, label: S })),
            (z[59] = ec),
            (z[60] = eE),
            (z[61] = N))
          : (N = z[61]))
      let eM = `${Q}-terms`
      ;(z[62] === Symbol.for("react.memo_cache_sentinel")
        ? ((C = (0, s.jsx)(T.A, {
            id: "rosalind.labActivation.terms.authorityConfirmation",
            defaultMessage:
              "I confirm this application is accurate, I am authorized to accept for this lab, and I agree to the <terms>GPT-Rosalind Terms</terms>",
            values: { terms: e1 },
          })),
          (z[62] = C))
        : (C = z[62]),
        z[63] !== eM || z[64] !== eu
          ? ((k = (0, s.jsx)(eK, { id: eM, checked: eu, onCheckedChange: ep, label: C })),
            (z[63] = eM),
            (z[64] = eu),
            (z[65] = k))
          : (k = z[65]),
        z[66] !== N || z[67] !== k
          ? ((P = (0, s.jsxs)("div", { className: "flex flex-col gap-3", children: [N, k] })),
            (z[66] = N),
            (z[67] = k),
            (z[68] = P))
          : (P = z[68]),
        z[69] !== eN || z[70] !== w || z[71] !== P
          ? ((E = (0, s.jsxs)("fieldset", { disabled: eN, className: "flex flex-col gap-6", children: [w, P] })),
            (z[69] = eN),
            (z[70] = w),
            (z[71] = P),
            (z[72] = E))
          : (E = z[72]),
        z[73] !== el || z[74] !== et
          ? ((M =
              el &&
              et &&
              (0, s.jsx)(eU.Rr, {
                size: "body",
                children: (0, s.jsx)(T.A, {
                  id: "rosalind.labActivation.confirmationsSaved",
                  defaultMessage: "Your confirmations are saved. Continue to checkout to complete workspace setup.",
                }),
              })),
            (z[73] = el),
            (z[74] = et),
            (z[75] = M))
          : (M = z[75]),
        z[76] !== en
          ? ((R =
              !en &&
              (0, s.jsx)("p", {
                role: "alert",
                className: "text-secondary",
                children: (0, s.jsx)(T.A, {
                  id: "rosalind.labActivation.reloadTerms",
                  defaultMessage:
                    "The application or activation terms have changed. Reload this page; if the message remains, contact support before continuing.",
                }),
              })),
            (z[76] = en),
            (z[77] = R))
          : (R = z[77]),
        z[78] !== ea || z[79] !== Z || z[80] !== Q || z[81] !== et || z[82] !== ee
          ? ((O =
              Z &&
              (0, s.jsxs)("p", {
                id: `${Q}-checkout-failed`,
                className: "text-secondary",
                role: "alert",
                children: [
                  ee &&
                    (0, s.jsx)(T.A, {
                      id: "rosalind.labActivation.edu.failed",
                      defaultMessage:
                        "We couldn\u2019t set up your lab group. Make sure you\u2019re in your university workspace and try again.",
                    }),
                  ea &&
                    (0, s.jsx)(T.A, {
                      id: "rosalind.labActivation.terms.saveFailed",
                      defaultMessage: "We couldn\u2019t save your confirmations. Try again.",
                    }),
                  et &&
                    (0, s.jsx)(T.A, {
                      id: "rosalind.labActivation.checkout.failed",
                      defaultMessage:
                        "We couldn\u2019t save your confirmations or open checkout. Try again. If the problem continues, reload the application.",
                    }),
                ],
              })),
            (z[78] = ea),
            (z[79] = Z),
            (z[80] = Q),
            (z[81] = et),
            (z[82] = ee),
            (z[83] = O))
          : (O = z[83]),
        z[84] === Symbol.for("react.memo_cache_sentinel")
          ? ((L = (0, s.jsx)(T.A, { id: "rosalind.labActivation.back", defaultMessage: "Back to application" })),
            (z[84] = L))
          : (L = z[84]),
        z[85] !== K
          ? ((D = (0, s.jsx)(I.$, {
              className: "w-full sm:w-auto",
              color: "outline",
              onClick: K,
              size: "beaconAction",
              type: "button",
              children: L,
            })),
            (z[85] = K),
            (z[86] = D))
          : (D = z[86]))
      let eR = !eA || !ey || !en || null == er || ev || e_ || J || null == Y
      z[87] !== ew ? ((W = () => void ew()), (z[87] = ew), (z[88] = W)) : (W = z[88])
      let eO = Z ? `${Q}-checkout-failed` : void 0
      return (
        z[89] !== ea || z[90] !== J || z[91] !== et || z[92] !== ee
          ? ((U = (0, s.jsx)(e4, { checkoutPending: J, usesGroup: ee, canSelectWorkspace: ea, opensCheckout: et })),
            (z[89] = ea),
            (z[90] = J),
            (z[91] = et),
            (z[92] = ee),
            (z[93] = U))
          : (U = z[93]),
        z[94] !== eR || z[95] !== W || z[96] !== eO || z[97] !== U
          ? ((B = (0, s.jsx)(I.$, {
              className: "w-full sm:w-auto",
              color: "primary",
              size: "beaconAction",
              type: "button",
              disabled: eR,
              onClick: W,
              "aria-describedby": eO,
              children: U,
            })),
            (z[94] = eR),
            (z[95] = W),
            (z[96] = eO),
            (z[97] = U),
            (z[98] = B))
          : (B = z[98]),
        z[99] !== D || z[100] !== B
          ? ((G = (0, s.jsxs)("div", {
              className: "flex flex-wrap items-center justify-between gap-3",
              children: [D, B],
            })),
            (z[99] = D),
            (z[100] = B),
            (z[101] = G))
          : (G = z[101]),
        z[102] !== O || z[103] !== G
          ? (($ = (0, s.jsxs)("div", {
              className: "flex flex-col gap-3 border-t border-default pt-5",
              children: [O, G],
            })),
            (z[102] = O),
            (z[103] = G),
            (z[104] = $))
          : ($ = z[104]),
        z[105] !== h || z[106] !== x || z[107] !== E || z[108] !== M || z[109] !== R || z[110] !== $ || z[111] !== eS
          ? ((F = (0, s.jsxs)("section", {
              className: "flex flex-col gap-6",
              "aria-labelledby": eS,
              children: [h, x, _, E, M, R, $],
            })),
            (z[105] = h),
            (z[106] = x),
            (z[107] = E),
            (z[108] = M),
            (z[109] = R),
            (z[110] = $),
            (z[111] = eS),
            (z[112] = F))
          : (F = z[112]),
        F
      )
    }
    function e1(e) {
      return (0, s.jsx)(eT.G, { href: eG, initiator: "external_link", underline: "always", children: e }, "terms")
    }
    function e2(e) {
      return (0, s.jsx)(eT.G, { href: e$, initiator: "external_link", underline: "always", children: e }, "safety")
    }
    function e3(e) {
      return (0, s.jsx)(
        eT.G,
        { href: eF, initiator: "external_link", underline: "always", children: e },
        "responsibilities",
      )
    }
    function e5() {
      eX.v.warning("Failed to save lab data retention preference")
    }
    function e4(e) {
      let a,
        t,
        l,
        n,
        r = (0, i.c)(11),
        { checkoutPending: o, usesGroup: c, canSelectWorkspace: d, opensCheckout: u } = e
      if (!o) {
        let e
        return (
          r[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(T.A, {
                id: "rosalind.labActivation.terms.accept",
                defaultMessage: "Accept and continue",
              })),
              (r[0] = e))
            : (e = r[0]),
          e
        )
      }
      return (
        r[1] !== c
          ? ((a =
              c &&
              (0, s.jsx)(T.A, {
                id: "rosalind.labActivation.edu.pending",
                defaultMessage: "Setting up your lab's group",
              })),
            (r[1] = c),
            (r[2] = a))
          : (a = r[2]),
        r[3] !== d
          ? ((t =
              d &&
              (0, s.jsx)(T.A, {
                id: "rosalind.labActivation.terms.saving",
                defaultMessage: "Saving confirmations\u2026",
              })),
            (r[3] = d),
            (r[4] = t))
          : (t = r[4]),
        r[5] !== u
          ? ((l =
              u &&
              (0, s.jsx)(T.A, {
                id: "rosalind.labActivation.checkout.pending",
                defaultMessage: "Opening checkout\u2026",
              })),
            (r[5] = u),
            (r[6] = l))
          : (l = r[6]),
        r[7] !== a || r[8] !== t || r[9] !== l
          ? ((n = (0, s.jsxs)(s.Fragment, { children: [a, t, l] })), (r[7] = a), (r[8] = t), (r[9] = l), (r[10] = n))
          : (n = r[10]),
        n
      )
    }
    function e7(e) {
      let a,
        t,
        l,
        r,
        o,
        c,
        d,
        u,
        p = (0, i.c)(20),
        {
          application: m,
          checkoutFailed: f,
          checkoutPending: h,
          onBack: x,
          onAcceptTerms: _,
          onSaveRetentionRequest: g,
        } = e,
        b = (0, eq.I)(),
        A = (0, n.useRef)(null)
      ;(p[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = (0, s.jsx)(eD, { currentStep: "activation" })), (p[0] = a))
        : (a = p[0]),
        p[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(eU.VO, {
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labActivation.title",
                defaultMessage: "Review and approve activation",
              }),
            })),
            (p[1] = t))
          : (t = p[1]),
        p[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, s.jsx)(eU.Rr, {
              size: "body",
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labActivation.reviewDescription",
                defaultMessage:
                  "Your lab\u2019s application has been approved. Review the submitted research plans and members, then review the terms and workspace setup.",
              }),
            })),
            (p[2] = l))
          : (l = p[2]),
        p[3] !== b
          ? ((r = () => {
              ;(A.current?.scrollIntoView({ block: "start", behavior: b ? "instant" : "smooth" }),
                A.current?.focus({ preventScroll: !0 }))
            }),
            (p[3] = b),
            (p[4] = r))
          : (r = p[4]),
        p[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, s.jsx)(T.A, {
              id: "rosalind.labActivation.reviewTerms",
              defaultMessage: "Review terms and workspace setup",
            })),
            (p[5] = o))
          : (o = p[5]),
        p[6] !== r
          ? ((c = (0, s.jsxs)("div", {
              className: "flex flex-col gap-3",
              children: [
                t,
                l,
                (0, s.jsx)(I.$, {
                  className: "self-start",
                  color: "primary",
                  size: "dialogAction",
                  type: "button",
                  onClick: r,
                  children: o,
                }),
              ],
            })),
            (p[6] = r),
            (p[7] = c))
          : (c = p[7]))
      let y = `${m.id}:${m.activation_acceptance?.accepted_at ?? "unsaved"}`
      return (
        p[8] !== m || p[9] !== f || p[10] !== h || p[11] !== _ || p[12] !== x || p[13] !== g || p[14] !== y
          ? ((d = (0, s.jsx)("div", {
              ref: A,
              className: "outline-none",
              tabIndex: -1,
              children: (0, s.jsx)(
                e0,
                {
                  checkoutFailed: f,
                  checkoutPending: h,
                  onAccept: _,
                  onBack: x,
                  application: m,
                  onSaveRetentionRequest: g,
                },
                y,
              ),
            })),
            (p[8] = m),
            (p[9] = f),
            (p[10] = h),
            (p[11] = _),
            (p[12] = x),
            (p[13] = g),
            (p[14] = y),
            (p[15] = d))
          : (d = p[15]),
        p[16] !== m || p[17] !== c || p[18] !== d
          ? ((u = (0, s.jsx)(eL, { application: m, detailsOpen: !0, progress: a, statusContent: c, actions: d })),
            (p[16] = m),
            (p[17] = c),
            (p[18] = d),
            (p[19] = u))
          : (u = p[19]),
        u
      )
    }
    var e8 = t("RqCy"),
      e6 = t("fVtZ"),
      e9 = t("VFy0"),
      ae = t("bB1q"),
      aa = t("yKhQ"),
      at = t("Sd3n"),
      as = t("on57"),
      ai = t("PGrW"),
      al = t("aQvR"),
      an = t("nPFn"),
      ar = t("kjzf"),
      ao = t("SZCv"),
      ac = t.n(ao),
      ad = t("KUdL"),
      au = t.n(ad),
      ap = t("meUz"),
      am = t("Isak"),
      af = t("Kwur"),
      ah = t("dMvT")
    let ax = t("ASxG").Rpp(),
      a_ = (0, l.un)($, ({ get: e }) => {
        let a = e(F)?.persona_status
        return "bypassed" === a || "completed" === a || "needs_review" === a || "approved" === a || "declined" === a
      }),
      ag = (0, l.un)($, ({ get: e }) => {
        let a = e(H).trim().length
        return a > 0 && a <= 200 && null != av(e(q)) && "" !== e(Y).trim() && e(a_)
      }),
      ab = (0, l.un)($, ({ get: e }) => {
        let a = e(K)
        return (
          an.Xt.safeParse(e(V).trim()).success &&
          an.W8.shape.researchScopes.safeParse(a).success &&
          (!a.includes("none") || 1 === a.length) &&
          an.W8.shape.products.safeParse(e(X)).success
        )
      }),
      aA = (0, l.i1)($, (e, { get: a }) => {
        let t = a(Q, e),
          s = a(ee).trim(),
          i = a(ea).trim()
        return t.length > 0 && t.every((a) => aj(a, e)) && "" !== s && ax.safeParse(i).success
      }),
      ay = (0, l.un)($, ({ get: e }) => {
        let a = e(es),
          t = e(ei),
          s = e(el),
          i = e(en)
        return (
          an.W8.shape.primaryCountry.safeParse(a).success &&
          an.W8.shape.additionalLocations.safeParse(t).success &&
          ("yes" !== t || (an.W8.shape.additionalCountries.safeParse(s).success && !s.includes(a))) &&
          an.W8.shape.selectedSafeguards.safeParse(i).success &&
          (!i.includes("other") || an.W8.shape.otherSafeguardDetails.safeParse(e(er).trim()).success)
        )
      })
    function aj(e, a) {
      let t = a?.trim().split("@")[1]?.toLowerCase(),
        s = e.split("@").at(-1)?.toLowerCase()
      return null != t && ax.safeParse(e).success && s === t
    }
    function av(e) {
      let a = e.trim()
      if ("" === a || a.includes("\\")) return null
      let t = /^https?:\/\//i.test(a),
        s = /^[a-z][a-z\d+.-]*:/i.test(a) && !/^[a-z\d.-]+\.[a-z\d-]+:\d+(?:[/?#]|$)/i.test(a)
      if (!t && s) return null
      let i = a
      t || (i = a.startsWith("//") ? `https:${a}` : `https://${a}`)
      try {
        let e = new URL(i),
          a = e.hostname.split(".")
        if (
          !["https:", "http:"].includes(e.protocol) ||
          "" !== e.username ||
          "" !== e.password ||
          a.length < 2 ||
          a.some((e) => !/^[a-z\d](?:[a-z\d-]*[a-z\d])?$/i.test(e))
        )
          return null
        return e
      } catch {
        return null
      }
    }
    class aw extends Error {
      step
      constructor(e) {
        ;(super("Complete the changed application step before saving"), (this.step = e))
      }
    }
    let aS = (0, e8.OP)($, (e, a) => e.signal$(null, !1)),
      aT = (0, l.RD)($, ({ get: e }) => {
        let a = e(x.chatGptAuthenticatedAccountId$),
          t = e(x.o8)
        return {
          queryKey: ["rosalind-lab-application", a, t],
          enabled: null != a && null != t,
          queryFn: async ({ signal: e }) => {
            let s
            if (null == a || null == t) throw Error("Authentication is required to load applications")
            do {
              let i = await af.Request.safeGet("/rosalind/applications", {
                  parameters: { query: { cursor: s } },
                  additionalHeaders: { [ap.zBc]: a },
                  expectedIdentity: { accountId: a, userId: t },
                  expectedErrorStatuses: [400, 401, 403, 404],
                  signal: e,
                  retry: !1,
                }),
                l = i.items.find(({ state: e }) => "canceled" !== e)
              if (null != l) return l
              s = i.cursor ?? void 0
            } while (null != s)
            return null
          },
          staleTime: 0,
          retry: !1,
          refetchOnWindowFocus: !0,
        }
      }),
      aN = (0, l.RD)($, ({ get: e, scope: a }) => {
        let t = e(x.chatGptAuthenticatedAccountId$),
          s = e(x.o8),
          i = e(F)
        return {
          enabled: null != t && null != s && i?.state === "draft",
          queryKey: ["rosalind-lab-persona-status", t, s, i?.id],
          queryFn: null != t ? ({ signal: e }) => aW(a, t, e) : ar.hT,
          staleTime: 1 / 0,
          gcTime: 0,
          retry: !1,
          retryOnMount: !1,
          refetchOnMount: !1,
          refetchOnWindowFocus: !1,
          refetchOnReconnect: !1,
        }
      }),
      aI = (0, l.aP)($, ({ scope: e }) => ({
        mutationFn: ({ accountId: e, idempotencyKey: a }) =>
          af.Request.safePost("/rosalind/applications/drafts", {
            requestBody: { application_type: "lab" },
            additionalHeaders: { "Idempotency-Key": a, ...(null == e ? {} : { [ap.zBc]: e }) },
          }),
        retry: !1,
        onSuccess: (a, { accountId: t }) => aG(e, t, a),
      })),
      aC = (0, l.aP)($, ({ scope: e }) => ({
        mutationFn: ({ accountId: e, application: a }) =>
          af.Request.safeDelete("/rosalind/applications/drafts/{draft_id}", {
            parameters: { path: { draft_id: a.id } },
            additionalHeaders: null == e ? void 0 : { [ap.zBc]: e },
            expectedIdentity: null == e ? void 0 : { accountId: e, userId: a.user_id },
            expectedErrorStatuses: [403, 404, 409, 503],
            retry: !1,
          }),
        retry: !1,
        onSuccess: (a, { accountId: t, application: s }) => a$(e, t, s),
      })),
      ak = (0, l.aP)($, ({ scope: e }) => ({
        mutationFn: ({ accountId: e, application: a }) =>
          af.Request.safePost("/rosalind/applications/{application_id}/cancel", {
            parameters: { path: { application_id: a.id } },
            additionalHeaders: null == e ? void 0 : { [ap.zBc]: e },
            expectedIdentity: null == e ? void 0 : { accountId: e, userId: a.user_id },
            expectedErrorStatuses: [401, 403, 404, 409, 503],
            retry: !1,
          }),
        retry: !1,
        onSuccess: (a, { accountId: t, application: s }) => a$(e, t, s),
      })),
      aP = (0, l.aP)($, ({ scope: e }) => ({
        mutationFn: ({ accountId: a }) => aB(e, a, !1),
        retry: !1,
        onSuccess: (a, { accountId: t }) => aG(e, t, a),
      })),
      aE = (0, l.aP)($, ({ scope: e }) => ({
        mutationFn: ({ accountId: e, application: a, consent: t, signal: s }) =>
          af.Request.safePost("/rosalind/applications/{application_id}/activation", {
            parameters: { path: { application_id: a.id } },
            requestBody: t,
            additionalHeaders: { [ap.zBc]: e },
            expectedIdentity: { accountId: e, userId: a.user_id },
            expectedErrorStatuses: [401, 403, 404, 409, 422, 503],
            signal: s,
            retry: !1,
          }),
        retry: !1,
        onSuccess: (a, { accountId: t }) => aG(e, t, a),
      })),
      aM = (0, e8.vU)($, (e, { get: a }) => {
        let t = a(x.chatGptAuthenticatedAccountId$),
          s = a(x.o8)
        return {
          queryKey: ["rosalind-eligible-workspaces", t, s, e],
          queryFn:
            null != t && null != s
              ? ({ signal: a }) =>
                  af.Request.safeGet("/rosalind/applications/{application_id}/eligible-workspaces", {
                    parameters: { path: { application_id: e } },
                    additionalHeaders: { [ap.zBc]: t },
                    expectedIdentity: { accountId: t, userId: s },
                    expectedErrorStatuses: [401, 403, 404, 409, 503],
                    signal: a,
                    retry: !1,
                  })
              : ar.hT,
          staleTime: 0,
          gcTime: 0,
          retry: !1,
        }
      }),
      aR = (0, l.aP)($, ({ scope: e }) => ({
        mutationFn: async ({ application: a, workspaceId: t }) => {
          if (e.get(aS, a.id)) throw Error("Reload the application before selecting a workspace")
          let s = e.get(x.chatGptAuthenticatedAccountId$)
          if (null == s) throw Error("Authentication is required to select a workspace")
          let i = {
              parameters: { path: { application_id: a.id } },
              additionalHeaders: { [ap.zBc]: s },
              expectedIdentity: { accountId: s, userId: a.user_id },
              expectedErrorStatuses: [401, 403, 404, 409, 422, 503],
              retry: !1,
            },
            l = await af.Request.safePost("/rosalind/applications/{application_id}/workspace-selection", {
              ...i,
              requestBody: {
                workspace_id: t,
                ...(null != a.selected_existing_workspace_id
                  ? { previous_workspace_id: a.selected_existing_workspace_id }
                  : {}),
              },
            }).catch(async (l) => {
              if (e.get(x.chatGptAuthenticatedAccountId$) !== s || e.get(x.o8) !== a.user_id) throw l
              let n = await af.Request.safeGet("/rosalind/applications/{application_id}", i).catch(() => {
                throw (e.resolve(aS, a.id).set(!0), l)
              })
              if (n?.selected_existing_workspace_id !== t) throw (null != n && (await aG(e, s, n)), l)
              return n
            })
          return aG(e, s, l)
        },
        retry: !1,
      })),
      aO = (0, l.aP)($, () => ({
        mutationFn: ({ accountId: e, application: a, appearance: t, signal: s }) => {
          if ((s.throwIfAborted(), !0 !== a.can_start_checkout)) throw Error("Rosalind Academic checkout unavailable")
          let i = {
            checkout_ui_mode: "custom",
            entry_point: "rosalind_application_status",
            plan_name: "chatgptrosalindacademicplan",
            rosalind_application_id: a.id,
          }
          return (0, ah.M)({
            accountId: e,
            requestBody: i,
            appearance: t,
            cancelUrl: window.location.href,
            purchaseAttemptId: (0, am.A)(JSON.stringify(["rosalind-academic-checkout:v1", a.user_id, a.id]), am.A.URL),
            signal: s,
            expectedIdentity: { accountId: e, userId: a.user_id },
          }).then((e) => {
            if ("tag" in e && "custom_checkout_session" === e.tag) return e
            if (null == e.url) throw Error("Rosalind Academic checkout URL unavailable")
            return e
          })
        },
        retry: !1,
      })),
      aL = (0, l.aP)($, ({ scope: e }) => ({
        mutationFn: ({ accountId: e, application: a, request: t }) =>
          af.Request.safePut("/rosalind/applications/{application_id}/retention-request", {
            parameters: { path: { application_id: a.id } },
            requestBody: t,
            additionalHeaders: { [ap.zBc]: e },
            expectedIdentity: { accountId: e, userId: a.user_id },
            expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 503],
            retry: !1,
          }),
        retry: !1,
        onSuccess: (a, { accountId: t }) => aG(e, t, a),
      })),
      aD = (0, l.aP)($, ({ scope: e }) => ({
        mutationFn: async ({ accountId: a, application: t, attestations: s, skipIntegrityAndApprove: i }) => {
          if (null == a) throw Error("Authentication is required to submit applications")
          if (!s.research_safeguards || !s.accuracy || !s.authority) throw new aw("review")
          let l = e.get(p.JW, "2599758586"),
            n = {
              additionalHeaders: { [ap.zBc]: a },
              expectedIdentity: { accountId: a, userId: t.user_id },
              expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 503],
            },
            r = t
          l &&
            (r = await af.Request.safeGet("/rosalind/applications/{application_id}", {
              ...n,
              parameters: { path: { application_id: t.id } },
              retry: !1,
            }))
          let o = s
          if ("submitted" === r.state && "draft" === t.state && Object.keys(aF(e, t)).length > 0)
            throw Error("The submitted application has different answers")
          if ("submitting" === r.state) {
            let s = "draft" === t.state && t.id === r.id && Object.keys(aF(e, t)).length > 0
            if ((await aG(e, a, r), s)) throw Error("Review the saved application before retrying submission")
          } else if ("draft" !== r.state && ("submitted" !== r.state || "submitting" === t.state)) {
            if ("canceled" === r.state) throw (await aG(e, a, r), Error("The application was canceled"))
            return r
          }
          if ("submitting" === r.state || "submitted" === r.state) {
            let e = r.answers.attestations
            if (null == e) throw Error("The saved submission has no attestations")
            o = {
              research_safeguards: e.research_safeguards.accepted,
              accuracy: e.accuracy.accepted,
              authority: e.authority.accepted,
            }
          }
          let c = r
          if ("draft" === r.state) {
            if (e.get(F)?.id !== r.id) throw Error("The application changed before submission")
            c = await aB(e, a, !0)
          }
          ;("draft" === c.state || "submitting" === c.state) && (await aG(e, a, c))
          try {
            return await af.Request.safePost("/rosalind/applications/drafts/{draft_id}/submit", {
              ...n,
              parameters: { path: { draft_id: c.id } },
              requestBody: {
                form_schema_version: c.form_schema_version,
                attestations: o,
                ...(i ? { skip_integrity_and_approve: !0 } : {}),
              },
              retry: !1,
            })
          } catch (s) {
            let t = await af.Request.safeGet("/rosalind/applications/{application_id}", {
              ...n,
              parameters: { path: { application_id: c.id } },
              retry: !1,
            }).catch(() => null)
            if (
              (t?.state === "submitting" && (await aG(e, a, t)),
              null != t && "draft" !== t.state && "submitting" !== t.state && "canceled" !== t.state)
            )
              return t
            throw s
          }
        },
        retry: !1,
        onSuccess: (a, { accountId: t }) => aG(e, t, a),
      }))
    async function aW(e, a, t) {
      t.throwIfAborted()
      let s = e.get(F)
      if (s?.state !== "draft") throw Error("No lab application draft to verify")
      let i = () => aU(e, s, a, t)
      i()
      let l = await af.Request.safePost("/rosalind/applications/drafts/{draft_id}/persona/status", {
          parameters: { path: { draft_id: s.id } },
          additionalHeaders: { [ap.zBc]: a },
          expectedIdentity: { accountId: a, userId: s.user_id },
          expectedErrorStatuses: [401, 403, 404, 409, 503],
          assertRequestCurrent: i,
          signal: t,
          retry: !1,
        }),
        n = i()
      if (l.id !== s.id) throw Error("The Persona verification status is unavailable")
      return null != l.persona_status && (e.set(F, { ...n, persona_status: l.persona_status }), !0)
    }
    function aU(e, a, t, s) {
      s.throwIfAborted()
      let i = e.get(F)
      if (
        e.get(x.chatGptAuthenticatedAccountId$) !== t ||
        e.get(x.o8) !== a.user_id ||
        i?.id !== a.id ||
        "draft" !== i.state
      )
        throw new DOMException("The application changed while verifying with Persona", "AbortError")
      return i
    }
    async function aB(e, a, t) {
      let s = e.get(F)
      if (s?.state !== "draft") throw Error("No lab application draft to update")
      let i = aF(e, s),
        l = [
          { step: "lab", valid: e.get(ag), fields: ["lab_name", "lab_website", "lab_lead_responsibilities"] },
          { step: "research", valid: e.get(ab), fields: ["research_purpose", "research_scopes"] },
          {
            step: "members",
            valid: e.get(aA, s.answers.lab_lead_email ?? null),
            fields: ["member_emails", "biosafety_contact"],
          },
          {
            step: "locations",
            valid: e.get(ay),
            fields: [
              "primary_country",
              "additional_locations",
              "additional_countries",
              "selected_safeguards",
              "other_safeguard_details",
            ],
          },
        ].find(({ valid: e, fields: a }) => !e && (t || a.some((e) => Object.hasOwn(i, e))))
      if (null != l) throw new aw(l.step)
      return 0 === Object.keys(i).length
        ? s
        : af.Request.safePatch("/rosalind/applications/drafts/{draft_id}", {
            parameters: { path: { draft_id: s.id } },
            requestBody: { answers: i },
            additionalHeaders: null == a ? void 0 : { [ap.zBc]: a },
            expectedIdentity: null == a ? void 0 : { accountId: a, userId: s.user_id },
            expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 503],
            retry: !1,
          })
    }
    async function aG(e, a, t) {
      e.get(x.chatGptAuthenticatedAccountId$) !== a ||
        e.get(x.o8) !== t.user_id ||
        (await e.query.cancel(aT),
        e.get(x.chatGptAuthenticatedAccountId$) === a &&
          e.get(x.o8) === t.user_id &&
          (e.query.setData(aT, t), eo(e, "draft" === t.state || "submitting" === t.state ? t : null)))
    }
    async function a$(e, a, t) {
      e.get(x.chatGptAuthenticatedAccountId$) !== a ||
        e.get(x.o8) !== t.user_id ||
        (await e.query.cancel(aT),
        e.get(x.chatGptAuthenticatedAccountId$) === a &&
          e.get(x.o8) === t.user_id &&
          (eo(e, null), e.query.setData(aT, null), e.query.invalidate(aT)))
    }
    function aF(e, a) {
      let t = {},
        s = e.get(q).trim(),
        i = e.get(X),
        l = e.get(K),
        n = ec([...e.get(Z), e.get(J)].join("\n")).filter((e) => e !== a.answers.lab_lead_email?.toLowerCase()),
        r = e.get(ee).trim(),
        o = e.get(ea).trim(),
        c = e.get(et).trim(),
        d = e.get(es),
        u = e.get(ei),
        p = e.get(el),
        m = e.get(en)
      return (
        f("lab_name", e.get(H).trim() || null),
        f("lab_website", av(s)?.href ?? (s || null)),
        f("lab_lead_responsibilities", e.get(Y).trim() || null),
        f("products", i.length > 0 ? i : null),
        f("research_purpose", e.get(V).trim() || null),
        f("research_scopes", l.length > 0 ? l : null),
        f("member_emails", n.length > 0 ? n : null),
        f("biosafety_contact", r || o || c ? { name: r, email: o, role: c || null } : null),
        f("primary_country", "" === d ? null : an.W8.shape.primaryCountry.parse(d)),
        f("additional_locations", u),
        f(
          "additional_countries",
          "yes" === u && p.length > 0 ? p.map((e) => an.W8.shape.primaryCountry.parse(e)) : null,
        ),
        f("selected_safeguards", m),
        f("other_safeguard_details", (m.includes("other") && e.get(er).trim()) || null),
        t
      )
      function f(e, s) {
        let i = a.answers[e] ?? ("selected_safeguards" === e ? [] : null)
        ;(Array.isArray(s) && Array.isArray(i) ? ac()(au()(s), au()(i)) : ac()(s, i)) || (t[e] = s)
      }
    }
    var az = t("CLax"),
      aH = t("XYwl"),
      aq = t("iG8t")
    let aY = (0, e8.vU)(B.u, (e, { get: a }) => {
      let t = a(x.chatGptAuthenticatedAccountId$),
        s = a(x.o8)
      return (0, aq.S)(null != t && null != s ? { workspaceId: e, identity: { accountId: t, userId: s } } : void 0)
    })
    function aV(e) {
      let a,
        t,
        l,
        n,
        r,
        c,
        d,
        u,
        p,
        m,
        f,
        h,
        x,
        _ = (0, i.c)(35),
        { workspace: g, selected: b, onSelect: A } = e,
        { accountId: y } = (0, o.As)(),
        { data: j } = (0, e8.S2)(az._k, y),
        v = j?.accounts?.[g.workspace_id],
        w = v?.account?.plan_type ?? null
      _[0] !== w ? ((a = (0, aH.$)(w)), (_[0] = w), (_[1] = a)) : (a = _[1])
      let S = a,
        N = v?.entitlement?.billing_period,
        { data: I } = (0, e8.S2)(aY, g.workspace_id)
      ;(_[2] !== S ? ((t = S && (0, s.jsx)(T.A, { ...S }, "plan")), (_[2] = S), (_[3] = t)) : (t = _[3]),
        _[4] !== N
          ? ((l =
              ("monthly" === N || "yearly" === N) &&
              (0, s.jsx)(
                T.A,
                {
                  id: "rosalind.labWorkspace.billingPeriod",
                  defaultMessage: "{period, select, monthly {Monthly} yearly {Annual} other {}}",
                  values: { period: N },
                },
                "cadence",
              )),
            (_[4] = N),
            (_[5] = l))
          : (l = _[5]),
        _[6] !== I
          ? ((n =
              null != I &&
              (0, s.jsx)(
                T.A,
                {
                  id: "rosalind.labWorkspace.members",
                  defaultMessage: "{count, plural, one {# workspace member} other {# workspace members}}",
                  values: { count: I },
                },
                "members",
              )),
            (_[6] = I),
            (_[7] = n))
          : (n = _[7]),
        _[8] !== t || _[9] !== l || _[10] !== n
          ? ((r = [t, l, n].filter(aX)), (_[8] = t), (_[9] = l), (_[10] = n), (_[11] = r))
          : (r = _[11]))
      let C = r,
        k = b ? "border-primary-outline ring-1 ring-primary-outline" : "border-default"
      return (
        _[12] !== k
          ? ((c = (0, as.A)("flex cursor-interaction items-center gap-4 rounded-2xl border p-4 sm:p-5", k)),
            (_[12] = k),
            (_[13] = c))
          : (c = _[13]),
        _[14] !== g.name || _[15] !== g.workspace_id
          ? ((d = (0, s.jsx)(eI.e, {
              alt: "",
              size: "picker",
              shape: "square",
              name: g.name,
              src: null,
              initialsAppearance: "activity",
              colorKey: g.workspace_id,
            })),
            (_[14] = g.name),
            (_[15] = g.workspace_id),
            (_[16] = d))
          : (d = _[16]),
        _[17] !== g.name
          ? ((u = (0, s.jsx)("span", { className: "text-base font-semibold break-words", children: g.name })),
            (_[17] = g.name),
            (_[18] = u))
          : (u = _[18]),
        _[19] !== C
          ? ((p =
              C.length > 0 &&
              (0, s.jsx)("span", {
                className: "flex flex-wrap items-center gap-x-1.5 text-sm text-secondary",
                children: C.map(aK),
              })),
            (_[19] = C),
            (_[20] = p))
          : (p = _[20]),
        _[21] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, s.jsx)("span", {
              className: "text-sm text-secondary",
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labWorkspace.soleOwner",
                defaultMessage: "You are the only owner or admin",
              }),
            })),
            (_[21] = m))
          : (m = _[21]),
        _[22] !== u || _[23] !== p
          ? ((f = (0, s.jsxs)("span", { className: "flex min-w-0 flex-1 flex-col gap-1", children: [u, p, m] })),
            (_[22] = u),
            (_[23] = p),
            (_[24] = f))
          : (f = _[24]),
        _[25] !== A || _[26] !== b || _[27] !== g.name || _[28] !== g.workspace_id
          ? ((h = (0, s.jsx)("input", {
              type: "radio",
              name: "rosalind-workspace",
              value: g.workspace_id,
              "aria-label": g.name,
              checked: b,
              onChange: A,
              className:
                "size-5 shrink-0 cursor-interaction appearance-auto accent-current focus-visible:outline-2 focus-visible:outline-offset-2",
            })),
            (_[25] = A),
            (_[26] = b),
            (_[27] = g.name),
            (_[28] = g.workspace_id),
            (_[29] = h))
          : (h = _[29]),
        _[30] !== f || _[31] !== h || _[32] !== c || _[33] !== d
          ? ((x = (0, s.jsxs)("label", { className: c, children: [d, f, h] })),
            (_[30] = f),
            (_[31] = h),
            (_[32] = c),
            (_[33] = d),
            (_[34] = x))
          : (x = _[34]),
        x
      )
    }
    function aK(e, a) {
      return (0, s.jsxs)(
        n.Fragment,
        {
          children: [
            a > 0 && (0, s.jsx)("span", { "aria-hidden": "true", className: "size-0.5 rounded-full bg-current" }),
            e,
          ],
        },
        e.key,
      )
    }
    function aX(e) {
      return !!e
    }
    function aZ(e) {
      let a,
        t,
        l,
        r,
        o,
        c,
        d,
        u = (0, i.c)(28),
        {
          application: p,
          checkoutFailed: m,
          checkoutPending: f,
          onCreateWorkspace: h,
          onBackToApplication: x,
          onChoosingWorkspaceChange: _,
        } = e,
        [g, b] = (0, n.useState)(null != p.selected_existing_workspace_id ? "workspaces" : "choice")
      if ("requirements" === g) {
        let e
        return (
          u[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(aJ, { onBack: () => b("choice"), onContinue: () => b("workspaces") })), (u[0] = e))
            : (e = u[0]),
          e
        )
      }
      if ("workspaces" === g) {
        let e, a
        return (
          u[1] !== p.selected_existing_workspace_id || u[2] !== _
            ? ((e = () => {
                null != p.selected_existing_workspace_id ? _?.(!1) : b("requirements")
              }),
              (u[1] = p.selected_existing_workspace_id),
              (u[2] = _),
              (u[3] = e))
            : (e = u[3]),
          u[4] !== p || u[5] !== _ || u[6] !== e
            ? ((a = (0, s.jsx)(aQ, { application: p, onBack: e, onChoosingWorkspaceChange: _ })),
              (u[4] = p),
              (u[5] = _),
              (u[6] = e),
              (u[7] = a))
            : (a = u[7]),
          a
        )
      }
      u[8] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = (0, s.jsx)(a3, {
            eyebrow: (0, s.jsx)(a9, {}),
            title: (0, s.jsx)(T.A, {
              id: "rosalind.labWorkspace.choice",
              defaultMessage: "Where will your lab use Rosalind?",
            }),
            children: (0, s.jsx)(T.A, {
              id: "rosalind.labWorkspace.choiceIntro",
              defaultMessage: "Choose where you want to set up Rosalind for your lab",
            }),
          })),
          (u[8] = a))
        : (a = u[8])
      let A = p.can_start_checkout && p.can_select_existing_workspace && "md:grid-cols-2"
      return (
        u[9] !== A ? ((t = (0, as.A)("grid gap-4", A)), (u[9] = A), (u[10] = t)) : (t = u[10]),
        u[11] !== p.can_start_checkout || u[12] !== m || u[13] !== f || u[14] !== h
          ? ((l =
              !0 === p.can_start_checkout &&
              (0, s.jsxs)("article", {
                className: "flex flex-col gap-4 rounded-2xl border border-default p-5 sm:p-6",
                children: [
                  (0, s.jsx)("p", {
                    className: "text-xs font-semibold tracking-wide text-secondary uppercase",
                    children: (0, s.jsx)(T.A, {
                      id: "rosalind.labWorkspace.newEyebrow",
                      defaultMessage: "A new space for your lab",
                    }),
                  }),
                  (0, s.jsx)("h2", {
                    className: "text-heading-sm font-semibold",
                    children: (0, s.jsx)(T.A, {
                      id: "rosalind.labWorkspace.newHeading",
                      defaultMessage: "Create a new workspace",
                    }),
                  }),
                  (0, s.jsx)("p", {
                    className: "text-base text-secondary",
                    children: (0, s.jsx)(T.A, {
                      id: "rosalind.labWorkspace.newDescription",
                      defaultMessage: "Set up a dedicated Rosalind Academic workspace for your lab",
                    }),
                  }),
                  (0, s.jsxs)("ul", {
                    className: "list-disc space-y-2 ps-5 text-sm text-secondary",
                    children: [
                      (0, s.jsx)("li", {
                        children: (0, s.jsx)(T.A, {
                          id: "rosalind.labWorkspace.newPoint1",
                          defaultMessage: "Start with a separate lab workspace",
                        }),
                      }),
                      (0, s.jsx)("li", {
                        children: (0, s.jsx)(T.A, {
                          id: "rosalind.labWorkspace.newPoint2",
                          defaultMessage: "Review the subscription and provide a payment method at checkout",
                        }),
                      }),
                    ],
                  }),
                  (0, s.jsx)(I.$, {
                    className: "mt-auto self-start",
                    color: "solidNeutral",
                    size: "beaconAction",
                    type: "button",
                    disabled: f || !h,
                    onClick: h,
                    children: (0, s.jsx)(T.A, {
                      id: "rosalind.labWorkspace.create",
                      defaultMessage: "Create new workspace",
                    }),
                  }),
                  m &&
                    (0, s.jsx)("p", {
                      role: "alert",
                      children: (0, s.jsx)(T.A, {
                        id: "rosalind.labWorkspace.checkoutError",
                        defaultMessage: "We couldn\u2019t open checkout. Try again.",
                      }),
                    }),
                ],
              })),
            (u[11] = p.can_start_checkout),
            (u[12] = m),
            (u[13] = f),
            (u[14] = h),
            (u[15] = l))
          : (l = u[15]),
        u[16] !== p.can_select_existing_workspace || u[17] !== f
          ? ((r =
              !0 === p.can_select_existing_workspace &&
              (0, s.jsxs)("article", {
                className: "flex flex-col gap-4 rounded-2xl border border-default p-5 sm:p-6",
                children: [
                  (0, s.jsx)("p", {
                    className: "text-xs font-semibold tracking-wide text-secondary uppercase",
                    children: (0, s.jsx)(T.A, {
                      id: "rosalind.labWorkspace.existingEyebrow",
                      defaultMessage: "Use what you already have",
                    }),
                  }),
                  (0, s.jsx)("h2", {
                    className: "text-heading-sm font-semibold",
                    children: (0, s.jsx)(T.A, {
                      id: "rosalind.labWorkspace.existingHeading",
                      defaultMessage: "Select an existing workspace",
                    }),
                  }),
                  (0, s.jsx)("p", {
                    className: "text-base text-secondary",
                    children: (0, s.jsx)(T.A, {
                      id: "rosalind.labWorkspace.existingDescription",
                      defaultMessage: "Bring Rosalind to a workspace your lab already uses",
                    }),
                  }),
                  (0, s.jsxs)("ul", {
                    className: "list-disc space-y-2 ps-5 text-sm text-secondary",
                    children: [
                      (0, s.jsx)("li", {
                        children: (0, s.jsx)(T.A, {
                          id: "rosalind.labWorkspace.existingPoint1",
                          defaultMessage: "Keep your current subscription and workspace members",
                        }),
                      }),
                      (0, s.jsx)("li", {
                        children: (0, s.jsx)(T.A, {
                          id: "rosalind.labWorkspace.existingPoint2",
                          defaultMessage: "Choose a workspace where you are the only owner",
                        }),
                      }),
                    ],
                  }),
                  (0, s.jsx)(I.$, {
                    className: "mt-auto self-start",
                    color: "outline",
                    size: "beaconAction",
                    type: "button",
                    disabled: f,
                    onClick: () => b("requirements"),
                    children: (0, s.jsx)(T.A, {
                      id: "rosalind.labWorkspace.existing",
                      defaultMessage: "Select an existing workspace",
                    }),
                  }),
                ],
              })),
            (u[16] = p.can_select_existing_workspace),
            (u[17] = f),
            (u[18] = r))
          : (r = u[18]),
        u[19] !== t || u[20] !== l || u[21] !== r
          ? ((o = (0, s.jsxs)("div", { className: t, children: [l, r] })),
            (u[19] = t),
            (u[20] = l),
            (u[21] = r),
            (u[22] = o))
          : (o = u[22]),
        u[23] !== x ? ((c = (0, s.jsx)(a6, { onClick: x })), (u[23] = x), (u[24] = c)) : (c = u[24]),
        u[25] !== o || u[26] !== c
          ? ((d = (0, s.jsxs)("div", { className: "mx-auto flex max-w-216 flex-col gap-8", children: [a, o, c] })),
            (u[25] = o),
            (u[26] = c),
            (u[27] = d))
          : (d = u[27]),
        d
      )
    }
    function aJ(e) {
      let a,
        t,
        l,
        n,
        r,
        o,
        c,
        d = (0, i.c)(10),
        { onBack: u, onContinue: p } = e
      return (
        d[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)(a3, {
              eyebrow: (0, s.jsx)(a9, {}),
              title: (0, s.jsx)(T.A, {
                id: "rosalind.labWorkspace.requirements",
                defaultMessage: "Use an existing workspace",
              }),
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labWorkspace.requirementsIntro",
                defaultMessage:
                  "Bring Rosalind to your lab\u2019s existing workspace and keep your current subscription",
              }),
            })),
            (d[0] = a))
          : (a = d[0]),
        d[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(a4, {
              icon: aa.y,
              title: (0, s.jsx)(T.A, {
                id: "rosalind.labWorkspace.ownerRequirementTitle",
                defaultMessage: "You\u2019re the only workspace owner",
              }),
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labWorkspace.requirementsDescription",
                defaultMessage: "You must be the workspace\u2019s only active owner, and it must have no active admins",
              }),
            })),
            (d[1] = t))
          : (t = d[1]),
        d[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, s.jsx)(a4, {
              icon: ae.Z,
              title: (0, s.jsx)(T.A, {
                id: "rosalind.labWorkspace.limitTitle",
                defaultMessage: "Up to 30 people can use Rosalind",
              }),
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labWorkspace.limitDetail",
                defaultMessage:
                  "Your workspace can have more than 30 members. Rosalind access is limited to 30 people in your lab.",
              }),
            })),
            (d[2] = l))
          : (l = d[2]),
        d[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsxs)("div", {
              className: "flex flex-col divide-y divide-border rounded-2xl border border-default px-5",
              children: [
                t,
                l,
                (0, s.jsx)(a4, {
                  icon: e9.r,
                  title: (0, s.jsx)(T.A, {
                    id: "rosalind.labWorkspace.emailTitle",
                    defaultMessage: "Lab members use your approved institution\u2019s email domain",
                  }),
                  children: (0, s.jsx)(T.A, {
                    id: "rosalind.labWorkspace.emailDetail",
                    defaultMessage:
                      "Choose lab members with email addresses from the institution on your approved application",
                  }),
                }),
              ],
            })),
            (d[3] = n))
          : (n = d[3]),
        d[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, s.jsx)(T.A, {
              id: "rosalind.labWorkspace.viewEligible",
              defaultMessage: "Find eligible workspaces",
            })),
            (d[4] = r))
          : (r = d[4]),
        d[5] !== p
          ? ((o = (0, s.jsx)(I.$, {
              color: "solidNeutral",
              size: "beaconAction",
              type: "button",
              onClick: p,
              children: r,
            })),
            (d[5] = p),
            (d[6] = o))
          : (o = d[6]),
        d[7] !== u || d[8] !== o
          ? ((c = (0, s.jsxs)("div", {
              className: "mx-auto flex max-w-170 flex-col gap-8",
              children: [a, n, (0, s.jsx)(a8, { onBack: u, children: o })],
            })),
            (d[7] = u),
            (d[8] = o),
            (d[9] = c))
          : (c = d[9]),
        c
      )
    }
    function aQ(e) {
      let a,
        t,
        l,
        r,
        o,
        c,
        d,
        u,
        p,
        m,
        f,
        h,
        x,
        _,
        g,
        b,
        A,
        y,
        j,
        v = (0, i.c)(65),
        { application: w, onBack: S, onChoosingWorkspaceChange: N } = e,
        k = (0, e8.gh)($),
        { data: P, isFetching: E, isError: M, refetch: R } = (0, e8.S2)(aM, w.id),
        { mutate: O, isError: L, isPending: D } = (0, e8.Ss)(aR),
        { refetch: W, isFetching: U } = (0, e8.Ss)(aT),
        B = (0, ai.L7)((0, e8.WT)(aS, w.id)),
        [G, F] = (0, n.useState)(null),
        [z, H] = (0, n.useState)(null)
      v[0] !== P?.workspaces || v[1] !== P?.workspaces.find || v[2] !== G
        ? ((a = P?.workspaces.find((e) => e.workspace_id === G)),
          (v[0] = P?.workspaces),
          (v[1] = P?.workspaces.find),
          (v[2] = G),
          (v[3] = a))
        : (a = v[3])
      let q = a
      v[4] !== w.id || v[5] !== R || v[6] !== B || v[7] !== W || v[8] !== k
        ? ((t = async function () {
            if ((H(null), B)) {
              let e = await W()
              if (!e.isSuccess || e.data?.id !== w.id) return
              k.resolve(aS, w.id).set(!1)
            }
            R()
          }),
          (v[4] = w.id),
          (v[5] = R),
          (v[6] = B),
          (v[7] = W),
          (v[8] = k),
          (v[9] = t))
        : (t = v[9])
      let Y = t
      if (q?.workspace_id === z && !M) {
        let e, a, t
        return (
          v[10] === Symbol.for("react.memo_cache_sentinel") ? ((e = () => H(null)), (v[10] = e)) : (e = v[10]),
          v[11] !== w || v[12] !== N || v[13] !== R || v[14] !== O || v[15] !== q.workspace_id
            ? ((a = () => {
                ;(N?.(!0),
                  O(
                    { application: w, workspaceId: q.workspace_id },
                    {
                      onSuccess: () => N?.(!1),
                      onError: () => {
                        ;(H(null), F(null), R())
                      },
                    },
                  ))
              }),
              (v[11] = w),
              (v[12] = N),
              (v[13] = R),
              (v[14] = O),
              (v[15] = q.workspace_id),
              (v[16] = a))
            : (a = v[16]),
          v[17] !== w || v[18] !== E || v[19] !== D || v[20] !== a || v[21] !== q
            ? ((t = (0, s.jsx)(
                a1,
                { application: w, workspace: q, saving: D, refreshing: E, onBack: e, onSave: a },
                q.workspace_id,
              )),
              (v[17] = w),
              (v[18] = E),
              (v[19] = D),
              (v[20] = a),
              (v[21] = q),
              (v[22] = t))
            : (t = v[22]),
          t
        )
      }
      if (null != P && !M && P.workspaces.length > 0) {
        let e, a, t
        if (
          (v[23] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)("legend", {
                className: "sr-only",
                children: (0, s.jsx)(T.A, {
                  id: "rosalind.labWorkspace.workspaceOptions",
                  defaultMessage: "Eligible workspaces",
                }),
              })),
              (v[23] = e))
            : (e = v[23]),
          v[24] !== P.workspaces || v[25] !== G)
        ) {
          let e
          ;(v[27] !== G
            ? ((e = (e) =>
                (0, s.jsx)(
                  aV,
                  {
                    workspace: e,
                    selected: G === e.workspace_id,
                    onSelect: () => {
                      ;(H(null), F(e.workspace_id))
                    },
                  },
                  e.workspace_id,
                )),
              (v[27] = G),
              (v[28] = e))
            : (e = v[28]),
            (a = P.workspaces.map(e)),
            (v[24] = P.workspaces),
            (v[25] = G),
            (v[26] = a))
        } else a = v[26]
        ;(v[29] !== a
          ? ((t = (0, s.jsxs)("fieldset", { className: "flex min-w-0 flex-col gap-3", children: [e, a] })),
            (v[29] = a),
            (v[30] = t))
          : (t = v[30]),
          (l = t))
      } else if (E) {
        let e
        ;(v[31] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("p", {
              role: "status",
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labWorkspace.loading",
                defaultMessage: "Checking eligibility\u2026",
              }),
            })),
            (v[31] = e))
          : (e = v[31]),
          (l = e))
      } else if (M || null == P) {
        let e
        ;(v[32] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("p", {
              role: "alert",
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labWorkspace.loadError",
                defaultMessage: "We couldn\u2019t load your workspaces. Refresh to try again.",
              }),
            })),
            (v[32] = e))
          : (e = v[32]),
          (l = e))
      } else {
        let e, a
        ;(v[33] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("h2", {
              className: "text-lg font-semibold",
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labWorkspace.empty",
                defaultMessage: "No eligible workspaces yet",
              }),
            })),
            (v[33] = e))
          : (e = v[33]),
          v[34] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, s.jsxs)("div", {
                className: "flex flex-col gap-2 rounded-2xl border border-default p-5",
                children: [
                  e,
                  (0, s.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, s.jsx)(T.A, {
                      id: "rosalind.labWorkspace.emptyDescription",
                      defaultMessage:
                        "To be eligible, you must be the workspace\u2019s only active owner, and it must have no active admins",
                    }),
                  }),
                ],
              })),
              (v[34] = a))
            : (a = v[34]),
          (l = a))
      }
      ;(v[35] === Symbol.for("react.memo_cache_sentinel")
        ? ((r = (0, s.jsx)(a3, {
            eyebrow: (0, s.jsx)(te, {}),
            title: (0, s.jsx)(T.A, { id: "rosalind.labWorkspace.choose", defaultMessage: "Choose your workspace" }),
            children: (0, s.jsx)(T.A, {
              id: "rosalind.labWorkspace.chooseIntro",
              defaultMessage:
                "Only eligible workspaces where you are the sole owner, with no other admins, appear here.",
            }),
          })),
          (v[35] = r))
        : (r = v[35]),
        v[36] !== L
          ? ((o =
              L &&
              (0, s.jsx)("p", {
                role: "alert",
                children: (0, s.jsx)(T.A, {
                  id: "rosalind.labWorkspace.saveError",
                  defaultMessage:
                    "Your selection couldn\u2019t be confirmed. Refresh eligible workspaces and try again.",
                }),
              })),
            (v[36] = L),
            (v[37] = o))
          : (o = v[37]),
        v[38] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, s.jsx)(C.I, { asset: at.N, focusable: "false", className: "shrink-0 text-secondary" })),
            (v[38] = c))
          : (c = v[38]),
        v[39] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, s.jsx)("h2", {
              className: "font-semibold",
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labWorkspace.helpTitle",
                defaultMessage: "Don\u2019t see your workspace?",
              }),
            })),
            (v[39] = d))
          : (d = v[39]),
        v[40] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, s.jsx)("p", {
              className: "text-sm leading-5 text-secondary",
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labWorkspace.helpDetail",
                defaultMessage:
                  "Update owner and admin roles in your workspace\u2019s admin console. Keep yourself as the only owner, with no other admins, then return here and refresh this list.",
              }),
            })),
            (v[40] = u))
          : (u = v[40]),
        v[41] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, s.jsxs)(I.z, {
              color: "outlineSurface",
              size: "beaconAction",
              href: "https://chatgpt.com/admin/members",
              renderLink: a0,
              children: [
                (0, s.jsx)(T.A, {
                  id: "rosalind.labWorkspace.settings",
                  defaultMessage: "Open workspace admin console",
                }),
                (0, s.jsx)(al.g, { href: "https://chatgpt.com/admin/members", size: 16, useExternalBrowser: !0 }),
              ],
            })),
            (v[41] = p))
          : (p = v[41]))
      let V = E || (B && U)
      ;(v[42] !== Y ? ((m = () => void Y()), (v[42] = Y), (v[43] = m)) : (m = v[43]),
        v[44] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, s.jsx)(T.A, {
              id: "rosalind.labWorkspace.refresh",
              defaultMessage: "Refresh eligible workspaces",
            })),
            (v[44] = f))
          : (f = v[44]),
        v[45] !== m || v[46] !== V
          ? ((h = (0, s.jsxs)("div", {
              className: "flex flex-wrap items-center gap-2",
              children: [
                p,
                (0, s.jsx)(I.$, {
                  color: "outlineSurface",
                  size: "beaconAction",
                  type: "button",
                  disabled: V,
                  onClick: m,
                  children: f,
                }),
              ],
            })),
            (v[45] = m),
            (v[46] = V),
            (v[47] = h))
          : (h = v[47]),
        v[48] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, s.jsx)("p", {
              className: "text-xs text-secondary",
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labWorkspace.settingsHint",
                defaultMessage: "Opens a new tab. This page stays open and your selection is saved.",
              }),
            })),
            (v[48] = x))
          : (x = v[48]),
        v[49] !== h
          ? ((_ = (0, s.jsxs)("aside", {
              className: "flex items-start gap-3 rounded-2xl bg-surface-secondary p-5",
              children: [c, (0, s.jsxs)("div", { className: "flex min-w-0 flex-col gap-3", children: [d, u, h, x] })],
            })),
            (v[49] = h),
            (v[50] = _))
          : (_ = v[50]))
      let K = null == q || E || M || B
      return (
        v[51] !== G ? ((g = () => H(G)), (v[51] = G), (v[52] = g)) : (g = v[52]),
        v[53] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, s.jsx)(T.A, { id: "rosalind.labWorkspace.continue", defaultMessage: "Continue" })), (v[53] = b))
          : (b = v[53]),
        v[54] !== K || v[55] !== g
          ? ((A = (0, s.jsx)(I.$, {
              color: "solidNeutral",
              size: "beaconAction",
              type: "button",
              disabled: K,
              onClick: g,
              children: b,
            })),
            (v[54] = K),
            (v[55] = g),
            (v[56] = A))
          : (A = v[56]),
        v[57] !== S || v[58] !== A
          ? ((y = (0, s.jsx)(a8, { onBack: S, children: A })), (v[57] = S), (v[58] = A), (v[59] = y))
          : (y = v[59]),
        v[60] !== _ || v[61] !== y || v[62] !== o || v[63] !== l
          ? ((j = (0, s.jsxs)("div", {
              className: "mx-auto flex max-w-170 flex-col gap-8",
              children: [r, o, l, _, y],
            })),
            (v[60] = _),
            (v[61] = y),
            (v[62] = o),
            (v[63] = l),
            (v[64] = j))
          : (j = v[64]),
        j
      )
    }
    function a0(e) {
      return (0, s.jsx)(eT.G, {
        ...e,
        href: "https://chatgpt.com/admin/members",
        appearance: "button",
        initiator: "external_link",
        openAsWebsite: !0,
        underline: "always",
      })
    }
    function a1(e) {
      let a,
        t,
        l,
        r,
        o,
        c,
        d,
        u,
        p,
        m,
        f,
        h,
        x,
        _,
        g,
        b,
        A,
        y,
        j,
        v,
        w,
        S,
        N = (0, i.c)(45),
        { application: C, workspace: k, saving: P, refreshing: E, onBack: R, onSave: O } = e,
        L = (0, n.useId)(),
        [D, W] = (0, n.useState)(!1),
        { lab_lead_email: U, lab_lead_name: B } = C.answers
      N[0] !== U ? ((a = U?.split("@")[1]), (N[0] = U), (N[1] = a)) : (a = N[1])
      let G = a
      ;(N[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, s.jsx)(te, {})),
          (l = (0, s.jsx)(T.A, { id: "rosalind.labWorkspace.review", defaultMessage: "Review your workspace" })),
          (N[2] = t),
          (N[3] = l))
        : ((t = N[2]), (l = N[3])),
        N[4] !== k.name
          ? ((r = (0, s.jsx)(a3, {
              eyebrow: t,
              title: l,
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labWorkspace.reviewIntro",
                defaultMessage: "Review the details before saving {workspace} as the workspace for your approved lab",
                values: { workspace: k.name },
              }),
            })),
            (N[4] = k.name),
            (N[5] = r))
          : (r = N[5]),
        N[6] !== k.name
          ? ((o = (0, s.jsx)("h2", { className: "text-lg font-semibold", children: k.name })),
            (N[6] = k.name),
            (N[7] = o))
          : (o = N[7]),
        N[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, s.jsx)(M.E, {
              variant: "success",
              children: (0, s.jsx)(T.A, { id: "rosalind.labWorkspace.eligible", defaultMessage: "Eligible" }),
            })),
            (N[8] = c))
          : (c = N[8]),
        N[9] !== o
          ? ((d = (0, s.jsxs)("div", {
              className: "flex items-center justify-between gap-3 border-b border-default p-5",
              children: [o, c],
            })),
            (N[9] = o),
            (N[10] = d))
          : (d = N[10]),
        N[11] !== U || N[12] !== B
          ? ((u =
              (B || U) &&
              (0, s.jsxs)(a7, {
                title: (0, s.jsx)(T.A, {
                  id: "rosalind.labWorkspace.lead",
                  defaultMessage: "Lab lead on the approved application",
                }),
                children: [B && (0, s.jsx)("span", { children: B }), U && (0, s.jsx)("span", { children: U })],
              })),
            (N[11] = U),
            (N[12] = B),
            (N[13] = u))
          : (u = N[13]),
        N[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, s.jsx)(a7, {
              title: (0, s.jsx)(T.A, { id: "rosalind.labWorkspace.ownerCheck", defaultMessage: "Owner check" }),
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labWorkspace.ownerSummary",
                defaultMessage: "You are the only owner. There are no other admins.",
              }),
            })),
            (N[14] = p))
          : (p = N[14]),
        N[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, s.jsx)(a7, {
              title: (0, s.jsx)(T.A, {
                id: "rosalind.labWorkspace.accessLimit",
                defaultMessage: "Rosalind access limit",
              }),
              children: (0, s.jsx)(T.A, { id: "rosalind.labWorkspace.people", defaultMessage: "Up to 30 people" }),
            })),
            (N[15] = m))
          : (m = N[15]),
        N[16] !== G
          ? ((f =
              G &&
              (0, s.jsx)(a7, {
                title: (0, s.jsx)(T.A, {
                  id: "rosalind.labWorkspace.domain",
                  defaultMessage: "Lab lead\u2019s email domain",
                }),
                children: G,
              })),
            (N[16] = G),
            (N[17] = f))
          : (f = N[17]),
        N[18] !== f || N[19] !== u
          ? ((h = (0, s.jsxs)("dl", { className: "divide-y divide-border px-5", children: [u, p, m, f] })),
            (N[18] = f),
            (N[19] = u),
            (N[20] = h))
          : (h = N[20]),
        N[21] !== h || N[22] !== d
          ? ((x = (0, s.jsxs)("div", {
              className: "overflow-hidden rounded-2xl border border-default",
              children: [d, h],
            })),
            (N[21] = h),
            (N[22] = d),
            (N[23] = x))
          : (x = N[23]),
        N[24] === Symbol.for("react.memo_cache_sentinel")
          ? ((_ = (0, s.jsx)("h2", {
              className: "font-semibold",
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labWorkspace.subscription",
                defaultMessage: "Your workspace subscription",
              }),
            })),
            (N[24] = _))
          : (_ = N[24]),
        N[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, s.jsxs)("aside", {
              className: "flex flex-col gap-2 rounded-2xl bg-surface-secondary p-5",
              children: [
                _,
                (0, s.jsx)("p", {
                  className: "text-sm text-secondary",
                  children: (0, s.jsx)(T.A, {
                    id: "rosalind.labWorkspace.next",
                    defaultMessage:
                      "Your workspace keeps its current subscription. Bio trusted access is pending until activation is complete.",
                  }),
                }),
              ],
            })),
            (N[25] = g))
          : (g = N[25]),
        N[26] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, s.jsx)(T.A, {
              id: "rosalind.labWorkspace.confirm",
              defaultMessage:
                "I confirm this is my lab\u2019s workspace and I am authorized to select it for Bio trusted access",
            })),
            (N[26] = b))
          : (b = N[26]),
        N[27] !== D || N[28] !== L
          ? ((A = (0, s.jsx)(eK, { id: L, checked: D, onCheckedChange: W, label: b })),
            (N[27] = D),
            (N[28] = L),
            (N[29] = A))
          : (A = N[29]))
      let $ = !D || P || E
      return (
        N[30] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = (0, s.jsx)(T.A, { id: "rosalind.labWorkspace.save", defaultMessage: "Save workspace selection" })),
            (N[30] = y))
          : (y = N[30]),
        N[31] !== O || N[32] !== $
          ? ((j = (0, s.jsx)(I.$, {
              color: "solidNeutral",
              size: "beaconAction",
              type: "button",
              disabled: $,
              onClick: O,
              children: y,
            })),
            (N[31] = O),
            (N[32] = $),
            (N[33] = j))
          : (j = N[33]),
        N[34] !== R || N[35] !== j
          ? ((v = (0, s.jsx)(a8, { onBack: R, children: j })), (N[34] = R), (N[35] = j), (N[36] = v))
          : (v = N[36]),
        N[37] !== P || N[38] !== A || N[39] !== v
          ? ((w = (0, s.jsxs)("fieldset", { disabled: P, className: "flex min-w-0 flex-col gap-8", children: [A, v] })),
            (N[37] = P),
            (N[38] = A),
            (N[39] = v),
            (N[40] = w))
          : (w = N[40]),
        N[41] !== x || N[42] !== w || N[43] !== r
          ? ((S = (0, s.jsxs)("div", { className: "mx-auto flex max-w-170 flex-col gap-8", children: [r, x, g, w] })),
            (N[41] = x),
            (N[42] = w),
            (N[43] = r),
            (N[44] = S))
          : (S = N[44]),
        S
      )
    }
    function a2(e) {
      let a,
        t,
        l,
        n,
        r = (0, i.c)(9),
        { application: o, onBackToApplication: c, onChangeWorkspace: d } = e
      return (
        r[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)("div", {
              role: "status",
              children: (0, s.jsx)(a3, {
                eyebrow: (0, s.jsx)(te, {}),
                title: (0, s.jsx)(T.A, {
                  id: "rosalind.labWorkspace.saved",
                  defaultMessage: "Workspace selection saved",
                }),
                children: (0, s.jsx)(T.A, {
                  id: "rosalind.labWorkspace.pending",
                  defaultMessage: "Bio trusted access is pending for your selected workspace",
                }),
              }),
            })),
            (r[0] = a))
          : (a = r[0]),
        r[1] !== o.can_select_existing_workspace || r[2] !== d
          ? ((t =
              !0 === o.can_select_existing_workspace &&
              (0, s.jsx)(I.$, {
                className: "self-start",
                color: "outline",
                size: "beaconAction",
                type: "button",
                onClick: d,
                children: (0, s.jsx)(T.A, { id: "rosalind.labWorkspace.change", defaultMessage: "Change workspace" }),
              })),
            (r[1] = o.can_select_existing_workspace),
            (r[2] = d),
            (r[3] = t))
          : (t = r[3]),
        r[4] !== c ? ((l = (0, s.jsx)(a6, { onClick: c })), (r[4] = c), (r[5] = l)) : (l = r[5]),
        r[6] !== t || r[7] !== l
          ? ((n = (0, s.jsxs)("div", { className: "mx-auto flex max-w-170 flex-col gap-8", children: [a, t, l] })),
            (r[6] = t),
            (r[7] = l),
            (r[8] = n))
          : (n = r[8]),
        n
      )
    }
    function a3(e) {
      let a,
        t,
        l,
        n,
        r = (0, i.c)(10),
        { eyebrow: o, title: c, children: d } = e
      return (
        r[0] !== o
          ? ((a = (0, s.jsx)("p", { className: "text-sm font-medium text-secondary", children: o })),
            (r[0] = o),
            (r[1] = a))
          : (a = r[1]),
        r[2] !== c
          ? ((t = (0, s.jsx)("h1", {
              ref: a5,
              tabIndex: -1,
              className: "text-heading-lg leading-tight font-semibold text-default outline-none",
              children: c,
            })),
            (r[2] = c),
            (r[3] = t))
          : (t = r[3]),
        r[4] !== d
          ? ((l = (0, s.jsx)("p", { className: "text-base leading-6 text-secondary", children: d })),
            (r[4] = d),
            (r[5] = l))
          : (l = r[5]),
        r[6] !== a || r[7] !== t || r[8] !== l
          ? ((n = (0, s.jsxs)("header", { className: "flex flex-col gap-3", children: [a, t, l] })),
            (r[6] = a),
            (r[7] = t),
            (r[8] = l),
            (r[9] = n))
          : (n = r[9]),
        n
      )
    }
    function a5(e) {
      null != e &&
        (e.focus({ preventScroll: !0 }), e.closest("main")?.parentElement?.scrollTo?.({ top: 0, behavior: "instant" }))
    }
    function a4(e) {
      let a,
        t,
        l,
        n,
        r,
        o = (0, i.c)(12),
        { icon: c, title: d, children: u } = e
      return (
        o[0] !== c
          ? ((a = (0, s.jsx)(C.I, { asset: c, className: "shrink-0 text-secondary", focusable: "false" })),
            (o[0] = c),
            (o[1] = a))
          : (a = o[1]),
        o[2] !== d
          ? ((t = (0, s.jsx)("h2", { className: "font-semibold", children: d })), (o[2] = d), (o[3] = t))
          : (t = o[3]),
        o[4] !== u
          ? ((l = (0, s.jsx)("p", { className: "text-sm leading-5 text-secondary", children: u })),
            (o[4] = u),
            (o[5] = l))
          : (l = o[5]),
        o[6] !== t || o[7] !== l
          ? ((n = (0, s.jsxs)("div", { className: "flex min-w-0 flex-col gap-1.5", children: [t, l] })),
            (o[6] = t),
            (o[7] = l),
            (o[8] = n))
          : (n = o[8]),
        o[9] !== a || o[10] !== n
          ? ((r = (0, s.jsxs)("div", { className: "flex items-start gap-3 py-5", children: [a, n] })),
            (o[9] = a),
            (o[10] = n),
            (o[11] = r))
          : (r = o[11]),
        r
      )
    }
    function a7(e) {
      let a,
        t,
        l,
        n = (0, i.c)(7),
        { title: r, children: o } = e
      return (
        n[0] !== r
          ? ((a = (0, s.jsx)("dt", { className: "text-secondary", children: r })), (n[0] = r), (n[1] = a))
          : (a = n[1]),
        n[2] !== o
          ? ((t = (0, s.jsx)("dd", { className: "flex flex-col font-medium", children: o })), (n[2] = o), (n[3] = t))
          : (t = n[3]),
        n[4] !== a || n[5] !== t
          ? ((l = (0, s.jsxs)("div", { className: "grid gap-2 py-4 text-sm sm:grid-cols-2", children: [a, t] })),
            (n[4] = a),
            (n[5] = t),
            (n[6] = l))
          : (l = n[6]),
        l
      )
    }
    function a8(e) {
      let a,
        t,
        l,
        n = (0, i.c)(6),
        { onBack: r, children: o } = e
      return (
        n[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)(T.A, { id: "rosalind.labWorkspace.back", defaultMessage: "Back" })), (n[0] = a))
          : (a = n[0]),
        n[1] !== r
          ? ((t = (0, s.jsx)(I.$, { color: "outline", size: "beaconAction", type: "button", onClick: r, children: a })),
            (n[1] = r),
            (n[2] = t))
          : (t = n[2]),
        n[3] !== o || n[4] !== t
          ? ((l = (0, s.jsxs)("div", { className: "flex items-center justify-between gap-4", children: [t, o] })),
            (n[3] = o),
            (n[4] = t),
            (n[5] = l))
          : (l = n[5]),
        l
      )
    }
    function a6(e) {
      let a,
        t,
        l = (0, i.c)(3),
        { onClick: n } = e
      return (
        l[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)(T.A, {
              id: "rosalind.labWorkspace.backToApplication",
              defaultMessage: "Back to application",
            })),
            (l[0] = a))
          : (a = l[0]),
        l[1] !== n
          ? ((t = (0, s.jsx)(I.$, {
              className: "self-start",
              color: "ghost",
              size: "beaconAction",
              type: "button",
              onClick: n,
              children: a,
            })),
            (l[1] = n),
            (l[2] = t))
          : (t = l[2]),
        t
      )
    }
    function a9() {
      let e,
        a = (0, i.c)(1)
      return (
        a[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsxs)("span", {
              className: "inline-flex items-center gap-2",
              children: [
                (0, s.jsx)(C.I, { asset: e6.t, className: "shrink-0 text-success", focusable: "false" }),
                (0, s.jsx)(T.A, {
                  id: "rosalind.labWorkspace.approvedEyebrow",
                  defaultMessage: "Your lab is approved",
                }),
              ],
            })),
            (a[0] = e))
          : (e = a[0]),
        e
      )
    }
    function te() {
      let e,
        a = (0, i.c)(1)
      return (
        a[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(T.A, { id: "rosalind.labWorkspace.existingLabel", defaultMessage: "Existing workspace" })),
            (a[0] = e))
          : (e = a[0]),
        e
      )
    }
    var ta = t("Qj3r"),
      tt = t("Ietk")
    t("X1mr")
    var ts = t("iN9M"),
      ti = t("ReGc"),
      tl = t("hZax")
    function tn(e) {
      let a,
        t,
        l,
        n,
        r,
        o,
        c,
        d,
        u,
        p,
        m,
        f,
        x,
        _,
        g,
        b,
        A,
        y,
        j = (0, i.c)(38),
        { application: v, workspaceGroup: w, onOpenWorkspace: N } = e,
        E = (0, h.A)()
      j[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = (0, s.jsx)(T.A, {
            id: "rosalind.labActivation.workspaceReady.invite",
            defaultMessage: "Invite lab members",
          })),
          (j[0] = a))
        : (a = j[0])
      let R = a
      return (
        j[1] !== E
          ? ((t = E.formatMessage({
              id: "rosalind.labActivation.workspaceReady.label",
              defaultMessage: "Workspace setup complete",
            })),
            (j[1] = E),
            (j[2] = t))
          : (t = j[2]),
        j[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, s.jsx)(eD, { currentStep: "complete" })), (j[3] = l))
          : (l = j[3]),
        j[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsx)(M.E, {
              variant: "success",
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labActivation.workspaceReady.complete",
                defaultMessage: "Setup complete",
              }),
            })),
            (j[4] = n))
          : (n = j[4]),
        j[5] !== w
          ? ((r = (0, s.jsx)(eU.VO, {
              children:
                null != w
                  ? (0, s.jsx)(T.A, {
                      id: "rosalind.labActivation.workspaceReady.groupHeading",
                      defaultMessage: "Your lab's workspace group is ready",
                    })
                  : (0, s.jsx)(T.A, {
                      id: "rosalind.labActivation.workspaceReady.heading",
                      defaultMessage: "Your workspace is ready",
                    }),
            })),
            (j[5] = w),
            (j[6] = r))
          : (r = j[6]),
        j[7] !== w
          ? ((o = (0, s.jsx)("p", {
              className: "leading-relaxed text-secondary",
              children:
                null != w
                  ? (0, s.jsx)(T.A, {
                      id: "rosalind.labActivation.workspaceReady.groupCreated",
                      defaultMessage:
                        "A group for your lab has been created in your institution's workspace. You may now add up to 30 members of your lab to your group to grant them access to Rosalind.",
                    })
                  : (0, s.jsx)(T.A, {
                      id: "rosalind.labApplication.workspaceCreated",
                      defaultMessage: "Your academic workspace has been created",
                    }),
            })),
            (j[7] = w),
            (j[8] = o))
          : (o = j[8]),
        j[9] !== v.answers.lab_name
          ? ((c = (0, s.jsx)("p", {
              className: "font-medium",
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labActivation.workspaceReady.lab",
                defaultMessage: "Lab: {lab}",
                values: { lab: v.answers.lab_name },
              }),
            })),
            (j[9] = v.answers.lab_name),
            (j[10] = c))
          : (c = j[10]),
        j[11] !== r || j[12] !== o || j[13] !== c
          ? ((d = (0, s.jsxs)("div", {
              className: "flex flex-col items-start gap-2",
              role: "status",
              children: [n, r, o, c],
            })),
            (j[11] = r),
            (j[12] = o),
            (j[13] = c),
            (j[14] = d))
          : (d = j[14]),
        j[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, s.jsx)(T.A, { id: "rosalind.labApplication.openWorkspace", defaultMessage: "Open workspace" })),
            (u = (0, s.jsx)(C.I, { className: "shrink-0", asset: S, focusable: "false" })),
            (j[15] = u),
            (j[16] = p))
          : ((u = j[15]), (p = j[16])),
        j[17] !== N
          ? ((m = (0, s.jsxs)(I.$, {
              color: "primary",
              onClick: N,
              size: "beaconAction",
              type: "button",
              children: [p, u],
            })),
            (j[17] = N),
            (j[18] = m))
          : (m = j[18]),
        j[19] !== v || j[20] !== w
          ? ((f = null != w ? (0, s.jsx)(to, { group: w, label: R }) : (0, s.jsx)(tr, { application: v, label: R })),
            (j[19] = v),
            (j[20] = w),
            (j[21] = f))
          : (f = j[21]),
        j[22] !== m || j[23] !== f
          ? ((x = (0, s.jsxs)("div", { className: "flex flex-col gap-3", children: [m, f] })),
            (j[22] = m),
            (j[23] = f),
            (j[24] = x))
          : (x = j[24]),
        j[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((_ = (0, s.jsxs)("summary", {
              className:
                "flex cursor-interaction list-none items-center justify-between gap-4 font-medium select-none marker:hidden",
              children: [
                (0, s.jsx)(T.A, { id: "rosalind.applicationStatus.details", defaultMessage: "Application details" }),
                (0, s.jsx)(C.I, { className: "shrink-0 group-open:hidden", asset: P }),
                (0, s.jsx)(C.I, { className: "hidden shrink-0 group-open:block", asset: k }),
              ],
            })),
            (j[25] = _))
          : (_ = j[25]),
        j[26] !== v.id
          ? ((g = (0, s.jsx)("p", { className: "font-mono break-all", children: v.id })), (j[26] = v.id), (j[27] = g))
          : (g = j[27]),
        j[28] !== v ? ((b = (0, s.jsx)(ed, { application: v })), (j[28] = v), (j[29] = b)) : (b = j[29]),
        j[30] !== g || j[31] !== b
          ? ((A = (0, s.jsxs)("details", {
              className: "group rounded-xl border border-default p-4",
              children: [_, (0, s.jsxs)("div", { className: "flex flex-col gap-4 pt-4", children: [g, b] })],
            })),
            (j[30] = g),
            (j[31] = b),
            (j[32] = A))
          : (A = j[32]),
        j[33] !== x || j[34] !== A || j[35] !== t || j[36] !== d
          ? ((y = (0, s.jsxs)("section", {
              className:
                "flex flex-col gap-6 rounded-2xl border border-default bg-surface p-4.5 text-sm text-default select-text sm:p-6",
              "aria-label": t,
              children: [l, d, x, A],
            })),
            (j[33] = x),
            (j[34] = A),
            (j[35] = t),
            (j[36] = d),
            (j[37] = y))
          : (y = j[37]),
        y
      )
    }
    function tr(e) {
      let a,
        t,
        r,
        c,
        d,
        u,
        p,
        m = (0, i.c)(26),
        { application: f, label: h } = e,
        x = (0, l.gh)(B.u),
        _ = (0, tl.AS)(),
        [g, b] = (0, n.useState)(!1),
        [A, y] = (0, n.useState)(!1),
        { userId: j } = (0, o.As)()
      ;(m[0] !== f.created_workspace_id || m[1] !== f.id || m[2] !== j
        ? ((a = ["rosalind", "lab-workspace-invite", j, f.id, f.created_workspace_id]),
          (m[0] = f.created_workspace_id),
          (m[1] = f.id),
          (m[2] = j),
          (m[3] = a))
        : (a = m[3]),
        m[4] !== f.created_workspace_id || m[5] !== x
          ? ((t = async (e) => {
              let { signal: a } = e
              await (0, tt.Q6)("accounts-check")
              let { accounts: t } = await (0, tt.Tq)(x, a, !0),
                s = t?.find((e) => e.id === f.created_workspace_id)
              if (null == s || ("account-owner" !== s.account_user_role && "account-admin" !== s.account_user_role))
                throw Error("Workspace invitation membership unavailable")
              return s
            }),
            (m[4] = f.created_workspace_id),
            (m[5] = x),
            (m[6] = t))
          : (t = m[6]),
        m[7] !== a || m[8] !== t
          ? ((r = {
              queryKey: a,
              staleTime: 1 / 0,
              gcTime: 0,
              refetchOnMount: "always",
              refetchOnWindowFocus: !1,
              retry: !1,
              queryFn: t,
            }),
            (m[7] = a),
            (m[8] = t),
            (m[9] = r))
          : (r = m[9]))
      let { data: v, isError: w, isFetching: S, refetch: N } = (0, ta.I)(r, x.queryClient),
        C = S || g,
        k = null == v || w || S || g
      return (
        m[10] !== v || m[11] !== x || m[12] !== _
          ? ((c = (e) => {
              null != v &&
                (b(!0),
                y(!1),
                (0, ts.P)({
                  scope: x,
                  account: v,
                  statsigClient: _,
                  event: e,
                  surface: "CHATGPT_WEB_BUSINESS_SEAT_FLOW_SURFACE_ADMIN_INVITE_MODAL",
                })
                  .catch(() => y(!0))
                  .finally(() => b(!1)))
            }),
            (m[10] = v),
            (m[11] = x),
            (m[12] = _),
            (m[13] = c))
          : (c = m[13]),
        m[14] !== h || m[15] !== C || m[16] !== k || m[17] !== c
          ? ((d = (0, s.jsx)(I.$, {
              "aria-busy": C,
              color: "outline",
              disabled: k,
              onClick: c,
              size: "beaconAction",
              type: "button",
              children: h,
            })),
            (m[14] = h),
            (m[15] = C),
            (m[16] = k),
            (m[17] = c),
            (m[18] = d))
          : (d = m[18]),
        m[19] !== A || m[20] !== w || m[21] !== N
          ? ((u =
              (w || A) &&
              (0, s.jsxs)("div", {
                className: "flex flex-col items-start gap-3",
                role: "alert",
                children: [
                  (0, s.jsx)("p", {
                    children: (0, s.jsx)(T.A, {
                      id: "rosalind.labActivation.workspaceReady.inviteFailed",
                      defaultMessage:
                        "We couldn\u2019t open invitations for this workspace. Please try again or use Workspace settings \u2192 Members",
                    }),
                  }),
                  w &&
                    (0, s.jsx)(I.$, {
                      color: "outline",
                      onClick: () => void N(),
                      size: "beaconAction",
                      type: "button",
                      children: (0, s.jsx)(T.A, {
                        id: "rosalind.labActivation.workspaceReady.retry",
                        defaultMessage: "Try again",
                      }),
                    }),
                ],
              })),
            (m[19] = A),
            (m[20] = w),
            (m[21] = N),
            (m[22] = u))
          : (u = m[22]),
        m[23] !== d || m[24] !== u
          ? ((p = (0, s.jsxs)(s.Fragment, { children: [d, u] })), (m[23] = d), (m[24] = u), (m[25] = p))
          : (p = m[25]),
        p
      )
    }
    function to(e) {
      let a,
        t,
        n,
        r = (0, i.c)(11),
        { group: o, label: c } = e,
        d = (0, l.Ul)(ti.a),
        u = null
      if ((d?.data != null && (u = null != d.data.chatGptDesktopAuthOrigin), null == u)) {
        let e
        return (
          r[0] !== c
            ? ((e = (0, s.jsx)(I.$, { color: "outline", disabled: !0, size: "beaconAction", children: c })),
              (r[0] = c),
              (r[1] = e))
            : (e = r[1]),
          e
        )
      }
      let p = `/workspace/${encodeURIComponent(o.workspace_id)}/groups/${encodeURIComponent(o.group_id)}?surface=members-groups-roles&redirectfrom=chatgpt`,
        m = u ? "https://admin.api.openai.org" : "https://admin.openai.com"
      r[2] !== p || r[3] !== m ? ((a = new URL(p, m)), (r[2] = p), (r[3] = m), (r[4] = a)) : (a = r[4])
      let f = a
      return (
        r[5] !== f.href
          ? ((t = (e) => (0, s.jsx)(eT.G, { ...e, href: f.href, appearance: "button", initiator: "external_link" })),
            (r[5] = f.href),
            (r[6] = t))
          : (t = r[6]),
        r[7] !== c || r[8] !== t || r[9] !== f.href
          ? ((n = (0, s.jsx)(I.z, {
              color: "outline",
              size: "beaconAction",
              href: f.href,
              renderLink: t,
              children: c,
            })),
            (r[7] = c),
            (r[8] = t),
            (r[9] = f.href),
            (r[10] = n))
          : (n = r[10]),
        n
      )
    }
    function tc(e) {
      let a,
        t,
        l = (0, i.c)(38),
        {
          activationOpen: r,
          application: o,
          onActivationOpenChange: c,
          onCancel: d,
          onOpenWorkspace: u,
          onAcceptTerms: p,
          onCreateWorkspace: m,
          postConsentWorkspaceOptions: f,
          onCancelCheckout: h,
          checkoutFailed: x,
          checkoutPending: _,
          onSaveRetentionRequest: g,
        } = e,
        b = o.workspace_group?.completed ? o.workspace_group : null,
        A = b?.workspace_id ?? o.created_workspace_id,
        y =
          (!0 === o.can_start_activation || !0 === o.can_select_existing_workspace) &&
          "approved" === o.state &&
          null == A,
        [j, v] = (0, n.useState)(y),
        [w, k] = (0, n.useState)(!1),
        [P, E] = (0, n.useState)(!1),
        M = (0, n.useRef)(null)
      l[0] !== c
        ? ((a = function (e) {
            ;(null != c ? c(e) : v(e),
              M.current?.closest("main")?.parentElement?.scrollTo({ top: 0, behavior: "instant" }),
              M.current?.focus({ preventScroll: !0 }))
          }),
          (l[0] = c),
          (l[1] = a))
        : (a = l[1])
      let R = a
      if (w && null != A) {
        let e
        return (
          l[2] !== A
            ? ((e = (0, s.jsx)(N.X$, {
                accountId: A,
                destination: "/?surface=work&model_specialty=bio",
                unavailablePath: "/",
              })),
              (l[2] = A),
              (l[3] = e))
            : (e = l[3]),
          e
        )
      }
      if ("approved" === o.state && null != A) {
        let e, a
        return (
          l[4] !== u
            ? ((e = () => {
                ;(k(!0), u?.())
              }),
              (l[4] = u),
              (l[5] = e))
            : (e = l[5]),
          l[6] !== o || l[7] !== e || l[8] !== b
            ? ((a = (0, s.jsx)(tn, { application: o, workspaceGroup: b, onOpenWorkspace: e })),
              (l[6] = o),
              (l[7] = e),
              (l[8] = b),
              (l[9] = a))
            : (a = l[9]),
          a
        )
      }
      if (eH(o, null != f)) {
        let e, a, t
        return (
          l[10] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = () => E(!1)), (a = () => E(!0)), (l[10] = e), (l[11] = a))
            : ((e = l[10]), (a = l[11])),
          l[12] !== o || l[13] !== x || l[14] !== _ || l[15] !== m || l[16] !== P
            ? ((t = (0, s.jsx)(td, {
                viewApplication: P,
                onReturnToSetup: e,
                onBackToApplication: a,
                application: o,
                checkoutFailed: x,
                checkoutPending: _,
                onCreateWorkspace: m,
              })),
              (l[12] = o),
              (l[13] = x),
              (l[14] = _),
              (l[15] = m),
              (l[16] = P),
              (l[17] = t))
            : (t = l[17]),
          t
        )
      }
      if (
        "approved" === o.state &&
        null != f &&
        !0 !== o.can_start_checkout &&
        !0 !== o.can_select_existing_workspace
      ) {
        let e, a, t, i
        return (
          l[18] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)("p", {
                role: "alert",
                children: (0, s.jsx)(T.A, {
                  id: "rosalind.labWorkspace.setupUnavailable",
                  defaultMessage: "Workspace setup is unavailable. Refresh your workspace options to try again.",
                }),
              })),
              (l[18] = e))
            : (e = l[18]),
          l[19] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, s.jsx)(T.A, {
                id: "rosalind.labWorkspace.refreshOptions",
                defaultMessage: "Refresh workspace options",
              })),
              (l[19] = a))
            : (a = l[19]),
          l[20] !== f.refresh || l[21] !== f.refreshing
            ? ((t = (0, s.jsx)(I.$, {
                color: "outline",
                size: "beaconAction",
                type: "button",
                disabled: f.refreshing,
                onClick: f.refresh,
                children: a,
              })),
              (l[20] = f.refresh),
              (l[21] = f.refreshing),
              (l[22] = t))
            : (t = l[22]),
          l[23] !== o || l[24] !== t
            ? ((i = (0, s.jsx)(eL, { application: o, statusContent: e, actions: t })),
              (l[23] = o),
              (l[24] = t),
              (l[25] = i))
            : (i = l[25]),
          i
        )
      }
      return (
        l[26] !== r ||
        l[27] !== o ||
        l[28] !== y ||
        l[29] !== x ||
        l[30] !== _ ||
        l[31] !== p ||
        l[32] !== d ||
        l[33] !== h ||
        l[34] !== g ||
        l[35] !== j ||
        l[36] !== R
          ? ((t = (0, s.jsx)("div", {
              ref: M,
              className: "outline-none",
              tabIndex: -1,
              children:
                y && (r ?? j)
                  ? (0, s.jsx)(e7, {
                      application: o,
                      checkoutFailed: x,
                      checkoutPending: _,
                      onBack: () => {
                        ;(h?.(), R(!1))
                      },
                      onAcceptTerms: p,
                      onSaveRetentionRequest: g,
                    })
                  : (0, s.jsx)(eL, {
                      application: o,
                      onCancel: d,
                      statusContent:
                        "approved" === o.state || "denied" === o.state
                          ? (0, s.jsxs)("div", {
                              className: "flex flex-col gap-2",
                              role: "status",
                              children: [
                                (0, s.jsx)(eU.VO, {
                                  children: (0, s.jsx)(T.A, {
                                    id: "rosalind.labApplication.decision.heading",
                                    defaultMessage:
                                      "{state, select, approved {Your application has been approved} denied {Application not approved} other {}}",
                                    values: { state: o.state },
                                  }),
                                }),
                                (0, s.jsx)("p", {
                                  className: "leading-relaxed text-secondary",
                                  children: (0, s.jsx)(T.A, {
                                    id: "rosalind.labApplication.decision.description",
                                    defaultMessage:
                                      "{state, select, approved {Your lab\u2019s application has been approved. Expanded access is not available until activation is complete.} denied {Your lab\u2019s application was not approved. Expanded access has not been granted.} other {}}",
                                    values: { state: o.state },
                                  }),
                                }),
                              ],
                            })
                          : void 0,
                      actions:
                        y &&
                        (0, s.jsx)("div", {
                          className: "mt-1 flex justify-end gap-3 border-t border-default pt-5",
                          children: (0, s.jsxs)(I.$, {
                            className: "w-full sm:w-auto",
                            color: "primary",
                            onClick: () => R(!0),
                            size: "beaconAction",
                            type: "button",
                            children: [
                              (0, s.jsx)(T.A, {
                                id: "rosalind.labActivation.continue",
                                defaultMessage: "Continue to activation",
                              }),
                              (0, s.jsx)(C.I, { className: "shrink-0", asset: S, focusable: "false" }),
                            ],
                          }),
                        }),
                    }),
            })),
            (l[26] = r),
            (l[27] = o),
            (l[28] = y),
            (l[29] = x),
            (l[30] = _),
            (l[31] = p),
            (l[32] = d),
            (l[33] = h),
            (l[34] = g),
            (l[35] = j),
            (l[36] = R),
            (l[37] = t))
          : (t = l[37]),
        t
      )
    }
    function td(e) {
      let a,
        t = (0, i.c)(13),
        {
          application: l,
          checkoutFailed: r,
          checkoutPending: o,
          onCreateWorkspace: c,
          onBackToApplication: d,
          viewApplication: u,
          onReturnToSetup: p,
        } = e,
        [m, f] = (0, n.useState)(!1)
      if (u) {
        let e, a, i
        return (
          t[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(T.A, {
                id: "rosalind.labWorkspace.returnToSetup",
                defaultMessage: "Return to workspace setup",
              })),
              (t[0] = e))
            : (e = t[0]),
          t[1] !== p
            ? ((a = (0, s.jsx)(I.$, { color: "primary", size: "beaconAction", onClick: p, children: e })),
              (t[1] = p),
              (t[2] = a))
            : (a = t[2]),
          t[3] !== l || t[4] !== a
            ? ((i = (0, s.jsx)(eL, { application: l, detailsOpen: !0, actions: a })),
              (t[3] = l),
              (t[4] = a),
              (t[5] = i))
            : (i = t[5]),
          i
        )
      }
      return (
        t[6] !== l || t[7] !== r || t[8] !== o || t[9] !== m || t[10] !== d || t[11] !== c
          ? ((a = (0, s.jsx)("section", {
              className: "rounded-2xl border border-default bg-surface px-5 py-8 text-default sm:px-8 md:py-12",
              children:
                null == l.selected_existing_workspace_id || m
                  ? (0, s.jsx)(
                      aZ,
                      {
                        application: l,
                        checkoutFailed: r,
                        checkoutPending: o,
                        onCreateWorkspace: c,
                        onBackToApplication: d,
                        onChoosingWorkspaceChange: f,
                      },
                      !0 === l.can_select_existing_workspace ? "existing" : "new",
                    )
                  : (0, s.jsx)(a2, { application: l, onBackToApplication: d, onChangeWorkspace: () => f(!0) }),
            })),
            (t[6] = l),
            (t[7] = r),
            (t[8] = o),
            (t[9] = m),
            (t[10] = d),
            (t[11] = c),
            (t[12] = a))
          : (a = t[12]),
        a
      )
    }
    function tu(e) {
      let a,
        t,
        s = (0, i.c)(8),
        { status: r, canStartApplication: o, retryCount: c, isDebugging: d, isVisible: u } = e,
        p = (0, l.Ul)(b.YV),
        m = (0, n.useRef)(null)
      return (
        s[0] !== o || s[1] !== d || s[2] !== u || s[3] !== p || s[4] !== c || s[5] !== r
          ? ((a = () => {
              let e
              !d &&
                u &&
                "loading" !== r &&
                p !== b.Cg &&
                m.current !== c &&
                ((m.current = c),
                (e =
                  "continue" === r
                    ? "CHATGPT_WEB_ROSALIND_APPLICATION_ENTRY_STATE_RESUME_AVAILABLE"
                    : "error" === r
                      ? "CHATGPT_WEB_ROSALIND_APPLICATION_ENTRY_STATE_LOAD_FAILED"
                      : o
                        ? "CHATGPT_WEB_ROSALIND_APPLICATION_ENTRY_STATE_START_AVAILABLE"
                        : "CHATGPT_WEB_ROSALIND_APPLICATION_ENTRY_STATE_ELIGIBILITY_BLOCKED"),
                p.logProductEvent(f.S7, { flow: "CHATGPT_WEB_ROSALIND_APPLICATION_FLOW_LAB", state: e }))
            }),
            (t = [o, d, u, p, c, r]),
            (s[0] = o),
            (s[1] = d),
            (s[2] = u),
            (s[3] = p),
            (s[4] = c),
            (s[5] = r),
            (s[6] = a),
            (s[7] = t))
          : ((a = s[6]), (t = s[7])),
        (0, n.useEffect)(a, t),
        null
      )
    }
    let tp = {
        continue: "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_ADVANCE",
        back: "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_BACK",
        edit: "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_EDIT",
        stepSelected: "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_SELECT_STEP",
      },
      tm = {
        entry: "CHATGPT_WEB_ROSALIND_APPLICATION_STEP_ENTRY",
        lab: "CHATGPT_WEB_ROSALIND_APPLICATION_STEP_LAB",
        research: "CHATGPT_WEB_ROSALIND_APPLICATION_STEP_RESEARCH",
        members: "CHATGPT_WEB_ROSALIND_APPLICATION_STEP_MEMBERS",
        locations: "CHATGPT_WEB_ROSALIND_APPLICATION_STEP_LOCATIONS_AND_SAFEGUARDS",
        review: "CHATGPT_WEB_ROSALIND_APPLICATION_STEP_REVIEW",
      }
    function tf(e) {
      let a,
        t,
        s = (0, i.c)(4),
        { isDebugging: r } = e,
        o = (0, l.Ul)(b.YV),
        c = (0, n.useRef)(!1)
      return (
        s[0] !== r || s[1] !== o
          ? ((a = () => {
              r ||
                o === b.Cg ||
                c.current ||
                ((c.current = !0),
                o.logProductEvent(f.Si, {
                  flow: "CHATGPT_WEB_ROSALIND_APPLICATION_FLOW_LAB",
                  view: "CHATGPT_WEB_ROSALIND_APPLICATION_STATUS_VIEW_APPLICATION",
                }))
            }),
            (t = [r, o]),
            (s[0] = r),
            (s[1] = o),
            (s[2] = a),
            (s[3] = t))
          : ((a = s[2]), (t = s[3])),
        (0, n.useEffect)(a, t),
        null
      )
    }
    function th(e) {
      let a,
        t,
        s = (0, i.c)(5),
        { step: r, isDebugging: o } = e,
        c = void 0 !== o && o,
        d = (0, l.Ul)(b.YV),
        u = (0, n.useRef)(null)
      return (
        s[0] !== c || s[1] !== d || s[2] !== r
          ? ((a = () => {
              c ||
                d === b.Cg ||
                u.current === r ||
                ((u.current = r),
                d.logProductEvent(f.Oe, { flow: "CHATGPT_WEB_ROSALIND_APPLICATION_FLOW_LAB", step: tm[r] }))
            }),
            (t = [c, d, r]),
            (s[0] = c),
            (s[1] = d),
            (s[2] = r),
            (s[3] = a),
            (s[4] = t))
          : ((a = s[3]), (t = s[4])),
        (0, n.useEffect)(a, t),
        null
      )
    }
    var tx = t("ho10")
    let t_ = {
      lab: (0, s.jsx)(T.A, { id: "rosalind.labApplication.step.lab", defaultMessage: "Lab" }),
      research: (0, s.jsx)(T.A, { id: "rosalind.labApplication.step.research", defaultMessage: "Research" }),
      members: (0, s.jsx)(T.A, { id: "rosalind.labApplication.step.members", defaultMessage: "Members" }),
      locations: (0, s.jsx)(T.A, {
        id: "rosalind.labApplication.step.locations",
        defaultMessage: "Locations and safeguards",
      }),
      review: (0, s.jsx)(T.A, { id: "rosalind.labApplication.step.review", defaultMessage: "Review" }),
    }
    var tg = t("ArVo"),
      tb = t("ujF8"),
      tA = t("qvry"),
      ty = t("Y5dp")
    function tj(e) {
      let a,
        t,
        n,
        r,
        o,
        c,
        d,
        u,
        p,
        m = (0, i.c)(25),
        { onBack: f, onContinue: h, continueInvalid: x, continueLabel: _, pending: g, showSaveError: b } = e,
        A = void 0 === b || b,
        { isPending: y, isError: j } = (0, l.Ul)(aP),
        v = y || (void 0 !== g && g)
      ;(m[0] !== j || m[1] !== A
        ? ((a =
            A &&
            j &&
            (0, s.jsx)("p", {
              className: "text-sm text-danger select-text",
              role: "alert",
              children: (0, s.jsx)(T.A, {
                id: "rosalind.application.saveDraftFailed",
                defaultMessage: "We couldn\u2019t save your application. Please try again.",
              }),
            })),
          (m[0] = j),
          (m[1] = A),
          (m[2] = a))
        : (a = m[2]),
        m[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(C.I, { className: "shrink-0", asset: ty.x, focusable: "false" })),
            (n = (0, s.jsx)(T.A, { id: "rosalind.application.back", defaultMessage: "Back" })),
            (m[3] = t),
            (m[4] = n))
          : ((t = m[3]), (n = m[4])),
        m[5] !== v || m[6] !== f
          ? ((r = (0, s.jsxs)(I.$, {
              className: "flex-1 sm:flex-none",
              color: "outline",
              disabled: v,
              onClick: f,
              size: "dialogAction",
              type: "button",
              children: [t, n],
            })),
            (m[5] = v),
            (m[6] = f),
            (m[7] = r))
          : (r = m[7]))
      let w = (void 0 !== x && x) || v || null == h,
        N = null == h
      return (
        m[8] !== _
          ? ((o = _ ?? (0, s.jsx)(T.A, { id: "rosalind.application.continue", defaultMessage: "Continue" })),
            (m[8] = _),
            (m[9] = o))
          : (o = m[9]),
        m[10] !== v
          ? ((c = !v && (0, s.jsx)(C.I, { className: "shrink-0", asset: S, focusable: "false" })),
            (m[10] = v),
            (m[11] = c))
          : (c = m[11]),
        m[12] !== v || m[13] !== h || m[14] !== o || m[15] !== c || m[16] !== w || m[17] !== N
          ? ((d = (0, s.jsxs)(I.$, {
              className: "flex-1 sm:flex-none",
              color: "primary",
              "aria-busy": v,
              "aria-disabled": w,
              disabled: N,
              loading: v,
              onClick: h,
              size: "dialogAction",
              type: "button",
              children: [o, c],
            })),
            (m[12] = v),
            (m[13] = h),
            (m[14] = o),
            (m[15] = c),
            (m[16] = w),
            (m[17] = N),
            (m[18] = d))
          : (d = m[18]),
        m[19] !== d || m[20] !== r
          ? ((u = (0, s.jsxs)("div", {
              className: "mt-1 flex items-center justify-between gap-3 border-t border-default pt-5",
              "data-application-navigation": !0,
              children: [r, d],
            })),
            (m[19] = d),
            (m[20] = r),
            (m[21] = u))
          : (u = m[21]),
        m[22] !== u || m[23] !== a
          ? ((p = (0, s.jsxs)(s.Fragment, { children: [a, u] })), (m[22] = u), (m[23] = a), (m[24] = p))
          : (p = m[24]),
        p
      )
    }
    var tv = t("eShZ"),
      tw = t("l1C2")
    function tS(e) {
      let a,
        r,
        c,
        d,
        u,
        p,
        m,
        f,
        x,
        _,
        g,
        b,
        A,
        y,
        j,
        v,
        w,
        S = (0, i.c)(58),
        { disabled: N, isDebugging: C } = e,
        k = (0, l.gh)($),
        P = (0, h.A)(),
        E = (0, n.useId)(),
        { accountId: M } = (0, o.As)(),
        R = (0, l.Ul)(F),
        O = R?.persona_status,
        L = (0, l.Ul)(a_),
        D = "lab" === (0, l.Ul)(z) && !L,
        [U, B] = (0, n.useState)("idle"),
        G = (0, n.useRef)(null),
        H = "loading" === U || "open" === U || "refreshing" === U,
        q = "error" === U || "refresh-error" === U || "unavailable" === U || "conflict" === U
      ;(S[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = () => () => G.current?.()), (r = []), (S[0] = a), (S[1] = r))
        : ((a = S[0]), (r = S[1])),
        (0, n.useEffect)(a, r),
        S[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = function (e) {
              ;((G.current = null), B(e))
            }),
            (S[2] = c))
          : (c = S[2]))
      let Y = c
      S[3] !== M || S[4] !== C || S[5] !== k
        ? ((d = function () {
            let e = k.get(F)
            if (null != G.current || C || null == M || e?.state !== "draft") return
            let a = new AbortController()
            ;((G.current = () => a.abort()),
              B("refreshing"),
              k.query
                .cancel(aN)
                .then(() => aW(k, M, a.signal))
                .then((t) => {
                  a.signal.aborted || k.get(F)?.id !== e.id || Y(t ? "idle" : "refresh-error")
                })
                .catch(() => {
                  a.signal.aborted || k.get(F)?.id !== e.id || Y("refresh-error")
                }))
          }),
          (S[3] = M),
          (S[4] = C),
          (S[5] = k),
          (S[6] = d))
        : (d = S[6])
      let V = d
      S[7] !== M || S[8] !== C || S[9] !== V || S[10] !== k
        ? ((u = function () {
            let e = k.get(F)
            null != G.current ||
              k.get(a_) ||
              C ||
              null == M ||
              e?.state !== "draft" ||
              k.get(aP).isPending ||
              k.get(aD).isPending ||
              (B("loading"),
              (G.current = (function ({ scope: e, accountId: a, onReady: s, onComplete: i, onCancel: l, onError: n }) {
                let r = new AbortController(),
                  o = !1,
                  c = null,
                  d = () => {
                    ;((o = !0), clearTimeout(p), r.abort())
                    let e = c
                    ;((c = null), e?.destroy())
                  },
                  u = (e) => {
                    o || (d(), n(e))
                  },
                  p = setTimeout(() => u(Error("Persona verification could not start in time")), 6e4)
                return (
                  Promise.all([
                    t.e(891564).then(() => t.t("Iv8T", 23)),
                    (async function (e, a, t) {
                      ;(await e.query.cancel(aN), t.throwIfAborted())
                      let s = e.get(F)
                      if (s?.state !== "draft") throw Error("No lab application draft to verify")
                      let i = () => aU(e, s, a, t)
                      if ((i(), null == s.answers.lab_lead_email)) throw Error("The applicant email is unavailable")
                      let l = await af.Request.safePost("/rosalind/applications/drafts/{draft_id}/persona", {
                        parameters: { path: { draft_id: s.id } },
                        additionalHeaders: { [ap.zBc]: a },
                        expectedIdentity: { accountId: a, userId: s.user_id },
                        expectedErrorStatuses: [401, 403, 404, 409, 503],
                        assertRequestCurrent: i,
                        signal: t,
                        retry: !1,
                      })
                      return (i(), l)
                    })(e, a, r.signal),
                  ])
                    .then(([{ default: e }, a]) => {
                      if (o) return
                      let t = new e.Client({
                        inquiryId: a.inquiry_id,
                        environmentId: a.environment_id,
                        sessionToken: a.session_token,
                        onReady: () => {
                          o || (clearTimeout(p), c?.open(), s())
                        },
                        onComplete: () => {
                          o || (d(), i())
                        },
                        onCancel: () => {
                          o || (d(), l())
                        },
                        onError: () => u(Error("Persona verification failed")),
                      })
                      o ? t.destroy() : (c = t)
                    })
                    .catch((e) => {
                      u(e instanceof Error ? e : Error("Could not start Persona verification"))
                    }),
                  d
                )
              })({
                scope: k,
                accountId: M,
                onReady: () => B("open"),
                onComplete: () => {
                  k.get(F)?.id === e.id && ((G.current = null), V())
                },
                onCancel: () => Y("canceled"),
                onError: (e) => {
                  e instanceof tv.FetchError && 404 === e.status
                    ? Y("unavailable")
                    : e instanceof tv.FetchError && 409 === e.status
                      ? Y("conflict")
                      : Y("error")
                },
              })))
          }),
          (S[7] = M),
          (S[8] = C),
          (S[9] = V),
          (S[10] = k),
          (S[11] = u))
        : (u = S[11])
      let K = u
      if ("bypassed" === O) {
        let e
        ;(S[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(T.A, {
              id: "rosalind.labDetails.verificationBypassed",
              defaultMessage: "Test bypass enabled",
            })),
            (S[12] = e))
          : (e = S[12]),
          (p = e))
      } else if (L) {
        let e
        ;(S[13] !== O ? ((e = (0, s.jsx)(W, { status: O })), (S[13] = O), (S[14] = e)) : (e = S[14]), (p = e))
      } else if (H) {
        let e
        ;(S[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(T.A, {
              id: "rosalind.labDetails.verificationInProgress",
              defaultMessage: "Verification in progress\u2026",
            })),
            (S[15] = e))
          : (e = S[15]),
          (p = e))
      } else if (q || "canceled" === U || "failed" === O || "expired" === O) {
        let e
        ;(S[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(T.A, {
              id: "rosalind.labDetails.retryVerification",
              defaultMessage: "Try verification again",
            })),
            (S[16] = e))
          : (e = S[16]),
          (p = e))
      } else if ("created" === O || "pending" === O) {
        let e
        ;(S[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(T.A, {
              id: "rosalind.labDetails.continueVerification",
              defaultMessage: "Continue verification",
            })),
            (S[17] = e))
          : (e = S[17]),
          (p = e))
      } else {
        let e
        ;(S[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(T.A, {
              id: "rosalind.labDetails.startVerification",
              defaultMessage: "Start verification",
            })),
            (S[18] = e))
          : (e = S[18]),
          (p = e))
      }
      let X = null
      if ("bypassed" === O) {
        let e
        ;(S[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("div", {
              role: "status",
              children: (0, s.jsx)(eU.Rr, {
                children: (0, s.jsx)(T.A, {
                  id: "rosalind.labDetails.verificationBypassedDescription",
                  defaultMessage:
                    "Persona verification is bypassed for this test application. Remove the user from the test gate after testing.",
                }),
              }),
            })),
            (S[19] = e))
          : (e = S[19]),
          (X = e))
      } else if (L) {
        let e
        ;(S[20] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("div", {
              role: "status",
              children: (0, s.jsx)(eU.Rr, {
                children: (0, s.jsx)(T.A, {
                  id: "rosalind.labDetails.verificationSubmittedDescription",
                  defaultMessage:
                    "Your information was submitted to Persona. This does not mean your application has been approved.",
                }),
              }),
            })),
            (S[20] = e))
          : (e = S[20]),
          (X = e))
      }
      ;(S[21] === Symbol.for("react.memo_cache_sentinel")
        ? ((m = (0, s.jsx)(eU.I3, {
            emphasis: !0,
            children: (0, s.jsx)(T.A, {
              id: "rosalind.labDetails.verificationHeading",
              defaultMessage: "Verify your identity with Persona",
            }),
          })),
          (S[21] = m))
        : (m = S[21]),
        S[22] !== P
          ? ((f = P.formatMessage({ id: "rosalind.labDetails.personaLabel", defaultMessage: "Persona" })),
            (S[22] = P),
            (S[23] = f))
          : (f = S[23]),
        S[24] !== f
          ? ((x = (0, s.jsx)(tw.A, {
              className: "h-auto w-28 shrink-0 text-default select-none",
              role: "img",
              "aria-label": f,
            })),
            (S[24] = f),
            (S[25] = x))
          : (x = S[25]))
      let Z = D ? E : void 0,
        J = N || H || L || C || null == M || R?.state !== "draft",
        Q = "loading" === U || "refreshing" === U,
        ee = "refresh-error" === U ? V : K
      return (
        S[26] !== p || S[27] !== D || S[28] !== H || S[29] !== J || S[30] !== Q || S[31] !== ee || S[32] !== Z
          ? ((_ = (0, s.jsx)(I.$, {
              color: "primary",
              "aria-busy": H,
              "aria-describedby": Z,
              "aria-invalid": D,
              disabled: J,
              loading: Q,
              onClick: ee,
              size: "dialogAction",
              type: "button",
              children: p,
            })),
            (S[26] = p),
            (S[27] = D),
            (S[28] = H),
            (S[29] = J),
            (S[30] = Q),
            (S[31] = ee),
            (S[32] = Z),
            (S[33] = _))
          : (_ = S[33]),
        S[34] !== U
          ? ((g =
              ("loading" === U || "open" === U) &&
              (0, s.jsx)(I.$, {
                color: "outline",
                onClick: () => {
                  ;(G.current?.(), Y("canceled"))
                },
                size: "dialogAction",
                type: "button",
                children: (0, s.jsx)(T.A, {
                  id: "rosalind.labDetails.cancelVerification",
                  defaultMessage: "Cancel verification",
                }),
              })),
            (S[34] = U),
            (S[35] = g))
          : (g = S[35]),
        S[36] !== _ || S[37] !== g
          ? ((b = (0, s.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [_, g] })),
            (S[36] = _),
            (S[37] = g),
            (S[38] = b))
          : (b = S[38]),
        S[39] !== b || S[40] !== x
          ? ((A = (0, s.jsxs)("div", {
              className: "flex flex-wrap items-center justify-between gap-4 rounded-xl border border-default p-6",
              children: [x, b],
            })),
            (S[39] = b),
            (S[40] = x),
            (S[41] = A))
          : (A = S[41]),
        S[42] !== E || S[43] !== D
          ? ((y =
              D &&
              (0, s.jsx)("p", {
                id: E,
                className: "text-xs text-danger select-text",
                role: "alert",
                children: (0, s.jsx)(T.A, {
                  id: "rosalind.labDetails.verificationRequired",
                  defaultMessage: "Submit your information to Persona before continuing",
                }),
              })),
            (S[42] = E),
            (S[43] = D),
            (S[44] = y))
          : (y = S[44]),
        S[45] !== U || S[46] !== L
          ? ((j =
              "canceled" === U &&
              !L &&
              (0, s.jsx)("div", {
                role: "status",
                children: (0, s.jsx)(eU.Rr, {
                  children: (0, s.jsx)(T.A, {
                    id: "rosalind.labDetails.verificationCanceled",
                    defaultMessage: "Verification was closed. You can try again when you\u2019re ready.",
                  }),
                }),
              })),
            (S[45] = U),
            (S[46] = L),
            (S[47] = j))
          : (j = S[47]),
        S[48] !== q || S[49] !== U || S[50] !== L
          ? ((v =
              q &&
              !L &&
              (0, s.jsxs)("p", {
                className: "text-sm text-danger select-text",
                role: "alert",
                children: [
                  "unavailable" === U &&
                    (0, s.jsx)(T.A, {
                      id: "rosalind.labDetails.verificationUnavailable",
                      defaultMessage: "Verification is unavailable for this application. Please reload and try again.",
                    }),
                  "conflict" === U &&
                    (0, s.jsx)(T.A, {
                      id: "rosalind.labDetails.verificationConflict",
                      defaultMessage:
                        "This application can\u2019t start verification in its current state. Please reload before trying again.",
                    }),
                  ("error" === U || "refresh-error" === U) &&
                    (0, s.jsx)(T.A, {
                      id: "rosalind.labDetails.verificationFailed",
                      defaultMessage: "We couldn\u2019t start or finish verification. Please try again.",
                    }),
                ],
              })),
            (S[48] = q),
            (S[49] = U),
            (S[50] = L),
            (S[51] = v))
          : (v = S[51]),
        S[52] !== X || S[53] !== A || S[54] !== y || S[55] !== j || S[56] !== v
          ? ((w = (0, s.jsxs)("section", { className: "flex flex-col gap-4", children: [m, A, y, X, j, v] })),
            (S[52] = X),
            (S[53] = A),
            (S[54] = y),
            (S[55] = j),
            (S[56] = v),
            (S[57] = w))
          : (w = S[57]),
        w
      )
    }
    function tT(e) {
      let a,
        t,
        r,
        c,
        d,
        u,
        p,
        m,
        f,
        x,
        _,
        g,
        b,
        A,
        y,
        j,
        v,
        w,
        S,
        N,
        I,
        C,
        k,
        P,
        E,
        M,
        R,
        O,
        D,
        W,
        U,
        B,
        G,
        V,
        K,
        X,
        Z,
        J,
        Q,
        ee,
        ea,
        et,
        es = (0, i.c)(124),
        { active: ei, disabled: el, isDebugging: en, onBack: er, onContinue: eo } = e,
        ec = (0, l.gh)($),
        ed = (0, h.A)(),
        eu = (0, n.useId)(),
        ep = (0, l.Ul)(H),
        em = (0, l.Ul)(q),
        ef = (0, l.Ul)(Y),
        eh = (0, l.Ul)(F),
        ex = eh?.answers.lab_lead_name,
        e_ = eh?.answers.lab_lead_email,
        eg = (0, l.Ul)(ag)
      ;(0, l.Ul)(a_)
      let eb = "lab" === (0, l.Ul)(z)
      es[0] !== ep ? ((a = ep.trim()), (es[0] = ep), (es[1] = a)) : (a = es[1])
      let eA = "" === a
      es[2] !== ep || es[3] !== eA || es[4] !== eb
        ? ((t = eb && (eA || ep.trim().length > 200)), (es[2] = ep), (es[3] = eA), (es[4] = eb), (es[5] = t))
        : (t = es[5])
      let ey = t
      es[6] !== em || es[7] !== eb ? ((r = eb && null == av(em)), (es[6] = em), (es[7] = eb), (es[8] = r)) : (r = es[8])
      let ej = r
      es[9] !== ef || es[10] !== eb
        ? ((c = eb && "" === ef.trim()), (es[9] = ef), (es[10] = eb), (es[11] = c))
        : (c = es[11])
      let ev = c,
        { accountId: ew, userId: eS, email: eT } = (0, o.As)()
      es[12] !== ew || es[13] !== eS
        ? ((d = { accountId: ew, userId: eS }), (es[12] = ew), (es[13] = eS), (es[14] = d))
        : (d = es[14])
      let { data: eN } = (0, l._U)(L.km, d)
      es[15] === Symbol.for("react.memo_cache_sentinel")
        ? ((u = (0, s.jsx)(eU.VO, {
            children: (0, s.jsx)(T.A, { id: "rosalind.labDetails.heading", defaultMessage: "Your lab" }),
          })),
          (es[15] = u))
        : (u = es[15])
      let eI = `${eu}-name`
      es[16] === Symbol.for("react.memo_cache_sentinel")
        ? ((p = (0, s.jsx)(T.A, { id: "rosalind.labDetails.name", defaultMessage: "Lab name" })), (es[16] = p))
        : (p = es[16])
      let eC = `${eu}-name`,
        ek = ey ? `${eu}-name-error` : void 0
      ;(es[17] !== ec ? ((m = (e) => ec.set(H, e.currentTarget.value)), (es[17] = ec), (es[18] = m)) : (m = es[18]),
        es[19] !== ep || es[20] !== ey || es[21] !== ek || es[22] !== m || es[23] !== eC
          ? ((f = (0, s.jsx)(tg.p, {
              id: eC,
              "aria-describedby": ek,
              "aria-invalid": ey,
              gutterSize: "md",
              invalid: ey,
              name: "labName",
              required: !0,
              onChange: m,
              size: "2xl",
              value: ep,
              variant: "outline",
            })),
            (es[19] = ep),
            (es[20] = ey),
            (es[21] = ek),
            (es[22] = m),
            (es[23] = eC),
            (es[24] = f))
          : (f = es[24]),
        es[25] !== eu || es[26] !== ey || es[27] !== eA
          ? ((x =
              ey &&
              (0, s.jsx)("p", {
                id: `${eu}-name-error`,
                className: "text-xs text-danger select-text",
                role: "alert",
                children: eA
                  ? (0, s.jsx)(T.A, {
                      id: "rosalind.labDetails.nameRequired",
                      defaultMessage: "Enter your lab\u2019s name.",
                    })
                  : (0, s.jsx)(T.A, {
                      id: "rosalind.labDetails.nameTooLong",
                      defaultMessage: "Use 200 characters or fewer for the lab name.",
                    }),
              })),
            (es[25] = eu),
            (es[26] = ey),
            (es[27] = eA),
            (es[28] = x))
          : (x = es[28]),
        es[29] !== f || es[30] !== x || es[31] !== eI
          ? ((_ = (0, s.jsxs)(tA.t, { htmlFor: eI, title: p, children: [f, x] })),
            (es[29] = f),
            (es[30] = x),
            (es[31] = eI),
            (es[32] = _))
          : (_ = es[32]))
      let eP = `${eu}-website`
      es[33] === Symbol.for("react.memo_cache_sentinel")
        ? ((g = (0, s.jsx)(T.A, {
            id: "rosalind.labDetails.website",
            defaultMessage: "Lab website or university research page",
          })),
          (b = (0, s.jsx)(T.A, {
            id: "rosalind.labDetails.websiteHelp",
            defaultMessage:
              "Use an official page showing your lab, its lead, and research. We\u2019ll periodically check this page against your application\u2019s research and member details.",
          })),
          (es[33] = g),
          (es[34] = b))
        : ((g = es[33]), (b = es[34]))
      let eE = `${eu}-website-help`,
        eM = `${eu}-website`,
        eR = `${eu}-website-help${ej ? ` ${eu}-website-error` : ""}`
      ;(es[35] !== ec
        ? ((A = (e) => ec.set(q, av(e.currentTarget.value)?.href ?? e.currentTarget.value.trim())),
          (y = (e) => ec.set(q, e.currentTarget.value)),
          (es[35] = ec),
          (es[36] = A),
          (es[37] = y))
        : ((A = es[36]), (y = es[37])),
        es[38] !== ed
          ? ((j = ed.formatMessage({
              id: "rosalind.labDetails.websitePlaceholder",
              defaultMessage: "university.edu/research/your-lab",
            })),
            (es[38] = ed),
            (es[39] = j))
          : (j = es[39]),
        es[40] !== em || es[41] !== eM || es[42] !== eR || es[43] !== A || es[44] !== y || es[45] !== j || es[46] !== ej
          ? ((v = (0, s.jsx)(tg.p, {
              id: eM,
              "aria-describedby": eR,
              "aria-invalid": ej,
              gutterSize: "md",
              invalid: ej,
              name: "labWebsite",
              required: !0,
              onBlur: A,
              onChange: y,
              placeholder: j,
              size: "2xl",
              type: "url",
              value: em,
              variant: "outline",
            })),
            (es[40] = em),
            (es[41] = eM),
            (es[42] = eR),
            (es[43] = A),
            (es[44] = y),
            (es[45] = j),
            (es[46] = ej),
            (es[47] = v))
          : (v = es[47]),
        es[48] !== eu || es[49] !== ej
          ? ((w =
              ej &&
              (0, s.jsx)("p", {
                id: `${eu}-website-error`,
                className: "text-xs text-danger select-text",
                role: "alert",
                children: (0, s.jsx)(T.A, {
                  id: "rosalind.labDetails.invalidWebsite",
                  defaultMessage: "Enter a valid lab or university page address.",
                }),
              })),
            (es[48] = eu),
            (es[49] = ej),
            (es[50] = w))
          : (w = es[50]),
        es[51] !== eP || es[52] !== eE || es[53] !== v || es[54] !== w
          ? ((S = (0, s.jsxs)(tA.t, { htmlFor: eP, title: g, description: b, descriptionId: eE, children: [v, w] })),
            (es[51] = eP),
            (es[52] = eE),
            (es[53] = v),
            (es[54] = w),
            (es[55] = S))
          : (S = es[55]),
        es[56] === Symbol.for("react.memo_cache_sentinel")
          ? ((N = (0, s.jsx)(eU.I3, {
              as: "legend",
              emphasis: !0,
              children: (0, s.jsx)(T.A, { id: "rosalind.labDetails.leadHeading", defaultMessage: "Lab lead" }),
            })),
            (es[56] = N))
          : (N = es[56]))
      let eO = `${eu}-lead-name`
      es[57] === Symbol.for("react.memo_cache_sentinel")
        ? ((I = (0, s.jsx)(T.A, { id: "rosalind.labDetails.leadName", defaultMessage: "Full name" })), (es[57] = I))
        : (I = es[57])
      let eL = `${eu}-lead-name`,
        eD = `${eu}-lead-help`,
        eW = (void 0 === ex ? eN?.name : ex) ?? ""
      ;(es[58] !== eL || es[59] !== eD || es[60] !== eW
        ? ((C = (0, s.jsx)(tg.p, {
            id: eL,
            "aria-describedby": eD,
            readOnly: !0,
            gutterSize: "md",
            size: "2xl",
            value: eW,
            variant: "soft",
          })),
          (es[58] = eL),
          (es[59] = eD),
          (es[60] = eW),
          (es[61] = C))
        : (C = es[61]),
        es[62] !== eO || es[63] !== C
          ? ((k = (0, s.jsx)(tA.t, { htmlFor: eO, title: I, children: C })), (es[62] = eO), (es[63] = C), (es[64] = k))
          : (k = es[64]))
      let eB = `${eu}-lead-email`
      es[65] === Symbol.for("react.memo_cache_sentinel")
        ? ((P = (0, s.jsx)(T.A, { id: "rosalind.labDetails.leadEmail", defaultMessage: "Email address" })),
          (es[65] = P))
        : (P = es[65])
      let eG = `${eu}-lead-email`,
        e$ = `${eu}-lead-help`,
        eF = (void 0 === e_ ? eT : e_) ?? ""
      ;(es[66] !== eG || es[67] !== e$ || es[68] !== eF
        ? ((E = (0, s.jsx)(tg.p, {
            id: eG,
            "aria-describedby": e$,
            readOnly: !0,
            gutterSize: "md",
            size: "2xl",
            type: "email",
            value: eF,
            variant: "soft",
          })),
          (es[66] = eG),
          (es[67] = e$),
          (es[68] = eF),
          (es[69] = E))
        : (E = es[69]),
        es[70] !== eB || es[71] !== E
          ? ((M = (0, s.jsx)(tA.t, { htmlFor: eB, title: P, children: E })), (es[70] = eB), (es[71] = E), (es[72] = M))
          : (M = es[72]),
        es[73] !== k || es[74] !== M
          ? ((R = (0, s.jsxs)("div", { className: "grid grid-cols-1 gap-4 sm:grid-cols-2", children: [k, M] })),
            (es[73] = k),
            (es[74] = M),
            (es[75] = R))
          : (R = es[75]))
      let ez = `${eu}-lead-help`
      ;(es[76] === Symbol.for("react.memo_cache_sentinel")
        ? ((O = (0, s.jsx)(T.A, {
            id: "rosalind.labDetails.leadHelp",
            defaultMessage: "If you aren\u2019t the lab lead, ask them to apply from their account",
          })),
          (es[76] = O))
        : (O = es[76]),
        es[77] !== ez ? ((D = (0, s.jsx)(eU.Rr, { id: ez, children: O })), (es[77] = ez), (es[78] = D)) : (D = es[78]),
        es[79] !== R || es[80] !== D
          ? ((W = (0, s.jsxs)("fieldset", { className: "flex min-w-0 flex-col gap-4", children: [N, R, D] })),
            (es[79] = R),
            (es[80] = D),
            (es[81] = W))
          : (W = es[81]))
      let eH = `${eu}-responsibilities`
      es[82] === Symbol.for("react.memo_cache_sentinel")
        ? ((U = (0, s.jsx)(T.A, {
            id: "rosalind.labDetails.responsibilities",
            defaultMessage: "Role and responsibilities",
          })),
          (es[82] = U))
        : (U = es[82])
      let eq = `${eu}-responsibilities`,
        eY = ev ? `${eu}-responsibilities-error` : void 0
      ;(es[83] !== ec ? ((B = (e) => ec.set(Y, e.currentTarget.value)), (es[83] = ec), (es[84] = B)) : (B = es[84]),
        es[85] !== ef || es[86] !== ev || es[87] !== eq || es[88] !== eY || es[89] !== B
          ? ((G = (0, s.jsx)(tb.T, {
              id: eq,
              "aria-describedby": eY,
              "aria-invalid": ev,
              invalid: ev,
              maxHeight: "none",
              name: "responsibilities",
              required: !0,
              onChange: B,
              resize: "vertical",
              rows: 4,
              size: "2xl",
              value: ef,
              variant: "outline",
            })),
            (es[85] = ef),
            (es[86] = ev),
            (es[87] = eq),
            (es[88] = eY),
            (es[89] = B),
            (es[90] = G))
          : (G = es[90]),
        es[91] !== eu || es[92] !== ev
          ? ((V =
              ev &&
              (0, s.jsx)("p", {
                id: `${eu}-responsibilities-error`,
                className: "text-xs text-danger select-text",
                role: "alert",
                children: (0, s.jsx)(T.A, {
                  id: "rosalind.labDetails.responsibilitiesRequired",
                  defaultMessage: "Describe the lab lead\u2019s role and responsibilities.",
                }),
              })),
            (es[91] = eu),
            (es[92] = ev),
            (es[93] = V))
          : (V = es[93]),
        es[94] !== eH || es[95] !== G || es[96] !== V
          ? ((K = (0, s.jsxs)(tA.t, { htmlFor: eH, title: U, children: [G, V] })),
            (es[94] = eH),
            (es[95] = G),
            (es[96] = V),
            (es[97] = K))
          : (K = es[97]),
        es[98] !== el || es[99] !== _ || es[100] !== S || es[101] !== W || es[102] !== K
          ? ((X = (0, s.jsxs)("fieldset", {
              className: "flex min-w-0 flex-col gap-4",
              disabled: el,
              children: [_, S, W, K],
            })),
            (es[98] = el),
            (es[99] = _),
            (es[100] = S),
            (es[101] = W),
            (es[102] = K),
            (es[103] = X))
          : (X = es[103]),
        es[104] !== ei || es[105] !== eh?.id || es[106] !== el || es[107] !== en
          ? ((Z = ei && (0, s.jsx)(tS, { disabled: el, isDebugging: en }, eh?.id)),
            (es[104] = ei),
            (es[105] = eh?.id),
            (es[106] = el),
            (es[107] = en),
            (es[108] = Z))
          : (Z = es[108]),
        es[109] !== Z ? ((J = (0, s.jsx)(s.Fragment, { children: Z })), (es[109] = Z), (es[110] = J)) : (J = es[110]),
        es[111] !== X || es[112] !== J
          ? ((Q = (0, s.jsxs)("div", { className: "flex flex-col gap-4", children: [X, J, null] })),
            (es[111] = X),
            (es[112] = J),
            (es[113] = Q))
          : (Q = es[113]))
      let eV = !eg
      return (
        es[114] !== er || es[115] !== eo || es[116] !== eV
          ? ((ee = (0, s.jsx)(tj, { continueInvalid: eV, onBack: er, onContinue: eo })),
            (es[114] = er),
            (es[115] = eo),
            (es[116] = eV),
            (es[117] = ee))
          : (ee = es[117]),
        es[118] !== el || es[119] !== ee
          ? ((ea = (0, s.jsx)("fieldset", { className: "flex min-w-0 flex-col gap-6", disabled: el, children: ee })),
            (es[118] = el),
            (es[119] = ee),
            (es[120] = ea))
          : (ea = es[120]),
        es[121] !== Q || es[122] !== ea
          ? ((et = (0, s.jsxs)(s.Fragment, { children: [u, Q, ea] })), (es[121] = Q), (es[122] = ea), (es[123] = et))
          : (et = es[123]),
        et
      )
    }
    var tN = t("psL3"),
      tI = t("rY4A")
    let tC = new Map(["US", "AU", "CA", "FR", "DE", "IN", "JP", "MX", "NL", "SG", "CH", "GB"].map((e, a) => [e, a])),
      tk = (0, l.un)($, ({ get: e }) => e(aP).isPending)
    function tP(e) {
      let a,
        t,
        r,
        o,
        c,
        d,
        u,
        p,
        m,
        f,
        x,
        _,
        g,
        b,
        A,
        y,
        j,
        v,
        w,
        S,
        N,
        C,
        k,
        P,
        E,
        M,
        R = (0, i.c)(85),
        { onBack: O, onContinue: L } = e,
        W = (0, l.gh)($),
        U = (0, h.A)(),
        B = (0, n.useId)(),
        G = (0, l.Ul)(es),
        F = (0, l.Ul)(ei),
        H = (0, l.Ul)(el),
        q = (0, l.Ul)(en),
        Y = (0, l.Ul)(er),
        V = (0, l.Ul)(ay),
        K = "locations" === (0, l.Ul)(z)
      R[0] !== Y ? ((a = Array.from(Y.trim())), (R[0] = Y), (R[1] = a)) : (a = R[1])
      let X = a.length,
        Z = K && !G,
        J = K && null == F,
        Q = K && H.length < an.XO.additionalCountries.min,
        ee = K && H.length > an.XO.additionalCountries.max,
        ea = K && X < an.XO.otherSafeguardDetails.min,
        et = K && X > an.XO.otherSafeguardDetails.max
      R[2] !== U
        ? ((t = an.PO.map((e) => ({ value: e, label: U.formatDisplayName(e, { type: "region" }) ?? e })).sort(
            (e, a) =>
              (tC.get(e.value) ?? tC.size) - (tC.get(a.value) ?? tC.size) || e.label.localeCompare(a.label, U.locale),
          )),
          (R[2] = U),
          (R[3] = t))
        : (t = R[3])
      let eo = t
      R[4] === Symbol.for("react.memo_cache_sentinel")
        ? ((r = (0, s.jsx)(eU.VO, {
            children: (0, s.jsx)(T.A, { id: "rosalind.locations.heading", defaultMessage: "Locations and safeguards" }),
          })),
          (R[4] = r))
        : (r = R[4])
      let ec = `${B}-primary-country`
      R[5] === Symbol.for("react.memo_cache_sentinel")
        ? ((o = (0, s.jsx)(T.A, {
            id: "rosalind.locations.primaryCountry",
            defaultMessage: "Primary access location",
          })),
          (c = (0, s.jsx)(T.A, {
            id: "rosalind.locations.primaryCountryHelp",
            defaultMessage: "Where will users primarily access GPT-Rosalind?",
          })),
          (R[5] = o),
          (R[6] = c))
        : ((o = R[5]), (c = R[6]))
      let ed = `${B}-primary-country-help`,
        eu = `${B}-primary-country`,
        ep = `${B}-primary-country-help${Z ? ` ${B}-primary-country-error` : ""}`
      ;(R[7] !== W
        ? ((d = (e) => {
            ;(0, l.Y)(W, () => {
              ;(W.set(es, e), W.set(el, (a) => (a.includes(e) ? a.filter((a) => a !== e) : a)))
            })
          }),
          (R[7] = W),
          (R[8] = d))
        : (d = R[8]),
        R[9] !== eo || R[10] !== G || R[11] !== Z || R[12] !== d || R[13] !== eu || R[14] !== ep
          ? ((u = (0, s.jsx)("div", {
              className: "mt-3 mb-2",
              children: (0, s.jsx)(tI.x, {
                id: eu,
                pending$: tk,
                describedBy: ep,
                invalid: Z,
                options: eo,
                value: G,
                onChange: d,
              }),
            })),
            (R[9] = eo),
            (R[10] = G),
            (R[11] = Z),
            (R[12] = d),
            (R[13] = eu),
            (R[14] = ep),
            (R[15] = u))
          : (u = R[15]),
        R[16] !== B || R[17] !== Z
          ? ((p = Z
              ? (0, s.jsx)("p", {
                  id: `${B}-primary-country-error`,
                  className: "text-xs text-danger select-text",
                  role: "alert",
                  children: (0, s.jsx)(T.A, {
                    id: "rosalind.locations.primaryCountryRequired",
                    defaultMessage: "Select a primary country or region.",
                  }),
                })
              : null),
            (R[16] = B),
            (R[17] = Z),
            (R[18] = p))
          : (p = R[18]),
        R[19] !== u || R[20] !== p || R[21] !== ec || R[22] !== ed
          ? ((m = (0, s.jsxs)(tA.t, {
              htmlFor: ec,
              title: o,
              description: c,
              descriptionId: ed,
              descriptionSize: "body",
              children: [u, p],
            })),
            (R[19] = u),
            (R[20] = p),
            (R[21] = ec),
            (R[22] = ed),
            (R[23] = m))
          : (m = R[23]))
      let em = J ? `${B}-additional-locations-error` : void 0,
        ef = `${B}-additional-locations-label`
      ;(R[24] === Symbol.for("react.memo_cache_sentinel")
        ? ((f = (0, s.jsx)(T.A, {
            id: "rosalind.locations.additionalLocations",
            defaultMessage: "Will anyone access GPT-Rosalind from other countries or regions?",
          })),
          (R[24] = f))
        : (f = R[24]),
        R[25] !== ef
          ? ((x = (0, s.jsx)(eU.I3, { as: "legend", children: (0, s.jsx)("span", { id: ef, children: f }) })),
            (R[25] = ef),
            (R[26] = x))
          : (x = R[26]))
      let eh = `${B}-additional-locations-label`
      ;(R[27] !== F || R[28] !== W
        ? ((_ = D.tp.map((e) => {
            let { id: a, label: t } = e
            return (0, s.jsx)(
              I.$,
              {
                "aria-pressed": F === a,
                color: F === a ? "tinted" : "outlineSubtle",
                onClick: () => W.set(ei, a),
                radius: "full",
                size: "cardAction",
                type: "button",
                children: t,
              },
              a,
            )
          })),
          (R[27] = F),
          (R[28] = W),
          (R[29] = _))
        : (_ = R[29]),
        R[30] !== eh || R[31] !== _
          ? ((g = (0, s.jsx)("div", {
              className: "pb-2",
              children: (0, s.jsx)(tN.e, {
                className: "flex-wrap gap-2",
                "aria-labelledby": eh,
                joined: !1,
                role: "group",
                children: _,
              }),
            })),
            (R[30] = eh),
            (R[31] = _),
            (R[32] = g))
          : (g = R[32]),
        R[33] !== J || R[34] !== B
          ? ((b = J
              ? (0, s.jsx)("p", {
                  id: `${B}-additional-locations-error`,
                  className: "text-xs text-danger select-text",
                  role: "alert",
                  children: (0, s.jsx)(T.A, {
                    id: "rosalind.locations.additionalLocationsRequired",
                    defaultMessage: "Choose Yes, No, or Not sure for additional access locations.",
                  }),
                })
              : null),
            (R[33] = J),
            (R[34] = B),
            (R[35] = b))
          : (b = R[35]),
        R[36] !== H ||
        R[37] !== Q ||
        R[38] !== F ||
        R[39] !== eo ||
        R[40] !== B ||
        R[41] !== G ||
        R[42] !== W ||
        R[43] !== ee
          ? ((A =
              "yes" === F
                ? (0, s.jsxs)(tA.t, {
                    htmlFor: `${B}-additional-countries`,
                    title: (0, s.jsx)(T.A, {
                      id: "rosalind.locations.additionalCountries",
                      defaultMessage: "Additional countries or regions",
                    }),
                    children: [
                      (0, s.jsx)(tI.x, {
                        id: `${B}-additional-countries`,
                        pending$: tk,
                        describedBy: Q || ee ? `${B}-additional-countries-error` : void 0,
                        invalid: Q || ee,
                        multiple: !0,
                        options: eo.filter((e) => e.value !== G),
                        value: H,
                        onChange: (e) => W.set(el, e),
                      }),
                      Q || ee
                        ? (0, s.jsx)("p", {
                            id: `${B}-additional-countries-error`,
                            className: "text-xs text-danger select-text",
                            role: "alert",
                            children: ee
                              ? (0, s.jsx)(T.A, {
                                  id: "rosalind.locations.additionalCountriesMaximum",
                                  defaultMessage: "Select no more than {maximum} additional countries or regions.",
                                  values: { maximum: an.XO.additionalCountries.max },
                                })
                              : (0, s.jsx)(T.A, {
                                  id: "rosalind.locations.additionalCountriesRequired",
                                  defaultMessage: "Select at least one additional country or region.",
                                }),
                          })
                        : null,
                    ],
                  })
                : null),
            (R[36] = H),
            (R[37] = Q),
            (R[38] = F),
            (R[39] = eo),
            (R[40] = B),
            (R[41] = G),
            (R[42] = W),
            (R[43] = ee),
            (R[44] = A))
          : (A = R[44]),
        R[45] !== J || R[46] !== em || R[47] !== x || R[48] !== g || R[49] !== b || R[50] !== A
          ? ((y = (0, s.jsxs)("fieldset", {
              className: "flex min-w-0 flex-col gap-4",
              "aria-describedby": em,
              "aria-invalid": J,
              children: [x, g, b, A],
            })),
            (R[45] = J),
            (R[46] = em),
            (R[47] = x),
            (R[48] = g),
            (R[49] = b),
            (R[50] = A),
            (R[51] = y))
          : (y = R[51]),
        R[52] === Symbol.for("react.memo_cache_sentinel")
          ? ((j = (0, s.jsx)(T.A, {
              id: "rosalind.locations.safeguardsHelp",
              defaultMessage: "Select all that apply. Formal certifications or published policies are not required.",
            })),
            (R[52] = j))
          : (j = R[52]))
      let ex = `${B}-safeguards-help`
      ;(R[53] === Symbol.for("react.memo_cache_sentinel")
        ? ((v = (0, s.jsx)(T.A, {
            id: "rosalind.locations.safeguardsHeading",
            defaultMessage: "Existing safeguards <optional>Optional</optional>",
            values: { optional: tE },
          })),
          (R[53] = v))
        : (v = R[53]),
        R[54] !== ex
          ? ((w = (0, s.jsx)(eU.I3, { as: "legend", description: j, descriptionId: ex, children: v })),
            (R[54] = ex),
            (R[55] = w))
          : (w = R[55]))
      let e_ = `${B}-safeguards-help`
      ;(R[56] !== B || R[57] !== W || R[58] !== q
        ? ((S = D.Rs.map((e) => {
            let { value: a, label: t } = e
            return (0, s.jsx)(
              eK,
              {
                id: `${B}-safeguard-${a}`,
                checked: q.includes(a),
                label: t,
                onCheckedChange: (e) => W.set(en, (t) => (e ? [...t, a] : t.filter((e) => e !== a))),
              },
              a,
            )
          })),
          (R[56] = B),
          (R[57] = W),
          (R[58] = q),
          (R[59] = S))
        : (S = R[59]),
        R[60] !== e_ || R[61] !== S
          ? ((N = (0, s.jsx)("div", {
              className: "grid grid-cols-1 gap-3 text-balance lg:grid-cols-2",
              "aria-describedby": e_,
              children: S,
            })),
            (R[60] = e_),
            (R[61] = S),
            (R[62] = N))
          : (N = R[62]),
        R[63] !== B || R[64] !== Y || R[65] !== ea || R[66] !== et || R[67] !== W || R[68] !== q
          ? ((C = q.includes("other")
              ? (0, s.jsxs)(tA.t, {
                  htmlFor: `${B}-other-safeguards`,
                  title: (0, s.jsx)(T.A, {
                    id: "rosalind.locations.otherSafeguardDetails",
                    defaultMessage: "Describe your other safeguards",
                  }),
                  children: [
                    (0, s.jsx)(tb.T, {
                      id: `${B}-other-safeguards`,
                      "aria-describedby": ea || et ? `${B}-other-safeguards-error` : void 0,
                      "aria-invalid": ea || et,
                      invalid: ea || et,
                      maxLength: an.XO.otherSafeguardDetails.max,
                      name: "otherSafeguardDetails",
                      onChange: (e) => W.set(er, e.currentTarget.value),
                      maxHeight: "none",
                      resize: "vertical",
                      rows: 4,
                      required: !0,
                      size: "2xl",
                      value: Y,
                      variant: "outline",
                    }),
                    ea || et
                      ? (0, s.jsx)("p", {
                          id: `${B}-other-safeguards-error`,
                          className: "text-xs text-danger select-text",
                          role: "alert",
                          children: et
                            ? (0, s.jsx)(T.A, {
                                id: "rosalind.locations.otherSafeguardDetailsMaximum",
                                defaultMessage: "Use no more than {maximum} characters.",
                                values: { maximum: an.XO.otherSafeguardDetails.max },
                              })
                            : (0, s.jsx)(T.A, {
                                id: "rosalind.locations.otherSafeguardDetailsRequired",
                                defaultMessage: "Describe the other safeguards in place.",
                              }),
                        })
                      : null,
                  ],
                })
              : null),
            (R[63] = B),
            (R[64] = Y),
            (R[65] = ea),
            (R[66] = et),
            (R[67] = W),
            (R[68] = q),
            (R[69] = C))
          : (C = R[69]),
        R[70] !== w || R[71] !== N || R[72] !== C
          ? ((k = (0, s.jsxs)("fieldset", { className: "flex min-w-0 flex-col gap-4", children: [w, N, C] })),
            (R[70] = w),
            (R[71] = N),
            (R[72] = C),
            (R[73] = k))
          : (k = R[73]),
        R[74] !== m || R[75] !== y || R[76] !== k
          ? ((P = (0, s.jsxs)("div", { className: "flex flex-col gap-4", children: [m, y, k] })),
            (R[74] = m),
            (R[75] = y),
            (R[76] = k),
            (R[77] = P))
          : (P = R[77]))
      let eg = !V
      return (
        R[78] !== O || R[79] !== L || R[80] !== eg
          ? ((E = (0, s.jsx)(tj, { continueInvalid: eg, onBack: O, onContinue: L })),
            (R[78] = O),
            (R[79] = L),
            (R[80] = eg),
            (R[81] = E))
          : (E = R[81]),
        R[82] !== P || R[83] !== E
          ? ((M = (0, s.jsxs)(s.Fragment, { children: [r, P, E] })), (R[82] = P), (R[83] = E), (R[84] = M))
          : (M = R[84]),
        M
      )
    }
    function tE(e) {
      return (0, s.jsx)("span", { className: "ms-2 text-xs leading-4.5 font-normal text-secondary", children: e })
    }
    let tM = (0, w.a)({
      name: "circle-exclamationmark-light-12",
      canvas: {
        width: 12,
        height: 12,
        viewBox: "0 0 12 12",
        frame: { x: 0, y: 0, width: 12, height: 12 },
        inkBounds: { x: 1.099609, y: 1.099609, width: 9.800781, height: 9.800781 },
        visualBounds: { x: 1.099609, y: 1.099609, width: 9.800781, height: 9.800781 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.099609, y: 1.099609, width: 9.800781, height: 9.800781 },
        center: { x: 6, y: 6 },
        insets: { top: 1.099609, right: 1.09961, bottom: 1.09961, left: 1.099609 },
        anchors: { frame: { x: 6, y: 6 }, ink: { x: 6, y: 6 }, foreground: { x: 6, y: 6 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M6.61875 7.8375c0 0.346875-0.28125 0.61875-0.61875 0.61875-0.3375 0-0.61875-0.271875-0.61875-0.61875 0-0.3375 0.28125-0.61875 0.61875-0.61875 0.3375 0 0.61875 0.28125 0.61875 0.61875z" fill="currentColor"/> <path d="M10.096875 6c0-2.26875-1.828125-4.096875-4.096875-4.096875-2.26875 0-4.096875 1.828125-4.096875 4.096875 0 2.26875 1.828125 4.096875 4.096875 4.096875 2.26875 0 4.096875-1.828125 4.096875-4.096875zM10.903125 6c0 2.709375-2.19375 4.903125-4.903125 4.903125-2.709375 0-4.903125-2.19375-4.903125-4.903125 0-2.709375 2.19375-4.903125 4.903125-4.903125 2.709375 0 4.903125 2.19375 4.903125 4.903125z" fill="currentColor"/> <path d="M5.596875 6.065625v-2.128125c0-0.215625 0.178125-0.39375 0.403125-0.39375 0.225 0 0.403125 0.178125 0.403125 0.39375v2.128125c0 0.215625-0.178125 0.403125-0.403125 0.403125-0.225 0-0.403125-0.1875-0.403125-0.403125z" fill="currentColor"/>',
      ],
    })
    var tR = t("gcHm")
    function tO() {
      let e,
        a,
        t,
        r,
        c,
        d,
        u,
        p,
        m,
        f,
        x,
        _,
        g,
        b,
        A,
        y,
        j = (0, i.c)(61),
        v = (0, l.gh)($),
        w = (0, h.A)(),
        S = (0, n.useId)(),
        { email: N } = (0, o.As)(),
        I = N?.trim().toLowerCase().split("@")[1],
        k = (0, l.Ul)(Z),
        P = (0, l._U)(Q, N),
        E = (0, l.Ul)(J),
        M = "members" === (0, l.Ul)(z)
      if (j[0] !== N || j[1] !== k) {
        let a
        ;(j[3] !== N ? ((a = (e) => !aj(e, N)), (j[3] = N), (j[4] = a)) : (a = j[4]),
          (e = k.some(a)),
          (j[0] = N),
          (j[1] = k),
          (j[2] = e))
      } else e = j[2]
      let R = e
      j[5] !== N || j[6] !== R || j[7] !== P || j[8] !== M
        ? ((a = R || (M && (0 === P.length || P.some((e) => !aj(e, N))))),
          (j[5] = N),
          (j[6] = R),
          (j[7] = P),
          (j[8] = M),
          (j[9] = a))
        : (a = j[9])
      let O = a,
        L = (0, n.useRef)(null),
        D = (0, n.useRef)(null),
        [W, U] = (0, n.useState)("")
      if (null == I) return null
      j[10] !== v
        ? ((t = function (e, a) {
            let t = v.get(Z),
              s = ec([...t, e].join("\n"))
            return (v.set(Z, s), v.set(J, void 0 === a ? "" : a), s.length - t.length)
          }),
          (j[10] = v),
          (j[11] = t))
        : (t = j[11])
      let B = t
      j[12] !== B || j[13] !== w || j[14] !== v || j[15] !== U
        ? ((r = function () {
            let e = v.get(J)
            if (!e.trim()) return
            let a = B(e)
            U(
              a > 0
                ? w.formatMessage(
                    {
                      id: "rosalind.members.addressesAdded",
                      defaultMessage: "{count, plural, one {# address added} other {# addresses added}}",
                    },
                    { count: a },
                  )
                : w.formatMessage({
                    id: "rosalind.members.addressAlreadyAdded",
                    defaultMessage: "That address is already in the list",
                  }),
            )
          }),
          (j[12] = B),
          (j[13] = w),
          (j[14] = v),
          (j[15] = U),
          (j[16] = r))
        : (r = j[16])
      let G = r,
        F = function (e) {
          let a = D.current?.querySelector(`[data-token-index="${e}"]`)
          ;(a ?? L.current)?.focus()
        },
        H = function (e) {
          ;(v.set(Z, (a) => a.filter((a) => a !== e)),
            U(
              w.formatMessage(
                { id: "rosalind.members.addressRemoved", defaultMessage: "Removed {email}" },
                { email: e },
              ),
            ),
            L.current?.focus())
        }
      j[17] === Symbol.for("react.memo_cache_sentinel")
        ? ((c = (0, s.jsx)(T.A, { id: "rosalind.members.emails", defaultMessage: "Member email addresses" })),
          (j[17] = c))
        : (c = j[17])
      let q = O ? "border-text-danger" : "border-strong focus-within:border-text"
      j[18] !== q
        ? ((d = (0, as.A)(
            "flex min-h-12 min-w-0 flex-wrap items-center gap-1.5 rounded-lg border bg-surface-card px-2.25 py-1.75",
            q,
          )),
          (j[18] = q),
          (j[19] = d))
        : (d = j[19])
      let Y = O || void 0,
        V = k.map((e, a) => {
          let t = aj(e, N)
          return (0, s.jsxs)(
            "span",
            {
              className:
                "inline-flex max-w-full min-w-0 items-center overflow-hidden rounded-md border border-default bg-secondary-soft text-xs leading-5 text-default select-text data-invalid:border-text-danger data-invalid:bg-danger-surface data-invalid:text-danger",
              "data-invalid": !t || void 0,
              children: [
                (0, s.jsxs)("span", {
                  className:
                    "inline-flex min-h-7 min-w-0 items-center justify-center gap-1.25 self-stretch py-0.75 ps-2 pe-0.5 text-start",
                  title: t
                    ? e
                    : w.formatMessage(
                        {
                          id: "rosalind.members.invalidEmailTooltip",
                          defaultMessage: "{email} \u2014 Use a valid {domain} email address for every proposed member",
                        },
                        { email: e, domain: I },
                      ),
                  children: [
                    !t && (0, s.jsx)(C.I, { className: "shrink-0", asset: tM }),
                    (0, s.jsx)("span", { className: "min-w-0 wrap-anywhere", children: e }),
                  ],
                }),
                (0, s.jsx)("button", {
                  className:
                    "inline-flex min-h-7 w-7 flex-none cursor-interaction items-center justify-center gap-1.25 self-stretch border-0 bg-transparent px-1.75 py-0.75 text-inherit select-none hover:bg-current/8 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-text",
                  "aria-label": w.formatMessage(
                    { id: "rosalind.members.removeEmail", defaultMessage: "Remove {email}" },
                    { email: e },
                  ),
                  "data-token-index": a,
                  type: "button",
                  onClick: () => H(e),
                  onKeyDown: (t) => {
                    t.nativeEvent.isComposing ||
                      ("Backspace" === t.key || "Delete" === t.key
                        ? (t.preventDefault(), H(e))
                        : "ArrowLeft" === t.key || "ArrowRight" === t.key
                          ? (t.preventDefault(), F(a + ("ArrowLeft" === t.key ? -1 : 1)))
                          : "Escape" === t.key && L.current?.focus())
                  },
                  children: (0, s.jsx)(C.I, { asset: tR.Q }),
                }),
              ],
            },
            e,
          )
        }),
        K = `${S}-domain-help ${S}-help${O ? ` ${S}-error` : ""}`,
        X = O || void 0,
        ee =
          k.length > 0
            ? w.formatMessage({ id: "rosalind.members.emailPlaceholder", defaultMessage: "Add an email address" })
            : w.formatMessage(
                { id: "rosalind.members.firstEmailPlaceholder", defaultMessage: "name@{domain}" },
                { domain: I },
              )
      ;(j[20] !== B || j[21] !== v
        ? ((u = (e) => {
            let a = e.currentTarget.value.split(/[,;\n\r]+/),
              t = a.pop() ?? ""
            a.length > 0 ? B(a.join("\n"), t) : v.set(J, t)
          }),
          (j[20] = B),
          (j[21] = v),
          (j[22] = u))
        : (u = j[22]),
        j[23] !== G
          ? ((p = (e) => {
              ;(e.relatedTarget instanceof Element && e.relatedTarget.closest("[data-application-navigation]")) || G()
            }),
            (j[23] = G),
            (j[24] = p))
          : (p = j[24]),
        j[25] !== B || j[26] !== E || j[27] !== w || j[28] !== U
          ? ((m = (e) => {
              let a = e.clipboardData.getData("text")
              if (!/[,;\n\r]/.test(a)) return
              e.preventDefault()
              let t = e.currentTarget
              ;(B(E.slice(0, t.selectionStart ?? E.length) + a + E.slice(t.selectionEnd ?? E.length)),
                U(
                  w.formatMessage({
                    id: "rosalind.members.pastedEmails",
                    defaultMessage: "Email addresses added. Check any highlighted addresses",
                  }),
                ))
            }),
            (j[25] = B),
            (j[26] = E),
            (j[27] = w),
            (j[28] = U),
            (j[29] = m))
          : (m = j[29]),
        j[30] !== G || j[31] !== F || j[32] !== E || j[33] !== k.length
          ? ((f = (e) => {
              !e.nativeEvent.isComposing &&
                ("Enter" === e.key || "," === e.key || ";" === e.key
                  ? (e.preventDefault(), G())
                  : "Tab" === e.key
                    ? G()
                    : k.length > 0 &&
                      (("Backspace" === e.key && "" === E) ||
                        ("ArrowLeft" === e.key && 0 === e.currentTarget.selectionStart)) &&
                      (e.preventDefault(), F(k.length - 1)))
            }),
            (j[30] = G),
            (j[31] = F),
            (j[32] = E),
            (j[33] = k.length),
            (j[34] = f))
          : (f = j[34]),
        j[35] !== S ||
        j[36] !== E ||
        j[37] !== L ||
        j[38] !== K ||
        j[39] !== X ||
        j[40] !== ee ||
        j[41] !== u ||
        j[42] !== p ||
        j[43] !== m ||
        j[44] !== f
          ? ((x = (0, s.jsx)("input", {
              id: S,
              ref: L,
              className:
                "min-h-7.5 w-45 max-w-full min-w-[min(160px,100%)] grow basis-45 rounded-none border-0 bg-transparent px-0.75 py-0.5 text-sm leading-6 text-default placeholder:text-tertiary placeholder:opacity-100 focus-visible:outline-none",
              "aria-describedby": K,
              "aria-invalid": X,
              autoCapitalize: "none",
              autoComplete: "off",
              inputMode: "email",
              name: "memberEmails",
              placeholder: ee,
              spellCheck: !1,
              type: "text",
              value: E,
              onChange: u,
              onBlur: p,
              onPaste: m,
              onKeyDown: f,
            })),
            (j[35] = S),
            (j[36] = E),
            (j[37] = L),
            (j[38] = K),
            (j[39] = X),
            (j[40] = ee),
            (j[41] = u),
            (j[42] = p),
            (j[43] = m),
            (j[44] = f),
            (j[45] = x))
          : (x = j[45]),
        j[46] !== D || j[47] !== x || j[48] !== d || j[49] !== Y || j[50] !== V
          ? ((_ = (0, s.jsxs)("div", { ref: D, className: d, "data-invalid": Y, children: [V, x] })),
            (j[46] = D),
            (j[47] = x),
            (j[48] = d),
            (j[49] = Y),
            (j[50] = V),
            (j[51] = _))
          : (_ = j[51]))
      let ea = `${S}-help`
      return (
        j[52] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, s.jsx)(T.A, {
              id: "rosalind.members.entryHelp",
              defaultMessage: "Press Enter to add an address, or paste a list",
            })),
            (j[52] = g))
          : (g = j[52]),
        j[53] !== ea
          ? ((b = (0, s.jsx)("p", {
              id: ea,
              className: "m-0 text-[11px] leading-4.5 text-secondary select-text",
              children: g,
            })),
            (j[53] = ea),
            (j[54] = b))
          : (b = j[54]),
        j[55] !== W
          ? ((A = (0, s.jsx)("span", { className: "sr-only", role: "status", "aria-live": "polite", children: W })),
            (j[55] = W),
            (j[56] = A))
          : (A = j[56]),
        j[57] !== I || j[58] !== S || j[59] !== O
          ? ((y =
              O &&
              (0, s.jsx)("p", {
                id: `${S}-error`,
                className: "text-xs text-danger select-text",
                role: "alert",
                children: (0, s.jsx)(T.A, {
                  id: "rosalind.members.matchingDomainEmail",
                  defaultMessage: "Enter valid @{domain} email addresses that match your account\u2019s email domain",
                  values: { domain: I },
                }),
              })),
            (j[57] = I),
            (j[58] = S),
            (j[59] = O),
            (j[60] = y))
          : (y = j[60]),
        (0, s.jsxs)(tA.t, {
          htmlFor: S,
          title: c,
          description: (0, s.jsx)(T.A, {
            id: "rosalind.members.domainHelp",
            defaultMessage: "Use @{domain} email addresses for everyone who needs access",
            values: { domain: I },
          }),
          descriptionId: `${S}-domain-help`,
          children: [_, b, A, y],
        })
      )
    }
    function tL(e) {
      let a,
        t,
        r,
        c,
        d,
        u,
        p,
        m,
        f,
        h,
        x,
        _,
        g,
        b,
        A,
        y,
        j,
        v,
        w,
        S,
        N,
        I,
        C,
        k = (0, i.c)(64),
        { onBack: P, onContinue: E } = e,
        M = (0, l.gh)($),
        R = (0, n.useId)(),
        { email: O } = (0, o.As)(),
        L = (0, l._U)(aA, O),
        D = "members" === (0, l.Ul)(z),
        W = (0, l.Ul)(ee),
        U = (0, l.Ul)(ea),
        B = (0, l.Ul)(et)
      k[0] !== W || k[1] !== D ? ((a = D && "" === W.trim()), (k[0] = W), (k[1] = D), (k[2] = a)) : (a = k[2])
      let G = a
      k[3] !== U || k[4] !== D
        ? ((t = D && !ax.safeParse(U.trim()).success), (k[3] = U), (k[4] = D), (k[5] = t))
        : (t = k[5])
      let F = t
      ;(k[6] === Symbol.for("react.memo_cache_sentinel")
        ? ((r = (0, s.jsx)(eU.VO, {
            children: (0, s.jsx)(T.A, { id: "rosalind.members.heading", defaultMessage: "Lab members" }),
          })),
          (c = (0, s.jsx)(tO, {})),
          (k[6] = r),
          (k[7] = c))
        : ((r = k[6]), (c = k[7])),
        k[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, s.jsx)(eU.I3, {
              as: "legend",
              emphasis: !0,
              description: (0, s.jsx)(T.A, {
                id: "rosalind.members.biosafetyDescription",
                defaultMessage:
                  "Nominate your institution's biosafety, biosecurity, or compliance official. Include their full name, title, office/program, and institutional email.",
              }),
              children: (0, s.jsx)(T.A, {
                id: "rosalind.members.requiredBiosafetyHeading",
                defaultMessage: "Trained biosafety contact",
              }),
            })),
            (k[8] = d))
          : (d = k[8]))
      let H = `${R}-contact-name`
      k[9] === Symbol.for("react.memo_cache_sentinel")
        ? ((u = (0, s.jsx)(T.A, { id: "rosalind.members.contactName", defaultMessage: "Full name" })), (k[9] = u))
        : (u = k[9])
      let q = `${R}-contact-name`,
        Y = G ? `${R}-contact-name-error` : void 0
      ;(k[10] !== M ? ((p = (e) => M.set(ee, e.currentTarget.value)), (k[10] = M), (k[11] = p)) : (p = k[11]),
        k[12] !== W || k[13] !== G || k[14] !== p || k[15] !== q || k[16] !== Y
          ? ((m = (0, s.jsx)(tg.p, {
              id: q,
              "aria-describedby": Y,
              "aria-invalid": G,
              autoComplete: "name",
              gutterSize: "md",
              invalid: G,
              name: "biosafetyContactName",
              required: !0,
              onChange: p,
              size: "2xl",
              value: W,
              variant: "outline",
            })),
            (k[12] = W),
            (k[13] = G),
            (k[14] = p),
            (k[15] = q),
            (k[16] = Y),
            (k[17] = m))
          : (m = k[17]),
        k[18] !== R || k[19] !== G
          ? ((f =
              G &&
              (0, s.jsx)("p", {
                id: `${R}-contact-name-error`,
                className: "text-xs text-danger select-text",
                role: "alert",
                children: (0, s.jsx)(T.A, {
                  id: "rosalind.members.requiredContactName",
                  defaultMessage: "Enter the biosafety contact\u2019s name",
                }),
              })),
            (k[18] = R),
            (k[19] = G),
            (k[20] = f))
          : (f = k[20]),
        k[21] !== m || k[22] !== f || k[23] !== H
          ? ((h = (0, s.jsxs)(tA.t, { htmlFor: H, title: u, children: [m, f] })),
            (k[21] = m),
            (k[22] = f),
            (k[23] = H),
            (k[24] = h))
          : (h = k[24]))
      let V = `${R}-contact-email`
      k[25] === Symbol.for("react.memo_cache_sentinel")
        ? ((x = (0, s.jsx)(T.A, { id: "rosalind.members.contactEmail", defaultMessage: "Email address" })), (k[25] = x))
        : (x = k[25])
      let K = `${R}-contact-email`,
        X = F ? `${R}-contact-error` : void 0
      ;(k[26] !== M ? ((_ = (e) => M.set(ea, e.currentTarget.value)), (k[26] = M), (k[27] = _)) : (_ = k[27]),
        k[28] !== U || k[29] !== F || k[30] !== K || k[31] !== X || k[32] !== _
          ? ((g = (0, s.jsx)(tg.p, {
              id: K,
              "aria-describedby": X,
              "aria-invalid": F,
              autoComplete: "email",
              gutterSize: "md",
              invalid: F,
              name: "biosafetyContactEmail",
              required: !0,
              size: "2xl",
              type: "email",
              value: U,
              variant: "outline",
              onChange: _,
            })),
            (k[28] = U),
            (k[29] = F),
            (k[30] = K),
            (k[31] = X),
            (k[32] = _),
            (k[33] = g))
          : (g = k[33]),
        k[34] !== R || k[35] !== F
          ? ((b =
              F &&
              (0, s.jsx)("p", {
                id: `${R}-contact-error`,
                className: "text-xs text-danger select-text",
                role: "alert",
                children: (0, s.jsx)(T.A, {
                  id: "rosalind.members.invalidContactEmail",
                  defaultMessage: "Enter a valid biosafety contact email address",
                }),
              })),
            (k[34] = R),
            (k[35] = F),
            (k[36] = b))
          : (b = k[36]),
        k[37] !== V || k[38] !== g || k[39] !== b
          ? ((A = (0, s.jsxs)(tA.t, { htmlFor: V, title: x, children: [g, b] })),
            (k[37] = V),
            (k[38] = g),
            (k[39] = b),
            (k[40] = A))
          : (A = k[40]),
        k[41] !== h || k[42] !== A
          ? ((y = (0, s.jsxs)("div", { className: "grid grid-cols-1 gap-4 sm:grid-cols-2", children: [h, A] })),
            (k[41] = h),
            (k[42] = A),
            (k[43] = y))
          : (y = k[43]))
      let Z = `${R}-contact-role`
      k[44] === Symbol.for("react.memo_cache_sentinel")
        ? ((j = (0, s.jsx)(T.A, {
            id: "rosalind.members.contactRoleOptionalLabel",
            defaultMessage: "Role and responsibilities <optional>Optional</optional>",
            values: { optional: tD },
          })),
          (k[44] = j))
        : (j = k[44])
      let J = `${R}-contact-role`
      ;(k[45] !== M ? ((v = (e) => M.set(et, e.currentTarget.value)), (k[45] = M), (k[46] = v)) : (v = k[46]),
        k[47] !== B || k[48] !== J || k[49] !== v
          ? ((w = (0, s.jsx)(tb.T, {
              id: J,
              maxHeight: "none",
              name: "biosafetyContactRole",
              onChange: v,
              resize: "vertical",
              rows: 4,
              size: "2xl",
              value: B,
              variant: "outline",
            })),
            (k[47] = B),
            (k[48] = J),
            (k[49] = v),
            (k[50] = w))
          : (w = k[50]),
        k[51] !== Z || k[52] !== w
          ? ((S = (0, s.jsx)(tA.t, { htmlFor: Z, title: j, children: w })), (k[51] = Z), (k[52] = w), (k[53] = S))
          : (S = k[53]),
        k[54] !== y || k[55] !== S
          ? ((N = (0, s.jsxs)("fieldset", { className: "mt-1 flex min-w-0 flex-col gap-4", children: [d, y, S] })),
            (k[54] = y),
            (k[55] = S),
            (k[56] = N))
          : (N = k[56]))
      let Q = !L
      return (
        k[57] !== P || k[58] !== E || k[59] !== Q
          ? ((I = (0, s.jsx)(tj, { continueInvalid: Q, onBack: P, onContinue: E })),
            (k[57] = P),
            (k[58] = E),
            (k[59] = Q),
            (k[60] = I))
          : (I = k[60]),
        k[61] !== N || k[62] !== I
          ? ((C = (0, s.jsxs)(s.Fragment, { children: [r, c, N, I] })), (k[61] = N), (k[62] = I), (k[63] = C))
          : (C = k[63]),
        C
      )
    }
    function tD(e) {
      return (0, s.jsx)("span", { className: "ms-2 text-xs leading-4.5 font-normal text-secondary", children: e })
    }
    var tW = t("vZhU"),
      tU = t("SARm")
    function tB(e) {
      let a,
        t,
        r,
        o,
        c,
        d,
        u,
        p,
        m,
        f,
        h,
        x = (0, i.c)(33),
        { onBack: _, onContinue: g } = e,
        b = (0, l.gh)($),
        A = (0, n.useId)(),
        y = (0, l.Ul)(V),
        j = (0, l.Ul)(K),
        v = (0, l.Ul)(ab),
        w = "research" === (0, l.Ul)(z)
      if (w) {
        let { max: e, minWords: t } = an.XO.researchPurpose
        if (Array.from(y.trim()).length > e) {
          let t
          ;(x[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, s.jsx)(T.A, {
                id: "rosalind.researchDetails.purposeMaximum",
                defaultMessage: "Use no more than {maximum} characters.",
                values: { maximum: e },
              })),
              (x[0] = t))
            : (t = x[0]),
            (a = t))
        } else if ((0, an.an)(y) < t) {
          let e
          ;(x[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(T.A, { ...tU.s, values: { minimum: t } })), (x[1] = e))
            : (e = x[1]),
            (a = e))
        }
      }
      let S = w && 0 === j.length
      ;(x[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, s.jsx)(eU.VO, {
            children: (0, s.jsx)(T.A, { id: "rosalind.researchDetails.heading", defaultMessage: "Research details" }),
          })),
          (x[2] = t))
        : (t = x[2]),
        x[3] !== b ? ((r = (e) => b.set(V, e)), (x[3] = b), (x[4] = r)) : (r = x[4]),
        x[5] !== a || x[6] !== y || x[7] !== r
          ? ((o = (0, s.jsx)(tW.i, { name: "researchPurpose", onChange: r, value: y, error: a, required: !0 })),
            (x[5] = a),
            (x[6] = y),
            (x[7] = r),
            (x[8] = o))
          : (o = x[8]))
      let N = S ? `${A}-scope-error` : void 0
      ;(x[9] === Symbol.for("react.memo_cache_sentinel")
        ? ((c = (0, s.jsx)(eU.I3, {
            as: "legend",
            description: (0, s.jsx)(T.A, {
              id: "rosalind.researchDetails.scopeHelp",
              defaultMessage: "Select all that apply",
            }),
            children: (0, s.jsx)(T.A, { id: "rosalind.researchDetails.scope", defaultMessage: "Research scope" }),
          })),
          (x[9] = c))
        : (c = x[9]),
        x[10] !== A || x[11] !== j || x[12] !== b || x[13] !== S
          ? ((d = D.WZ.map((e) =>
              (0, s.jsx)(
                eK,
                {
                  id: `${A}-scope-${e.value}`,
                  checked: j.includes(e.value),
                  description: e.description,
                  invalid: S,
                  label: e.label,
                  onCheckedChange: (a) => {
                    b.set(K, (t) =>
                      a ? ("none" === e.value ? ["none"] : [...t.filter(tG), e.value]) : t.filter((a) => a !== e.value),
                    )
                  },
                },
                e.value,
              ),
            )),
            (x[10] = A),
            (x[11] = j),
            (x[12] = b),
            (x[13] = S),
            (x[14] = d))
          : (d = x[14]),
        x[15] !== A || x[16] !== S
          ? ((u = S
              ? (0, s.jsx)("p", {
                  id: `${A}-scope-error`,
                  className: "text-xs text-danger select-text",
                  role: "alert",
                  children: (0, s.jsx)(T.A, {
                    id: "rosalind.researchDetails.scopeRequired",
                    defaultMessage: "Select the applicable research categories, or \u201CNone of the above.\u201D",
                  }),
                })
              : null),
            (x[15] = A),
            (x[16] = S),
            (x[17] = u))
          : (u = x[17]),
        x[18] !== S || x[19] !== N || x[20] !== d || x[21] !== u
          ? ((p = (0, s.jsxs)("fieldset", {
              className: "flex min-w-0 flex-col gap-3.5",
              "aria-describedby": N,
              "aria-invalid": S,
              children: [c, d, u],
            })),
            (x[18] = S),
            (x[19] = N),
            (x[20] = d),
            (x[21] = u),
            (x[22] = p))
          : (p = x[22]),
        x[23] !== o || x[24] !== p
          ? ((m = (0, s.jsxs)("div", { className: "flex flex-col gap-8 pb-4", children: [o, p] })),
            (x[23] = o),
            (x[24] = p),
            (x[25] = m))
          : (m = x[25]))
      let I = !v
      return (
        x[26] !== _ || x[27] !== g || x[28] !== I
          ? ((f = (0, s.jsx)(tj, { continueInvalid: I, onBack: _, onContinue: g })),
            (x[26] = _),
            (x[27] = g),
            (x[28] = I),
            (x[29] = f))
          : (f = x[29]),
        x[30] !== f || x[31] !== m
          ? ((h = (0, s.jsxs)(s.Fragment, { children: [t, m, f] })), (x[30] = f), (x[31] = m), (x[32] = h))
          : (h = x[32]),
        h
      )
    }
    function tG(e) {
      return "none" !== e
    }
    var t$ = t("bVeK")
    function tF(e) {
      let a,
        t,
        l,
        n,
        r,
        o = (0, i.c)(9),
        { id: c, checked: d, onCheckedChange: u } = e
      return (
        o[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)(T.A, {
              id: "rosalind.review.integrityBypass.title",
              defaultMessage: "Employee/test account only",
            })),
            (o[0] = a))
          : (a = o[0]),
        o[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(T.A, {
              id: "rosalind.review.integrityBypass.label",
              defaultMessage: "Skip integrity and approve",
            })),
            (o[1] = t))
          : (t = o[1]),
        o[2] !== d || o[3] !== c || o[4] !== u
          ? ((l = (0, s.jsx)(eK, { id: c, checked: d, onCheckedChange: u, label: t })),
            (o[2] = d),
            (o[3] = c),
            (o[4] = u),
            (o[5] = l))
          : (l = o[5]),
        o[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsx)(T.A, {
              id: "rosalind.review.integrityBypass.description",
              defaultMessage:
                "Submits this application directly as approved without sending it to the integrity review pipeline.",
            })),
            (o[6] = n))
          : (n = o[6]),
        o[7] !== l
          ? ((r = (0, s.jsx)(ey.l, {
              type: "infoAccent",
              variant: "callout",
              layout: "verticalIcon",
              Icon: t$.zOs,
              role: "status",
              title: a,
              content: (0, s.jsxs)("div", { className: "flex flex-col gap-2", children: [l, n] }),
            })),
            (o[7] = l),
            (o[8] = r))
          : (r = o[8]),
        r
      )
    }
    function tz(e) {
      let a,
        t,
        r,
        c,
        d,
        u,
        m,
        h,
        _,
        g,
        A,
        y,
        j,
        v,
        w,
        S,
        N,
        I,
        C,
        k,
        P = (0, i.c)(71),
        { isDebugging: E, onBack: M, onEdit: R, onInvalidStep: O, onSubmitted: L } = e,
        D = (0, l.gh)($),
        { accountId: W, userId: U } = (0, o.As)(),
        B = (0, n.useId)(),
        { mutate: G, isPending: H, isError: q } = (0, l.Ul)(aD),
        Y = "review" === (0, l.Ul)(z),
        [V, K] = (0, n.useState)(!1),
        X = (0, l._U)(p.JW, "87235139"),
        Z = (0, l.Ul)(F),
        { data: J } = (0, l.Ul)(aT),
        Q = J?.state === "submitting" ? J : Z,
        ee = Q?.state === "submitting",
        ea = (0, l._U)(p.JW, "2599758586"),
        et = ee ? Q.answers.attestations : null,
        [es, ei] = (0, n.useState)(!1),
        [el, en] = (0, n.useState)(!1),
        [er, eo] = (0, n.useState)(!1),
        ec = et?.research_safeguards.accepted ?? es,
        eu = et?.accuracy.accepted ?? el,
        ep = et?.authority.accepted ?? er
      P[0] !== W || P[1] !== E || P[2] !== D || P[3] !== U
        ? ((a = function (e, a) {
            E ||
              D.get(x.chatGptAuthenticatedAccountId$) !== W ||
              D.get(x.chatGptAuthenticatedUserId$) !== U ||
              (0, b.yy)(D, f.op, {
                flow: "CHATGPT_WEB_ROSALIND_APPLICATION_FLOW_LAB",
                surface: "CHATGPT_WEB_ROSALIND_APPLICATION_SURFACE_FORM",
                step: "CHATGPT_WEB_ROSALIND_APPLICATION_STEP_REVIEW",
                action: "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_SUBMIT",
                result: e,
                failureReason: a,
              })
          }),
          (P[0] = W),
          (P[1] = E),
          (P[2] = D),
          (P[3] = U),
          (P[4] = a))
        : (a = P[4])
      let em = a
      P[5] !== W ||
      P[6] !== Q ||
      P[7] !== eu ||
      P[8] !== ep ||
      P[9] !== ec ||
      P[10] !== ee ||
      P[11] !== em ||
      P[12] !== O ||
      P[13] !== L ||
      P[14] !== D ||
      P[15] !== V ||
      P[16] !== G
        ? ((t = function () {
            if (!D.get(aD).isPending && null != Q && ("draft" === Q.state || "submitting" === Q.state)) {
              if (!ec || !eu || !ep) {
                ;(em(
                  "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_BLOCKED",
                  "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_VALIDATION",
                ),
                  O("review"))
                return
              }
              ;(em("CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_STARTED"),
                G(
                  {
                    accountId: W,
                    application: Q,
                    attestations: { research_safeguards: ec, accuracy: eu, authority: ep },
                    skipIntegrityAndApprove: V && !ee && D.get(p.JW, "87235139"),
                  },
                  {
                    onSuccess: () => {
                      ;(em("CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_SUCCEEDED"), L?.())
                    },
                    onError: (e) => {
                      e instanceof aw
                        ? (em(
                            "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_BLOCKED",
                            "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_VALIDATION",
                          ),
                          O(e.step))
                        : em(
                            "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_UNCONFIRMED",
                            "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_REQUEST_FAILED",
                          )
                    },
                  },
                ))
            }
          }),
          (P[5] = W),
          (P[6] = Q),
          (P[7] = eu),
          (P[8] = ep),
          (P[9] = ec),
          (P[10] = ee),
          (P[11] = em),
          (P[12] = O),
          (P[13] = L),
          (P[14] = D),
          (P[15] = V),
          (P[16] = G),
          (P[17] = t))
        : (t = P[17])
      let ef = t
      P[18] === Symbol.for("react.memo_cache_sentinel")
        ? ((r = (0, s.jsx)(T.A, {
            id: "rosalind.review.submissionFailed",
            defaultMessage: "We couldn\u2019t submit your application. Please try again.",
          })),
          (P[18] = r))
        : (r = P[18])
      let eh = r
      P[19] === Symbol.for("react.memo_cache_sentinel")
        ? ((c = (0, s.jsx)(eU.VO, {
            children: (0, s.jsx)(T.A, { id: "rosalind.review.heading", defaultMessage: "Review your application" }),
          })),
          (P[19] = c))
        : (c = P[19])
      let ex = ee ? Q : void 0,
        e_ = ee ? void 0 : R
      ;(P[20] !== ex || P[21] !== e_
        ? ((d = (0, s.jsx)(ed, { application: ex, onEdit: e_ })), (P[20] = ex), (P[21] = e_), (P[22] = d))
        : (d = P[22]),
        P[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, s.jsx)(eU.I3, {
              as: "legend",
              children: (0, s.jsx)(T.A, {
                id: "rosalind.review.confirmHeading",
                defaultMessage: "Confirm before submitting",
              }),
            })),
            (P[23] = u))
          : (u = P[23]))
      let eg = `${B}-safeguards`,
        eb = Y && !ec
      ;(P[24] === Symbol.for("react.memo_cache_sentinel")
        ? ((m = (0, s.jsx)(T.A, {
            id: "rosalind.review.confirmSafeguards",
            defaultMessage:
              "I confirm that our lab maintains reasonable safeguards appropriate to the proposed research, including limiting access to authorized personnel, following relevant research oversight or safety processes where applicable, and requiring qualified human review before AI-generated outputs inform experiments, publications, or other consequential decisions",
          })),
          (P[24] = m))
        : (m = P[24]),
        P[25] !== ec || P[26] !== eb || P[27] !== eg
          ? ((h = (0, s.jsx)(eK, { id: eg, checked: ec, invalid: eb, onCheckedChange: ei, label: m })),
            (P[25] = ec),
            (P[26] = eb),
            (P[27] = eg),
            (P[28] = h))
          : (h = P[28]))
      let eA = `${B}-accuracy`,
        ej = Y && !eu
      ;(P[29] === Symbol.for("react.memo_cache_sentinel")
        ? ((_ = (0, s.jsx)(T.A, {
            id: "rosalind.review.certifyAccuracy",
            defaultMessage: "I certify that this application is accurate and complete",
          })),
          (P[29] = _))
        : (_ = P[29]),
        P[30] !== eu || P[31] !== eA || P[32] !== ej
          ? ((g = (0, s.jsx)(eK, { id: eA, checked: eu, invalid: ej, onCheckedChange: en, label: _ })),
            (P[30] = eu),
            (P[31] = eA),
            (P[32] = ej),
            (P[33] = g))
          : (g = P[33]))
      let ev = `${B}-authority`,
        ew = Y && !ep
      ;(P[34] === Symbol.for("react.memo_cache_sentinel")
        ? ((A = (0, s.jsx)(T.A, {
            id: "rosalind.review.certifyAuthority",
            defaultMessage: "I am authorized to apply on behalf of this lab",
          })),
          (P[34] = A))
        : (A = P[34]),
        P[35] !== ep || P[36] !== ev || P[37] !== ew
          ? ((y = (0, s.jsx)(eK, { id: ev, checked: ep, invalid: ew, onCheckedChange: eo, label: A })),
            (P[35] = ep),
            (P[36] = ev),
            (P[37] = ew),
            (P[38] = y))
          : (y = P[38]),
        P[39] !== ee || P[40] !== h || P[41] !== g || P[42] !== y
          ? ((j = (0, s.jsxs)("fieldset", {
              className: "flex min-w-0 flex-col gap-3",
              disabled: ee,
              children: [u, h, g, y],
            })),
            (P[39] = ee),
            (P[40] = h),
            (P[41] = g),
            (P[42] = y),
            (P[43] = j))
          : (j = P[43]),
        P[44] !== ee || P[45] !== B || P[46] !== X || P[47] !== V
          ? ((v =
              X && !ee && (0, s.jsx)(tF, { id: `${B}-skip-integrity-and-approve`, checked: V, onCheckedChange: K })),
            (P[44] = ee),
            (P[45] = B),
            (P[46] = X),
            (P[47] = V),
            (P[48] = v))
          : (v = P[48]),
        P[49] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, s.jsx)(eU.Rr, {
              size: "body",
              children: (0, s.jsx)(T.A, {
                id: "rosalind.review.submissionHelp",
                defaultMessage: "Submitting an application starts a review and does not grant access",
              }),
            })),
            (P[49] = w))
          : (w = P[49]),
        P[50] !== eu || P[51] !== ep || P[52] !== ec || P[53] !== Y
          ? ((S =
              Y &&
              (!ec || !eu || !ep) &&
              (0, s.jsx)("p", {
                className: "text-sm text-danger select-text",
                role: "alert",
                children: (0, s.jsx)(T.A, {
                  id: "rosalind.review.confirmationsRequired",
                  defaultMessage: "Confirm all three statements before submitting your application",
                }),
              })),
            (P[50] = eu),
            (P[51] = ep),
            (P[52] = ec),
            (P[53] = Y),
            (P[54] = S))
          : (S = P[54]),
        P[55] !== q || P[56] !== ea
          ? ((N =
              q &&
              (ea
                ? (0, s.jsx)(ey.l, { type: "error", role: "alert", content: eh })
                : (0, s.jsx)("p", { className: "text-sm text-danger select-text", role: "alert", children: eh }))),
            (P[55] = q),
            (P[56] = ea),
            (P[57] = N))
          : (N = P[57]))
      let eS = !ec || !eu || !ep
      return (
        P[58] === Symbol.for("react.memo_cache_sentinel")
          ? ((I = (0, s.jsx)(T.A, { id: "rosalind.review.submit", defaultMessage: "Submit application" })), (P[58] = I))
          : (I = P[58]),
        P[59] !== H || P[60] !== M || P[61] !== ef || P[62] !== eS
          ? ((C = (0, s.jsx)(tj, {
              continueInvalid: eS,
              onBack: M,
              onContinue: ef,
              pending: H,
              showSaveError: !1,
              continueLabel: I,
            })),
            (P[59] = H),
            (P[60] = M),
            (P[61] = ef),
            (P[62] = eS),
            (P[63] = C))
          : (C = P[63]),
        P[64] !== j || P[65] !== v || P[66] !== S || P[67] !== N || P[68] !== C || P[69] !== d
          ? ((k = (0, s.jsxs)(s.Fragment, { children: [c, d, j, v, w, S, N, C] })),
            (P[64] = j),
            (P[65] = v),
            (P[66] = S),
            (P[67] = N),
            (P[68] = C),
            (P[69] = d),
            (P[70] = k))
          : (k = P[70]),
        k
      )
    }
    function tH(e) {
      let a,
        t,
        r,
        c,
        d,
        u,
        p,
        m,
        x,
        _,
        g,
        A,
        y,
        j,
        v,
        w,
        S,
        T,
        N,
        I,
        C,
        k,
        P,
        E,
        M,
        R,
        L,
        D,
        W,
        U,
        B,
        H,
        q = (0, i.c)(117),
        { selectedTab: Y, isDebugging: V, onBack: K, onStepChange: X, onSubmitted: Z } = e,
        J = void 0 !== V && V,
        Q = (0, l.gh)($),
        ee = (0, h.A)(),
        ea = (0, eq.I)(),
        { accountId: et, email: es } = (0, o.As)(),
        { mutate: ei, isPending: el } = (0, l.Ul)(aP),
        { isPending: en } = (0, l.Ul)(aD),
        er = el || en,
        { data: eo } = (0, l.Ul)(aT),
        ec = (0, l.Ul)(F),
        ed = eo?.state === "submitting" || ec?.state === "submitting",
        eu = (0, l.Ul)(ag),
        ep = (0, l.Ul)(ab),
        em = (0, l._U)(aA, es),
        ef = (0, l.Ul)(ay),
        eh = (0, n.useRef)(null),
        ex = !J
      ;(q[0] !== ex ? ((a = { enabled: ex }), (q[0] = ex), (q[1] = a)) : (a = q[1]), (0, l.Ul)(aN, a))
      let e_ = G.indexOf(Y),
        eg = eu && ep,
        eb = eu && ep && em,
        eA = eu && ep && em && ef
      q[2] !== eu || q[3] !== eg || q[4] !== eb || q[5] !== eA
        ? ((t = { lab: !0, research: eu, members: eg, locations: eb, review: eA }),
          (q[2] = eu),
          (q[3] = eg),
          (q[4] = eb),
          (q[5] = eA),
          (q[6] = t))
        : (t = q[6])
      let ey = t
      q[7] !== X || q[8] !== Q
        ? ((r = function (e) {
            ;(Q.set(z, null),
              X(e),
              eh.current?.closest("main")?.parentElement?.scrollTo({ top: 0, behavior: "instant" }))
          }),
          (q[7] = X),
          (q[8] = Q),
          (q[9] = r))
        : (r = q[9])
      let ej = r
      q[10] !== J || q[11] !== Q || q[12] !== Y
        ? ((c = function (e, a, t, s) {
            J ||
              e === Y ||
              (0, b.yy)(Q, f.op, {
                flow: "CHATGPT_WEB_ROSALIND_APPLICATION_FLOW_LAB",
                surface: "CHATGPT_WEB_ROSALIND_APPLICATION_SURFACE_FORM",
                action: tp[a],
                step: tm[Y],
                targetStep: tm[e],
                result: t,
                failureReason: s,
              })
          }),
          (q[10] = J),
          (q[11] = Q),
          (q[12] = Y),
          (q[13] = c))
        : (c = q[13])
      let ev = c
      q[14] !== X || q[15] !== Q || q[16] !== ea
        ? ((d = function (e) {
            ;(0, tx.flushSync)(() => {
              ;(X(e), Q.set(z, e))
            })
            let a = eh.current?.querySelector(':scope > div:not([hidden]) :is([aria-invalid="true"], [data-invalid])')
            ;((a?.querySelector("input, textarea, button, [tabindex]") ?? a)?.focus({ preventScroll: !0 }),
              a?.scrollIntoView({ behavior: ea ? "instant" : "smooth", block: "center", inline: "nearest" }))
          }),
          (q[14] = X),
          (q[15] = Q),
          (q[16] = ea),
          (q[17] = d))
        : (d = q[17])
      let ew = d
      q[18] !== ey || q[19] !== e_ || q[20] !== ed || q[21] !== ev || q[22] !== Q || q[23] !== Y || q[24] !== ew
        ? ((u = function (e, a) {
            return (
              (!ed || "entry" === e) &&
              !Q.get(aP).isPending &&
              !Q.get(aD).isPending &&
              (!("entry" !== e && G.indexOf(e) > e_) ||
                !!ey[e] ||
                (ev(
                  e,
                  a,
                  "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_BLOCKED",
                  "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_VALIDATION",
                ),
                ew(Y),
                !1))
            )
          }),
          (q[18] = ey),
          (q[19] = e_),
          (q[20] = ed),
          (q[21] = ev),
          (q[22] = Q),
          (q[23] = Y),
          (q[24] = ew),
          (q[25] = u))
        : (u = q[25])
      let eS = u
      q[26] !== eS || q[27] !== J || q[28] !== ev || q[29] !== K || q[30] !== ej
        ? ((p = function (e, a) {
            eS(e, a) &&
              (ev(e, a, "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_SUCCEEDED"), "entry" === e ? K(J) : ej(e))
          }),
          (q[26] = eS),
          (q[27] = J),
          (q[28] = ev),
          (q[29] = K),
          (q[30] = ej),
          (q[31] = p))
        : (p = q[31])
      let eT = p
      q[32] !== et || q[33] !== eS || q[34] !== ev || q[35] !== Q || q[36] !== ej || q[37] !== ew || q[38] !== ei
        ? ((m = function (e) {
            if (eS(e, "continue")) {
              if (null == Q.get(F)) return void ej(e)
              ei(
                { accountId: et },
                {
                  onSuccess: () => {
                    ;(ev(e, "continue", "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_SUCCEEDED"), ej(e))
                  },
                  onError: (a) => {
                    a instanceof aw
                      ? (ev(
                          e,
                          "continue",
                          "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_BLOCKED",
                          "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_VALIDATION",
                        ),
                        ew(a.step))
                      : ev(
                          e,
                          "continue",
                          "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_UNCONFIRMED",
                          "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_REQUEST_FAILED",
                        )
                  },
                },
              )
            }
          }),
          (q[32] = et),
          (q[33] = eS),
          (q[34] = ev),
          (q[35] = Q),
          (q[36] = ej),
          (q[37] = ew),
          (q[38] = ei),
          (q[39] = m))
        : (m = q[39])
      let eN = m,
        eI = "lab" === Y,
        eC = er || ed
      ;(q[40] !== eT ? ((x = () => eT("entry", "back")), (q[40] = eT), (q[41] = x)) : (x = q[41]),
        q[42] !== eN ? ((_ = () => eN("research")), (q[42] = eN), (q[43] = _)) : (_ = q[43]),
        q[44] !== J || q[45] !== eI || q[46] !== eC || q[47] !== x || q[48] !== _
          ? ((g = {
              id: "lab",
              content: (0, s.jsx)(tT, { active: eI, disabled: eC, isDebugging: J, onBack: x, onContinue: _ }),
            }),
            (q[44] = J),
            (q[45] = eI),
            (q[46] = eC),
            (q[47] = x),
            (q[48] = _),
            (q[49] = g))
          : (g = q[49]),
        q[50] !== eT ? ((A = () => eT("lab", "back")), (q[50] = eT), (q[51] = A)) : (A = q[51]),
        q[52] !== eN ? ((y = () => eN("members")), (q[52] = eN), (q[53] = y)) : (y = q[53]),
        q[54] !== A || q[55] !== y
          ? ((j = { id: "research", content: (0, s.jsx)(tB, { onBack: A, onContinue: y }) }),
            (q[54] = A),
            (q[55] = y),
            (q[56] = j))
          : (j = q[56]),
        q[57] !== eT ? ((v = () => eT("research", "back")), (q[57] = eT), (q[58] = v)) : (v = q[58]),
        q[59] !== eN ? ((w = () => eN("locations")), (q[59] = eN), (q[60] = w)) : (w = q[60]),
        q[61] !== v || q[62] !== w
          ? ((S = { id: "members", content: (0, s.jsx)(tL, { onBack: v, onContinue: w }) }),
            (q[61] = v),
            (q[62] = w),
            (q[63] = S))
          : (S = q[63]),
        q[64] !== eT ? ((T = () => eT("members", "back")), (q[64] = eT), (q[65] = T)) : (T = q[65]),
        q[66] !== eN ? ((N = () => eN("review")), (q[66] = eN), (q[67] = N)) : (N = q[67]),
        q[68] !== T || q[69] !== N
          ? ((I = { id: "locations", content: (0, s.jsx)(tP, { onBack: T, onContinue: N }) }),
            (q[68] = T),
            (q[69] = N),
            (q[70] = I))
          : (I = q[70]),
        q[71] !== ed || q[72] !== eT
          ? ((C = () => eT(ed ? "entry" : "locations", "back")), (q[71] = ed), (q[72] = eT), (q[73] = C))
          : (C = q[73]),
        q[74] !== eT ? ((k = (e) => eT(e, "edit")), (q[74] = eT), (q[75] = k)) : (k = q[75]),
        q[76] !== ew ? ((P = (e) => ew(e)), (q[76] = ew), (q[77] = P)) : (P = q[77]),
        q[78] !== J || q[79] !== Z || q[80] !== C || q[81] !== k || q[82] !== P
          ? ((E = {
              id: "review",
              content: (0, s.jsx)(tz, { isDebugging: J, onBack: C, onEdit: k, onInvalidStep: P, onSubmitted: Z }),
            }),
            (q[78] = J),
            (q[79] = Z),
            (q[80] = C),
            (q[81] = k),
            (q[82] = P),
            (q[83] = E))
          : (E = q[83]),
        q[84] !== g || q[85] !== j || q[86] !== S || q[87] !== I || q[88] !== E
          ? ((M = [g, j, S, I, E]), (q[84] = g), (q[85] = j), (q[86] = S), (q[87] = I), (q[88] = E), (q[89] = M))
          : (M = q[89]))
      let ek = M
      return (
        q[90] !== J || q[91] !== Y
          ? ((R = (0, s.jsx)(th, { step: Y, isDebugging: J })), (q[90] = J), (q[91] = Y), (q[92] = R))
          : (R = q[92]),
        q[93] !== ee
          ? ((L = ee.formatMessage({ id: "rosalind.labApplication.progress", defaultMessage: "Application progress" })),
            (q[93] = ee),
            (q[94] = L))
          : (L = q[94]),
        q[95] !== eT ? ((D = (e) => eT(e, "stepSelected")), (q[95] = eT), (q[96] = D)) : (D = q[96]),
        q[97] !== ey || q[98] !== e_ || q[99] !== ed || q[100] !== er || q[101] !== ek
          ? ((W = ek.map((e, a) => {
              let { id: t } = e
              return { id: t, label: t_[t], disabled: ed || er || (a > e_ && !ey[t]) }
            })),
            (q[97] = ey),
            (q[98] = e_),
            (q[99] = ed),
            (q[100] = er),
            (q[101] = ek),
            (q[102] = W))
          : (W = q[102]),
        q[103] !== Y || q[104] !== L || q[105] !== D || q[106] !== W
          ? ((U = (0, s.jsx)(O.K, { currentStep: Y, distribute: !0, ariaLabel: L, onStepSelect: D, steps: W })),
            (q[103] = Y),
            (q[104] = L),
            (q[105] = D),
            (q[106] = W),
            (q[107] = U))
          : (U = q[107]),
        q[108] !== ed || q[109] !== er || q[110] !== Y || q[111] !== ek
          ? ((B = ek.map((e) => {
              let { id: a, content: t } = e
              return (0, s.jsx)(
                "div",
                {
                  hidden: a !== Y,
                  children: (0, s.jsx)("fieldset", {
                    className: "flex min-w-0 flex-col gap-6",
                    "aria-busy": er,
                    disabled: (ed && "review" !== a) || (er && "lab" !== a),
                    children: "review" !== a || a === Y ? t : null,
                  }),
                },
                a,
              )
            })),
            (q[108] = ed),
            (q[109] = er),
            (q[110] = Y),
            (q[111] = ek),
            (q[112] = B))
          : (B = q[112]),
        q[113] !== R || q[114] !== U || q[115] !== B
          ? ((H = (0, s.jsxs)("div", {
              ref: eh,
              className:
                "flex flex-col gap-6 rounded-2xl border border-default bg-surface p-4.5 text-sm text-default sm:p-6",
              children: [R, U, B],
            })),
            (q[113] = R),
            (q[114] = U),
            (q[115] = B),
            (q[116] = H))
          : (H = q[116]),
        H
      )
    }
    function tq(e) {
      let a,
        t,
        r,
        c,
        d,
        u,
        p,
        m,
        h,
        _,
        g,
        A,
        y,
        j,
        v,
        w,
        S,
        N,
        C,
        k = (0, i.c)(54),
        { application: P, isDebugging: E, onClose: M, onDeleted: R } = e,
        O = (0, l.gh)($),
        { accountId: L, userId: D } = (0, o.As)(),
        W = (0, l.Ul)(b.YV),
        U = (0, n.useRef)(!1),
        B = (0, n.useRef)(!1),
        { mutate: G, isPending: F, isError: z } = (0, l.Ul)(aC)
      k[0] !== L || k[1] !== E || k[2] !== O || k[3] !== D
        ? ((a = function (e, a, t) {
            return (
              !E &&
              O.get(b.YV) !== b.Cg &&
              O.get(x.chatGptAuthenticatedAccountId$) === L &&
              O.get(x.chatGptAuthenticatedUserId$) === D &&
              ((0, b.yy)(O, f.op, {
                flow: "CHATGPT_WEB_ROSALIND_APPLICATION_FLOW_LAB",
                surface: "CHATGPT_WEB_ROSALIND_APPLICATION_SURFACE_FORM",
                step: "CHATGPT_WEB_ROSALIND_APPLICATION_STEP_ENTRY",
                action: e,
                result: a,
                failureReason: t,
              }),
              !0)
            )
          }),
          (k[0] = L),
          (k[1] = E),
          (k[2] = O),
          (k[3] = D),
          (k[4] = a))
        : (a = k[4])
      let H = a
      k[5] !== H
        ? ((t = () => {
            U.current ||
              (U.current = H(
                "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_DELETE_DRAFT_CONFIRMATION",
                "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_STARTED",
              ))
          }),
          (k[5] = H),
          (k[6] = t))
        : (t = k[6])
      let q = (0, n.useEffectEvent)(t)
      ;(k[7] !== q
        ? ((r = () => {
            q()
          }),
          (k[7] = q),
          (k[8] = r))
        : (r = k[8]),
        k[9] !== L || k[10] !== E || k[11] !== W || k[12] !== D
          ? ((c = [L, E, W, D]), (k[9] = L), (k[10] = E), (k[11] = W), (k[12] = D), (k[13] = c))
          : (c = k[13]),
        (0, n.useEffect)(r, c),
        k[14] !== H || k[15] !== M
          ? ((d = function () {
              ;(B.current ||
                H(
                  "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_DELETE_DRAFT_CONFIRMATION",
                  "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_CANCELLED",
                ),
                M())
            }),
            (k[14] = H),
            (k[15] = M),
            (k[16] = d))
          : (d = k[16]))
      let Y = d
      k[17] !== L || k[18] !== P || k[19] !== G || k[20] !== H || k[21] !== R || k[22] !== O
        ? ((u = function () {
            O.get(aC).isPending ||
              (B.current ||
                ((B.current = !0),
                H(
                  "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_DELETE_DRAFT_CONFIRMATION",
                  "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_SUCCEEDED",
                )),
              H(
                "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_DELETE_DRAFT",
                "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_STARTED",
              ),
              G(
                { accountId: L, application: P },
                {
                  onSuccess: () => {
                    ;(H(
                      "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_DELETE_DRAFT",
                      "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_SUCCEEDED",
                    ),
                      R())
                  },
                  onError: () => {
                    H(
                      "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_DELETE_DRAFT",
                      "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_UNCONFIRMED",
                      "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_REQUEST_FAILED",
                    )
                  },
                },
              ))
          }),
          (k[17] = L),
          (k[18] = P),
          (k[19] = G),
          (k[20] = H),
          (k[21] = R),
          (k[22] = O),
          (k[23] = u))
        : (u = k[23])
      let V = u,
        K = !F
      return (
        k[24] !== Y || k[25] !== F
          ? ((p = (e) => {
              e || F || Y()
            }),
            (k[24] = Y),
            (k[25] = F),
            (k[26] = p))
          : (p = k[26]),
        k[27] !== V
          ? ((m = (e) => {
              ;(e.preventDefault(), V())
            }),
            (k[27] = V),
            (k[28] = m))
          : (m = k[28]),
        k[29] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, s.jsx)(ej.L3, {
              children: (0, s.jsx)(T.A, { id: "rosalind.deleteDraft.title", defaultMessage: "Delete draft?" }),
            })),
            (k[29] = h))
          : (h = k[29]),
        k[30] === Symbol.for("react.memo_cache_sentinel")
          ? ((_ = (0, s.jsx)(ev.c7, {
              title: h,
              subtitle: (0, s.jsx)(ej.rr, {
                children: (0, s.jsx)(T.A, {
                  id: "rosalind.deleteDraft.description",
                  defaultMessage: "Your saved answers will be deleted. This can\u2019t be undone",
                }),
              }),
            })),
            (k[30] = _))
          : (_ = k[30]),
        k[31] !== z
          ? ((g =
              z &&
              (0, s.jsx)("p", {
                className: "text-danger",
                role: "alert",
                children: (0, s.jsx)(T.A, {
                  id: "rosalind.deleteDraft.failed",
                  defaultMessage: "We couldn\u2019t delete your draft. Please try again",
                }),
              })),
            (k[31] = z),
            (k[32] = g))
          : (g = k[32]),
        k[33] !== g ? ((A = (0, s.jsxs)(ev.OO, { children: [_, g] })), (k[33] = g), (k[34] = A)) : (A = k[34]),
        k[35] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = (0, s.jsx)(T.A, { id: "rosalind.deleteDraft.cancel", defaultMessage: "Cancel" })), (k[35] = y))
          : (y = k[35]),
        k[36] !== Y || k[37] !== F
          ? ((j = (0, s.jsx)(I.$, { color: "outline", disabled: F, onClick: Y, children: y })),
            (k[36] = Y),
            (k[37] = F),
            (k[38] = j))
          : (j = k[38]),
        k[39] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, s.jsx)(T.A, { id: "rosalind.deleteDraft.confirm", defaultMessage: "Delete draft" })), (k[39] = v))
          : (v = k[39]),
        k[40] !== F
          ? ((w = (0, s.jsx)(I.$, { color: "danger", loading: F, type: "submit", children: v })),
            (k[40] = F),
            (k[41] = w))
          : (w = k[41]),
        k[42] !== j || k[43] !== w
          ? ((S = (0, s.jsx)(ev.OO, { children: (0, s.jsxs)(ev.Es, { children: [j, w] }) })),
            (k[42] = j),
            (k[43] = w),
            (k[44] = S))
          : (S = k[44]),
        k[45] !== A || k[46] !== S || k[47] !== m
          ? ((N = (0, s.jsxs)(ev.R4, { as: "form", onSubmit: m, children: [A, S] })),
            (k[45] = A),
            (k[46] = S),
            (k[47] = m),
            (k[48] = N))
          : (N = k[48]),
        k[49] !== F || k[50] !== N || k[51] !== K || k[52] !== p
          ? ((C = (0, s.jsx)(ej.lG, {
              open: !0,
              size: "compact",
              showDialogClose: K,
              shouldIgnoreClickOutside: F,
              onOpenChange: p,
              children: N,
            })),
            (k[49] = F),
            (k[50] = N),
            (k[51] = K),
            (k[52] = p),
            (k[53] = C))
          : (C = k[53]),
        C
      )
    }
    var tY = t("RNul")
    function tV(e) {
      let a,
        t,
        l,
        r,
        o,
        d,
        u,
        p,
        m,
        f,
        h,
        x,
        _,
        g,
        b,
        A,
        y = (0, i.c)(43),
        { canStartApplication: j, status: v, onStart: w, onDelete: S, starting: N, startFailed: C, deleting: k } = e,
        P = void 0 !== N && N,
        E = void 0 !== C && C,
        M = void 0 !== k && k,
        R = (0, n.useId)()
      y[0] === Symbol.for("react.memo_cache_sentinel") ? ((a = { preview: !1 }), (y[0] = a)) : (a = y[0])
      let { data: O } = (0, c.YL)(void 0, a),
        L = "start" === v && !j
      if ("loading" === v) {
        let e
        return (
          y[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(tY.y, { containerClassName: "self-center" })), (y[1] = e))
            : (e = y[1]),
          e
        )
      }
      if (ek(O)) {
        let e
        ;(y[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(T.A, {
              id: "rosalind.labEntrypoint.organizationAcademicPlanApprovalDescription",
              defaultMessage:
                "You\u2019ll get the {rosalind} Academic Plan promotional plan for your lab\u2019s new or existing workspace. <learnMore>Learn more</learnMore>",
              values: { rosalind: "Rosalind", learnMore: eE },
            })),
            (y[3] = e))
          : (e = y[3]),
          (t = e))
      } else {
        let e
        ;(y[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(T.A, {
              id: "rosalind.labEntrypoint.academicPlanApprovalDescription",
              defaultMessage:
                "You\u2019ll need to upgrade to a business plan. You\u2019ll get the {rosalind} Academic Plan promotional plan for your lab\u2019s new or existing workspace. <learnMore>Learn more</learnMore>",
              values: { rosalind: "Rosalind", learnMore: eE },
            })),
            (y[2] = e))
          : (e = y[2]),
          (t = e))
      }
      ;(y[4] === Symbol.for("react.memo_cache_sentinel") ? ((l = (0, s.jsx)(eM, {})), (y[4] = l)) : (l = y[4]),
        y[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, s.jsx)("h2", {
              className: "font-medium",
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labEntrypoint.approvalHeading",
                defaultMessage: "Once you\u2019re approved",
              }),
            })),
            (y[5] = r))
          : (r = y[5]),
        y[6] !== t
          ? ((o = (0, s.jsxs)("section", {
              className: "flex flex-col gap-2",
              children: [r, (0, s.jsx)("p", { className: "leading-relaxed text-secondary", children: t })],
            })),
            (y[6] = t),
            (y[7] = o))
          : (o = y[7]),
        y[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, s.jsx)("h2", {
              className: "font-medium",
              children: (0, s.jsx)(T.A, {
                id: "rosalind.labEntrypoint.requirementsHeading",
                defaultMessage: "What you\u2019ll need",
              }),
            })),
            (y[8] = d))
          : (d = y[8]),
        y[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, s.jsxs)("section", {
              className: "flex flex-col gap-3 rounded-xl bg-secondary-soft p-5 text-sm leading-normal text-default",
              children: [
                d,
                (0, s.jsxs)("ul", {
                  className: "flex list-disc flex-col gap-2.5 ps-4.5 text-secondary",
                  children: [
                    (0, s.jsx)("li", {
                      children: (0, s.jsx)(T.A, {
                        id: "rosalind.labEntrypoint.labDetails",
                        defaultMessage: "Your lab\u2019s name and website",
                      }),
                    }),
                    (0, s.jsx)("li", {
                      children: (0, s.jsx)(T.A, {
                        id: "rosalind.labEntrypoint.memberEmails",
                        defaultMessage: "Proposed members\u2019 email addresses",
                      }),
                    }),
                    (0, s.jsx)("li", {
                      children: (0, s.jsx)(T.A, {
                        id: "rosalind.labEntrypoint.researchPlans",
                        defaultMessage: "Research plans and intended use",
                      }),
                    }),
                    (0, s.jsx)("li", {
                      children: (0, s.jsx)(T.A, {
                        id: "rosalind.labEntrypoint.safeguards",
                        defaultMessage: "Access locations and research safeguards",
                      }),
                    }),
                  ],
                }),
              ],
            })),
            (y[9] = u))
          : (u = y[9]),
        y[10] !== R || y[11] !== L
          ? ((p =
              L &&
              (0, s.jsx)("p", {
                id: R,
                className: "text-sm text-danger select-text",
                role: "alert",
                children: (0, s.jsx)(T.A, {
                  id: "rosalind.labEntrypoint.eligibleEmailOrEduWorkspace",
                  defaultMessage:
                    "To apply, sign in with a valid .edu or .org email address, or sign in to a ChatGPT Edu workspace with a valid email address",
                }),
              })),
            (y[10] = R),
            (y[11] = L),
            (y[12] = p))
          : (p = y[12]),
        y[13] !== E || y[14] !== v
          ? ((m =
              (E || "error" === v) &&
              (0, s.jsx)("p", {
                className: "text-sm text-danger select-text",
                role: "alert",
                children:
                  "error" === v
                    ? (0, s.jsx)(T.A, {
                        id: "rosalind.labEntrypoint.loadApplicationFailed",
                        defaultMessage: "We couldn\u2019t check for existing applications. Please try again.",
                      })
                    : (0, s.jsx)(T.A, {
                        id: "rosalind.labEntrypoint.createDraftFailed",
                        defaultMessage: "We couldn\u2019t start your application. Please try again.",
                      }),
              })),
            (y[13] = E),
            (y[14] = v),
            (y[15] = m))
          : (m = y[15]))
      let D = L ? R : void 0,
        W = L || M
      return (
        y[16] !== v
          ? ((f =
              "error" === v &&
              (0, s.jsx)(T.A, { id: "rosalind.labEntrypoint.retryApplications", defaultMessage: "Try again" })),
            (y[16] = v),
            (y[17] = f))
          : (f = y[17]),
        y[18] !== v
          ? ((h =
              "continue" === v &&
              (0, s.jsx)(T.A, {
                id: "rosalind.labEntrypoint.continueApplication",
                defaultMessage: "Continue application",
              })),
            (y[18] = v),
            (y[19] = h))
          : (h = y[19]),
        y[20] !== v
          ? ((x =
              "start" === v &&
              (0, s.jsx)(T.A, { id: "rosalind.labEntrypoint.startApplication", defaultMessage: "Start application" })),
            (y[20] = v),
            (y[21] = x))
          : (x = y[21]),
        y[22] !== w || y[23] !== P || y[24] !== D || y[25] !== W || y[26] !== f || y[27] !== h || y[28] !== x
          ? ((_ = (0, s.jsxs)(I.$, {
              className: "w-full self-start sm:w-auto",
              color: "primary",
              "aria-busy": P,
              "aria-describedby": D,
              disabled: W,
              loading: P,
              size: "beaconAction",
              onClick: w,
              children: [f, h, x],
            })),
            (y[22] = w),
            (y[23] = P),
            (y[24] = D),
            (y[25] = W),
            (y[26] = f),
            (y[27] = h),
            (y[28] = x),
            (y[29] = _))
          : (_ = y[29]),
        y[30] !== M || y[31] !== S || y[32] !== P || y[33] !== v
          ? ((g =
              "continue" === v &&
              null != S &&
              (0, s.jsx)(I.$, {
                className: "w-full self-start sm:w-auto",
                color: "dangerOutline",
                disabled: P,
                loading: M,
                size: "beaconAction",
                onClick: S,
                children: (0, s.jsx)(T.A, {
                  id: "rosalind.labEntrypoint.deleteDraft",
                  defaultMessage: "Delete application",
                }),
              })),
            (y[30] = M),
            (y[31] = S),
            (y[32] = P),
            (y[33] = v),
            (y[34] = g))
          : (g = y[34]),
        y[35] !== _ || y[36] !== g
          ? ((b = (0, s.jsxs)("div", { className: "flex flex-wrap items-center gap-3", children: [_, g] })),
            (y[35] = _),
            (y[36] = g),
            (y[37] = b))
          : (b = y[37]),
        y[38] !== p || y[39] !== m || y[40] !== b || y[41] !== o
          ? ((A = (0, s.jsxs)("div", {
              className:
                "flex flex-col gap-6 rounded-2xl border border-default bg-surface p-4.5 text-sm text-default select-text sm:p-6",
              children: [l, o, u, p, m, b],
            })),
            (y[38] = p),
            (y[39] = m),
            (y[40] = b),
            (y[41] = o),
            (y[42] = A))
          : (A = y[42]),
        A
      )
    }
    function tK(e) {
      let a,
        t,
        n,
        r,
        c = (0, i.c)(12),
        { canStartApplication: d } = e,
        { accountId: u, userId: p } = (0, o.As)()
      return (
        c[0] !== u || c[1] !== p ? ((a = JSON.stringify([u, p])), (c[0] = u), (c[1] = p), (c[2] = a)) : (a = c[2]),
        c[3] !== u || c[4] !== p ? ((t = { accountId: u, userId: p }), (c[3] = u), (c[4] = p), (c[5] = t)) : (t = c[5]),
        c[6] !== d ? ((n = (0, s.jsx)(tX, { canStartApplication: d })), (c[6] = d), (c[7] = n)) : (n = c[7]),
        c[8] !== a || c[9] !== t || c[10] !== n
          ? ((r = (0, s.jsx)(l.Ui, { scope: $, value: t, children: n }, a)),
            (c[8] = a),
            (c[9] = t),
            (c[10] = n),
            (c[11] = r))
          : (r = c[11]),
        r
      )
    }
    function tX(e) {
      let a,
        t,
        c,
        d,
        u,
        m,
        w,
        S,
        T,
        N,
        I,
        C,
        k,
        P,
        E,
        M,
        R,
        O,
        L,
        D,
        W = (0, i.c)(165),
        { canStartApplication: U } = e,
        B = (0, l.gh)($),
        G = (0, r.zy)(),
        H = (0, r.Zp)(),
        q = (0, h.A)(),
        [Y] = (0, r.ok)(),
        { accountId: V, email: K, userId: X, isLoading: Z } = (0, o.As)(),
        J = (0, j.Y)(),
        Q = (0, l._U)(p.JW, "3428714435"),
        ee = (0, n.useRef)(null),
        ea = (0, n.useRef)(null),
        [et, es] = (0, n.useState)(!1),
        [ei, el] = (0, n.useState)(0),
        [en, er] = (0, n.useState)(null),
        [ec, ed] = (0, n.useState)(null),
        [eu, ep] = (0, n.useState)(null),
        [em, ef] = (0, n.useState)(null),
        [eh, ex] = (0, n.useState)(null),
        e_ = (0, l.Ul)(F),
        { data: eg, isPending: eb, isFetching: eA, isError: ey, refetch: ej } = (0, l.Ul)(aT),
        { mutate: ev, isPending: eS, isError: eT } = (0, l.Ul)(aI),
        { isPending: eN } = (0, l.Ul)(aC),
        { isPending: eI } = (0, l.Ul)(aP),
        { isPending: eC } = (0, l.Ul)(aL),
        { data: ek, isPending: eP, isSuccess: eE } = (0, l.Ul)(aD),
        { mutate: eM, isPending: eR, isError: eL } = (0, l.Ul)(ak),
        { mutate: eD, isPending: eW, isError: eU } = (0, l.Ul)(aE),
        { mutate: eB, isPending: eG, isError: e$ } = (0, l.Ul)(aO),
        eF = (0, n.useRef)(null)
      ;(W[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = () => () => eF.current?.abort()), (W[0] = a))
        : (a = W[0]),
        W[1] !== V || W[2] !== eh || W[3] !== et
          ? ((t = [V, eh, et]), (W[1] = V), (W[2] = eh), (W[3] = et), (W[4] = t))
          : (t = W[4]),
        (0, n.useEffect)(a, t))
      let ez = null != eg && "draft" !== eg.state && "submitting" !== eg.state ? eg : null
      ;(W[5] !== e_ || W[6] !== eg || W[7] !== eA || W[8] !== ey || W[9] !== eb
        ? ((c = "start"),
          null != e_
            ? (c = "continue")
            : eb || eA
              ? (c = "loading")
              : ey
                ? (c = "error")
                : null != eg && (c = "continue"),
          (W[5] = e_),
          (W[6] = eg),
          (W[7] = eA),
          (W[8] = ey),
          (W[9] = eb),
          (W[10] = c))
        : (c = W[10]),
        W[11] !== B
          ? ((d = function (e) {
              ;(B.set(z, null),
                es(!0),
                ex(e),
                ee.current?.closest("main")?.parentElement?.scrollTo({ top: 0, behavior: "instant" }))
            }),
            (W[11] = B),
            (W[12] = d))
          : (d = W[12]))
      let eq = d
      if (
        W[13] !== V ||
        W[14] !== U ||
        W[15] !== ev ||
        W[16] !== K ||
        W[17] !== c ||
        W[18] !== eg ||
        W[19] !== et ||
        W[20] !== eN ||
        W[21] !== eS ||
        W[22] !== ej ||
        W[23] !== B ||
        W[24] !== X
      ) {
        function eY(e, a, t) {
          let s = void 0 === t ? "lab" : t
          ;((0, b.yy)(B, f.op, {
            flow: "CHATGPT_WEB_ROSALIND_APPLICATION_FLOW_LAB",
            surface: "CHATGPT_WEB_ROSALIND_APPLICATION_SURFACE_FORM",
            action: "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_START_APPLICATION",
            result: e,
            startKind: a,
            step: tm.entry,
            targetStep: tm[s],
            failureReason:
              "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_UNCONFIRMED" === e
                ? "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_REQUEST_FAILED"
                : void 0,
          }),
            "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_SUCCEEDED" === e && ex(s))
        }
        ;((u = function () {
          if (!eS && !eN && "loading" !== c) {
            if ("error" === c) {
              ;(et ||
                (0, b.yy)(B, f.op, {
                  flow: "CHATGPT_WEB_ROSALIND_APPLICATION_FLOW_LAB",
                  surface: "CHATGPT_WEB_ROSALIND_APPLICATION_SURFACE_FORM",
                  step: tm.entry,
                  action: "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_RETRY_STATUS",
                  result: "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_STARTED",
                }),
                ej().then(() => {
                  B.get(x.chatGptAuthenticatedAccountId$) === V && B.get(x.chatGptAuthenticatedUserId$) === X && el(tZ)
                }))
              return
            }
            if (
              (es(!1), null != eg && (null == B.get(F) || "submitting" === eg.state) && eo(B, eg), null != B.get(F))
            ) {
              let e = "review",
                a = B.get(F)?.state !== "submitting"
              ;(a && !B.get(ag)
                ? (e = "lab")
                : a && !B.get(ab)
                  ? (e = "research")
                  : a && !B.get(aA, K)
                    ? (e = "members")
                    : a && !B.get(ay) && (e = "locations"),
                eY(
                  "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_SUCCEEDED",
                  "CHATGPT_WEB_ROSALIND_APPLICATION_START_KIND_RESUME",
                  e,
                ))
              return
            }
            U &&
              (null == ea.current && (ea.current = crypto.randomUUID()),
              ev(
                { accountId: V, idempotencyKey: ea.current },
                {
                  onSuccess: () =>
                    eY(
                      "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_SUCCEEDED",
                      "CHATGPT_WEB_ROSALIND_APPLICATION_START_KIND_NEW",
                    ),
                  onError: () =>
                    eY(
                      "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_UNCONFIRMED",
                      "CHATGPT_WEB_ROSALIND_APPLICATION_START_KIND_NEW",
                    ),
                },
              ))
          }
        }),
          (W[13] = V),
          (W[14] = U),
          (W[15] = ev),
          (W[16] = K),
          (W[17] = c),
          (W[18] = eg),
          (W[19] = et),
          (W[20] = eN),
          (W[21] = eS),
          (W[22] = ej),
          (W[23] = B),
          (W[24] = X),
          (W[25] = u))
      } else u = W[25]
      W[26] === Symbol.for("react.memo_cache_sentinel")
        ? ((m = function () {
            eF.current?.abort()
            let e = new AbortController()
            return ((eF.current = e), e)
          }),
          (W[26] = m))
        : (m = W[26])
      let eV = m
      W[27] !== V || W[28] !== eB || W[29] !== J || W[30] !== G || W[31] !== H
        ? ((w = function (e, a) {
            null != V &&
              eB(
                { accountId: V, application: e, appearance: !0 === J ? "dark" : "light", signal: a.signal },
                {
                  onSuccess: (e) => {
                    a.signal.aborted ||
                      ("tag" in e && "custom_checkout_session" === e.tag
                        ? H((0, g.L7)(e), { state: { checkoutReturnLocation: G } })
                        : null != e.url && window.location.assign(e.url))
                  },
                },
              )
          }),
          (W[27] = V),
          (W[28] = eB),
          (W[29] = J),
          (W[30] = G),
          (W[31] = H),
          (W[32] = w))
        : (w = W[32])
      let eK = w
      W[33] !== V || W[34] !== et || W[35] !== B || W[36] !== X
        ? ((S = function (e, a, t) {
            et ||
              B.get(x.chatGptAuthenticatedAccountId$) !== V ||
              B.get(x.chatGptAuthenticatedUserId$) !== X ||
              (0, b.yy)(B, f.op, {
                flow: "CHATGPT_WEB_ROSALIND_APPLICATION_FLOW_LAB",
                surface: "CHATGPT_WEB_ROSALIND_APPLICATION_SURFACE_STATUS",
                action: e,
                result: a,
                failureReason: t,
              })
          }),
          (W[33] = V),
          (W[34] = et),
          (W[35] = B),
          (W[36] = X),
          (W[37] = S))
        : (S = W[37])
      let eX = S,
        eZ = !1,
        eJ = !1
      if (null != ez && "entry" !== eh) {
        let e,
          a,
          t,
          i,
          l,
          n,
          r,
          o,
          c,
          d,
          u,
          p = en === ez.id
        ;(W[39] !== p || W[40] !== ez ? ((e = eH(ez, p)), (W[39] = p), (W[40] = ez), (W[41] = e)) : (e = W[41]),
          (eJ = e),
          W[42] !== et || W[43] !== ez.id
            ? ((a = (0, s.jsx)(tf, { isDebugging: et }, ez.id)), (W[42] = et), (W[43] = ez.id), (W[44] = a))
            : (a = W[44]))
        let m = `${ez.id}:${ez.state}`
        ;(W[45] !== eA || W[46] !== ej || W[47] !== p
          ? ((t = p
              ? {
                  refresh: () => {
                    ej().then((e) => {
                      let { data: a, isSuccess: t } = e
                      t &&
                        a?.can_start_activation === !0 &&
                        (a.uses_workspace_group || null != a.workspace_group) &&
                        er(null)
                    })
                  },
                  refreshing: eA,
                }
              : void 0),
            (W[45] = eA),
            (W[46] = ej),
            (W[47] = p),
            (W[48] = t))
          : (t = W[48]),
          W[49] !== eX
            ? ((i = () =>
                eX(
                  "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_OPEN_WORKSPACE",
                  "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_STARTED",
                )),
              (W[49] = eX),
              (W[50] = i))
            : (i = W[50]),
          W[51] === Symbol.for("react.memo_cache_sentinel")
            ? ((l = () => eF.current?.abort()), (W[51] = l))
            : (l = W[51]),
          W[52] !== eD || W[53] !== V || W[54] !== eK || W[55] !== ez
            ? ((n = (e) => {
                if (null == V) return
                let a = eV()
                eD(
                  { accountId: V, application: ez, consent: e, signal: a.signal },
                  {
                    onSuccess: (e) => {
                      a.signal.aborted ||
                        null != e.created_workspace_id ||
                        null != e.selected_existing_workspace_id ||
                        e.workspace_group?.completed ||
                        (!0 === e.can_start_checkout &&
                        !0 !== e.can_select_existing_workspace &&
                        !0 !== ez.can_select_existing_workspace
                          ? eK(e, a)
                          : er(e.id))
                    },
                  },
                )
              }),
              (W[52] = eD),
              (W[53] = V),
              (W[54] = eK),
              (W[55] = ez),
              (W[56] = n))
            : (n = W[56]),
          W[57] !== eK || W[58] !== ez
            ? ((r = () => eK(ez, eV())), (W[57] = eK), (W[58] = ez), (W[59] = r))
            : (r = W[59]))
        let f = e$ || eU,
          h = eG || eW
        ;(W[60] !== V || W[61] !== B || W[62] !== ez
          ? ((o =
              null == V
                ? void 0
                : async (e) => {
                    await B.get(aL).mutateAsync({ accountId: V, application: ez, request: e })
                  }),
            (W[60] = V),
            (W[61] = B),
            (W[62] = ez),
            (W[63] = o))
          : (o = W[63]),
          W[64] !== eX || W[65] !== ez
            ? ((c = () => {
                ;(eX(
                  "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_CANCELLATION_CONFIRMATION",
                  "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_STARTED",
                ),
                  ef(ez))
              }),
              (W[64] = eX),
              (W[65] = ez),
              (W[66] = c))
            : (c = W[66]),
          W[67] !== ez ||
          W[68] !== t ||
          W[69] !== i ||
          W[70] !== n ||
          W[71] !== r ||
          W[72] !== f ||
          W[73] !== h ||
          W[74] !== o ||
          W[75] !== c ||
          W[76] !== m
            ? ((d = (0, s.jsx)(
                tc,
                {
                  application: ez,
                  postConsentWorkspaceOptions: t,
                  onOpenWorkspace: i,
                  onCancelCheckout: l,
                  onAcceptTerms: n,
                  onCreateWorkspace: r,
                  checkoutFailed: f,
                  checkoutPending: h,
                  onSaveRetentionRequest: o,
                  onCancel: c,
                },
                m,
              )),
              (W[67] = ez),
              (W[68] = t),
              (W[69] = i),
              (W[70] = n),
              (W[71] = r),
              (W[72] = f),
              (W[73] = h),
              (W[74] = o),
              (W[75] = c),
              (W[76] = m),
              (W[77] = d))
            : (d = W[77]),
          W[78] !== d || W[79] !== a
            ? ((u = (0, s.jsxs)(s.Fragment, { children: [a, d] })), (W[78] = d), (W[79] = a), (W[80] = u))
            : (u = W[80]),
          (T = u))
      } else if (null != eh && "entry" !== eh && "submitted" !== eh && (et || null != e_)) {
        let e,
          a,
          t,
          i = eg?.state === "submitting" ? "review" : eh
        ;(W[81] === Symbol.for("react.memo_cache_sentinel") ? ((e = () => ex(null)), (W[81] = e)) : (e = W[81]),
          W[82] !== eq
            ? ((a = (e) => {
                e ? eq("entry") : (es(!1), ex(null))
              }),
              (W[82] = eq),
              (W[83] = a))
            : (a = W[83]),
          W[84] !== et || W[85] !== i || W[86] !== a
            ? ((t = (0, s.jsx)(tH, { selectedTab: i, isDebugging: et, onStepChange: ex, onSubmitted: e, onBack: a })),
              (W[84] = et),
              (W[85] = i),
              (W[86] = a),
              (W[87] = t))
            : (t = W[87]),
          (T = t))
      } else {
        let e, a, t, i
        ;((eZ = !0),
          W[88] !== et
            ? ((e = (0, s.jsx)(th, { step: "entry", isDebugging: et })), (W[88] = et), (W[89] = e))
            : (e = W[89]),
          W[90] !== e_ || W[91] !== eg || W[92] !== eX || W[93] !== ez
            ? ((a =
                null == ez
                  ? () => {
                      let e = eg?.state === "submitting" ? eg : (e_ ?? eg)
                      null != e &&
                        ("submitting" === e.state
                          ? (eX(
                              "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_CANCELLATION_CONFIRMATION",
                              "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_STARTED",
                            ),
                            ef(e))
                          : ep(e))
                    }
                  : void 0),
              (W[90] = e_),
              (W[91] = eg),
              (W[92] = eX),
              (W[93] = ez),
              (W[94] = a))
            : (a = W[94]),
          W[95] !== U || W[96] !== c || W[97] !== eN || W[98] !== eT || W[99] !== eS || W[100] !== u || W[101] !== a
            ? ((t = (0, s.jsx)(tV, {
                canStartApplication: U,
                status: c,
                onStart: u,
                onDelete: a,
                starting: eS,
                startFailed: eT,
                deleting: eN,
              })),
              (W[95] = U),
              (W[96] = c),
              (W[97] = eN),
              (W[98] = eT),
              (W[99] = eS),
              (W[100] = u),
              (W[101] = a),
              (W[102] = t))
            : (t = W[102]),
          W[103] !== e || W[104] !== t
            ? ((i = (0, s.jsxs)(s.Fragment, { children: [e, t] })), (W[103] = e), (W[104] = t), (W[105] = i))
            : (i = W[105]),
          (T = i))
      }
      W[106] !== Y ? ((N = Y.get("embedded")), (W[106] = Y), (W[107] = N)) : (N = W[107])
      let eQ = "codex" === N
      ;(W[108] !== eR || W[109] !== eN || W[110] !== eS || W[111] !== eC || W[112] !== B
        ? ((I = () => {
            eS ||
              eN ||
              eR ||
              eC ||
              B.get(aP).isPending ||
              B.get(aD).isPending ||
              (B.set(z, null),
              es(!1),
              ex("entry"),
              ee.current?.closest("main")?.parentElement?.scrollTo({ top: 0, behavior: "instant" }))
          }),
          (W[108] = eR),
          (W[109] = eN),
          (W[110] = eS),
          (W[111] = eC),
          (W[112] = B),
          (W[113] = I))
        : (I = W[113]),
        W[114] !== eJ ? ((C = !eJ && (0, s.jsx)(y.Z, {})), (W[114] = eJ), (W[115] = C)) : (C = W[115]),
        W[116] !== Q ? ((k = !1), (W[116] = Q), (W[117] = k)) : (k = W[117]))
      let e0 = Z || eb || eA ? "loading" : c
      return (
        W[118] !== U || W[119] !== ei || W[120] !== et || W[121] !== eZ || W[122] !== e0
          ? ((P = (0, s.jsx)(tu, {
              status: e0,
              canStartApplication: U,
              retryCount: ei,
              isDebugging: et,
              isVisible: eZ,
            })),
            (W[118] = U),
            (W[119] = ei),
            (W[120] = et),
            (W[121] = eZ),
            (W[122] = e0),
            (W[123] = P))
          : (P = W[123]),
        W[124] !== eN || W[125] !== eS || W[126] !== eI || W[127] !== eC || W[128] !== eP
          ? ((E = !1), (W[124] = eN), (W[125] = eS), (W[126] = eI), (W[127] = eC), (W[128] = eP), (W[129] = E))
          : (E = W[129]),
        W[130] !== em ||
        W[131] !== eu ||
        W[132] !== eh ||
        W[133] !== ec ||
        W[134] !== et ||
        W[135] !== eE ||
        W[136] !== ez ||
        W[137] !== ek?.id
          ? ((M =
              !et &&
              "entry" !== eh &&
              eE &&
              null != ez &&
              ek?.id === ez.id &&
              ec !== ez.id &&
              eO(ez) &&
              null == em &&
              null == eu &&
              (0, s.jsx)(ew, { onClose: () => ed(ez.id) })),
            (W[130] = em),
            (W[131] = eu),
            (W[132] = eh),
            (W[133] = ec),
            (W[134] = et),
            (W[135] = eE),
            (W[136] = ez),
            (W[137] = ek?.id),
            (W[138] = M))
          : (M = W[138]),
        W[139] !== V ||
        W[140] !== em ||
        W[141] !== eM ||
        W[142] !== eL ||
        W[143] !== q ||
        W[144] !== eR ||
        W[145] !== eX ||
        W[146] !== B
          ? ((R =
              null != em &&
              (0, s.jsx)(v.v, {
                pending: eR,
                failed: eL,
                onClose: () => {
                  ;(eX(
                    "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_CANCELLATION_CONFIRMATION",
                    "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_CANCELLED",
                  ),
                    ef(null))
                },
                onConfirm: () => {
                  B.get(ak).isPending ||
                    (eX(
                      "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_CANCELLATION_CONFIRMATION",
                      "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_SUCCEEDED",
                    ),
                    eX(
                      "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_CANCEL",
                      "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_STARTED",
                    ),
                    eM(
                      { accountId: V, application: em },
                      {
                        onSuccess: () => {
                          ;(eX(
                            "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_CANCEL",
                            "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_SUCCEEDED",
                          ),
                            (ea.current = null),
                            ex(null),
                            es(!1),
                            ef(null),
                            B.get(_.Id).success(
                              q.formatMessage({
                                id: "rosalind.cancelApplication.succeeded",
                                defaultMessage: "Application canceled",
                              }),
                            ))
                        },
                        onError: () => {
                          eX(
                            "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_TYPE_CANCEL",
                            "CHATGPT_WEB_ROSALIND_APPLICATION_ACTION_RESULT_UNCONFIRMED",
                            "CHATGPT_WEB_ROSALIND_APPLICATION_FAILURE_REASON_REQUEST_FAILED",
                          )
                        },
                      },
                    ))
                },
              })),
            (W[139] = V),
            (W[140] = em),
            (W[141] = eM),
            (W[142] = eL),
            (W[143] = q),
            (W[144] = eR),
            (W[145] = eX),
            (W[146] = B),
            (W[147] = R))
          : (R = W[147]),
        W[148] !== eu || W[149] !== et
          ? ((O =
              null != eu &&
              (0, s.jsx)(tq, {
                application: eu,
                isDebugging: et,
                onClose: () => ep(null),
                onDeleted: () => {
                  ;((ea.current = null), ep(null))
                },
              })),
            (W[148] = eu),
            (W[149] = et),
            (W[150] = O))
          : (O = W[150]),
        W[151] !== T ||
        W[152] !== C ||
        W[153] !== k ||
        W[154] !== P ||
        W[155] !== E ||
        W[156] !== M ||
        W[157] !== R ||
        W[158] !== O
          ? ((L = (0, s.jsxs)("div", {
              ref: ee,
              className: "flex flex-col gap-8",
              children: [C, k, P, T, E, M, R, O],
            })),
            (W[151] = T),
            (W[152] = C),
            (W[153] = k),
            (W[154] = P),
            (W[155] = E),
            (W[156] = M),
            (W[157] = R),
            (W[158] = O),
            (W[159] = L))
          : (L = W[159]),
        W[160] !== L || W[161] !== eQ || W[162] !== I || W[163] !== eJ
          ? ((D = (0, s.jsx)(A.x, { embedded: eQ, workspaceActivation: eJ, onHome: I, children: L })),
            (W[160] = L),
            (W[161] = eQ),
            (W[162] = I),
            (W[163] = eJ),
            (W[164] = D))
          : (D = W[164]),
        D
      )
    }
    function tZ(e) {
      return e + 1
    }
    let tJ = "1062673654"
    function tQ() {
      let e,
        a,
        t,
        f,
        h,
        x,
        _,
        g = (0, i.c)(26),
        b = (0, r.Zp)(),
        { accountId: A, email: y, userId: j, isLoading: v } = (0, o.As)()
      g[0] !== y ? ((e = ax.safeParse(y)), (g[0] = y), (g[1] = e)) : (e = g[1])
      let w = e.success
      g[2] === Symbol.for("react.memo_cache_sentinel") ? ((a = { preview: !1 }), (g[2] = a)) : (a = g[2])
      let { data: S, isLoading: T, isError: N } = (0, c.YL)(void 0, a),
        I = (0, l._U)(p.JW, tJ),
        C = (0, l._U)(p.dx, tJ),
        k = (0, l._U)(p.JW, "3428714435"),
        P = (0, l.Ul)(p.RS)
      g[3] !== S ||
      g[4] !== N ||
      g[5] !== A ||
      g[6] !== T ||
      g[7] !== k ||
      g[8] !== C ||
      g[9] !== w ||
      g[10] !== P ||
      g[11] !== v
        ? ((t =
            !v &&
            w &&
            !P &&
            !C &&
            !T &&
            !N &&
            S?.id === A &&
            S?.structure === "workspace" &&
            (0, m.J8)(S.plan_type) &&
            !k),
          (g[3] = S),
          (g[4] = N),
          (g[5] = A),
          (g[6] = T),
          (g[7] = k),
          (g[8] = C),
          (g[9] = w),
          (g[10] = P),
          (g[11] = v),
          (g[12] = t))
        : (t = g[12])
      let E = t
      if (
        (g[13] !== b || g[14] !== E
          ? ((f = () => {
              E &&
                ((0, d.E0)({ href: "https://chatgpt.com/rosalind/application", initiator: "external_link" }),
                b("/", { replace: !0 }))
            }),
            (h = [E, b]),
            (g[13] = b),
            (g[14] = E),
            (g[15] = f),
            (g[16] = h))
          : ((f = g[15]), (h = g[16])),
        (0, n.useEffect)(f, h),
        v || P || C || T || E)
      ) {
        let e
        return (
          g[17] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(u.LoadingPage, { fillParent: !0 })), (g[17] = e))
            : (e = g[17]),
          e
        )
      }
      if (!w || !I || N || null == S || S.id !== A) {
        let e
        return (
          g[18] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(r.C5, { to: "/", replace: !0 })), (g[18] = e))
            : (e = g[18]),
          e
        )
      }
      g[19] !== S || g[20] !== k || g[21] !== y || g[22] !== j
        ? ((x =
            null != j &&
            (k || /\.(edu|org)$/i.test(y ?? "") || ("workspace" === S.structure && (0, m.V$)(S.plan_type)))),
          (g[19] = S),
          (g[20] = k),
          (g[21] = y),
          (g[22] = j),
          (g[23] = x))
        : (x = g[23])
      let M = x
      return (
        g[24] !== M ? ((_ = (0, s.jsx)(tK, { canStartApplication: M })), (g[24] = M), (g[25] = _)) : (_ = g[25]),
        _
      )
    }
  },
  Y5dp(e, a, t) {
    let s = (0, t("xvF4").a)({
      name: "arrow-left-md-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 3.682251, y: 4.14209, width: 8.843018, height: 7.716309 },
        visualBounds: { x: 3.682251, y: 4.14209, width: 8.843018, height: 7.716309 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.682251, y: 4.14209, width: 8.843018, height: 7.716309 },
        center: { x: 8.10376, y: 8.000244 },
        insets: { top: 4.14209, right: 3.474731, bottom: 4.141601, left: 3.682251 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.10376, y: 8.000244 }, foreground: { x: 8.10376, y: 8.000244 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M6.9625 4.3c0.2-0.2125 0.5375-0.2125 0.7375 0 0.2125 0.2 0.2125 0.5375 0 0.7375l-2.4375 2.4375h6.7375c0.2875 0 0.525 0.2375 0.525 0.525 0 0.2875-0.2375 0.525-0.525 0.525h-6.7375l2.4375 2.4375c0.2125 0.2 0.2125 0.5375 0 0.7375-0.2 0.2125-0.5375 0.2125-0.7375 0l-2.975-2.975c-0.4-0.4-0.4-1.05 0-1.45l2.975-2.975z" fill="currentColor"/>',
      ],
    })
    t.d(a, {}, { x: s })
  },
  bB1q(e, a, t) {
    let s = (0, t("xvF4").a)({
      name: "person-group-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 0.203003, y: 4.21582, width: 19.587036, height: 11.835449 },
        visualBounds: { x: 0.203003, y: 4.21582, width: 19.587036, height: 11.835449 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.203003, y: 4.21582, width: 19.587036, height: 11.835449 },
        center: { x: 9.996521, y: 10.133545 },
        insets: { top: 4.21582, right: 0.209961, bottom: 3.948731, left: 0.203003 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 9.996521, y: 10.133545 },
          foreground: { x: 9.996521, y: 10.133545 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10 10.8125c2.59375 0 4.71875 1.98438 4.9375 4.51563 0.03125 0.35937-0.25 0.6875-0.60937 0.71875-0.35938 0.03125-0.6875-0.23438-0.71875-0.60938-0.15625-1.84375-1.71875-3.29687-3.60938-3.29687-1.89062 0-3.45312 1.45312-3.60937 3.29687-0.03125 0.375-0.35938 0.64063-0.71875 0.60938-0.375-0.03125-0.64063-0.35938-0.60938-0.71875 0.21875-2.53125 2.34375-4.51563 4.9375-4.51563z" fill="currentColor"/> <path d="M4.14063 11.07813c0.375-0.01563 0.6875 0.26562 0.71875 0.625 0.01562 0.375-0.26563 0.6875-0.625 0.71875-1.4375 0.07812-2.57813 1.21875-2.70313 2.64062-0.03125 0.35938-0.35937 0.64063-0.71875 0.60938-0.375-0.04688-0.64062-0.35938-0.60937-0.73438 0.1875-2.0625 1.85937-3.71875 3.9375-3.85937z" fill="currentColor"/> <path d="M15.84375 11.07813c2.09375 0.14062 3.76563 1.79687 3.9375 3.85937 0.03125 0.375-0.23437 0.6875-0.59375 0.73438-0.375 0.03125-0.6875-0.25-0.71875-0.60938-0.125-1.42187-1.28125-2.54687-2.70312-2.64062-0.375-0.03125-0.65625-0.34375-0.625-0.71875 0.01562-0.35938 0.34375-0.64063 0.70312-0.625z" fill="currentColor"/> <path d="M3.34375 5.5c1.28125 0 2.32813 1.04688 2.32813 2.32813 0 1.29687-1.04688 2.34375-2.32813 2.34375-1.29687 0-2.34375-1.04688-2.34375-2.34375 0-1.28125 1.04688-2.32813 2.34375-2.32813zM3.34375 6.82813c-0.5625 0-1 0.45312-1 1 0 0.5625 0.4375 1 1 1 0.54688 0 1-0.4375 1-1 0-0.54688-0.45312-1-1-1z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M16.65625 5.5c1.28125 0 2.32813 1.04688 2.32813 2.32813 0 1.29687-1.04688 2.34375-2.32813 2.34375-1.28125 0-2.32812-1.04688-2.32812-2.34375 0-1.28125 1.04687-2.32813 2.32812-2.32813zM16.65625 6.82813c-0.54687 0-1 0.45312-1 1 0 0.5625 0.45313 1 1 1 0.54688 0 1-0.4375 1-1 0-0.54688-0.45312-1-1-1z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M10 4.21875c1.59375 0 2.875 1.28125 2.875 2.875 0 1.59375-1.28125 2.875-2.875 2.875-1.59375 0-2.875-1.28125-2.875-2.875 0-1.59375 1.28125-2.875 2.875-2.875zM10 5.54688c-0.85937 0-1.54687 0.6875-1.54687 1.54687 0 0.85938 0.6875 1.54688 1.54687 1.54688 0.85938 0 1.54688-0.6875 1.54688-1.54688 0-0.85937-0.6875-1.54687-1.54688-1.54687z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    t.d(a, {}, { Z: s })
  },
}
//# sourceMappingURL=977514.1a7dcb779b.js.map
