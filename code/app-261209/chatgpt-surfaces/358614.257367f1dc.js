export const __rspack_esm_ids = [358614]
export const __webpack_modules__ = {
  hDOn(e, s, t) {
    var a = t("alUj"),
      r = t("niyd"),
      o = t("Fpq9")
    t.d(
      s,
      {},
      {
        i: function (e) {
          let s,
            t,
            l,
            n,
            i = (0, r.c)(12),
            { title: c, subtitle: d, detail: u, actions: m } = e
          return (
            i[0] !== c
              ? ((s = (0, a.jsx)(o.DZ, { children: (0, a.jsx)("bdi", { children: c }) })), (i[0] = c), (i[1] = s))
              : (s = i[1]),
            i[2] !== d || i[3] !== c
              ? ((t =
                  d &&
                  d !== c &&
                  (0, a.jsx)("p", {
                    className: "text-base/6 wrap-anywhere text-secondary",
                    children: (0, a.jsx)("bdi", { children: d }),
                  })),
                (i[2] = d),
                (i[3] = c),
                (i[4] = t))
              : (t = i[4]),
            i[5] !== u || i[6] !== s || i[7] !== t
              ? ((l = (0, a.jsxs)("div", { className: "grid min-w-0 gap-1", children: [s, t, u] })),
                (i[5] = u),
                (i[6] = s),
                (i[7] = t),
                (i[8] = l))
              : (l = i[8]),
            i[9] !== m || i[10] !== l
              ? ((n = (0, a.jsxs)("header", { className: "flex items-start justify-between gap-4", children: [l, m] })),
                (i[9] = m),
                (i[10] = l),
                (i[11] = n))
              : (n = i[11]),
            n
          )
        },
      },
    )
  },
  naqL(e, s, t) {
    let a = (0, t("H5Qk").YK)({
      instructorsOnly: { id: "classroom.home.instructorsOnly", defaultMessage: "Instructors only" },
      assigned: { id: "classroom.home.assigned", defaultMessage: "Assigned" },
      tools: { id: "classroom.home.tools", defaultMessage: "Learning tools" },
      sources: { id: "classroom.home.sources", defaultMessage: "Sources" },
      people: { id: "classroom.home.people", defaultMessage: "People" },
      tabs: { id: "classroom.home.tabs", defaultMessage: "Course sections" },
      filters: { id: "classroom.home.filters", defaultMessage: "Filter tools" },
      all: { id: "classroom.home.all", defaultMessage: "All" },
      shared: { id: "classroom.home.shared", defaultMessage: "Course tools" },
      yours: { id: "classroom.home.yours", defaultMessage: "Tutor drafts" },
      startConversation: { id: "classroom.home.tutor.startConversation", defaultMessage: "Start conversation" },
      startNamedConversation: {
        id: "classroom.home.tutor.startConversation.accessible",
        defaultMessage: "Start conversation with {title}",
      },
      actions: { id: "classroom.home.actions", defaultMessage: "Course options" },
      emptyTools: { id: "classroom.home.emptyTools", defaultMessage: "No tools shared yet" },
      emptyTeacher: {
        id: "classroom.home.emptyTeacher",
        defaultMessage: "Create your first learning tool for this course.",
      },
      emptyStudent: {
        id: "classroom.home.emptyStudent",
        defaultMessage: "Tools your instructor shares will appear here.",
      },
      pendingTools: {
        id: "classroom.home.pendingTools",
        defaultMessage: "You can create learning tools once your owner access is confirmed.",
      },
      savedUnavailable: {
        id: "classroom.home.savedUnavailable",
        defaultMessage: "The course\u2019s Tutor drafts couldn\u2019t be loaded.",
      },
      sharedUnavailable: {
        id: "classroom.home.sharedUnavailable",
        defaultMessage: "We couldn\u2019t load the tools shared with this course.",
      },
      audience: {
        id: "classroom.home.audience",
        defaultMessage:
          "{audience, select, students {For students} instructors {For instructors} everyone {For everyone in this offering} other {Shared with this offering}}",
      },
      moreYours: { id: "classroom.home.moreYours", defaultMessage: "See all your tutors" },
      loadingPeople: { id: "classroom.home.loadingPeople", defaultMessage: "Loading people\u2026" },
      rosterUnavailable: {
        id: "classroom.home.rosterUnavailable",
        defaultMessage: "We couldn\u2019t load the course roster.",
      },
      rosterPending: {
        id: "classroom.home.rosterPending",
        defaultMessage: "You can see the roster once your access to manage this course is confirmed.",
      },
      rosterEmpty: { id: "classroom.home.rosterEmpty", defaultMessage: "No enrollments yet" },
      rosterSummary: { id: "classroom.home.rosterSummary", defaultMessage: "Course enrollment" },
      students: { id: "classroom.home.students", defaultMessage: "Students" },
      instructors: { id: "classroom.home.instructors", defaultMessage: "Instructors" },
      pending: { id: "classroom.home.pendingEnrollment", defaultMessage: "Without confirmed access" },
      partialRoster: {
        id: "classroom.home.partialRoster",
        defaultMessage: "The counts include the people loaded so far.",
      },
    })
    t.d(s, {}, { u: a })
  },
  IKMj(e, s, t) {
    var a = t("alUj"),
      r = t("niyd"),
      o = t("AApV"),
      l = t("VsZQ"),
      n = t("BrP7"),
      i = t("naqL")
    t.d(
      s,
      {},
      {
        X: function (e) {
          let s,
            t,
            c,
            d,
            u = (0, r.c)(22),
            { items: m, active: f, onSelect: g, actions: h, children: x } = e,
            p = (0, o.useId)(),
            y = (0, l.A)()
          if (
            (u[0] !== f || u[1] !== p || u[2] !== y || u[3] !== m || u[4] !== g
              ? ((s =
                  1 === m.length
                    ? (0, a.jsx)("div", {
                        children: (0, a.jsx)("h2", {
                          id: `${p}-heading`,
                          className: "inline-flex min-h-9 items-center rounded-full bg-text/5 px-4 text-sm font-medium",
                          children: y.formatMessage(i.u[f]),
                        }),
                      })
                    : (0, a.jsx)("div", {
                        className: "min-w-0",
                        children: (0, a.jsx)(n.t, {
                          variant: "sectionFilter",
                          activationMode: "manual",
                          ariaLabel: y.formatMessage(i.u.tabs),
                          selectedKey: f,
                          onSelect: g,
                          tabs: m.map((e) => ({ key: e, name: y.formatMessage(i.u[e]), panelId: `${p}-${e}` })),
                        }),
                      })),
                (u[0] = f),
                (u[1] = p),
                (u[2] = y),
                (u[3] = m),
                (u[4] = g),
                (u[5] = s))
              : (s = u[5]),
            u[6] !== h || u[7] !== s
              ? ((t = (0, a.jsxs)("div", {
                  className: "mt-4 flex flex-wrap items-center justify-between gap-3 @min-[40rem]/class:mt-10",
                  children: [s, h],
                })),
                (u[6] = h),
                (u[7] = s),
                (u[8] = t))
              : (t = u[8]),
            u[9] !== f || u[10] !== x || u[11] !== p || u[12] !== m)
          ) {
            let e
            ;(u[14] !== f || u[15] !== x || u[16] !== p || u[17] !== m.length
              ? ((e = (e) =>
                  (0, a.jsx)(
                    "section",
                    {
                      id: `${p}-${e}`,
                      hidden: e !== f,
                      role: m.length > 1 ? "tabpanel" : void 0,
                      "aria-labelledby": m.length > 1 ? `${p}-${e}-tab` : `${p}-heading`,
                      className: "mt-4 @min-[40rem]/class:mt-10",
                      children: e === f ? x : null,
                    },
                    e,
                  )),
                (u[14] = f),
                (u[15] = x),
                (u[16] = p),
                (u[17] = m.length),
                (u[18] = e))
              : (e = u[18]),
              (c = m.map(e)),
              (u[9] = f),
              (u[10] = x),
              (u[11] = p),
              (u[12] = m),
              (u[13] = c))
          } else c = u[13]
          return (
            u[19] !== t || u[20] !== c
              ? ((d = (0, a.jsxs)(a.Fragment, { children: [t, c] })), (u[19] = t), (u[20] = c), (u[21] = d))
              : (d = u[21]),
            d
          )
        },
      },
    )
  },
  MGB1(e, s, t) {
    t.d(s, { Np: () => f, Dx: () => u, lb: () => d })
    var a = t("alUj"),
      r = t("niyd"),
      o = t("xvF4")
    let l = (0, o.a)({
        name: "multicolor-wavelength-dark-40",
        canvas: {
          width: 40,
          height: 40,
          viewBox: "0 0 40 40",
          frame: { x: 0, y: 0, width: 40, height: 40 },
          inkBounds: { x: 5, y: 5.296875, width: 30, height: 30 },
          visualBounds: { x: 5, y: 5.296875, width: 30, height: 30 },
        },
        paint: {
          kind: "multicolor",
          layers: [
            {
              role: "fixed",
              color: "#173C94",
              bounds: { x: 31.666672, y: 15.296875, width: 3.333328, height: 10 },
              wideGamut: "color(display-p3 0.0913 0.2336 0.5792)",
            },
            {
              role: "fixed",
              color: "#2A5CDA",
              bounds: { x: 25, y: 8.630371, width: 3.333328, height: 23.333496 },
              wideGamut: "color(display-p3 0.1647 0.3608 0.8549)",
            },
            {
              role: "fixed",
              color: "#3566F0",
              bounds: { x: 18.333328, y: 11.963867, width: 3.333328, height: 16.666504 },
              wideGamut: "color(display-p3 0.2078 0.4000 0.9412)",
            },
            {
              role: "fixed",
              color: "#6491F4",
              bounds: { x: 11.666672, y: 5.296875, width: 3.333328, height: 30 },
              wideGamut: "color(display-p3 0.3922 0.5686 0.9569)",
            },
            {
              role: "fixed",
              color: "#84A6F7",
              bounds: { x: 5, y: 15.296875, width: 3.333328, height: 10 },
              wideGamut: "color(display-p3 0.5176 0.6510 0.9686)",
            },
          ],
        },
        optical: {
          shape: "non-circular",
          bounds: { x: 5, y: 5.296875, width: 30, height: 30 },
          center: { x: 20, y: 20.296875 },
          insets: { top: 5.296875, right: 5, bottom: 4.703125, left: 5 },
          anchors: { frame: { x: 20, y: 20 }, ink: { x: 20, y: 20.296875 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M33.33333 15.29167c0.91667 0 1.66667 0.75 1.66667 1.66666v6.66667c0 0.91667-0.75 1.66667-1.66667 1.66667-0.91666 0-1.66666-0.75-1.66666-1.66667v-6.66667c0-0.91666 0.75-1.66666 1.66666-1.66666z" fill="#173C94"/> <path d="M26.66667 8.625c0.91666 0 1.66666 0.75 1.66666 1.66667v20c0 0.91666-0.75 1.66666-1.66666 1.66666-0.91667 0-1.66667-0.75-1.66667-1.66666v-20c0-0.91667 0.75-1.66667 1.66667-1.66667z" fill="#2A5CDA"/> <path d="M20 11.95833c0.91667 0 1.66667 0.75 1.66667 1.66667v13.33333c0 0.91667-0.75 1.66667-1.66667 1.66667-0.91667 0-1.66667-0.75-1.66667-1.66667v-13.33333c0-0.91667 0.75-1.66667 1.66667-1.66667z" fill="#3566F0"/> <path d="M13.33333 5.29167c0.91667 0 1.66667 0.75 1.66667 1.66666v26.66667c0 0.91667-0.75 1.66667-1.66667 1.66667-0.91666 0-1.66666-0.75-1.66666-1.66667v-26.66667c0-0.91666 0.75-1.66666 1.66666-1.66666z" fill="#6491F4"/> <path d="M6.66667 15.29167c0.91666 0 1.66666 0.75 1.66666 1.66666v6.66667c0 0.91667-0.75 1.66667-1.66666 1.66667-0.91667 0-1.66667-0.75-1.66667-1.66667v-6.66667c0-0.91666 0.75-1.66666 1.66667-1.66666z" fill="#84A6F7"/>',
        ],
      }),
      n = (0, o.a)({
        name: "multicolor-wavelength-light-40",
        canvas: {
          width: 40,
          height: 40,
          viewBox: "0 0 40 40",
          frame: { x: 0, y: 0, width: 40, height: 40 },
          inkBounds: { x: 5, y: 5.296875, width: 30, height: 30 },
          visualBounds: { x: 5, y: 5.296875, width: 30, height: 30 },
        },
        paint: {
          kind: "multicolor",
          layers: [
            {
              role: "fixed",
              color: "#0B235D",
              bounds: { x: 31.666672, y: 15.296875, width: 3.333328, height: 10 },
              wideGamut: "color(display-p3 0.0431 0.1373 0.3647)",
            },
            {
              role: "fixed",
              color: "#234FC9",
              bounds: { x: 25, y: 8.630371, width: 3.333328, height: 23.333496 },
              wideGamut: "color(display-p3 0.1373 0.3098 0.7882)",
            },
            {
              role: "fixed",
              color: "#3566F0",
              bounds: { x: 18.333328, y: 11.963867, width: 3.333328, height: 16.666504 },
              wideGamut: "color(display-p3 0.2078 0.4000 0.9412)",
            },
            {
              role: "fixed",
              color: "#8295F5",
              bounds: { x: 11.666672, y: 5.296875, width: 3.333328, height: 30 },
              wideGamut: "color(display-p3 0.5098 0.5843 0.9608)",
            },
            {
              role: "fixed",
              color: "#A4B6F9",
              bounds: { x: 5, y: 15.296875, width: 3.333328, height: 10 },
              wideGamut: "color(display-p3 0.6431 0.7137 0.9765)",
            },
          ],
        },
        optical: {
          shape: "non-circular",
          bounds: { x: 5, y: 5.296875, width: 30, height: 30 },
          center: { x: 20, y: 20.296875 },
          insets: { top: 5.296875, right: 5, bottom: 4.703125, left: 5 },
          anchors: { frame: { x: 20, y: 20 }, ink: { x: 20, y: 20.296875 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M33.33333 15.29167c0.91667 0 1.66667 0.75 1.66667 1.66666v6.66667c0 0.91667-0.75 1.66667-1.66667 1.66667-0.91666 0-1.66666-0.75-1.66666-1.66667v-6.66667c0-0.91666 0.75-1.66666 1.66666-1.66666z" fill="#0B235D"/> <path d="M26.66667 8.625c0.91666 0 1.66666 0.75 1.66666 1.66667v20c0 0.91666-0.75 1.66666-1.66666 1.66666-0.91667 0-1.66667-0.75-1.66667-1.66666v-20c0-0.91667 0.75-1.66667 1.66667-1.66667z" fill="#234FC9"/> <path d="M20 11.95833c0.91667 0 1.66667 0.75 1.66667 1.66667v13.33333c0 0.91667-0.75 1.66667-1.66667 1.66667-0.91667 0-1.66667-0.75-1.66667-1.66667v-13.33333c0-0.91667 0.75-1.66667 1.66667-1.66667z" fill="#3566F0"/> <path d="M13.33333 5.29167c0.91667 0 1.66667 0.75 1.66667 1.66666v26.66667c0 0.91667-0.75 1.66667-1.66667 1.66667-0.91666 0-1.66666-0.75-1.66666-1.66667v-26.66667c0-0.91666 0.75-1.66666 1.66666-1.66666z" fill="#8295F5"/> <path d="M6.66667 15.29167c0.91666 0 1.66666 0.75 1.66666 1.66666v6.66667c0 0.91667-0.75 1.66667-1.66666 1.66667-0.91667 0-1.66667-0.75-1.66667-1.66667v-6.66667c0-0.91666 0.75-1.66666 1.66667-1.66666z" fill="#A4B6F9"/>',
        ],
      })
    var i = t("HOLv"),
      c = t("X3K1")
    function d(e) {
      let s,
        t = (0, r.c)(2),
        { children: o } = e
      return (
        t[0] !== o
          ? ((s = (0, a.jsx)("ul", {
              className: "grid min-w-0 grid-cols-1 gap-4 @min-[34rem]/class:grid-cols-2 @min-[52rem]/class:grid-cols-3",
              children: o,
            })),
            (t[0] = o),
            (t[1] = s))
          : (s = t[1]),
        s
      )
    }
    function u(e) {
      let s,
        t,
        o,
        l = (0, r.c)(5),
        { label: n } = e
      return (
        l[0] !== n
          ? ((s = (0, a.jsx)("p", { className: "sr-only", role: "status", children: n })), (l[0] = n), (l[1] = s))
          : (s = l[1]),
        l[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)("div", {
              "aria-hidden": "true",
              className:
                "@min-[34rem]/class:[&_li:nth-child(2)]:block @min-[52rem]/class:[&_li:nth-child(3)]:block [&_li:nth-child(n+2)]:hidden",
              children: (0, a.jsx)(d, { children: [0, 1, 2].map(m) }),
            })),
            (l[2] = t))
          : (t = l[2]),
        l[3] !== s ? ((o = (0, a.jsxs)("div", { children: [s, t] })), (l[3] = s), (l[4] = o)) : (o = l[4]),
        o
      )
    }
    function m(e) {
      return (0, a.jsx)(
        f,
        {
          loading: !0,
          title: (0, a.jsx)(c.X, { as: "span", className: "block w-36 max-w-full", size: "md" }),
          detail: (0, a.jsx)(c.X, { as: "span", className: "block w-44 max-w-full", size: "sm" }),
          action: (0, a.jsx)("div", {
            className: "flex min-h-9 items-center",
            children: (0, a.jsx)(c.X, { className: "w-16 rounded-full", size: "md" }),
          }),
        },
        e,
      )
    }
    function f(e) {
      let s,
        t,
        o,
        d,
        u,
        m,
        f,
        g,
        h = (0, r.c)(21),
        { title: x, detail: p, action: y, badge: v, menu: b, loading: w } = e,
        N = void 0 !== w && w
      return (
        h[0] !== N
          ? ((s = N
              ? (0, a.jsx)(c.X, { size: "custom", className: "size-10 shrink-0 rounded-lg" })
              : (0, a.jsxs)(a.Fragment, {
                  children: [
                    (0, a.jsx)(i.I, { asset: n, className: "shrink-0 dark:hidden" }),
                    (0, a.jsx)(i.I, { asset: l, className: "hidden shrink-0 dark:block" }),
                  ],
                })),
            (h[0] = N),
            (h[1] = s))
          : (s = h[1]),
        h[2] !== v || h[3] !== b
          ? ((t = (0, a.jsxs)("div", { className: "flex items-center gap-2", children: [v, b] })),
            (h[2] = v),
            (h[3] = b),
            (h[4] = t))
          : (t = h[4]),
        h[5] !== s || h[6] !== t
          ? ((o = (0, a.jsxs)("div", { className: "flex w-full items-start justify-between gap-2", children: [s, t] })),
            (h[5] = s),
            (h[6] = t),
            (h[7] = o))
          : (o = h[7]),
        h[8] !== x
          ? ((d = (0, a.jsx)("h3", {
              className: "text-sm/5 font-medium wrap-anywhere",
              children: (0, a.jsx)("bdi", { children: x }),
            })),
            (h[8] = x),
            (h[9] = d))
          : (d = h[9]),
        h[10] !== p
          ? ((u =
              null != p &&
              (0, a.jsx)("p", { className: "line-clamp-2 text-sm/5 wrap-anywhere text-secondary", children: p })),
            (h[10] = p),
            (h[11] = u))
          : (u = h[11]),
        h[12] !== d || h[13] !== u
          ? ((m = (0, a.jsxs)("div", { className: "grid min-w-0 gap-0.5", children: [d, u] })),
            (h[12] = d),
            (h[13] = u),
            (h[14] = m))
          : (m = h[14]),
        h[15] !== y
          ? ((f = (0, a.jsx)("div", { className: "mt-auto max-w-full pt-2", children: y })), (h[15] = y), (h[16] = f))
          : (f = h[16]),
        h[17] !== o || h[18] !== m || h[19] !== f
          ? ((g = (0, a.jsx)("li", {
              className: "min-w-0",
              children: (0, a.jsxs)("article", {
                className:
                  "flex h-full min-h-40 flex-col items-start gap-2 rounded-2xl border border-subtle bg-surface-card px-4 py-5 shadow-card",
                children: [o, m, f],
              }),
            })),
            (h[17] = o),
            (h[18] = m),
            (h[19] = f),
            (h[20] = g))
          : (g = h[20]),
        g
      )
    }
  },
  Exwo(e, s, t) {
    var a = t("alUj"),
      r = t("niyd"),
      o = t("TTGM"),
      l = t("laXJ"),
      n = t("Irrm"),
      i = t("on57"),
      c = t("AApV"),
      d = t("VsZQ"),
      u = t("Uokk"),
      m = t("To5n"),
      f = t("ygO2"),
      g = t("HOLv"),
      h = t("bVeK"),
      x = t("okCa"),
      p = t("YCVA")
    t.d(
      s,
      {},
      {
        F: function (e) {
          let s,
            t,
            y,
            v,
            b,
            w,
            N,
            j,
            C,
            M,
            k,
            S,
            A,
            _,
            I = (0, r.c)(35),
            { courses: P } = e,
            T = (0, d.A)(),
            F = (0, c.useId)(),
            [E, B] = (0, c.useState)("")
          I[0] !== T
            ? ((s = T.formatMessage({ id: "classroom.catalog.search", defaultMessage: "Search courses" })),
              (I[0] = T),
              (I[1] = s))
            : (s = I[1])
          let O = s,
            z = E.trim().toLocaleLowerCase(),
            L = P.filter((e) => e.title.toLocaleLowerCase().includes(z)),
            [R, U] = (0, c.useState)(!1)
          I[2] !== T
            ? ((t = T.formatMessage({ id: "classroom.catalog.gridView", defaultMessage: "Grid view" })),
              (I[2] = T),
              (I[3] = t))
            : (t = I[3])
          let q = t
          I[4] !== T
            ? ((y = T.formatMessage({ id: "classroom.catalog.listView", defaultMessage: "List view" })),
              (I[4] = T),
              (I[5] = y))
            : (y = I[5])
          let $ = y
          I[6] !== E || I[7] !== F || I[8] !== O
            ? ((v = (0, a.jsx)("div", {
                className: "me-auto w-full max-w-xs min-w-0",
                children: (0, a.jsx)(x.s, {
                  id: F,
                  label: O,
                  placeholder: O,
                  variant: "catalog",
                  searchQuery: E,
                  onSearchQueryChange: B,
                }),
              })),
              (I[6] = E),
              (I[7] = F),
              (I[8] = O),
              (I[9] = v))
            : (v = I[9])
          let D = R ? "ghostActive" : "secondary",
            K = !R
          ;(I[10] === Symbol.for("react.memo_cache_sentinel")
            ? ((b = () => U(!1)), (w = (0, a.jsx)(h.MhR, {})), (I[10] = b), (I[11] = w))
            : ((b = I[10]), (w = I[11])),
            I[12] !== q || I[13] !== D || I[14] !== K
              ? ((N = (0, a.jsx)(f.$, {
                  uniform: !0,
                  size: "catalogAction",
                  radius: "full",
                  color: D,
                  "aria-label": q,
                  title: q,
                  "aria-pressed": K,
                  onClick: b,
                  children: w,
                })),
                (I[12] = q),
                (I[13] = D),
                (I[14] = K),
                (I[15] = N))
              : (N = I[15]))
          let G = R ? "secondary" : "ghostActive"
          ;(I[16] === Symbol.for("react.memo_cache_sentinel")
            ? ((j = () => U(!0)), (C = (0, a.jsx)(g.I, { asset: n.v })), (I[16] = j), (I[17] = C))
            : ((j = I[16]), (C = I[17])),
            I[18] !== R || I[19] !== $ || I[20] !== G
              ? ((M = (0, a.jsx)(f.$, {
                  uniform: !0,
                  size: "catalogAction",
                  radius: "full",
                  color: G,
                  "aria-label": $,
                  title: $,
                  "aria-pressed": R,
                  onClick: j,
                  children: C,
                })),
                (I[18] = R),
                (I[19] = $),
                (I[20] = G),
                (I[21] = M))
              : (M = I[21]),
            I[22] !== N || I[23] !== M || I[24] !== v
              ? ((k = (0, a.jsxs)("div", { className: "flex items-center justify-end gap-2", children: [v, N, M] })),
                (I[22] = N),
                (I[23] = M),
                (I[24] = v),
                (I[25] = k))
              : (k = I[25]))
          let H =
              z &&
              !L.length &&
              (0, a.jsx)("p", {
                role: "status",
                className: "text-sm text-secondary",
                children: (0, a.jsx)(u.A, {
                  id: "classroom.catalog.noMatches",
                  defaultMessage: "No matches in the loaded courses",
                }),
              }),
            Q = R
              ? "divide-y divide-border-subtle border-y border-subtle"
              : "grid grid-cols-1 gap-4 @min-[34rem]/catalog:grid-cols-2 @min-[52rem]/catalog:grid-cols-3"
          I[26] !== R
            ? ((S = (e) =>
                (0, a.jsx)(
                  "li",
                  {
                    children: (0, a.jsxs)(m.N_, {
                      ref: e.ref,
                      to: e.to,
                      onClick: (s) => {
                        ;(0, p.rI)(s) && e.onOpen?.()
                      },
                      className: R
                        ? "flex min-h-14 items-center gap-4 rounded-sm py-2 hover:bg-secondary-ghost-hover"
                        : "flex h-full min-h-36 min-w-0 flex-col items-start justify-between gap-4 rounded-2xl border border-default bg-surface-card p-4 shadow-card hover:bg-surface-secondary",
                      children: [
                        R
                          ? (0, a.jsx)("span", {
                              className:
                                "flex size-8 shrink-0 items-center justify-center rounded-lg border border-subtle bg-surface-card",
                              children: (0, a.jsx)(g.I, { asset: l.f }),
                            })
                          : (0, a.jsx)(g.I, { asset: o.v, className: "shrink-0" }),
                        (0, a.jsxs)("div", {
                          className: (0, i.A)("min-w-0 wrap-anywhere", !R && "grid gap-0.5"),
                          children: [
                            (0, a.jsx)("bdi", {
                              className: (0, i.A)("block text-sm/5", !R && "font-medium"),
                              children: e.title,
                            }),
                            null != e.detail &&
                              (0, a.jsx)("div", {
                                className: (0, i.A)("text-secondary", R ? "text-xs/4" : "text-sm/5"),
                                children: e.detail,
                              }),
                          ],
                        }),
                      ],
                    }),
                  },
                  e.key,
                )),
              (I[26] = R),
              (I[27] = S))
            : (S = I[27])
          let Y = L.map(S)
          return (
            I[28] !== Q || I[29] !== Y
              ? ((A = (0, a.jsx)("ul", { className: Q, children: Y })), (I[28] = Q), (I[29] = Y), (I[30] = A))
              : (A = I[30]),
            I[31] !== k || I[32] !== H || I[33] !== A
              ? ((_ = (0, a.jsxs)("div", { className: "@container/catalog grid gap-4", children: [k, H, A] })),
                (I[31] = k),
                (I[32] = H),
                (I[33] = A),
                (I[34] = _))
              : (_ = I[34]),
            _
          )
        },
      },
    )
  },
  sSeK(e, s, t) {
    var a = t("alUj"),
      r = t("niyd"),
      o = t("fo2r"),
      l = t("Uokk"),
      n = t("H5Qk"),
      i = t("Kwur"),
      c = t("ygO2"),
      d = t("OWtl"),
      u = t("eShZ"),
      m = t("naqL"),
      f = t("FrXt"),
      g = t("oX1z")
    let h = (0, o.N3)(d.u, ({ identity: e, generation: s, receipt: t }) => ({
      queryKey: ["classroom-offering-roster", e.accountId, e.userId, s, t],
      gcTime: 0,
      retry: !1,
      refetchOnWindowFocus: !1,
      initialPageParam: "",
      getNextPageParam: (e) => e.next_cursor ?? void 0,
      queryFn: ({ pageParam: s, signal: a }) =>
        i.Request.safeRequest("get", "/classroom/workspaces/{workspace_id}/offerings/{offering_receipt}/roster", {
          ...(0, f.J)(e),
          signal: a,
          parameters: {
            path: { workspace_id: e.accountId, offering_receipt: t },
            query: { account_id: e.accountId, cursor: s || void 0, limit: 100 },
          },
        }),
    }))
    function x(e) {
      let s,
        t,
        o,
        n,
        i = (0, r.c)(10),
        { error: d, retry: f } = e
      i[0] !== d ? ((s = u.FetchError.hasStatus(d, 403, 404)), (i[0] = d), (i[1] = s)) : (s = i[1])
      let h = s,
        x = h ? m.u.rosterPending : m.u.rosterUnavailable
      return (
        i[2] !== x
          ? ((t = (0, a.jsx)("p", { className: "text-sm text-secondary", children: (0, a.jsx)(l.A, { ...x }) })),
            (i[2] = x),
            (i[3] = t))
          : (t = i[3]),
        i[4] !== h || i[5] !== f
          ? ((o =
              !h &&
              (0, a.jsx)(c.$, {
                color: "outlineSurface",
                size: "formAction",
                radius: "full",
                onClick: f,
                children: (0, a.jsx)(l.A, { ...g.P.retry }),
              })),
            (i[4] = h),
            (i[5] = f),
            (i[6] = o))
          : (o = i[6]),
        i[7] !== t || i[8] !== o
          ? ((n = (0, a.jsxs)("div", {
              role: "alert",
              className: "flex flex-wrap items-center gap-3",
              children: [t, o],
            })),
            (i[7] = t),
            (i[8] = o),
            (i[9] = n))
          : (n = i[9]),
        n
      )
    }
    function p(e) {
      return e.role
    }
    function y(e) {
      return "confirmed" === e.readiness
    }
    function v(e) {
      return e.roles
    }
    function b(e) {
      return "active" === e.state
    }
    function w(e) {
      return [e.roster_ref, e]
    }
    function N(e) {
      return e.rows
    }
    t.d(
      s,
      {},
      {
        w: function (e) {
          let s,
            t,
            i,
            d,
            u,
            f,
            j,
            C,
            M,
            k,
            S = (0, r.c)(27),
            { session: A, receipt: _ } = e
          S[0] !== _ || S[1] !== A ? ((s = { ...A, receipt: _ }), (S[0] = _), (S[1] = A), (S[2] = s)) : (s = S[2])
          let I = (0, o._U)(h, s)
          if (S[3] !== I.data?.pages || S[4] !== I.data?.pages.flatMap) {
            for (let e of ((i = new Map((I.data?.pages.flatMap(N) ?? []).map(w))),
            (t = { students: 0, instructors: 0, pending: 0 }),
            i.values())) {
              let s = new Set(e.grants.filter(b).flatMap(v)),
                a = new Set(e.access.filter(y).map(p))
              ;(s.has("student") && (t.students = t.students + 1),
                s.has("instructor") && (t.instructors = t.instructors + 1),
                e.grants.some(
                  (e) => ("active" === e.state || "pending" === e.state) && e.roles.some((e) => !a.has(e)),
                ) && (t.pending = t.pending + 1))
            }
            ;((S[3] = I.data?.pages), (S[4] = I.data?.pages.flatMap), (S[5] = t), (S[6] = i))
          } else ((t = S[5]), (i = S[6]))
          return (
            S[7] === Symbol.for("react.memo_cache_sentinel")
              ? ((d = (0, a.jsx)("h2", {
                  className: "text-xl font-semibold",
                  children: (0, a.jsx)(l.A, { ...m.u.rosterSummary }),
                })),
                (S[7] = d))
              : (d = S[7]),
            S[8] !== I.isPending
              ? ((u =
                  I.isPending &&
                  (0, a.jsx)("p", { role: "status", children: (0, a.jsx)(l.A, { ...m.u.loadingPeople }) })),
                (S[8] = I.isPending),
                (S[9] = u))
              : (u = S[9]),
            S[10] !== I
              ? ((f =
                  I.isError &&
                  (0, a.jsx)(x, {
                    error: I.error,
                    retry: () => void (I.isFetchNextPageError ? I.fetchNextPage() : I.refetch()),
                  })),
                (S[10] = I),
                (S[11] = f))
              : (f = S[11]),
            S[12] !== t || S[13] !== i.size
              ? ((j =
                  i.size > 0 &&
                  (0, a.jsx)("dl", {
                    className: "divide-subtle divide-y",
                    children: ["students", "instructors", "pending"].map((e) =>
                      (0, a.jsxs)(
                        "div",
                        {
                          className: "flex min-h-14 items-center justify-between gap-4 py-3",
                          children: [
                            (0, a.jsx)("dt", { children: (0, a.jsx)(l.A, { ...m.u[e] }) }),
                            (0, a.jsx)("dd", { className: "font-medium", children: (0, a.jsx)(n.Gr, { value: t[e] }) }),
                          ],
                        },
                        e,
                      ),
                    ),
                  })),
                (S[12] = t),
                (S[13] = i.size),
                (S[14] = j))
              : (j = S[14]),
            S[15] !== I.hasNextPage || S[16] !== I.isSuccess || S[17] !== i.size
              ? ((C =
                  I.isSuccess &&
                  !I.hasNextPage &&
                  0 === i.size &&
                  (0, a.jsx)("p", { className: "text-secondary", children: (0, a.jsx)(l.A, { ...m.u.rosterEmpty }) })),
                (S[15] = I.hasNextPage),
                (S[16] = I.isSuccess),
                (S[17] = i.size),
                (S[18] = C))
              : (C = S[18]),
            S[19] !== I
              ? ((M =
                  I.hasNextPage &&
                  (0, a.jsxs)("div", {
                    className: "grid justify-items-start gap-3",
                    children: [
                      (0, a.jsx)("p", {
                        className: "text-sm text-secondary",
                        children: (0, a.jsx)(l.A, { ...m.u.partialRoster }),
                      }),
                      !I.isFetchNextPageError &&
                        (0, a.jsx)(c.$, {
                          color: "outlineSurface",
                          size: "formAction",
                          radius: "full",
                          disabled: I.isFetching,
                          onClick: () => void I.fetchNextPage(),
                          children: (0, a.jsx)(l.A, { ...g.P.more }),
                        }),
                    ],
                  })),
                (S[19] = I),
                (S[20] = M))
              : (M = S[20]),
            S[21] !== u || S[22] !== f || S[23] !== j || S[24] !== C || S[25] !== M
              ? ((k = (0, a.jsxs)("div", { className: "grid min-w-0 gap-4", children: [d, u, f, j, C, M] })),
                (S[21] = u),
                (S[22] = f),
                (S[23] = j),
                (S[24] = C),
                (S[25] = M),
                (S[26] = k))
              : (k = S[26]),
            k
          )
        },
      },
    )
  },
  Fpq9(e, s, t) {
    var a = t("alUj"),
      r = t("niyd"),
      o = t("AApV"),
      l = t("VsZQ"),
      n = t("Uokk"),
      i = t("To5n"),
      c = t("ygO2"),
      d = t("bVeK"),
      u = t("Atsr")
    t.d(
      s,
      {},
      {
        DZ: function (e) {
          let s,
            t,
            l = (0, r.c)(3),
            { children: n } = e,
            i = (0, o.useRef)(null)
          l[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = function (e) {
                null != e && e !== i.current && ((i.current = e), e.focus({ preventScroll: !0 }))
              }),
              (l[0] = s))
            : (s = l[0])
          let c = s
          return (
            l[1] !== n
              ? ((t = (0, a.jsx)("h1", {
                  ref: c,
                  tabIndex: -1,
                  className:
                    "w-fit max-w-full rounded-sm text-heading-lg leading-7 font-medium wrap-anywhere outline-none",
                  children: n,
                })),
                (l[1] = n),
                (l[2] = t))
              : (t = l[2]),
            t
          )
        },
        N_: "w-full min-h-11 rounded-xl border border-default bg-surface px-3 py-2 text-default",
        Qy: function () {
          let e,
            s = (0, r.c)(1)
          return (
            s[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)("span", {
                  className: "inline-flex shrink-0 text-default",
                  children: (0, a.jsx)(d.L$D, { "aria-hidden": "true" }),
                })),
                (s[0] = e))
              : (e = s[0]),
            e
          )
        },
        lr: function (e) {
          let s,
            t,
            o,
            c,
            m,
            f,
            g = (0, r.c)(14),
            { children: h, name: x, backTo: p } = e,
            y = (0, l.A)()
          return (
            g[0] !== y ? ((s = y.formatMessage(u.D.currentName)), (g[0] = y), (g[1] = s)) : (s = g[1]),
            g[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, a.jsx)(i.N_, {
                  className:
                    "inline-flex min-h-11 shrink-0 items-center rounded-sm whitespace-nowrap underline-offset-4 hover:underline",
                  to: "/classes",
                  children: (0, a.jsx)(n.A, { ...u.D.classes }),
                })),
                (g[2] = t))
              : (t = g[2]),
            g[3] !== p || g[4] !== x
              ? ((o =
                  null != x &&
                  null != p &&
                  (0, a.jsxs)(a.Fragment, {
                    children: [
                      (0, a.jsx)("span", {
                        "aria-hidden": "true",
                        className: "flex shrink-0 text-tertiary",
                        children: (0, a.jsx)(d.uM3, {}),
                      }),
                      (0, a.jsx)(i.N_, {
                        to: p,
                        className:
                          "inline-flex min-h-11 min-w-0 items-center rounded-sm underline-offset-4 hover:underline",
                        children: (0, a.jsx)("bdi", { className: "truncate", children: x }),
                      }),
                    ],
                  })),
                (g[3] = p),
                (g[4] = x),
                (g[5] = o))
              : (o = g[5]),
            g[6] !== s || g[7] !== o
              ? ((c = (0, a.jsx)("header", {
                  className:
                    "flex shrink-0 flex-wrap items-center justify-between gap-x-3 border-b border-subtle px-4 sm:px-6",
                  children: (0, a.jsxs)("nav", {
                    "aria-label": s,
                    className: "flex min-h-14 min-w-0 flex-1 items-center gap-2 text-sm",
                    children: [t, o],
                  }),
                })),
                (g[6] = s),
                (g[7] = o),
                (g[8] = c))
              : (c = g[8]),
            g[9] !== h
              ? ((m = (0, a.jsx)("div", {
                  className: "min-h-0 flex-1 overflow-y-auto bg-surface-secondary",
                  children: (0, a.jsx)("div", {
                    className: "mx-auto flex w-full max-w-5xl flex-col gap-7 px-4 py-4 sm:px-10 sm:py-10 lg:px-12",
                    children: h,
                  }),
                })),
                (g[9] = h),
                (g[10] = m))
              : (m = g[10]),
            g[11] !== c || g[12] !== m
              ? ((f = (0, a.jsxs)("div", {
                  className: "classroom-instructor bg-workspace flex h-full min-h-0 flex-col text-default",
                  children: [c, m],
                })),
                (g[11] = c),
                (g[12] = m),
                (g[13] = f))
              : (f = g[13]),
            f
          )
        },
        t5: function (e) {
          let s,
            t,
            o,
            l = (0, r.c)(9),
            { to: n, children: i, primary: d, returnTo: u } = e
          l[0] !== u ? ((s = null == u ? void 0 : { classroomReturnTo: u }), (l[0] = u), (l[1] = s)) : (s = l[1])
          let m = void 0 !== d && d ? "primary" : "outlineSurface"
          return (
            l[2] !== i
              ? ((t = (0, a.jsx)("span", { className: "min-w-0 wrap-anywhere whitespace-normal", children: i })),
                (l[2] = i),
                (l[3] = t))
              : (t = l[3]),
            l[4] !== s || l[5] !== m || l[6] !== t || l[7] !== n
              ? ((o = (0, a.jsx)(c.z, {
                  to: n,
                  state: s,
                  size: "formAction",
                  radius: "full",
                  color: m,
                  className: "max-w-full min-w-0 text-center whitespace-normal",
                  children: t,
                })),
                (l[4] = s),
                (l[5] = m),
                (l[6] = t),
                (l[7] = n),
                (l[8] = o))
              : (o = l[8]),
            o
          )
        },
      },
    )
  },
  oX1z(e, s, t) {
    let a = (0, t("H5Qk").YK)({
      instructor: { id: "classroom.connected.instructor", defaultMessage: "Instructor" },
      audienceLabel: {
        id: "classroom.connected.audienceLabel",
        defaultMessage:
          "{audience, select, students {Students} instructors {Instructors} everyone {Everyone} other {Course members}}",
      },
      savedHere: {
        id: "classroom.connected.savedHere",
        defaultMessage:
          "Changes are saved in the selected workspace. Choose an audience for each Space in this offering.",
      },
      loading: { id: "classroom.connected.loading", defaultMessage: "Loading courses\u2026" },
      unavailable: {
        id: "classroom.connected.unavailable",
        defaultMessage: "Courses couldn\u2019t be loaded. Retry, or check that Classroom is set up for this workspace.",
      },
      denied: {
        id: "classroom.connected.denied",
        defaultMessage: "Choose an eligible education workspace where you have permission to create courses",
      },
      more: { id: "classroom.connected.more", defaultMessage: "Load more" },
      saveError: {
        id: "classroom.connected.saveError",
        defaultMessage: "Couldn\u2019t confirm this change. Retry to check the same request.",
      },
      stale: {
        id: "classroom.connected.stale",
        defaultMessage: "This changed since you opened it. Reload and review the latest version.",
      },
      setup: {
        id: "classroom.connected.setup",
        defaultMessage:
          "Your course is saved. Its first offering still needs to be created. Check your workspace\u2019s term dates and enrollment policy, then retry.",
      },
      first: { id: "classroom.connected.first", defaultMessage: "Create first offering" },
      courseCreate: {
        id: "classroom.connected.courseCreate",
        defaultMessage: "Your first offering uses the dates and policy configured for this workspace",
      },
      ownerPending: {
        id: "classroom.connected.ownerPending",
        defaultMessage: "Offering created. Owner access is awaiting confirmation.",
      },
      setsUnavailable: {
        id: "classroom.connected.setsUnavailable",
        defaultMessage: "Content sets aren\u2019t available for this offering yet",
      },
      setsDenied: {
        id: "classroom.connected.setsDenied",
        defaultMessage: "Only a current instructor or confirmed owner can manage this offering\u2019s content",
      },
      sourcesOwnerPending: {
        id: "classroom.connected.sourcesOwnerPending",
        defaultMessage: "Your course was created. You can add course sources once your owner access is confirmed.",
      },
      setsLoading: { id: "classroom.connected.setsLoading", defaultMessage: "Loading content sets\u2026" },
      set: { id: "classroom.connected.set", defaultMessage: "Content set" },
      setNumber: { id: "classroom.connected.setOrdinal", defaultMessage: "Content set {number, number}" },
      createSet: { id: "classroom.connected.createSet", defaultMessage: "Create a content set" },
      noSets: {
        id: "classroom.connected.noSets",
        defaultMessage: "Create a content set to attach Spaces to this offering",
      },
      unavailableSpace: {
        id: "classroom.connected.unavailableSpace",
        defaultMessage: "Unavailable Space {number, number}",
      },
      removeSpace: {
        id: "classroom.connected.removeSpaceForAudience",
        defaultMessage:
          "{audience, select, students {Remove {space} for students} instructors {Remove {space} for instructors} everyone {Remove {space} for everyone} other {Remove {space} for this audience}}",
      },
      materialSaved: { id: "classroom.connected.materialSaved", defaultMessage: "Course material saved." },
      retry: { id: "classroom.connected.retry", defaultMessage: "Retry" },
      working: { id: "classroom.connected.working", defaultMessage: "Saving\u2026" },
    })
    t.d(s, {}, { P: a })
  },
  Atsr(e, s, t) {
    let a = (0, t("H5Qk").YK)({
      tools: { id: "classroom.instructor.tools", defaultMessage: "Learning tools" },
      classes: { id: "classroom.instructor.classes", defaultMessage: "Courses" },
      homeIntro: { id: "classroom.instructor.homeIntro", defaultMessage: "Manage your courses and their offerings." },
      firstTitle: { id: "classroom.instructor.firstTitle", defaultMessage: "Create your first course" },
      firstDetail: {
        id: "classroom.instructor.firstDetail",
        defaultMessage: "Start with a course, then add Spaces to an offering.",
      },
      createClass: { id: "classroom.instructor.createClass", defaultMessage: "Create a course" },
      className: { id: "classroom.instructor.className", defaultMessage: "Course name" },
      create: { id: "classroom.instructor.create", defaultMessage: "Create course" },
      cancel: { id: "classroom.instructor.cancel", defaultMessage: "Cancel" },
      offering: { id: "classroom.instructor.offering", defaultMessage: "Offering" },
      newOffering: { id: "classroom.instructor.newOffering", defaultMessage: "Add an offering" },
      offeringName: { id: "classroom.instructor.offeringName", defaultMessage: "Offering name" },
      saveOffering: { id: "classroom.instructor.saveOffering", defaultMessage: "Create offering" },
      materialSearch: { id: "classroom.instructor.materials.search", defaultMessage: "Find a Page or Space" },
      spaces: { id: "classroom.instructor.spaces", defaultMessage: "Course materials" },
      noSpaces: { id: "classroom.instructor.noSpaces", defaultMessage: "No course materials attached" },
      chooseSpace: { id: "classroom.instructor.chooseSpace", defaultMessage: "Choose a Page or Space" },
      spacesLoading: { id: "classroom.instructor.spacesLoading", defaultMessage: "Loading Spaces\u2026" },
      materialsLoadError: {
        id: "classroom.instructor.materialsLoadError",
        defaultMessage: "Some Pages or Spaces couldn\u2019t be loaded.",
      },
      noAvailable: { id: "classroom.instructor.noAvailable", defaultMessage: "No Pages or Spaces are available." },
      audience: { id: "classroom.instructor.audience", defaultMessage: "Audience" },
      materialAudience: { id: "classroom.instructor.materialAudience.label", defaultMessage: "Audience for {title}" },
      addSource: { id: "classroom.instructor.addSource", defaultMessage: "Add source" },
      attachButton: { id: "classroom.instructor.attachButton", defaultMessage: "Attach material" },
      remove: { id: "classroom.instructor.remove", defaultMessage: "Remove" },
      duplicate: {
        id: "classroom.instructor.materialAlreadyAttached",
        defaultMessage: "This material is already attached. Change its audience in the list.",
      },
      missing: { id: "classroom.instructor.missing", defaultMessage: "This course item isn\u2019t available" },
      offeringCount: {
        id: "classroom.instructor.offeringCount",
        defaultMessage: "{count, plural, one {# offering} other {# offerings}}",
      },
      currentName: { id: "classroom.instructor.currentName", defaultMessage: "Classroom navigation" },
      removedSpace: { id: "classroom.instructor.removedSpace", defaultMessage: "Material removed." },
    })
    t.d(s, {}, { D: a })
  },
  wdsN(e, s, t) {
    var a = t("fo2r"),
      r = t("OWtl"),
      o = t("FrXt")
    let l = "/classroom/workspaces/{workspace_id}/instructor/offerings/{offering_id}/content-sets",
      n = "/classroom/workspaces/{workspace_id}/instructor/tutors/{page_id}",
      i = (0, a.N3)(r.u, ({ identity: e, generation: s, offeringId: a }) => ({
        queryKey: ["classroom-instructor-sets", e.accountId, e.userId, s, a],
        enabled: null != a,
        initialPageParam: null,
        getNextPageParam: (e) => e.next_cursor ?? void 0,
        queryFn: async ({ pageParam: s, signal: r }) => {
          if (null == a) throw Error("Expected an Offering for the class content query")
          let { Request: n } = await Promise.resolve().then(() => t("Kwur"))
          return n.safeRequest("get", l, {
            parameters: {
              path: { workspace_id: e.accountId, offering_id: a },
              query: { account_id: e.accountId, cursor: s ?? void 0 },
            },
            ...(0, o.J)(e),
            signal: r,
          })
        },
        staleTime: 0,
        gcTime: 0,
        retry: !1,
      })),
      c = (0, a.vU)(r.u, ({ identity: e, generation: s, pageIds: a }) => ({
        queryKey: ["classroom-page-titles", e.accountId, e.userId, s, a],
        enabled: a.length > 0,
        queryFn: async ({ signal: s }) => {
          let { Request: r } = await Promise.resolve().then(() => t("Kwur")),
            o = await Promise.allSettled(
              a.map(async (t) => {
                let a = await r.safeGet("/pages/{page_id}", {
                  parameters: { path: { page_id: t }, query: { include_content: !1 } },
                  expectedIdentity: e,
                  additionalHeaders: { "ChatGPT-Account-ID": e.accountId },
                  cache: "no-store",
                  signal: s,
                })
                return null == a.metadata.title ? null : [t, a.metadata.title]
              }),
            )
          return (
            s.throwIfAborted(),
            Object.fromEntries(o.flatMap((e) => ("fulfilled" === e.status && null != e.value ? [e.value] : [])))
          )
        },
        staleTime: 0,
        refetchOnMount: !0,
        retry: !1,
      }))
    function d(e, s, { pageId: t, offeringId: a, contentSetId: r }, l, i) {
      return e.safeRequest("get", n, {
        parameters: {
          path: { workspace_id: s.accountId, page_id: t },
          query: {
            account_id: s.accountId,
            offering_id: r ? a : void 0,
            content_set_id: a ? r : void 0,
            ...(l && {
              include_eligible_sources: !0,
              source_parent_page_id: l.parentPageId,
              source_add_all: l.addAll,
              source_cursor: l.cursor,
            }),
          },
        },
        ...(0, o.J)(s),
        signal: i,
      })
    }
    let u = (0, a.N3)(
        r.u,
        ({ identity: e, generation: s, pageId: a, offeringId: r, contentSetId: o, parentPageId: l }) => ({
          queryKey: ["classroom-tutor-source-pages", e.accountId, e.userId, s, a, r, o, l],
          enabled: null != a,
          initialPageParam: null,
          getNextPageParam: (e) => e.next_cursor ?? void 0,
          queryFn: async ({ pageParam: s, signal: n }) => {
            if (null == a) throw Error("Expected a Tutor Page for the source browser")
            let { Request: i } = await Promise.resolve().then(() => t("Kwur"))
            return (
              await d(i, e, { pageId: a, offeringId: r, contentSetId: o }, { parentPageId: l, cursor: s ?? void 0 }, n)
            ).eligible_sources
          },
          staleTime: 0,
          gcTime: 0,
          retry: !1,
        }),
      ),
      m = (0, a.vU)(
        r.u,
        ({ identity: e, generation: s, pageId: a, offeringId: r, contentSetId: o, includeEligibleSources: l }) => ({
          queryKey: ["classroom-tutor-editor", e.accountId, e.userId, s, a, r, o, l],
          enabled: null != a,
          queryFn: async ({ signal: s }) => {
            if (null == a) throw Error("Expected a Page for the tutor definition query")
            let { Request: n } = await Promise.resolve().then(() => t("Kwur"))
            return d(n, e, { pageId: a, offeringId: r, contentSetId: o }, l ? {} : void 0, s)
          },
          staleTime: 0,
          gcTime: 0,
          retry: !1,
        }),
      ),
      f = (0, a.N3)(r.u, ({ identity: e, generation: s, receipt: a }) => ({
        queryKey: ["classroom-available-tutors", e.accountId, e.userId, s, a],
        initialPageParam: null,
        getNextPageParam: (e) => e.next_cursor ?? void 0,
        queryFn: async ({ pageParam: s, signal: r }) => {
          let { Request: l } = await Promise.resolve().then(() => t("Kwur"))
          return l.safeRequest("get", "/classroom/workspaces/{workspace_id}/offerings/{offering_receipt}/tutors", {
            parameters: {
              path: { workspace_id: e.accountId, offering_receipt: a },
              query: { account_id: e.accountId, cursor: s ?? void 0 },
            },
            ...(0, o.J)(e),
            signal: r,
          })
        },
        staleTime: 0,
        gcTime: 0,
        retry: !1,
      }))
    t.d(
      s,
      {},
      {
        AN: c,
        Em: d,
        OL: m,
        SX: i,
        UF: l,
        au: f,
        hv: function (e) {
          return [...(e.tutors ?? []), ...(e.tutor_drafts ?? [])].map((s) => ({ ...s, setId: e.id }))
        },
        mP: u,
        r$: n,
      },
    )
  },
  FrXt(e, s, t) {
    var a = t("w5lF"),
      r = t("eShZ")
    t.d(
      s,
      {},
      {
        J: function (e) {
          return {
            expectedIdentity: e,
            additionalHeaders: { "ChatGPT-Account-ID": e.accountId, "X-OpenAI-Use-Sheep": "1" },
            cache: "no-store",
          }
        },
        R: function (e, s) {
          return r.FetchError.hasStatus(e, 409) && e.diagnosticError instanceof a.rX && e.diagnosticError.detail === s
        },
      },
    )
  },
  kYP7(e, s, t) {
    t.d(s, { ClassroomRoute: () => Y })
    var a = t("alUj"),
      r = t("niyd"),
      o = t("fo2r"),
      l = t("AApV"),
      n = t("To5n"),
      i = t("SPnB"),
      c = t("v4LA"),
      d = t("zOE4"),
      u = t("OWtl"),
      m = t("sxiN"),
      f = t("Uokk"),
      g = t("ygO2")
    function h() {
      let e,
        s = (0, r.c)(1)
      return (
        s[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(f.A, { id: "classroom.title", defaultMessage: "Courses" })), (s[0] = e))
          : (e = s[0]),
        e
      )
    }
    function x(e) {
      let s,
        t,
        o,
        l,
        n = (0, r.c)(9),
        { children: i, breadcrumb: c } = e
      return (
        n[0] !== c
          ? ((s = c ?? (0, a.jsx)("span", { className: "text-secondary", children: (0, a.jsx)(h, {}) })),
            (n[0] = c),
            (n[1] = s))
          : (s = n[1]),
        n[2] !== s
          ? ((t = (0, a.jsx)("header", {
              className: "flex min-h-14 shrink-0 items-center gap-2 border-b border-subtle px-4 sm:px-6",
              children: s,
            })),
            (n[2] = s),
            (n[3] = t))
          : (t = n[3]),
        n[4] !== i
          ? ((o = (0, a.jsx)("div", {
              className: "min-h-0 flex-1 overflow-y-auto bg-surface-secondary",
              children: (0, a.jsx)("div", {
                className: "mx-auto w-full max-w-5xl px-4 py-4 sm:px-10 sm:py-10 lg:px-12",
                children: i,
              }),
            })),
            (n[4] = i),
            (n[5] = o))
          : (o = n[5]),
        n[6] !== t || n[7] !== o
          ? ((l = (0, a.jsxs)("div", {
              className: "flex h-full min-h-0 flex-col overflow-hidden bg-surface text-default",
              children: [t, o],
            })),
            (n[6] = t),
            (n[7] = o),
            (n[8] = l))
          : (l = n[8]),
        l
      )
    }
    function p(e) {
      let s,
        t,
        o,
        l,
        n = (0, r.c)(5),
        { onRetry: i } = e
      return (
        n[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, a.jsx)("h1", {
              className: "text-2xl font-semibold tracking-tight",
              children: (0, a.jsx)(h, {}),
            })),
            (n[0] = s))
          : (s = n[0]),
        n[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)("p", {
              className: "my-3 text-sm text-secondary",
              role: "alert",
              children: (0, a.jsx)(f.A, {
                id: "classroom.member.accessCheckFailed",
                defaultMessage: "We couldn\u2019t check your access to Courses.",
              }),
            })),
            (n[1] = t))
          : (t = n[1]),
        n[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, a.jsx)(f.A, { id: "classroom.member.retryAccessCheck", defaultMessage: "Try again" })),
            (n[2] = o))
          : (o = n[2]),
        n[3] !== i
          ? ((l = (0, a.jsxs)(x, {
              children: [s, t, (0, a.jsx)(g.$, { color: "secondary", onClick: i, children: o })],
            })),
            (n[3] = i),
            (n[4] = l))
          : (l = n[4]),
        l
      )
    }
    var y = t("CWeU"),
      v = t("Exwo"),
      b = t("DrU9")
    function w(e) {
      let s,
        t,
        i,
        c,
        d,
        u,
        m,
        h,
        p,
        w = (0, r.c)(24),
        { identity: j, canOpenInstructorWorkspace: C, returnReceipt: M, onOpenOffering: k } = e,
        S = void 0 !== C && C,
        { state: A } = (0, n.zy)(),
        _ = (0, o.Ul)(y.EE)
      w[0] !== j || w[1] !== _ ? ((s = { identity: j, generation: _ }), (w[0] = j), (w[1] = _), (w[2] = s)) : (s = w[2])
      let I = (0, o._U)(b.r, s),
        P = I.data?.pages.flatMap(N) ?? [],
        T = (0, l.useRef)(null),
        F = (0, l.useRef)(null),
        E = (0, l.useRef)(!1),
        B = !I.isFetching && (I.isSuccess || I.isError)
      ;(w[3] !== B || w[4] !== M
        ? ((t = () => {
            null != M && B && !E.current && ((F.current ?? T.current)?.focus(), (E.current = !0))
          }),
          (i = [B, M]),
          (w[3] = B),
          (w[4] = M),
          (w[5] = t),
          (w[6] = i))
        : ((t = w[5]), (i = w[6])),
        (0, l.useEffect)(t, i),
        w[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, a.jsx)("h1", {
              ref: T,
              tabIndex: -1,
              className: "text-2xl/7 font-medium",
              children: (0, a.jsx)(f.A, { id: "classroom.member.myClassesTitle", defaultMessage: "My Courses" }),
            })),
            (w[7] = c))
          : (c = w[7]),
        w[8] !== S
          ? ((d =
              S &&
              (0, a.jsx)(n.N_, {
                className: "mt-3 inline-block text-sm underline",
                to: "/classes/instructor",
                children: (0, a.jsx)(f.A, {
                  id: "classroom.member.instructorWorkspace",
                  defaultMessage: "Instructor workspace",
                }),
              })),
            (w[8] = S),
            (w[9] = d))
          : (d = w[9]),
        w[10] !== A?.classroomOfferingUnavailable
          ? ((u =
              A?.classroomOfferingUnavailable === !0 &&
              (0, a.jsx)("p", {
                className: "mt-3 text-sm text-secondary",
                role: "status",
                children: (0, a.jsx)(f.A, {
                  id: "classroom.member.offeringUnavailable",
                  defaultMessage: "This course is unavailable in this workspace.",
                }),
              })),
            (w[10] = A?.classroomOfferingUnavailable),
            (w[11] = u))
          : (u = w[11]),
        w[12] !== I.isPending
          ? ((m =
              I.isPending &&
              (0, a.jsx)("p", {
                className: "mt-3 text-sm text-secondary",
                role: "status",
                children: (0, a.jsx)(f.A, {
                  id: "classroom.member.loadingClasses",
                  defaultMessage: "Loading your courses\u2026",
                }),
              })),
            (w[12] = I.isPending),
            (w[13] = m))
          : (m = w[13]),
        w[14] !== I
          ? ((h =
              I.isError &&
              (0, a.jsxs)(a.Fragment, {
                children: [
                  (0, a.jsx)("p", {
                    className: "my-3 text-sm text-secondary",
                    role: "alert",
                    children: (0, a.jsx)(f.A, {
                      id: "classroom.member.classListError",
                      defaultMessage: "We couldn\u2019t load your courses.",
                    }),
                  }),
                  (0, a.jsx)(g.$, {
                    color: "secondary",
                    onClick: () => void I.refetch(),
                    children: (0, a.jsx)(f.A, { id: "classroom.member.retryClassList", defaultMessage: "Try again" }),
                  }),
                ],
              })),
            (w[14] = I),
            (w[15] = h))
          : (h = w[15]))
      let O =
        I.isSuccess &&
        (0, a.jsxs)(a.Fragment, {
          children: [
            P.length > 0 &&
              (0, a.jsx)(v.F, {
                courses: P.map((e) => ({
                  key: e.offering_receipt,
                  to: `/classes/offerings/${encodeURIComponent(e.offering_receipt)}`,
                  title: e.title,
                  detail: e.section_label ? (0, a.jsx)("bdi", { children: e.section_label }) : void 0,
                  ref: M === e.offering_receipt ? F : void 0,
                  onOpen: k ? () => k(e.offering_receipt) : void 0,
                })),
              }),
            0 === P.length &&
              !I.hasNextPage &&
              (0, a.jsx)("p", {
                className: "mt-3 text-sm text-secondary",
                children: (0, a.jsx)(f.A, {
                  id: "classroom.member.emptyClassList",
                  defaultMessage: "You don\u2019t have any courses in this workspace yet.",
                }),
              }),
            0 === P.length &&
              I.hasNextPage &&
              (0, a.jsx)("p", {
                className: "mt-3 text-sm text-secondary",
                role: "status",
                children: (0, a.jsx)(f.A, {
                  id: "classroom.member.continueClassList",
                  defaultMessage: "Load the next page to keep looking for your courses.",
                }),
              }),
            I.hasNextPage &&
              (0, a.jsx)(g.$, {
                className: "mt-4",
                color: "secondary",
                disabled: I.isFetchingNextPage,
                onClick: () => void I.fetchNextPage(),
                children: (0, a.jsx)(f.A, {
                  id: "classroom.member.loadMoreClasses",
                  defaultMessage: "Load more courses",
                }),
              }),
          ],
        })
      return (
        w[16] !== x || w[17] !== h || w[18] !== O || w[19] !== c || w[20] !== d || w[21] !== u || w[22] !== m
          ? ((p = (0, a.jsxs)(x, { children: [c, d, u, m, h, O] })),
            (w[16] = x),
            (w[17] = h),
            (w[18] = O),
            (w[19] = c),
            (w[20] = d),
            (w[21] = u),
            (w[22] = m),
            (w[23] = p))
          : (p = w[23]),
        p
      )
    }
    function N(e) {
      return e.classes
    }
    var j = t("VsZQ"),
      C = t("Kwur"),
      M = t("bVeK"),
      k = t("eShZ"),
      S = t("hDOn"),
      A = t("naqL"),
      _ = t("IKMj"),
      I = t("MGB1"),
      P = t("sSeK"),
      T = t("jAnS"),
      F = t("TjgH"),
      E = t("FkTw"),
      B = t("wdsN"),
      O = t("fBZS"),
      z = t("soGC")
    function L(e) {
      let s,
        t,
        i,
        c,
        d,
        m,
        h,
        x,
        p,
        y = (0, r.c)(33),
        { session: v, receipt: b } = e,
        w = (0, j.A)(),
        N = (0, o.gh)(u.u),
        C = (0, n.Zp)(),
        [k, S] = (0, l.useState)(!1),
        [_, P] = (0, l.useState)(!1)
      y[0] !== b || y[1] !== v ? ((s = { ...v, receipt: b }), (y[0] = b), (y[1] = v), (y[2] = s)) : (s = y[2])
      let L = (0, o._U)(B.au, s)
      if (y[3] !== _ || y[4] !== w || y[5] !== C || y[6] !== L || y[7] !== N) {
        let e,
          s = L.data?.pages.flatMap(R) ?? []
        y[12] !== w || y[13] !== C || y[14] !== L || y[15] !== N
          ? ((e = async function (e) {
              ;(P(!0), S(!1))
              try {
                let s = await (0, O.M)(N, e, w.formatMessage(z.D.begin))
                s && (await C((0, T.mv)(s)))
              } catch {
                ;(S(!0), L.refetch())
              }
              P(!1)
            }),
            (y[12] = w),
            (y[13] = C),
            (y[14] = L),
            (y[15] = N),
            (y[16] = e))
          : (e = y[16])
        let r = e
        ;((t = "grid gap-4"),
          y[17] !== L.isLoading
            ? ((i = L.isLoading && (0, a.jsx)(I.Dx, { label: (0, a.jsx)(f.A, { ...z.D.loading }) })),
              (y[17] = L.isLoading),
              (y[18] = i))
            : (i = y[18]),
          (c =
            L.isSuccess &&
            0 === s.length &&
            !L.hasNextPage &&
            (0, a.jsx)(E.i, {
              icon: (0, a.jsx)(M.cTP, {}),
              title: (0, a.jsx)(f.A, { ...A.u.emptyTools }),
              description: (0, a.jsx)(f.A, { ...A.u.emptyStudent }),
            })),
          (d =
            s.length > 0 &&
            (0, a.jsx)(I.lb, {
              children: s.map((e) =>
                (0, a.jsx)(
                  I.Np,
                  {
                    badge: (0, a.jsx)(F.E, { variant: "success", children: (0, a.jsx)(f.A, { ...A.u.assigned }) }),
                    title: e.title,
                    action: (0, a.jsx)(g.$, {
                      disabled: _,
                      color: "outlineSurface",
                      size: "dialog",
                      radius: "full",
                      className: "max-w-full whitespace-normal",
                      "aria-label": w.formatMessage(A.u.startNamedConversation, { title: e.title }),
                      onClick: () =>
                        void r({
                          mode: "student",
                          offering_id: e.offering_id,
                          content_set_id: e.content_set_id,
                          entry_id: e.entry_id,
                        }),
                      children: (0, a.jsx)(f.A, { ...A.u.startConversation }),
                    }),
                  },
                  e.entry_id,
                ),
              ),
            })),
          (y[3] = _),
          (y[4] = w),
          (y[5] = C),
          (y[6] = L),
          (y[7] = N),
          (y[8] = t),
          (y[9] = i),
          (y[10] = c),
          (y[11] = d))
      } else ((t = y[8]), (i = y[9]), (c = y[10]), (d = y[11]))
      return (
        y[19] !== k
          ? ((m = k && (0, a.jsx)("p", { role: "alert", children: (0, a.jsx)(f.A, { ...z.D.unavailable }) })),
            (y[19] = k),
            (y[20] = m))
          : (m = y[20]),
        y[21] !== L
          ? ((h =
              L.isError &&
              (0, a.jsxs)("div", {
                role: "alert",
                children: [
                  (0, a.jsx)("p", { children: (0, a.jsx)(f.A, { ...z.D.listLoadError }) }),
                  (0, a.jsx)(g.$, {
                    disabled: L.isFetching,
                    onClick: () => void (L.isFetchNextPageError ? L.fetchNextPage() : L.refetch()),
                    children: (0, a.jsx)(f.A, { ...z.D.retryLoad }),
                  }),
                ],
              })),
            (y[21] = L),
            (y[22] = h))
          : (h = y[22]),
        y[23] !== L
          ? ((x =
              L.hasNextPage &&
              !L.isFetchNextPageError &&
              (0, a.jsx)(g.$, {
                disabled: L.isFetching,
                onClick: () => void L.fetchNextPage(),
                children: (0, a.jsx)(f.A, { ...z.D.more }),
              })),
            (y[23] = L),
            (y[24] = x))
          : (x = y[24]),
        y[25] !== t || y[26] !== i || y[27] !== c || y[28] !== d || y[29] !== m || y[30] !== h || y[31] !== x
          ? ((p = (0, a.jsxs)("div", { className: t, children: [i, c, d, m, h, x] })),
            (y[25] = t),
            (y[26] = i),
            (y[27] = c),
            (y[28] = d),
            (y[29] = m),
            (y[30] = h),
            (y[31] = x),
            (y[32] = p))
          : (p = y[32]),
        p
      )
    }
    function R(e) {
      return e.items
    }
    let U = (0, c.e)(async () => (await t.e(517779).then(() => t("px6t"))).OfferingTutors),
      q = (0, c.e)(async () => (await t.e(773459).then(() => t("FCy8"))).CreateTutorButton),
      $ = (0, c.e)(async () => (await t.e(602903).then(() => t("iytD"))).NativeOfferingSpaces),
      D = (0, o.vU)(u.u, ({ identity: e, receipt: s, generation: t }, { scope: a }) => ({
        queryKey: ["classroom-member-offering", e.accountId, e.userId, t, s],
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        queryFn: ({ signal: t }) =>
          (0, b.I)(
            a,
            e,
            t,
            C.Request.safeRequest("get", "/classroom/workspaces/{workspace_id}/offerings/{offering_receipt}", {
              parameters: { path: { workspace_id: e.accountId, offering_receipt: s } },
              expectedIdentity: e,
              additionalHeaders: { "ChatGPT-Account-ID": e.accountId, "X-OpenAI-Use-Sheep": "1" },
              expectedErrorStatuses: [401, 403, 404],
              cache: "no-store",
              signal: t,
            }),
          ),
      }))
    function K(e) {
      let s,
        t,
        i,
        c,
        d,
        u,
        m,
        h,
        p,
        v,
        b,
        w,
        N = (0, r.c)(39),
        { identity: C, receipt: T } = e,
        F = (0, j.A)(),
        [E, B] = (0, n.ok)(),
        O = (0, o.Ul)(y.EE)
      N[0] !== C || N[1] !== O ? ((s = { identity: C, generation: O }), (N[0] = C), (N[1] = O), (N[2] = s)) : (s = N[2])
      let R = s
      N[3] !== T || N[4] !== R ? ((t = { ...R, receipt: T }), (N[3] = T), (N[4] = R), (N[5] = t)) : (t = N[5])
      let { data: K, error: G, isError: H, isPending: Q, refetch: Y } = (0, o._U)(D, t)
      if (k.FetchError.hasStatus(G, 404)) {
        let e
        return (
          N[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(n.C5, { replace: !0, to: "/classes", state: { classroomOfferingUnavailable: !0 } })),
              (N[6] = e))
            : (e = N[6]),
          e
        )
      }
      let V = "tools"
      if (K?.can_manage_class) {
        let e = E.get("view")
        "people" === e ? (V = "people") : ("sources" === e || "spaces" === E.get("manage")) && (V = "sources")
      }
      let W = `/classes/offerings/${encodeURIComponent(T)}`
      return (
        N[7] !== F ? ((i = F.formatMessage(A.u.tabs)), (N[7] = F), (N[8] = i)) : (i = N[8]),
        N[9] !== T ? ((c = { classroomReturnFrom: T }), (N[9] = T), (N[10] = c)) : (c = N[10]),
        N[11] !== F
          ? ((d = F.formatMessage({ id: "classroom.member.backToList", defaultMessage: "Back to My Courses" })),
            (N[11] = F),
            (N[12] = d))
          : (d = N[12]),
        N[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, a.jsx)(f.A, { id: "classroom.title", defaultMessage: "Courses" })), (N[13] = u))
          : (u = N[13]),
        N[14] !== c || N[15] !== d
          ? ((m = (0, a.jsx)(n.N_, {
              className:
                "inline-flex min-h-11 shrink-0 items-center whitespace-nowrap text-secondary hover:text-default",
              to: "/classes",
              state: c,
              "aria-label": d,
              children: u,
            })),
            (N[14] = c),
            (N[15] = d),
            (N[16] = m))
          : (m = N[16]),
        N[17] !== K
          ? ((h =
              K &&
              (0, a.jsxs)(a.Fragment, {
                children: [
                  (0, a.jsx)("span", {
                    "aria-hidden": "true",
                    className: "flex shrink-0 text-tertiary",
                    children: (0, a.jsx)(M.uM3, {}),
                  }),
                  (0, a.jsx)("bdi", { className: "truncate", "aria-current": "page", children: K.title }),
                ],
              })),
            (N[17] = K),
            (N[18] = h))
          : (h = N[18]),
        N[19] !== i || N[20] !== m || N[21] !== h
          ? ((p = (0, a.jsxs)("nav", {
              "aria-label": i,
              className: "flex min-w-0 items-center gap-2 text-sm",
              children: [m, h],
            })),
            (N[19] = i),
            (N[20] = m),
            (N[21] = h),
            (N[22] = p))
          : (p = N[22]),
        N[23] !== Q
          ? ((v =
              Q &&
              (0, a.jsx)("p", {
                role: "status",
                children: (0, a.jsx)(f.A, {
                  id: "classroom.member.loadingOffering",
                  defaultMessage: "Loading course\u2026",
                }),
              })),
            (N[23] = Q),
            (N[24] = v))
          : (v = N[24]),
        N[25] !== W ||
        N[26] !== K ||
        N[27] !== C ||
        N[28] !== H ||
        N[29] !== T ||
        N[30] !== Y ||
        N[31] !== V ||
        N[32] !== R ||
        N[33] !== B
          ? ((b = H
              ? (0, a.jsxs)(a.Fragment, {
                  children: [
                    (0, a.jsx)("p", {
                      className: "mb-3",
                      role: "alert",
                      children: (0, a.jsx)(f.A, {
                        id: "classroom.member.offeringError",
                        defaultMessage: "We couldn\u2019t load this course.",
                      }),
                    }),
                    (0, a.jsx)(g.$, {
                      color: "secondary",
                      onClick: () => void Y(),
                      children: (0, a.jsx)(f.A, { id: "classroom.member.retryOffering", defaultMessage: "Try again" }),
                    }),
                  ],
                })
              : null != K &&
                (0, a.jsxs)("div", {
                  className: "@container/class",
                  children: [
                    (0, a.jsx)(S.i, {
                      title: K.title,
                      subtitle: K.section_label,
                      detail: (0, a.jsxs)("ul", {
                        className: "flex flex-wrap gap-x-3 gap-y-1 text-sm text-secondary empty:hidden",
                        children: [
                          !0 === K.owner &&
                            (0, a.jsx)("li", {
                              children: (0, a.jsx)(f.A, { id: "classroom.member.roleOwner", defaultMessage: "Owner" }),
                            }),
                          K.roles?.includes("instructor") &&
                            (0, a.jsx)("li", {
                              children: (0, a.jsx)(f.A, {
                                id: "classroom.member.roleInstructor",
                                defaultMessage: "Instructor",
                              }),
                            }),
                          K.roles?.includes("student") &&
                            (0, a.jsx)("li", {
                              children: (0, a.jsx)(f.A, {
                                id: "classroom.member.roleStudent",
                                defaultMessage: "Student",
                              }),
                            }),
                        ],
                      }),
                    }),
                    (0, a.jsxs)(_.X, {
                      items: K.can_manage_class ? ["tools", "sources", "people"] : ["tools"],
                      active: V,
                      onSelect: (e) => B("tools" === e ? {} : { view: e }, { preventScrollReset: !0 }),
                      actions:
                        K.can_manage_class &&
                        "tools" === V &&
                        (0, a.jsx)(l.Suspense, {
                          fallback: null,
                          children: (0, a.jsx)(q, { session: R, offeringId: K.id, backTo: W, courseName: K.title }),
                        }),
                      children: [
                        "people" === V && (0, a.jsx)(P.w, { session: R, receipt: T }),
                        "sources" === V && (0, a.jsx)($, { identity: C, offeringId: K.id }),
                        "tools" === V &&
                          (K.can_manage_class
                            ? (0, a.jsxs)("div", {
                                className: "grid gap-5",
                                children: [
                                  (0, a.jsx)(l.Suspense, {
                                    fallback: (0, a.jsx)(I.Dx, { label: (0, a.jsx)(f.A, { ...z.D.loading }) }),
                                    children: (0, a.jsx)(U, {
                                      searchable: !0,
                                      session: R,
                                      offeringId: K.id,
                                      backTo: W,
                                      courseName: K.title,
                                    }),
                                  }),
                                  (0, a.jsx)(n.N_, {
                                    to: "?manage=spaces",
                                    className: "w-fit text-sm underline",
                                    children: (0, a.jsx)(f.A, {
                                      id: "classroom.member.manageOfferingSpaces",
                                      defaultMessage: "Manage Spaces",
                                    }),
                                  }),
                                ],
                              })
                            : (0, a.jsx)(L, { session: R, receipt: T })),
                      ],
                    }),
                  ],
                })),
            (N[25] = W),
            (N[26] = K),
            (N[27] = C),
            (N[28] = H),
            (N[29] = T),
            (N[30] = Y),
            (N[31] = V),
            (N[32] = R),
            (N[33] = B),
            (N[34] = b))
          : (b = N[34]),
        N[35] !== p || N[36] !== v || N[37] !== b
          ? ((w = (0, a.jsxs)(x, { breadcrumb: p, children: [v, b] })),
            (N[35] = p),
            (N[36] = v),
            (N[37] = b),
            (N[38] = w))
          : (w = N[38]),
        w
      )
    }
    let G = (0, c.e)(async () => (await t.e(97914).then(() => t("RAKg"))).NewTutorRoute),
      H = (0, c.e)(async () => (await t.e(599400).then(() => t("wZhi"))).TutorRoute),
      Q = (0, c.e)(async () => (await t.e(602903).then(() => t("iytD"))).NativeInstructorWorkspace)
    function Y() {
      let e,
        s,
        t = (0, r.c)(49),
        c = (0, o.gh)(u.u),
        f = (0, o.Ul)(m._h),
        g = (0, o.Ul)(i.chatGptAuthenticatedAccountId$),
        h = (0, o.Ul)(i.o8),
        x = (0, n.zy)(),
        [y, v] = (0, l.useState)(null),
        b = (0, n.RQ)("/classes"),
        N = (0, n.RQ)("/classes/offerings/:offeringReceipt"),
        j = (0, n.RQ)("/classes/tutors/:tutorId/author"),
        C = (0, n.RQ)("/classes/tools/new"),
        M = (0, n.RQ)("/classes/:courseId/offerings/:offeringId/tools/new"),
        k = j?.params.tutorId
      if (k && g && h) {
        let e, s
        return (
          t[0] !== g || t[1] !== k || t[2] !== h
            ? ((e = JSON.stringify([g, h, k])), (t[0] = g), (t[1] = k), (t[2] = h), (t[3] = e))
            : (e = t[3]),
          t[4] !== g || t[5] !== e || t[6] !== k || t[7] !== h
            ? ((s = (0, a.jsx)(H, { accountId: g, userId: h, tutorId: k }, e)),
              (t[4] = g),
              (t[5] = e),
              (t[6] = k),
              (t[7] = h),
              (t[8] = s))
            : (s = t[8]),
          s
        )
      }
      if ("loading" === f) {
        let e
        return (
          t[9] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(d.LoadingPage, {})), (t[9] = e))
            : (e = t[9]),
          e
        )
      }
      if ("error" === f) {
        let e
        return (
          t[10] !== c ? ((e = (0, a.jsx)(p, { onRetry: () => (0, m.uP)(c) })), (t[10] = c), (t[11] = e)) : (e = t[11]),
          e
        )
      }
      if (("instructor" !== f && "member" !== f) || null == g || null == h) {
        let e
        return (
          t[12] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(n.C5, { to: "/", replace: !0 })), (t[12] = e))
            : (e = t[12]),
          e
        )
      }
      if (null != b) {
        let e, s, r, o
        ;(t[13] !== g || t[14] !== h
          ? ((e = JSON.stringify([g, h])), (t[13] = g), (t[14] = h), (t[15] = e))
          : (e = t[15]),
          t[16] !== g || t[17] !== h
            ? ((s = { accountId: g, userId: h }), (t[16] = g), (t[17] = h), (t[18] = s))
            : (s = t[18]))
        let l = "instructor" === f,
          n =
            y?.accountId === g && y.userId === h && (y.listKey === x.key || y.receipt === x.state?.classroomReturnFrom)
              ? y.receipt
              : void 0
        return (
          t[19] !== g || t[20] !== x.key || t[21] !== h
            ? ((r = (e) => v({ listKey: x.key, accountId: g, userId: h, receipt: e })),
              (t[19] = g),
              (t[20] = x.key),
              (t[21] = h),
              (t[22] = r))
            : (r = t[22]),
          t[23] !== e || t[24] !== s || t[25] !== l || t[26] !== n || t[27] !== r
            ? ((o = (0, a.jsx)(
                w,
                { identity: s, canOpenInstructorWorkspace: l, returnReceipt: n, onOpenOffering: r },
                e,
              )),
              (t[23] = e),
              (t[24] = s),
              (t[25] = l),
              (t[26] = n),
              (t[27] = r),
              (t[28] = o))
            : (o = t[28]),
          o
        )
      }
      if (N?.params.offeringReceipt != null) {
        let e, s
        return (
          t[29] !== g || t[30] !== h
            ? ((e = { accountId: g, userId: h }), (t[29] = g), (t[30] = h), (t[31] = e))
            : (e = t[31]),
          t[32] !== N.params.offeringReceipt || t[33] !== e
            ? ((s = (0, a.jsx)(K, { identity: e, receipt: N.params.offeringReceipt })),
              (t[32] = N.params.offeringReceipt),
              (t[33] = e),
              (t[34] = s))
            : (s = t[34]),
          s
        )
      }
      if (C && x.state) {
        let e
        return (
          t[35] !== g || t[36] !== h
            ? ((e = (0, a.jsx)(G, { identity: { accountId: g, userId: h } })), (t[35] = g), (t[36] = h), (t[37] = e))
            : (e = t[37]),
          e
        )
      }
      if (C && "instructor" === f) {
        let e
        return (
          t[38] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(n.C5, { to: "/classes/instructor", replace: !0 })), (t[38] = e))
            : (e = t[38]),
          e
        )
      }
      if ("member" === f) {
        let e
        return (
          t[39] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(n.C5, { to: "/classes", replace: !0 })), (t[39] = e))
            : (e = t[39]),
          e
        )
      }
      if (M?.params.courseId && M.params.offeringId) {
        let e,
          { courseId: s, offeringId: r } = M.params,
          o = `/classes/${encodeURIComponent(s)}/offerings/${encodeURIComponent(r)}`
        return (
          t[40] !== o ? ((e = (0, a.jsx)(n.C5, { to: o, replace: !0 })), (t[40] = o), (t[41] = e)) : (e = t[41]),
          e
        )
      }
      return (
        t[42] !== g || t[43] !== h
          ? ((e = JSON.stringify([g, h])), (t[42] = g), (t[43] = h), (t[44] = e))
          : (e = t[44]),
        t[45] !== g || t[46] !== e || t[47] !== h
          ? ((s = (0, a.jsx)(Q, { accountId: g, userId: h }, e)), (t[45] = g), (t[46] = e), (t[47] = h), (t[48] = s))
          : (s = t[48]),
        s
      )
    }
  },
  fBZS(e, s, t) {
    var a = t("SPnB"),
      r = t("nlNF"),
      o = t("sxiN"),
      l = t("jlNF")
    t.d(
      s,
      {},
      {
        M: async function (e, s, n, i, c) {
          let d = e.get(a.chatGptAuthenticatedAccountId$),
            u = e.get(a.o8),
            m = e.get(r.x2),
            f = () => {
              if ("student" !== s.mode) return !0
              let t = e.get(o._h)
              return "member" === t || "instructor" === t
            }
          if (null == d || null == u || !f()) throw Error("Classroom unavailable")
          let g = () => e.get(a.chatGptAuthenticatedAccountId$) === d && e.get(a.o8) === u && e.get(r.x2) === m && f(),
            [{ submitChatGPTCompletion: h }, { chatGptModelsQuery$: x }] = await Promise.all([
              Promise.resolve().then(() => t("isVw")),
              Promise.resolve().then(() => t("pio6")),
            ]),
            p = await e.query.getOrFetch(x),
            y = (0, l.E)(p)
          if (null != c) {
            let { verifyTutorApp: s } = await t.e(866518).then(() => t("JpZM"))
            await s(e, c, p)
          }
          if (!g()) return null
          let v = await h(e, {
            prompt: n,
            classroomTutorLaunch: s,
            ...("student" === s.mode ? { messageMetadata: { is_visually_hidden_from_conversation: !0 } } : {}),
            ...(c ? { systemHints: [c] } : {}),
            model: y.slug,
            thinkingEffort: y.thinkingEffort,
            conversationOrigin: null,
            tppExecutionTarget: null,
            persistModelSelection: !1,
            projectId: null,
            isTemporaryChat: !1,
            isSubmissionCurrent: g,
            onOptimisticTurnStarted:
              i &&
              ((e) => {
                g() && i(e)
              }),
            requireResponseAcceptance: !0,
          })
          if (!g()) return null
          if (null == v) throw Error("Tutor unavailable")
          let b = v.serverConversationId
          if (null == b) {
            let { waitForChatGptServerThreadId: s } = await Promise.resolve().then(() => t("NQCo"))
            if (((b = await s(e, v.conversationId)), !g())) return null
            if (null == b) throw Error("Tutor unavailable")
          }
          return b
        },
      },
    )
  },
  jlNF(e, s, t) {
    var a = t("TFzY")
    t.d(
      s,
      {},
      {
        E: function (e) {
          return (0, a.ay)(e) ?? { slug: e.defaultModelSlug, thinkingEffort: null }
        },
        w: class extends Error {},
      },
    )
  },
  soGC(e, s, t) {
    let a = (0, t("H5Qk").YK)({
      assignmentUnconfirmed: {
        id: "classroom.tutor.assignment.unconfirmed",
        defaultMessage: "Your version is saved. Assignment has not been confirmed.",
      },
      retrySavedAssignment: {
        id: "classroom.tutor.assignment.retrySaved",
        defaultMessage: "Retry assigning the saved version",
      },
      dismissAssignmentRetry: { id: "classroom.tutor.assignment.dismissRetry", defaultMessage: "Dismiss retry" },
      unsupportedSourceLink: {
        id: "classroom.tutor.assignment.unsupportedSourceLink",
        defaultMessage: "Replace unsupported links in Course materials with Page links, then save and assign again.",
      },
      saveAndAssign: { id: "classroom.tutor.assignment.save", defaultMessage: "Save and assign" },
      studentViewer: {
        id: "classroom.tutor.assignment.studentAccess",
        defaultMessage:
          "Assigning shares this version with students for new chats. Existing chats keep their version. The lesson Page stays private.",
      },
      chooseContentSet: { id: "classroom.tutor.assignment.chooseSet", defaultMessage: "Choose a content set" },
      searchCoursePages: { id: "classroom.tutor.sources.filter", defaultMessage: "Filter Pages at this level" },
      browsePage: { id: "classroom.tutor.sources.browse", defaultMessage: "Browse children of {title}" },
      backFromPage: { id: "classroom.tutor.sources.backFromPage", defaultMessage: "Back from {title}" },
      addHierarchy: { id: "classroom.tutor.sources.addHierarchy", defaultMessage: "Add {title} and all child Pages" },
      noCoursePages: { id: "classroom.tutor.sources.noPages", defaultMessage: "No eligible course Pages match." },
      otherSelected: { id: "classroom.tutor.sources.existing", defaultMessage: "Other selected Pages" },
      repairDraft: {
        id: "classroom.tutor.repairDraft",
        defaultMessage: "Add instructions to test or assign this tutor.",
      },
      untitled: { id: "classroom.tutor.untitled", defaultMessage: "Untitled Page" },
      begin: { id: "classroom.tutor.begin", defaultMessage: "Greet me and help me get started." },
      unavailable: { id: "classroom.tutor.unavailable", defaultMessage: "This tutor is no longer available." },
      more: { id: "classroom.tutor.more", defaultMessage: "Show more" },
      loading: { id: "classroom.tutor.loading", defaultMessage: "Loading tutors\u2026" },
      listLoadError: {
        id: "classroom.tutor.listLoadError",
        defaultMessage: "We couldn\u2019t load the tutors for this course.",
      },
      loadError: { id: "classroom.tutor.loadError", defaultMessage: "We couldn\u2019t load this tutor." },
      retryLoad: { id: "classroom.tutor.retryLoad", defaultMessage: "Try again" },
      deleted: {
        id: "classroom.tutor.deleted",
        defaultMessage: "You can\u2019t edit this tutor. It may have been deleted or your access may have changed.",
      },
      back: { id: "classroom.tutor.back", defaultMessage: "Back to course" },
      untitledTutor: { id: "classroom.tutor.untitledTutor", defaultMessage: "Untitled tutor" },
      starterBehavior: {
        id: "classroom.tutor.starterBehavior",
        defaultMessage: "Help the student work through their questions one step at a time.",
      },
      createFailed: {
        id: "classroom.tutor.createFailed",
        defaultMessage: "Couldn\u2019t open your new tutor. Try again.",
      },
      title: { id: "classroom.tutor.title", defaultMessage: "Tutor name" },
      openSpaces: { id: "classroom.tutor.openSpaces", defaultMessage: "Edit in Pages" },
      preview: { id: "classroom.tutor.previewAsStudent", defaultMessage: "Preview as a student" },
      previewHeading: { id: "classroom.tutor.previewHeading", defaultMessage: "Try your tutor" },
      previewExplanation: {
        id: "classroom.tutor.previewExplanation",
        defaultMessage: "Ask a question as a student. Only you can see this conversation.",
      },
      learnerQuestion: {
        id: "classroom.tutor.learnerQuestion",
        defaultMessage: "Student\u2019s first message (optional)",
      },
      searchTitles: { id: "classroom.tutor.searchTitles", defaultMessage: "Search tutors by name" },
      noSavedTutors: { id: "classroom.tutor.noSavedResults", defaultMessage: "No matching tutors found." },
      openPreview: { id: "classroom.tutor.openPreview", defaultMessage: "Open test conversation" },
      assignment: { id: "classroom.tutor.assignment", defaultMessage: "Assign to students" },
      contentSet: { id: "classroom.tutor.contentSet", defaultMessage: "Content set" },
      setIndex: { id: "classroom.tutor.setIndex", defaultMessage: "Content set {n}" },
      remove: { id: "classroom.tutor.remove", defaultMessage: "Remove this assignment" },
      appUnavailable: {
        id: "classroom.tutor.conversation.appUnavailable",
        defaultMessage: "That app is no longer available. Remove it or choose another app, then send your message.",
      },
      startFailed: {
        id: "classroom.tutor.conversation.startFailed",
        defaultMessage: "Couldn\u2019t start the conversation. Try sending your message again.",
      },
      changed: {
        id: "classroom.tutor.changed",
        defaultMessage: "This action didn\u2019t finish. Check your access, refresh the tutor and try again.",
      },
      assigned: { id: "classroom.tutor.assigned", defaultMessage: "This version is assigned to students." },
      removed: { id: "classroom.tutor.removed", defaultMessage: "Tutor assignment removed." },
    })
    t.d(s, {}, { D: a })
  },
  BrP7(e, s, t) {
    t.d(s, { t: () => M })
    var a = t("alUj"),
      r = t("niyd"),
      o = t("s3Uq"),
      l = t("on57"),
      n = t("HgnK"),
      i = t("nucZ"),
      c = t("AApV"),
      d = t("UxN3"),
      u = t("L8Yo"),
      m = t("Fx3v"),
      f = t("hZax"),
      g = t("v2mk"),
      h = t("ygO2")
    let x = {
      medium: { icon: "size-9", caption: "w-9" },
      large: { icon: "size-10", caption: "w-10" },
      xl: { icon: "size-12", caption: "w-12" },
    }
    function p(e) {
      let s,
        t,
        o,
        n,
        i,
        c,
        d,
        u,
        m,
        f,
        g,
        p,
        y = (0, r.c)(26)
      y[0] !== e
        ? (({ children: s, icon: t, size: n, surface: i, labelVisibility: c, ...o } = e),
          (y[0] = e),
          (y[1] = s),
          (y[2] = t),
          (y[3] = o),
          (y[4] = n),
          (y[5] = i),
          (y[6] = c))
        : ((s = y[1]), (t = y[2]), (o = y[3]), (n = y[4]), (i = y[5]), (c = y[6]))
      let v = void 0 === i ? "elevated" : i,
        b = void 0 === c ? "visible" : c,
        w = "large" === n && "visible" === b && "pb-1.5"
      y[7] !== w ? ((d = (0, l.A)("group/labeled-icon flex-col gap-1.5", w)), (y[7] = w), (y[8] = d)) : (d = y[8])
      let N = "elevated" === v ? "border shadow-xs" : "border-hairline",
        j = x[n]
      ;(y[9] !== N || y[10] !== j.icon
        ? ((u = (0, l.A)(
            "flex items-center justify-center rounded-full border-default bg-surface text-default group-not-aria-selected/labeled-icon:group-not-disabled/labeled-icon:group-not-aria-disabled/labeled-icon:group-hover/labeled-icon:bg-secondary-ghost-hover group-focus-visible/labeled-icon:ring-2 group-focus-visible/labeled-icon:ring-ring group-aria-selected/labeled-icon:border-transparent group-aria-selected/labeled-icon:bg-accent-solid group-aria-selected/labeled-icon:text-accent-solid",
            N,
            j.icon,
          )),
          (y[9] = N),
          (y[10] = j.icon),
          (y[11] = u))
        : (u = y[11]),
        y[12] !== t || y[13] !== u
          ? ((m = (0, a.jsx)("span", { className: u, children: t })), (y[12] = t), (y[13] = u), (y[14] = m))
          : (m = y[14]))
      let C = "hidden" === b ? "sr-only" : "text-center text-sm leading-4 whitespace-normal",
        M = "visible" === b && x[n].caption
      return (
        y[15] !== M || y[16] !== C ? ((f = (0, l.A)(C, M)), (y[15] = M), (y[16] = C), (y[17] = f)) : (f = y[17]),
        y[18] !== s || y[19] !== f
          ? ((g = (0, a.jsx)("span", { className: f, children: s })), (y[18] = s), (y[19] = f), (y[20] = g))
          : (g = y[20]),
        y[21] !== o || y[22] !== g || y[23] !== d || y[24] !== m
          ? ((p = (0, a.jsxs)(h.$, {
              ...o,
              className: d,
              color: "ghostTertiary",
              size: "inline",
              focusRing: "none",
              children: [m, g],
            })),
            (y[21] = o),
            (y[22] = g),
            (y[23] = d),
            (y[24] = m),
            (y[25] = p))
          : (p = y[25]),
        p
      )
    }
    let y = "flex min-w-0 gap-1.5 rounded-md py-1 font-medium",
      v = {
        closeButtonClassName: "flex h-7 w-5 items-center justify-center",
        itemClassName: "shrink-0",
        listClassName: "flex min-w-0 items-center gap-0.5",
        segmentedEdges: !1,
        selectedClassName: "bg-surface-secondary text-default",
        selectionIndicator: null,
        tabButtonClassName: `${y} px-2`,
        unselectedTextClassName: "text-secondary",
        unselectedClassName: "hover:bg-surface-secondary",
      },
      b = "flex min-w-0 gap-1.5 rounded-full ring-inset",
      w = {
        ...v,
        listClassName: "-ms-3 flex min-w-0 items-center gap-1",
        selectedClassName: "bg-text/5 text-default",
        tabButtonClassName: `${b} min-h-9 px-3 leading-5 font-normal`,
        unselectedClassName: "hover:bg-secondary-ghost-hover",
      },
      N = {
        ...v,
        listClassName: "flex min-w-0 items-center",
        selectedClassName: "bg-secondary-ghost-hover text-default font-medium",
        tabButtonClassName: "flex min-w-0 rounded-full px-4 py-2.25 leading-5 ring-inset",
        unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default",
      },
      j = {
        ...v,
        listClassName: "flex min-w-0 items-center gap-1",
        selectedClassName: "bg-secondary-ghost-hover text-default",
        tabButtonClassName: "flex h-9 min-w-0 rounded-full border border-transparent py-0 font-medium ring-inset",
        unselectedClassName: "hover:bg-background-secondary-ghost-hover/50 hover:text-default",
      },
      C = {
        text: {
          ...v,
          listClassName: "flex min-w-0 items-center justify-center gap-5",
          tabButtonClassName: "flex min-h-9 min-w-0 items-center font-medium",
          selectedClassName: "text-default font-semibold",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:text-default",
        },
        segmented: {
          closeButtonClassName: "px-1",
          itemClassName: "flex-1",
          listClassName: "border-default flex items-center rounded-lg border",
          segmentedEdges: !0,
          selectedClassName: "bg-text-emphasis/25 text-default",
          selectionIndicator: null,
          tabButtonClassName: "relative flex-1 rounded-none px-4 py-1.5 font-medium",
          unselectedTextClassName: "text-secondary",
          unselectedClassName: "hover:bg-text-emphasis/5",
        },
        toolbar: v,
        settings: { ...v, tabButtonClassName: `${y} button-toolbar` },
        search: {
          ...v,
          textSizeClassName: "text-base",
          listClassName: "flex min-w-0 items-center gap-px",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
          tabButtonClassName:
            "flex h-8 min-w-0 gap-1.5 rounded-[calc(var(--radius-2xl)-var(--spacing)-1px)] px-3 font-medium",
        },
        inset: {
          ...v,
          listClassName:
            "inline-flex min-w-0 max-w-full items-center gap-0.5 rounded-[10px] bg-surface-secondary/92 p-0.5",
        },
        page: {
          ...v,
          listClassName: "-ms-2 flex min-w-0 items-center gap-2",
          tabButtonClassName: `${v.tabButtonClassName} ring-inset`,
        },
        pill: {
          ...v,
          listClassName: "flex min-w-0 items-center gap-1",
          selectedClassName: "bg-text/5 text-default ring-1 ring-border-strong",
          tabButtonClassName:
            "flex min-w-0 gap-1.5 rounded-full border border-transparent px-4 py-2 font-medium ring-inset",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        choice: { ...v, listClassName: "flex min-w-0 flex-wrap items-center gap-2" },
        filter: w,
        searchFilter: {
          ...w,
          tabButtonClassName: `${b} min-h-9 px-3 leading-[18px] font-normal tracking-[-0.08px]`,
          textSizeClassName: "text-[13px]",
        },
        globalSearchFilter: { ...j, tabButtonClassName: `${j.tabButtonClassName} px-4` },
        sectionFilter: {
          ...w,
          listClassName: "flex max-w-full min-w-0 flex-wrap items-center gap-2",
          tabButtonClassName: `${b} min-h-9 px-4 py-2 font-medium @lg:min-h-9.5 @lg:py-2.25`,
          textSizeClassName: "text-[0.9375rem]/5 @lg:text-[0.875rem]/5",
        },
        compactFilter: {
          ...w,
          listClassName: "flex min-w-0 items-center gap-1",
          tabButtonClassName: `${b} min-h-8 px-3 py-1.5 font-medium`,
          textSizeClassName: "text-[0.875rem]/5",
        },
        editor: {
          ...v,
          listClassName: "-ms-3 flex min-w-0 items-center gap-1 md:ms-0 md:gap-0",
          selectedClassName: "bg-text/5 text-default",
          tabButtonClassName:
            "flex min-h-9 min-w-0 gap-1.5 rounded-full px-3 leading-5 font-normal ring-inset md:min-h-9.5 md:px-4",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        browse: j,
        directory: {
          ...v,
          listClassName: "flex min-w-0 max-w-full items-center gap-0 p-px",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          tabButtonClassName:
            "flex h-9 min-w-0 rounded-full border border-transparent px-4 py-0 text-sm leading-5 font-medium ring-inset",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        segmentedPill: N,
        segmentedPillMuted: {
          ...N,
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default dark:text-text/50",
        },
        compactSegmentedPill: {
          ...N,
          listClassName: "flex min-w-0 items-center gap-1 px-0.5",
          tabButtonClassName: "flex h-8 min-w-0 rounded-full px-3 leading-5 ring-inset",
          textSizeClassName: "text-base",
          unselectedClassName: "font-medium hover:bg-secondary-ghost-hover hover:text-default",
          unselectedTextClassName: "text-tertiary",
        },
        profile: {
          ...v,
          itemClassName: "flex-1",
          listClassName: "flex min-w-0 items-center",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          tabButtonClassName:
            "flex h-9 w-full min-w-0 justify-center rounded-full border border-transparent px-3 py-0 font-medium",
          unselectedClassName: "hover:text-default",
        },
        icon: { ...v, listClassName: "flex max-w-full min-w-0 flex-wrap items-start justify-center gap-x-8 gap-y-2" },
        underline: {
          closeButtonClassName: "px-1",
          itemClassName: "shrink-0 pb-2",
          listClassName: "border-default flex min-w-0 items-start gap-8 border-b",
          segmentedEdges: !1,
          selectedClassName: "text-default",
          selectionIndicator: "underline",
          tabButtonClassName: "flex min-w-0 gap-1.5 font-medium",
          unselectedTextClassName: "text-secondary",
          unselectedClassName: "hover:text-default",
        },
      }
    function M(e) {
      let s,
        t,
        n,
        i = (0, r.c)(45),
        {
          tabs: x,
          selectedKey: y,
          onSelect: v,
          onTabClick: b,
          onTabHover: w,
          onTabLeave: N,
          className: j,
          fill: M,
          scrollable: A,
          tabListRef: _,
          variant: I,
          ariaLabel: P,
          ariaLabelledBy: T,
          activationMode: F,
          animateSelection: E,
          dividerBefore: B,
        } = e,
        O = void 0 !== M && M,
        z = void 0 !== A && A,
        L = void 0 === I ? "segmented" : I,
        R = void 0 === F ? "automatic" : F,
        U = void 0 !== E && E,
        q = (0, c.useId)(),
        $ = C[L]
      i[0] !== L ? ((s = (0, g.E)(L, "inset", "choice")), (i[0] = L), (i[1] = s)) : (s = i[1])
      let D = s,
        K = (0, f.Zj)(!D && "icon" !== L && "text-secondary" === $.unselectedTextClassName && "2200939124")
      i[2] !== U || i[3] !== L
        ? ((t = U && (0, g.E)(L, "segmentedPill", "segmentedPillMuted")), (i[2] = U), (i[3] = L), (i[4] = t))
        : (t = i[4])
      let G = t,
        H = G ? "text-default font-medium" : $.selectedClassName
      if (
        i[5] !== R ||
        i[6] !== G ||
        i[7] !== P ||
        i[8] !== T ||
        i[9] !== j ||
        i[10] !== B ||
        i[11] !== O ||
        i[12] !== v ||
        i[13] !== b ||
        i[14] !== w ||
        i[15] !== N ||
        i[16] !== $.closeButtonClassName ||
        i[17] !== $.itemClassName ||
        i[18] !== $.listClassName ||
        i[19] !== $.segmentedEdges ||
        i[20] !== $.selectionIndicator ||
        i[21] !== $.tabButtonClassName ||
        i[22] !== $.textSizeClassName ||
        i[23] !== $.unselectedClassName ||
        i[24] !== $.unselectedTextClassName ||
        i[25] !== z ||
        i[26] !== H ||
        i[27] !== y ||
        i[28] !== q ||
        i[29] !== _ ||
        i[30] !== x ||
        i[31] !== K ||
        i[32] !== D ||
        i[33] !== L
      ) {
        let e,
          s,
          t = (0, l.A)(K ? "text-tertiary" : $.unselectedTextClassName, $.unselectedClassName),
          r = D ? h.$ : "button"
        ;(i[35] !== j || i[36] !== O || i[37] !== $.listClassName || i[38] !== z
          ? ((e = (0, l.A)($.listClassName, { "w-full": O, "hide-scrollbar overflow-x-auto overflow-y-hidden": z }, j)),
            (i[35] = j),
            (i[36] = O),
            (i[37] = $.listClassName),
            (i[38] = z),
            (i[39] = e))
          : (e = i[39]),
          i[40] !== R || i[41] !== v || i[42] !== z || i[43] !== x
            ? ((s = (e) => {
                let s
                if ((0, m.r)(e) || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return
                let t = Array.from(e.currentTarget.querySelectorAll('[role="tab"]')),
                  a = t.findIndex((s) => s === e.target)
                if (a < 0 || 0 === t.length) return
                ;(e.preventDefault(), e.stopPropagation())
                let r = "rtl" === getComputedStyle(e.currentTarget).direction
                ;((s =
                  "Home" === e.key
                    ? 0
                    : "End" === e.key
                      ? t.length - 1
                      : (a + (e.key === (r ? "ArrowLeft" : "ArrowRight") ? 1 : -1) + t.length) % t.length),
                  t[s]?.focus(),
                  z && t[s]?.scrollIntoView({ block: "nearest", inline: "nearest" }))
                let o = x[s]
                null != o && "automatic" === R && v(o.key, e.timeStamp)
              }),
              (i[40] = R),
              (i[41] = v),
              (i[42] = z),
              (i[43] = x),
              (i[44] = s))
            : (s = i[44]),
          (n = (0, a.jsx)("div", {
            ref: _,
            role: "tablist",
            tabIndex: -1,
            "aria-label": P,
            "aria-labelledby": T,
            className: e,
            onWheel: z ? k : void 0,
            onKeyDown: s,
            children: x.map((e, s) => {
              let n,
                i,
                c = e.key === y,
                m = c ? H : t,
                f = 0 === s,
                g = s === x.length - 1,
                h = {
                  id: null == e.panelId ? void 0 : `${e.panelId}-tab`,
                  type: "button",
                  role: "tab",
                  "aria-controls": e.panelId,
                  "aria-label": e.ariaLabel,
                  "aria-selected": c,
                  tabIndex: c || (null == y && f) ? 0 : -1,
                  onPointerEnter: null == w ? void 0 : () => w(e.key),
                  onPointerLeave: N,
                  onClick: (s) => {
                    ;((c && "manual" !== R) || v(e.key, s.timeStamp), b?.(e.key))
                  },
                }
              return (
                "inset" === L
                  ? ((n = c ? "segmentedInsetSelected" : "ghost"), (i = "compact"))
                  : "choice" === L && ((n = c ? "choiceSelected" : "outlineGhost"), (i = "dialogAction")),
                (0, a.jsxs)(
                  "div",
                  {
                    className: (0, l.A)("relative flex min-w-0 items-center", $.itemClassName, {
                      "flex-1": O,
                      "group/tab": null != e.onClose,
                    }),
                    children: [
                      f || e.key !== B
                        ? null
                        : (0, a.jsx)("span", { "aria-hidden": !0, className: "mx-2 h-4 w-px shrink-0 bg-border" }),
                      "icon" === L
                        ? (0, a.jsx)(p, { ...h, icon: e.icon, size: "large", children: e.name })
                        : (0, a.jsxs)(r, {
                            ...h,
                            className: (0, l.A)(
                              { "min-w-0 flex-1 justify-center": O, "relative isolate": G },
                              !D && [
                                "cursor-interaction items-center select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
                                $.textSizeClassName ?? "text-sm",
                                $.tabButtonClassName,
                                "browse" === L && (e.iconOnly && !O ? "w-9 justify-center" : "px-4"),
                                z && "ring-inset",
                                $.segmentedEdges && f && "rounded-l-md",
                                $.segmentedEdges && g && "rounded-r-md",
                                "browse" === L && e.highlighted
                                  ? ["bg-yellow/15 text-yellow light:text-default", c && "ring-1 ring-border-strong"]
                                  : m,
                              ],
                            ),
                            color: n,
                            radius: "choice" === L ? "full" : void 0,
                            size: i,
                            children: [
                              G && c ? (0, a.jsx)(S, { layoutId: q }) : null,
                              null != e.icon
                                ? (0, a.jsx)("span", {
                                    "aria-hidden": "true",
                                    className: "icon-xs flex shrink-0 items-center justify-center",
                                    children: e.icon,
                                  })
                                : null,
                              e.iconOnly || O
                                ? (0, a.jsx)("span", {
                                    className: e.iconOnly ? "sr-only" : "truncate",
                                    children: e.name,
                                  })
                                : e.name,
                            ],
                          }),
                      "underline" === $.selectionIndicator && c
                        ? (0, a.jsx)("div", { className: "absolute inset-x-0 bottom-[-1px] h-px bg-neutral-solid" })
                        : null,
                      null != e.onClose
                        ? (0, a.jsx)("button", {
                            type: "button",
                            "aria-label": e.closeLabel,
                            className: (0, l.A)(
                              "cursor-interaction text-tertiary hover:text-default",
                              $.closeButtonClassName,
                            ),
                            onClick: e.onClose,
                            children: (0, a.jsx)(d.bF, {
                              "aria-hidden": !1,
                              asset16: o.Q,
                              legacyIcon: u.A,
                              legacyClassName: "icon-2xs",
                            }),
                          })
                        : null,
                      $.segmentedEdges && !g
                        ? (0, a.jsx)("div", { className: "h-full w-px self-stretch bg-border" })
                        : null,
                    ],
                  },
                  e.key,
                )
              )
            }),
          })),
          (i[5] = R),
          (i[6] = G),
          (i[7] = P),
          (i[8] = T),
          (i[9] = j),
          (i[10] = B),
          (i[11] = O),
          (i[12] = v),
          (i[13] = b),
          (i[14] = w),
          (i[15] = N),
          (i[16] = $.closeButtonClassName),
          (i[17] = $.itemClassName),
          (i[18] = $.listClassName),
          (i[19] = $.segmentedEdges),
          (i[20] = $.selectionIndicator),
          (i[21] = $.tabButtonClassName),
          (i[22] = $.textSizeClassName),
          (i[23] = $.unselectedClassName),
          (i[24] = $.unselectedTextClassName),
          (i[25] = z),
          (i[26] = H),
          (i[27] = y),
          (i[28] = q),
          (i[29] = _),
          (i[30] = x),
          (i[31] = K),
          (i[32] = D),
          (i[33] = L),
          (i[34] = n))
      } else n = i[34]
      return n
    }
    function k(e) {
      let s = e.deltaX || e.deltaY
      0 !== s && (e.currentTarget.scrollLeft = e.currentTarget.scrollLeft + s)
    }
    function S(e) {
      let s,
        t,
        o = (0, r.c)(5),
        { layoutId: l } = e,
        c = 0.25 * !(0, n.I)()
      return (
        o[0] !== c ? ((s = { type: "spring", duration: c, bounce: 0 }), (o[0] = c), (o[1] = s)) : (s = o[1]),
        o[2] !== l || o[3] !== s
          ? ((t = (0, a.jsx)(i.P.span, {
              "aria-hidden": !0,
              layoutId: l,
              initial: !1,
              className: "absolute inset-0 -z-10 rounded-full bg-secondary-ghost-hover",
              transition: s,
            })),
            (o[2] = l),
            (o[3] = s),
            (o[4] = t))
          : (t = o[4]),
        t
      )
    }
  },
  TTGM(e, s, t) {
    let a = (0, t("xvF4").a)({
      name: "graduation-cap-light-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 0.563965, y: 2.967773, width: 22.871094, height: 17.984375 },
        visualBounds: { x: 0.563965, y: 2.967773, width: 22.871094, height: 17.984375 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.563965, y: 2.967773, width: 22.871094, height: 17.984375 },
        center: { x: 11.999512, y: 11.959961 },
        insets: { top: 2.967773, right: 0.564941, bottom: 3.047852, left: 0.563965 },
        anchors: {
          frame: { x: 12, y: 12 },
          ink: { x: 11.999512, y: 11.959961 },
          foreground: { x: 11.999512, y: 11.959961 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10.81875 3.24375c0.75-0.375 1.6125-0.375 2.3625 0l9.2625 4.425c1.21875 0.58125 1.3125 2.2125 0.3 2.98125v4.35c0 0.4125-0.3375 0.75-0.75 0.75-0.4125 0-0.75-0.3375-0.75-0.75v-3.6l-1.9875 0.95625v3.525c0 1.275-0.65625 2.45625-1.70625 3.15l-0.76875 0.50625c-2.90625 1.89375-6.65625 1.89375-9.5625 0l-0.76875-0.50625c-1.05-0.69375-1.70625-1.875-1.70625-3.15v-3.525l-3.1875-1.51875c-1.33125-0.6375-1.33125-2.53125 0-3.16875l9.2625-4.425zM13.18125 15.2625c-0.75 0.35625-1.6125 0.35625-2.3625 0l-4.575-2.19375v2.8125c0 0.76875 0.39375 1.48125 1.03125 1.89375l0.76875 0.50625c2.4 1.55625 5.5125 1.55625 7.9125 0l0.76875-0.50625c0.6375-0.4125 1.03125-1.125 1.03125-1.89375v-2.8125l-4.575 2.19375zM12.54375 4.59375c-0.3375-0.16875-0.75-0.16875-1.0875 0l-9.24375 4.425c-0.1875 0.09375-0.1875 0.375 0 0.45l9.24375 4.44375c0.3375 0.16875 0.75 0.16875 1.0875 0l9.24375-4.44375c0.1875-0.075 0.1875-0.35625 0-0.45l-9.24375-4.425z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    t.d(s, {}, { v: a })
  },
  laXJ(e, s, t) {
    let a = (0, t("xvF4").a)({
      name: "graduation-cap-regular-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 0.220215, y: 2.223633, width: 19.558594, height: 15.486328 },
        visualBounds: { x: 0.220215, y: 2.223633, width: 19.558594, height: 15.486328 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.220215, y: 2.223633, width: 19.558594, height: 15.486328 },
        center: { x: 9.999512, y: 9.966797 },
        insets: { top: 2.223633, right: 0.221191, bottom: 2.290039, left: 0.220215 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 9.999512, y: 9.966797 },
          foreground: { x: 9.999512, y: 9.966797 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8.90625 2.46875c0.6875-0.32812 1.5-0.32812 2.1875 0l7.71875 3.70313c1.14063 0.54687 1.26563 2.04687 0.39063 2.8125v3.51562c0 0.48438-0.39063 0.875-0.875 0.875-0.48438 0-0.875-0.39062-0.875-0.875v-2.60937l-1.15625 0.5625v2.78125c0 1.14062-0.57813 2.21875-1.53125 2.82812l-0.64063 0.42188c-2.51562 1.64062-5.73437 1.625-8.23437 0l-0.65625-0.42188c-0.95313-0.60937-1.53125-1.6875-1.53125-2.82812v-2.78125l-2.51563-1.20313c-1.29687-0.625-1.29687-2.46875 0-3.07812l7.71875-3.70313zM11.09375 12.9375c-0.6875 0.34375-1.5 0.34375-2.1875 0l-3.45312-1.64062v1.9375c0 0.5625 0.28125 1.0625 0.75 1.375l0.64062 0.40625c1.92188 1.25 4.39063 1.25 6.3125 0l0.64063-0.40625c0.46875-0.3125 0.75-0.8125 0.75-1.375v-1.9375l-3.45313 1.64062zM10.34375 4.04688c-0.21875-0.09375-0.46875-0.09375-0.6875 0l-7.625 3.65625 7.625 3.65625c0.21875 0.10937 0.46875 0.10937 0.6875 0l7.625-3.65625-7.625-3.65625z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    t.d(s, {}, { f: a })
  },
  Irrm(e, s, t) {
    let a = (0, t("xvF4").a)({
      name: "list-bulletpoint-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 2.89502, y: 3.728516, width: 14.436523, height: 12.542969 },
        visualBounds: { x: 2.89502, y: 3.728516, width: 14.436523, height: 12.542969 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.89502, y: 3.728516, width: 14.436523, height: 12.542969 },
        center: { x: 10.113282, y: 10 },
        insets: { top: 3.728516, right: 2.668457, bottom: 3.728515, left: 2.89502 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10.113282, y: 10 }, foreground: { x: 10.113282, y: 10 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M4.17188 13.73438c0.70312 0 1.26562 0.5625 1.26562 1.26562 0 0.70313-0.5625 1.26563-1.26562 1.26563-0.70313 0-1.28125-0.5625-1.28125-1.26563 0-0.70312 0.57812-1.26562 1.28125-1.26562z" fill="currentColor"/> <path d="M16.67188 14.32813c0.35937 0 0.65625 0.3125 0.65625 0.67187 0 0.375-0.29688 0.67188-0.65625 0.67188h-8.34375c-0.35938 0-0.65625-0.29688-0.65625-0.67188 0-0.375 0.29687-0.67187 0.65625-0.67187h8.34375z" fill="currentColor"/> <path d="M4.17188 8.73438c0.70312 0 1.26562 0.5625 1.26562 1.26562 0 0.70313-0.5625 1.26563-1.26562 1.26563-0.70313 0-1.28125-0.5625-1.28125-1.26563 0-0.70312 0.57812-1.26562 1.28125-1.26562z" fill="currentColor"/> <path d="M16.67188 9.32813c0.35937 0 0.65625 0.3125 0.65625 0.67187 0 0.375-0.29688 0.67188-0.65625 0.67188h-8.34375c-0.35938 0-0.65625-0.29688-0.65625-0.67188 0-0.375 0.29687-0.67187 0.65625-0.67187h8.34375z" fill="currentColor"/> <path d="M4.17188 3.73438c0.70312 0 1.26562 0.5625 1.26562 1.26562 0 0.70313-0.5625 1.26563-1.26562 1.26563-0.70313 0-1.28125-0.5625-1.28125-1.26563 0-0.70312 0.57812-1.26562 1.28125-1.26562z" fill="currentColor"/> <path d="M16.67188 4.32813c0.35937 0 0.65625 0.3125 0.65625 0.67187 0 0.375-0.29688 0.67188-0.65625 0.67188h-8.34375c-0.35938 0-0.65625-0.29688-0.65625-0.67188 0-0.375 0.29687-0.67187 0.65625-0.67187h8.34375z" fill="currentColor"/>',
      ],
    })
    t.d(s, {}, { v: a })
  },
}
//# sourceMappingURL=358614.257367f1dc.js.map
