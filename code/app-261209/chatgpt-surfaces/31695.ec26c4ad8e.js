export const __rspack_esm_ids = [31695]
export const __webpack_modules__ = {
  s5bW(e, t, a) {
    a.d(t, { FlightSearchForm: () => H })
    var r = a("alUj"),
      n = a("niyd"),
      i = a("AApV"),
      s = a("VsZQ"),
      o = a("Uokk"),
      l = a("r8HE"),
      c = a("Y5qM"),
      d = a("ygO2"),
      u = a("bVeK"),
      f = a("zLIa"),
      h = a("Kh43"),
      p = a("ULZ9"),
      m = a("on57"),
      g = a("ho10"),
      y = a("EShr"),
      x = a("a6Zv"),
      b = a("H5Qk")
    let v = [
        { city: "San Francisco", code: "", aliases: "bay area" },
        { city: "San Francisco", code: "SFO" },
        { city: "San Francisco", code: "OAK", airport: "Oakland" },
        { city: "San Francisco", code: "SJC", airport: "San Jose" },
        { city: "Tokyo", code: "TYO", aliases: "japan hnd nrt" },
        { city: "Tokyo", code: "HND", airport: "Tokyo Haneda" },
        { city: "Tokyo", code: "NRT", airport: "Tokyo Narita" },
        { city: "New York", code: "NYC", aliases: "new york city" },
        { city: "New York", code: "JFK", airport: "John F. Kennedy" },
        { city: "New York", code: "LGA", airport: "LaGuardia" },
        { city: "New York", code: "EWR", airport: "Newark" },
        { city: "London", code: "LON", aliases: "united kingdom" },
        { city: "London", code: "LHR", airport: "London Heathrow" },
        { city: "London", code: "LGW", airport: "London Gatwick" },
        { city: "Paris", code: "PAR", aliases: "france" },
        { city: "Paris", code: "CDG", airport: "Paris Charles de Gaulle" },
        { city: "Paris", code: "ORY", airport: "Paris Orly" },
        { city: "Los Angeles", code: "LAX" },
        { city: "Seattle", code: "SEA" },
        { city: "Chicago", code: "CHI" },
        { city: "Chicago", code: "ORD", airport: "Chicago O\u2019Hare" },
        { city: "Chicago", code: "MDW", airport: "Chicago Midway" },
        { city: "Boston", code: "BOS" },
        { city: "Lisbon", code: "LIS" },
        { city: "Singapore", code: "SIN" },
        { city: "Sydney", code: "SYD" },
      ],
      _ = new Set(["", "TYO", "NYC", "LON", "PAR", "CHI"]),
      j = (e) => _.has(e.code),
      S = (e) => (e.code ? `${e.airport ?? e.city} (${e.code})` : e.city),
      A = (e) => e.trim().toLocaleLowerCase("en-US"),
      w = (e) => {
        let t = A(e)
        return v.find((e) => A(S(e)) === t || (e.code && A(e.code) === t) || (j(e) && A(e.city) === t))
      }
    function M(e, t) {
      let a = A(e),
        r = w(e)
      return a.length > 0 && (a === A(t) || (null != r && r === w(t)))
    }
    let N = (e) => {
        let t = w(e)
        return t ? k[t.code] : void 0
      },
      k = (0, b.YK)({
        "": { id: "flightSearch.location.sanFrancisco", defaultMessage: "San Francisco" },
        SFO: { id: "flightSearch.location.sfo", defaultMessage: "San Francisco (SFO)" },
        OAK: { id: "flightSearch.location.oak", defaultMessage: "Oakland (OAK)" },
        SJC: { id: "flightSearch.location.sjc", defaultMessage: "San Jose (SJC)" },
        TYO: { id: "flightSearch.location.tyo", defaultMessage: "Tokyo (TYO)" },
        HND: { id: "flightSearch.location.hnd", defaultMessage: "Tokyo Haneda (HND)" },
        NRT: { id: "flightSearch.location.nrt", defaultMessage: "Tokyo Narita (NRT)" },
        NYC: { id: "flightSearch.location.nyc", defaultMessage: "New York (NYC)" },
        JFK: { id: "flightSearch.location.jfk", defaultMessage: "John F. Kennedy (JFK)" },
        LGA: { id: "flightSearch.location.lga", defaultMessage: "LaGuardia (LGA)" },
        EWR: { id: "flightSearch.location.ewr", defaultMessage: "Newark (EWR)" },
        LON: { id: "flightSearch.location.lon", defaultMessage: "London (LON)" },
        LHR: { id: "flightSearch.location.lhr", defaultMessage: "London Heathrow (LHR)" },
        LGW: { id: "flightSearch.location.lgw", defaultMessage: "London Gatwick (LGW)" },
        PAR: { id: "flightSearch.location.par", defaultMessage: "Paris (PAR)" },
        CDG: { id: "flightSearch.location.cdg", defaultMessage: "Paris Charles de Gaulle (CDG)" },
        ORY: { id: "flightSearch.location.ory", defaultMessage: "Paris Orly (ORY)" },
        LAX: { id: "flightSearch.location.lax", defaultMessage: "Los Angeles (LAX)" },
        SEA: { id: "flightSearch.location.sea", defaultMessage: "Seattle (SEA)" },
        CHI: { id: "flightSearch.location.chi", defaultMessage: "Chicago (CHI)" },
        ORD: { id: "flightSearch.location.ord", defaultMessage: "Chicago O\u2019Hare (ORD)" },
        MDW: { id: "flightSearch.location.mdw", defaultMessage: "Chicago Midway (MDW)" },
        BOS: { id: "flightSearch.location.bos", defaultMessage: "Boston (BOS)" },
        LIS: { id: "flightSearch.location.lis", defaultMessage: "Lisbon (LIS)" },
        SIN: { id: "flightSearch.location.sin", defaultMessage: "Singapore (SIN)" },
        SYD: { id: "flightSearch.location.syd", defaultMessage: "Sydney (SYD)" },
      })
    function C(e, t) {
      let a = e.origin.trim(),
        r = e.destination.trim(),
        n = !M(a, r),
        i = a.length > 0 && a.length <= 120 && n,
        s = r.length > 0 && r.length <= 120 && n,
        o =
          D(t) &&
          D(e.departure_date) &&
          e.departure_date >= t &&
          ("one_way" === e.trip_type || (D(e.return_date) && e.return_date >= e.departure_date)),
        l =
          Number.isInteger(e.party_size) &&
          e.party_size >= 1 &&
          e.party_size <= 9 &&
          (null == e.max_connections || O(e.max_connections))
      return { origin: i, destination: s, dates: o, travelers: l, canSearch: i && s && o && l }
    }
    function D(e) {
      let t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e)
      if (null == t) return !1
      let a = Number(t[1]),
        r = Number(t[2]),
        n = Number(t[3])
      return (
        !(a < 1) &&
        !(r < 1) &&
        !(r > 12) &&
        !(n < 1) &&
        (2 === r
          ? n <= (a % 4 == 0 && (a % 100 != 0 || a % 400 == 0) ? 29 : 28)
          : n <= ([4, 6, 9, 11].includes(r) ? 30 : 31))
      )
    }
    function O(e) {
      return Number.isInteger(e) && e >= 0 && e <= 9
    }
    function P(e) {
      let t,
        a,
        l,
        c,
        d,
        u,
        f = (0, n.c)(56),
        { draft: b, onChange: v, today: _ } = e,
        j = (0, s.A)(),
        S = (0, i.useId)(),
        A = (0, x.Y)(),
        [w, M] = (0, i.useState)(null)
      f[0] !== j
        ? ((t = j.formatMessage({
            id: "chatgpt.travel.flight_search.dates.placeholder",
            defaultMessage: "Select date",
          })),
          (f[0] = j),
          (f[1] = t))
        : (t = f[1])
      let N = t
      f[2] !== b.departure_date
        ? ((a = D(b.departure_date) ? new Date(`${b.departure_date}T00:00:00`) : null),
          (f[2] = b.departure_date),
          (f[3] = a))
        : (a = f[3])
      let k = a
      f[4] !== b.return_date
        ? ((l = D(b.return_date) ? new Date(`${b.return_date}T00:00:00`) : null), (f[4] = b.return_date), (f[5] = l))
        : (l = f[5])
      let C = l,
        O = "round_trip" === b.trip_type
      f[6] !== b.departure_date || f[7] !== _
        ? ((c = L(b.departure_date, _)), (f[6] = b.departure_date), (f[7] = _), (f[8] = c))
        : (c = f[8])
      let P = c
      f[9] !== b.return_date || f[10] !== _
        ? ((d = L(b.return_date, _)), (f[9] = b.return_date), (f[10] = _), (f[11] = d))
        : (d = f[11])
      let z = d ?? (null != k && null != C && C < k ? "order" : null)
      if (
        f[12] !== A ||
        f[13] !== N ||
        f[14] !== k ||
        f[15] !== P ||
        f[16] !== b.departure_date ||
        f[17] !== b.trip_type ||
        f[18] !== S ||
        f[19] !== j ||
        f[20] !== v ||
        f[21] !== w ||
        f[22] !== C ||
        f[23] !== z ||
        f[24] !== O ||
        f[25] !== _
      ) {
        let e,
          t,
          a,
          n,
          i,
          s,
          l,
          c,
          d,
          x,
          D,
          L,
          E = A ? { scheme: "scheme-dark", name: "dark" } : { scheme: "scheme-light", name: "light" },
          F = (0, m.A)("flex min-w-0 flex-col gap-4", E.scheme)
        ;(f[27] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)("legend", {
              className: "sr-only",
              children: (0, r.jsx)(o.A, {
                id: "chatgpt.travel.flight_search.dates.legend",
                defaultMessage: "Travel dates",
              }),
            })),
            (f[27] = e))
          : (e = f[27]),
          f[28] !== j
            ? ((t = j.formatMessage({
                id: "chatgpt.travel.flight_search.dates.trip_type.label",
                defaultMessage: "Trip type",
              })),
              (f[28] = j),
              (f[29] = t))
            : (t = f[29]),
          f[30] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = {
                id: "round_trip",
                label: (0, r.jsx)(o.A, {
                  id: "chatgpt.travel.flight_search.dates.trip_type.round_trip",
                  defaultMessage: "Round trip",
                }),
              }),
              (f[30] = a))
            : (a = f[30]),
          f[31] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = [
                a,
                {
                  id: "one_way",
                  label: (0, r.jsx)(o.A, {
                    id: "chatgpt.travel.flight_search.dates.trip_type.one_way",
                    defaultMessage: "One way",
                  }),
                },
              ]),
              (f[31] = n))
            : (n = f[31]),
          f[32] !== v
            ? ((i = (e) => {
                v({ trip_type: e, ...("one_way" === e ? { return_date: "" } : {}) })
              }),
              (f[32] = v),
              (f[33] = i))
            : (i = f[33]),
          f[34] !== b.trip_type || f[35] !== i || f[36] !== t
            ? ((s = (0, r.jsx)(y.T, {
                ariaLabel: t,
                fullWidth: !0,
                size: "dialog",
                options: n,
                selectedId: b.trip_type,
                onSelect: i,
              })),
              (f[34] = b.trip_type),
              (f[35] = i),
              (f[36] = t),
              (f[37] = s))
            : (s = f[37]))
        let $ = `${S}-departure-label`
        ;(f[38] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, r.jsx)(o.A, {
              id: "chatgpt.travel.flight_search.dates.departure.label",
              defaultMessage: "Departure",
            })),
            (f[38] = l))
          : (l = f[38]),
          f[39] !== $
            ? ((c = (0, r.jsx)("span", { id: $, className: "text-sm text-secondary select-none", children: l })),
              (f[39] = $),
              (f[40] = c))
            : (c = f[40]))
        let G = `${S}-departure`,
          I = null != P,
          J = `${_}T00:00:00`
        ;(f[41] !== J ? ((d = new Date(J)), (f[41] = J), (f[42] = d)) : (d = f[42]),
          f[43] !== v || f[44] !== C
            ? ((x = (e) => {
                v({ departure_date: T(e), ...(null != e && null != C && e > C ? { return_date: "" } : {}) })
              }),
              (f[43] = v),
              (f[44] = C),
              (f[45] = x))
            : (x = f[45]),
          f[46] !== N || f[47] !== k || f[48] !== G || f[49] !== I || f[50] !== d || f[51] !== x
            ? ((D = (0, r.jsx)(h.l, {
                id: G,
                block: !0,
                invalid: I,
                min: d,
                placeholder: N,
                triggerDateFormat: "MMM d, yyyy",
                value: k,
                valueType: "date",
                onChange: x,
              })),
              (f[46] = N),
              (f[47] = k),
              (f[48] = G),
              (f[49] = I),
              (f[50] = d),
              (f[51] = x),
              (f[52] = D))
            : (D = f[52]))
        let H = `${S}-departure-error`
        ;(f[53] !== P || f[54] !== H
          ? ((L = (0, r.jsx)(R, { id: H, error: P })), (f[53] = P), (f[54] = H), (f[55] = L))
          : (L = f[55]),
          (u = (0, r.jsxs)(p.z, {
            radixPortalContainer: w ?? void 0,
            children: [
              (0, r.jsxs)("fieldset", {
                className: F,
                children: [
                  e,
                  s,
                  (0, r.jsxs)("div", {
                    className: "flex min-w-0 flex-col gap-2",
                    "aria-describedby": null != P ? `${S}-departure-error` : void 0,
                    "aria-labelledby": `${S}-departure-label`,
                    "data-theme": E.name,
                    role: "group",
                    children: [c, D, L],
                  }),
                  O &&
                    (0, r.jsxs)("div", {
                      className: "flex min-w-0 flex-col gap-2",
                      "aria-describedby": null != z ? `${S}-return-error` : void 0,
                      "aria-labelledby": `${S}-return-label`,
                      "data-theme": E.name,
                      role: "group",
                      children: [
                        (0, r.jsx)("span", {
                          id: `${S}-return-label`,
                          className: "text-sm text-secondary select-none",
                          children: (0, r.jsx)(o.A, {
                            id: "chatgpt.travel.flight_search.dates.return.label",
                            defaultMessage: "Return",
                          }),
                        }),
                        (0, r.jsx)(h.l, {
                          id: `${S}-return`,
                          block: !0,
                          invalid: null != z,
                          min: null != k && b.departure_date >= _ ? k : new Date(`${_}T00:00:00`),
                          placeholder: N,
                          triggerDateFormat: "MMM d, yyyy",
                          value: C,
                          valueType: "date",
                          onChange: (e) => {
                            v({ return_date: T(e) })
                          },
                        }),
                        (0, r.jsx)(R, { id: `${S}-return-error`, error: z }),
                      ],
                    }),
                ],
              }),
              "u" > typeof document &&
                (0, g.createPortal)(
                  (0, r.jsx)("div", {
                    ref: M,
                    className: (0, m.A)("calendarPortal-kt5snT", E.scheme),
                    "data-theme": E.name,
                  }),
                  document.body,
                ),
            ],
          })),
          (f[12] = A),
          (f[13] = N),
          (f[14] = k),
          (f[15] = P),
          (f[16] = b.departure_date),
          (f[17] = b.trip_type),
          (f[18] = S),
          (f[19] = j),
          (f[20] = v),
          (f[21] = w),
          (f[22] = C),
          (f[23] = z),
          (f[24] = O),
          (f[25] = _),
          (f[26] = u))
      } else u = f[26]
      return u
    }
    function T(e) {
      return null == e
        ? ""
        : `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`
    }
    function L(e, t) {
      return "" === e || D(e) ? ("" !== e && e < t ? "past" : null) : "invalid"
    }
    function R(e) {
      let t,
        a,
        i,
        s,
        l = (0, n.c)(11),
        { id: c, error: d } = e
      return null == d
        ? null
        : (l[0] !== d
            ? ((t =
                "invalid" === d
                  ? (0, r.jsx)(o.A, {
                      id: "chatgpt.travel.flight_search.dates.error.invalid",
                      defaultMessage: "Enter a valid date",
                    })
                  : null),
              (l[0] = d),
              (l[1] = t))
            : (t = l[1]),
          l[2] !== d
            ? ((a =
                "past" === d
                  ? (0, r.jsx)(o.A, {
                      id: "chatgpt.travel.flight_search.dates.error.past",
                      defaultMessage: "Choose today or a later date",
                    })
                  : null),
              (l[2] = d),
              (l[3] = a))
            : (a = l[3]),
          l[4] !== d
            ? ((i =
                "order" === d
                  ? (0, r.jsx)(o.A, {
                      id: "chatgpt.travel.flight_search.dates.error.order",
                      defaultMessage: "Return on or after departure",
                    })
                  : null),
              (l[4] = d),
              (l[5] = i))
            : (i = l[5]),
          l[6] !== c || l[7] !== t || l[8] !== a || l[9] !== i
            ? ((s = (0, r.jsxs)("p", { id: c, className: "text-sm text-danger", role: "alert", children: [t, a, i] })),
              (l[6] = c),
              (l[7] = t),
              (l[8] = a),
              (l[9] = i),
              (l[10] = s))
            : (s = l[10]),
          s)
    }
    var z = a("zkPp")
    function E(e) {
      let t,
        a,
        l,
        c,
        d,
        u,
        h,
        p,
        m,
        g,
        y,
        x,
        b,
        _ = (0, n.c)(45),
        { value: C, otherLocation: D, onSelect: O } = e,
        P = (0, s.A)(),
        T = (0, i.useId)(),
        [L, R] = (0, i.useState)("")
      if (_[0] !== P || _[1] !== O || _[2] !== D || _[3] !== L || _[4] !== T || _[5] !== C) {
        let e, n, i, s, g
        m = L.trim()
        let y = ((e, t, a) => {
          let r = e.trim().toLocaleLowerCase(a.locale)
          if (r)
            return v
              .filter(
                (t) =>
                  A(`${S(t)} ${t.city} ${t.airport ?? ""} ${t.code} ${t.aliases ?? ""}`).includes(A(e)) ||
                  a.formatMessage(k[t.code]).toLocaleLowerCase(a.locale).includes(r),
              )
              .slice(0, 10)
          let n = w(t)
          return n ? v.filter((e) => e.city === n.city) : v.filter(j).slice(0, 6)
        })(L, C, P)
        ;((t =
          w(m) ??
          y.find((e) => {
            var t
            let a
            return (
              0 ===
              ((t = S(e)), (a = N(t)) ? P.formatMessage(a) : t.trim()).localeCompare(m, P.locale, {
                sensitivity: "accent",
              })
            )
          })),
          _[15] !== O || _[16] !== D
            ? ((e = (e) => {
                e.trim() && !M(e, D) && O(e.trim())
              }),
              (_[15] = O),
              (_[16] = D),
              (_[17] = e))
            : (e = _[17]))
        let x = e
        ;((u = "flex min-h-0 flex-col gap-3"),
          _[18] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, r.jsx)(o.A, {
                id: "flightSearch.location.search.label",
                defaultMessage: "Search cities or airports",
              })),
              (_[18] = n))
            : (n = _[18]),
          _[19] !== T
            ? ((h = (0, r.jsx)("label", { className: "sr-only", htmlFor: T, children: n })), (_[19] = T), (_[20] = h))
            : (h = _[20]),
          _[21] !== P
            ? ((i = P.formatMessage({
                id: "flightSearch.location.search.placeholder",
                defaultMessage: "City or airport",
              })),
              (_[21] = P),
              (_[22] = i))
            : (i = _[22]),
          _[23] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (e) => R(e.currentTarget.value)), (_[23] = s))
            : (s = _[23]),
          (p = (0, r.jsx)(f.pd, {
            id: T,
            autoFocus: !0,
            autoComplete: "off",
            maxLength: 120,
            name: "flight_location_query",
            placeholder: i,
            type: "search",
            value: L,
            onChange: s,
            onKeyDown: (e) => {
              "Enter" !== e.key ||
                e.nativeEvent.isComposing ||
                (e.preventDefault(), e.stopPropagation(), x(t ? S(t) : m))
            },
          })),
          (a = "flex max-h-64 flex-col overflow-y-auto overscroll-contain select-none"),
          (l =
            !m &&
            C.trim() &&
            !w(C) &&
            (0, r.jsx)(z.fy, {
              className: "shrink-0",
              isDisabled: M(C, D),
              isSelected: !0,
              title: C,
              onSelect: () => x(C),
            })),
          (c =
            m.length > 0 &&
            !t &&
            (0, r.jsx)(z.fy, {
              className: "shrink-0",
              isDisabled: M(m, D),
              isSelected: !1,
              title: (0, r.jsx)(o.A, {
                id: "flightSearch.location.useTyped",
                defaultMessage: "Use \u201C{location}\u201D",
                values: { location: m },
              }),
              onSelect: () => x(m),
            })),
          _[24] !== x || _[25] !== D || _[26] !== C
            ? ((g = (e) => {
                let t = S(e)
                return (0, r.jsx)(
                  z.fy,
                  {
                    className: "shrink-0",
                    isDisabled: M(t, D),
                    isSelected: w(C) === e,
                    title: (0, r.jsx)(F, { value: t }),
                    secondLine: j(e)
                      ? (0, r.jsx)(o.A, { id: "flightSearch.location.allAirports", defaultMessage: "All airports" })
                      : void 0,
                    onSelect: () => x(t),
                  },
                  t,
                )
              }),
              (_[24] = x),
              (_[25] = D),
              (_[26] = C),
              (_[27] = g))
            : (g = _[27]),
          (d = y.map(g)),
          (_[0] = P),
          (_[1] = O),
          (_[2] = D),
          (_[3] = L),
          (_[4] = T),
          (_[5] = C),
          (_[6] = t),
          (_[7] = a),
          (_[8] = l),
          (_[9] = c),
          (_[10] = d),
          (_[11] = u),
          (_[12] = h),
          (_[13] = p),
          (_[14] = m))
      } else
        ((t = _[6]),
          (a = _[7]),
          (l = _[8]),
          (c = _[9]),
          (d = _[10]),
          (u = _[11]),
          (h = _[12]),
          (p = _[13]),
          (m = _[14]))
      return (
        _[28] !== a || _[29] !== l || _[30] !== c || _[31] !== d
          ? ((g = (0, r.jsxs)("div", { className: a, children: [l, c, d] })),
            (_[28] = a),
            (_[29] = l),
            (_[30] = c),
            (_[31] = d),
            (_[32] = g))
          : (g = _[32]),
        _[33] !== t || _[34] !== D || _[35] !== m || _[36] !== C
          ? ((y =
              M(t ? S(t) : m || C, D) &&
              (0, r.jsx)("p", {
                className: "text-sm text-danger",
                role: "status",
                children: (0, r.jsx)(o.A, {
                  id: "flightSearch.location.sameRoute",
                  defaultMessage: "Choose a different departure and arrival location",
                }),
              })),
            (_[33] = t),
            (_[34] = D),
            (_[35] = m),
            (_[36] = C),
            (_[37] = y))
          : (y = _[37]),
        _[38] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, r.jsx)("p", {
              className: "text-xs text-secondary",
              children: (0, r.jsx)(o.A, {
                id: "flightSearch.location.help",
                defaultMessage: "Don\u2019t see your airport? Type a city or airport and use that location",
              }),
            })),
            (_[38] = x))
          : (x = _[38]),
        _[39] !== u || _[40] !== h || _[41] !== p || _[42] !== g || _[43] !== y
          ? ((b = (0, r.jsxs)("div", { className: u, children: [h, p, g, y, x] })),
            (_[39] = u),
            (_[40] = h),
            (_[41] = p),
            (_[42] = g),
            (_[43] = y),
            (_[44] = b))
          : (b = _[44]),
        b
      )
    }
    function F(e) {
      let t,
        a,
        i = (0, n.c)(5),
        { value: s } = e
      i[0] !== s ? ((t = N(s)), (i[0] = s), (i[1] = t)) : (t = i[1])
      let l = t
      return (
        i[2] !== l || i[3] !== s
          ? ((a = l ? (0, r.jsx)(o.A, { ...l }) : (0, r.jsx)(r.Fragment, { children: s.trim() })),
            (i[2] = l),
            (i[3] = s),
            (i[4] = a))
          : (a = i[4]),
        a
      )
    }
    var $ = a("Qr2V")
    let G = (0, b.YK)({
        economy: { id: "chatgpt.travel.flight_search.form.cabin.option.economy", defaultMessage: "Economy" },
        premium_economy: {
          id: "chatgpt.travel.flight_search.form.cabin.option.premium_economy",
          defaultMessage: "Premium economy",
        },
        business: { id: "chatgpt.travel.flight_search.form.cabin.option.business", defaultMessage: "Business" },
        first: { id: "chatgpt.travel.flight_search.form.cabin.option.first", defaultMessage: "First" },
      }),
      I = ["economy", "premium_economy", "business", "first"]
    function J(e) {
      let t,
        a,
        l,
        c,
        f,
        h,
        p,
        m,
        g,
        y,
        x,
        v,
        _,
        j,
        S,
        A,
        w,
        M,
        N,
        k,
        C,
        D,
        O,
        P,
        T = (0, n.c)(61),
        { draft: L, onChange: R } = e,
        z = (0, s.A)(),
        E = (0, i.useId)()
      T[0] !== L.max_connections
        ? ((t =
            null != L.max_connections && L.max_connections > 2
              ? [void 0, 0, 1, 2, L.max_connections]
              : [void 0, 0, 1, 2]),
          (T[0] = L.max_connections),
          (T[1] = t))
        : (t = T[1])
      let F = t,
        J = `${E}-adults`
      ;(T[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = (0, r.jsx)(o.A, { id: "flightSearch.travelers.adults", defaultMessage: "Adults" })), (T[2] = a))
        : (a = T[2]),
        T[3] !== J
          ? ((l = (0, r.jsx)("label", { className: "text-sm", htmlFor: J, children: a })), (T[3] = J), (T[4] = l))
          : (l = T[4]),
        T[5] !== z
          ? ((c = z.formatMessage({ id: "flightSearch.travelers.removeAdult", defaultMessage: "Remove one adult" })),
            (T[5] = z),
            (T[6] = c))
          : (c = T[6]))
      let H = L.party_size <= 1
      ;(T[7] !== L.party_size || T[8] !== R
        ? ((f = () => R({ party_size: Math.min(9, L.party_size - 1) })), (T[7] = L.party_size), (T[8] = R), (T[9] = f))
        : (f = T[9]),
        T[10] === Symbol.for("react.memo_cache_sentinel") ? ((h = (0, r.jsx)(u.xEj, {})), (T[10] = h)) : (h = T[10]),
        T[11] !== c || T[12] !== H || T[13] !== f
          ? ((p = (0, r.jsx)(d.$, {
              "aria-label": c,
              color: "secondary",
              radius: "full",
              size: "inputIcon",
              disabled: H,
              onClick: f,
              children: h,
            })),
            (T[11] = c),
            (T[12] = H),
            (T[13] = f),
            (T[14] = p))
          : (p = T[14]))
      let Y = `${E}-adults`
      ;(T[15] !== L.party_size
        ? ((m = (0, r.jsx)(b.Gr, { value: L.party_size })), (T[15] = L.party_size), (T[16] = m))
        : (m = T[16]),
        T[17] !== Y || T[18] !== m
          ? ((g = (0, r.jsx)("output", {
              id: Y,
              className: "text-sm tabular-nums",
              "aria-live": "polite",
              "aria-atomic": "true",
              children: m,
            })),
            (T[17] = Y),
            (T[18] = m),
            (T[19] = g))
          : (g = T[19]),
        T[20] !== z
          ? ((y = z.formatMessage({ id: "flightSearch.travelers.addAdult", defaultMessage: "Add one adult" })),
            (T[20] = z),
            (T[21] = y))
          : (y = T[21]))
      let K = L.party_size >= 9
      ;(T[22] !== L.party_size || T[23] !== R
        ? ((x = () => R({ party_size: L.party_size + 1 })), (T[22] = L.party_size), (T[23] = R), (T[24] = x))
        : (x = T[24]),
        T[25] === Symbol.for("react.memo_cache_sentinel") ? ((v = (0, r.jsx)(u.xFs, {})), (T[25] = v)) : (v = T[25]),
        T[26] !== y || T[27] !== K || T[28] !== x
          ? ((_ = (0, r.jsx)(d.$, {
              "aria-label": y,
              color: "secondary",
              radius: "full",
              size: "inputIcon",
              disabled: K,
              onClick: x,
              children: v,
            })),
            (T[26] = y),
            (T[27] = K),
            (T[28] = x),
            (T[29] = _))
          : (_ = T[29]),
        T[30] !== g || T[31] !== _ || T[32] !== p
          ? ((j = (0, r.jsxs)("div", { className: "flex items-center gap-3", children: [p, g, _] })),
            (T[30] = g),
            (T[31] = _),
            (T[32] = p),
            (T[33] = j))
          : (j = T[33]),
        T[34] !== j || T[35] !== l
          ? ((S = (0, r.jsxs)("div", { className: "flex items-center justify-between gap-3", children: [l, j] })),
            (T[34] = j),
            (T[35] = l),
            (T[36] = S))
          : (S = T[36]),
        T[37] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = (0, r.jsx)("legend", {
              className: "mb-2 text-sm text-secondary",
              children: (0, r.jsx)(o.A, { id: "flightSearch.travelers.cabin", defaultMessage: "Cabin" }),
            })),
            (T[37] = A))
          : (A = T[37]),
        T[38] !== L.cabin_class || T[39] !== E || T[40] !== R
          ? ((w = I.map((e, t) =>
              (0, r.jsxs)(
                $.xu,
                {
                  autoFocus: !1,
                  invalid: !1,
                  type: "radio",
                  name: `${E}-cabin`,
                  checked: L.cabin_class === e,
                  value: e,
                  onChange: () => R({ cabin_class: e }),
                  children: [
                    (0, r.jsx)($.PP, {
                      variant: "number",
                      index: t + 1,
                      showNumber: !0,
                      selected: L.cabin_class === e,
                    }),
                    (0, r.jsx)(o.A, { ...G[e] }),
                  ],
                },
                e,
              ),
            )),
            (T[38] = L.cabin_class),
            (T[39] = E),
            (T[40] = R),
            (T[41] = w))
          : (w = T[41]),
        T[42] !== w
          ? ((M = (0, r.jsxs)("fieldset", { className: "flex min-w-0 flex-col gap-1", children: [A, w] })),
            (T[42] = w),
            (T[43] = M))
          : (M = T[43]))
      let U = `${E}-stops-hint`
      T[44] === Symbol.for("react.memo_cache_sentinel")
        ? ((N = (0, r.jsx)("legend", {
            className: "mb-2 text-sm text-secondary",
            children: (0, r.jsx)(o.A, { id: "flightSearch.travelers.stops", defaultMessage: "Stops" }),
          })),
          (T[44] = N))
        : (N = T[44])
      let B = `${E}-stops-hint`
      return (
        T[45] === Symbol.for("react.memo_cache_sentinel")
          ? ((k = (0, r.jsx)(o.A, {
              id: "flightSearch.travelers.stopsHint",
              defaultMessage: "Maximum in each direction",
            })),
            (T[45] = k))
          : (k = T[45]),
        T[46] !== B
          ? ((C = (0, r.jsx)("p", { id: B, className: "text-xs text-secondary", children: k })),
            (T[46] = B),
            (T[47] = C))
          : (C = T[47]),
        T[48] !== F || T[49] !== L.max_connections || T[50] !== E || T[51] !== R
          ? ((D = F.map((e, t) =>
              (0, r.jsxs)(
                $.xu,
                {
                  autoFocus: !1,
                  invalid: !1,
                  type: "radio",
                  name: `${E}-stops`,
                  checked: L.max_connections === e,
                  value: String(e ?? "any"),
                  onChange: () => R({ max_connections: e }),
                  children: [
                    (0, r.jsx)($.PP, {
                      variant: "number",
                      index: t + 1,
                      showNumber: !0,
                      selected: L.max_connections === e,
                    }),
                    null == e
                      ? (0, r.jsx)(o.A, {
                          id: "flightSearch.travelers.anyStops",
                          defaultMessage: "Any number of stops",
                        })
                      : (0, r.jsx)(o.A, {
                          id: "flightSearch.travelers.stopCount",
                          defaultMessage: "{count, plural, =0 {Nonstop} one {# stop} other {# stops}}",
                          values: { count: e },
                        }),
                  ],
                },
                e ?? "any",
              ),
            )),
            (T[48] = F),
            (T[49] = L.max_connections),
            (T[50] = E),
            (T[51] = R),
            (T[52] = D))
          : (D = T[52]),
        T[53] !== U || T[54] !== C || T[55] !== D
          ? ((O = (0, r.jsxs)("fieldset", {
              className: "flex min-w-0 flex-col gap-1",
              "aria-describedby": U,
              children: [N, C, D],
            })),
            (T[53] = U),
            (T[54] = C),
            (T[55] = D),
            (T[56] = O))
          : (O = T[56]),
        T[57] !== S || T[58] !== M || T[59] !== O
          ? ((P = (0, r.jsxs)("div", { className: "flex flex-col gap-4 select-none", children: [S, M, O] })),
            (T[57] = S),
            (T[58] = M),
            (T[59] = O),
            (T[60] = P))
          : (P = T[60]),
        P
      )
    }
    function H(e) {
      let t,
        a,
        o,
        l,
        c,
        d,
        u,
        f,
        h,
        p = (0, n.c)(21),
        { draft: m, initialSession: g, onDismiss: y, onSessionChange: x, onSubmit: b } = e,
        v = (0, s.A)()
      p[0] !== m || p[1] !== g
        ? ((t = () => {
            let e
            return (
              g ?? {
                draft: {
                  trip_type: (e = m.trip_type ?? (m.return_date ? "round_trip" : "one_way")),
                  origin: m.origin?.trim() ?? "",
                  destination: m.destination?.trim() ?? "",
                  departure_date: m.departure_date ?? "",
                  return_date: "round_trip" === e ? (m.return_date ?? "") : "",
                  party_size:
                    null != m.party_size && Number.isSafeInteger(m.party_size) && m.party_size >= 1 ? m.party_size : 1,
                  cabin_class: m.cabin_class ?? "economy",
                  max_connections: null != m.max_connections && O(m.max_connections) ? m.max_connections : void 0,
                },
                adjustment: "",
                editor: null,
              }
            )
          }),
          (p[0] = m),
          (p[1] = g),
          (p[2] = t))
        : (t = p[2])
      let [_, j] = (0, i.useState)(t)
      if (p[3] === Symbol.for("react.memo_cache_sentinel")) {
        let e = new Date()
        ;((l = e.getFullYear()),
          (c = String(e.getMonth() + 1).padStart(2, "0")),
          (a = String),
          (o = e.getDate()),
          (p[3] = a),
          (p[4] = o),
          (p[5] = l),
          (p[6] = c))
      } else ((a = p[3]), (o = p[4]), (l = p[5]), (c = p[6]))
      p[7] === Symbol.for("react.memo_cache_sentinel") ? ((d = a(o).padStart(2, "0")), (p[7] = d)) : (d = p[7])
      let S = `${l}-${c}-${d}`
      return (
        p[8] !== x || p[9] !== _
          ? ((u = (e) => {
              let t = { ..._, ...e }
              ;(j(t), x?.(t))
            }),
            (p[8] = x),
            (p[9] = _),
            (p[10] = u))
          : (u = p[10]),
        p[11] !== v || p[12] !== b || p[13] !== _.adjustment || p[14] !== _.draft
          ? ((f = () => {
              var e, t
              let a, r
              ;(C(_.draft, S).canSearch || _.adjustment.trim()) &&
                b(
                  ((e = _.draft),
                  (t = _.adjustment),
                  (a = {
                    tripType: e.trip_type,
                    origin: e.origin.trim(),
                    destination: e.destination.trim(),
                    departureDate: e.departure_date,
                    returnDate: e.return_date,
                    partySize: e.party_size,
                    cabinClass: e.cabin_class,
                    connections: e.max_connections ?? -1,
                    connectionPreference: e.max_connections ?? "any",
                  }),
                  (r = t.trim())
                    ? v.formatMessage(
                        {
                          id: "flightSearch.submission.adjustment",
                          defaultMessage:
                            "Please update my flight search. Current details: {tripType, select, round_trip {Round trip} other {One way}}; from {hasOrigin, select, yes {{origin}} other {Not specified}} to {hasDestination, select, yes {{destination}} other {Not specified}}; departure {hasDeparture, select, yes {{departureDate}} other {Not specified}}; return {tripType, select, one_way {No return flight} other {{hasReturn, select, yes {{returnDate}} other {Not specified}}}}; adults {partySize}; {cabinClass, select, premium_economy {Premium economy} business {Business} first {First} other {Economy}}; {connections, plural, =-1 {Any number of stops} =0 {Nonstop only} one {At most # stop in each direction} other {At most # stops in each direction}}.\nMy changes: {changes}\nApply these changes in place of any conflicting details, and ask for anything still needed before searching.",
                        },
                        {
                          ...a,
                          hasOrigin: a.origin ? "yes" : "no",
                          hasDestination: a.destination ? "yes" : "no",
                          hasDeparture: a.departureDate ? "yes" : "no",
                          hasReturn: a.returnDate ? "yes" : "no",
                          changes: r,
                        },
                      )
                    : "round_trip" === e.trip_type
                      ? v.formatMessage(
                          {
                            id: "flightSearch.submission.roundTrip",
                            defaultMessage:
                              "Search for {cabinClass, select, premium_economy {Premium economy} business {Business} first {First} other {Economy}} flights from {origin} to {destination}, departing {departureDate} and returning {returnDate}, for {partySize, plural, one {# adult} other {# adults}}. {connectionPreference, select, any {Any number of connections is fine.} 0 {Only nonstop flights.} 1 {At most one connection in each direction.} other {At most {connections, number} connections in each direction.}}",
                          },
                          a,
                        )
                      : v.formatMessage(
                          {
                            id: "flightSearch.submission.oneWay",
                            defaultMessage:
                              "Search for one-way {cabinClass, select, premium_economy {Premium economy} business {Business} first {First} other {Economy}} flights from {origin} to {destination}, departing {departureDate}, for {partySize, plural, one {# adult} other {# adults}}. {connectionPreference, select, any {Any number of connections is fine.} 0 {Only nonstop flights.} 1 {At most one connection in each direction.} other {At most {connections, number} connections in each direction.}}",
                          },
                          a,
                        )),
                )
            }),
            (p[11] = v),
            (p[12] = b),
            (p[13] = _.adjustment),
            (p[14] = _.draft),
            (p[15] = f))
          : (f = p[15]),
        p[16] !== y || p[17] !== _ || p[18] !== u || p[19] !== f
          ? ((h = (0, r.jsx)(Y, { session: _, today: S, onChange: u, onDismiss: y, onSubmit: f })),
            (p[16] = y),
            (p[17] = _),
            (p[18] = u),
            (p[19] = f),
            (p[20] = h))
          : (h = p[20]),
        h
      )
    }
    function Y(e) {
      let t,
        a,
        h,
        p,
        m,
        g,
        y,
        x,
        b,
        v,
        _,
        j,
        S,
        A,
        w,
        M,
        N,
        k,
        O,
        T,
        L,
        R,
        z,
        $,
        G,
        I,
        H = (0, n.c)(99),
        { session: Y, today: U, onChange: B, onDismiss: Q, onSubmit: W } = e,
        Z = (0, s.A)(),
        V = (0, i.useId)(),
        q = (0, i.useId)(),
        X = (0, i.useId)(),
        { draft: ee, adjustment: et, editor: ea } = Y,
        er = (0, i.useRef)(null)
      H[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (e, t) => {
            null != t && er.current === e && (t.focus({ preventScroll: !0 }), (er.current = null))
          }),
          (H[0] = t))
        : (t = H[0])
      let en = t
      H[1] !== ee || H[2] !== U ? ((a = C(ee, U)), (H[1] = ee), (H[2] = U), (H[3] = a)) : (a = H[3])
      let ei = a
      H[4] !== et || H[5] !== ei.canSearch
        ? ((h = ei.canSearch || et.trim().length > 0), (H[4] = et), (H[5] = ei.canSearch), (H[6] = h))
        : (h = H[6])
      let es = h
      H[7] !== ee || H[8] !== B
        ? ((p = (e) => B({ draft: { ...ee, ...e } })), (H[7] = ee), (H[8] = B), (H[9] = p))
        : (p = H[9])
      let eo = p
      H[10] !== B ? ((m = () => B({ editor: null })), (H[10] = B), (H[11] = m)) : (m = H[11])
      let el = m
      H[12] !== B
        ? ((g = (e) => {
            ;((er.current = e), B({ editor: e }))
          }),
          (H[12] = B),
          (H[13] = g))
        : (g = H[13])
      let ec = g
      if (H[14] !== ee.departure_date || H[15] !== ee.return_date || H[16] !== ee.trip_type || H[17] !== Z) {
        ;((x = D(ee.departure_date) ? new Date(`${ee.departure_date}T00:00:00Z`) : null),
          (b = D(ee.return_date) ? new Date(`${ee.return_date}T00:00:00Z`) : null))
        let e = { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }
        ;((y = null == x ? null : Z.formatDate(x, e)),
          x && b && "round_trip" === ee.trip_type && b >= x && (y = Z.formatDateTimeRange(x, b, e)),
          (H[14] = ee.departure_date),
          (H[15] = ee.return_date),
          (H[16] = ee.trip_type),
          (H[17] = Z),
          (H[18] = y),
          (H[19] = x),
          (H[20] = b))
      } else ((y = H[18]), (x = H[19]), (b = H[20]))
      ;(H[21] !== el || H[22] !== es || H[23] !== ea || H[24] !== Q || H[25] !== W
        ? ((v = (e) => {
            ;(!(e.target instanceof Node) || e.currentTarget.contains(e.target)) &&
              ("Escape" === e.key && (e.preventDefault(), e.stopPropagation(), ea ? el() : Q()),
              "Enter" === e.key && e.target instanceof HTMLInputElement) &&
              (e.stopPropagation(), e.nativeEvent.isComposing || (e.preventDefault(), !ea && es && W()))
          }),
          (H[21] = el),
          (H[22] = es),
          (H[23] = ea),
          (H[24] = Q),
          (H[25] = W),
          (H[26] = v))
        : (v = H[26]),
        H[27] !== el || H[28] !== ea || H[29] !== Z
          ? ((_ =
              ea &&
              (0, r.jsx)(d.$, {
                color: "ghost",
                radius: "full",
                size: "inputIcon",
                onClick: el,
                "aria-label": Z.formatMessage({ id: "flightSearch.back", defaultMessage: "Back to trip details" }),
                children: (0, r.jsx)(u.z_d, {}),
              })),
            (H[27] = el),
            (H[28] = ea),
            (H[29] = Z),
            (H[30] = _))
          : (_ = H[30]))
      let ed = ea ?? "summary"
      return (
        H[31] !== ea
          ? ((j = (e) => {
              ea && e?.focus({ preventScroll: !0 })
            }),
            (H[31] = ea),
            (H[32] = j))
          : (j = H[32]),
        H[33] !== ea
          ? ((S = (0, r.jsx)(o.A, {
              id: "flightSearch.heading",
              defaultMessage:
                "{editor, select, origin {Departure location} destination {Arrival location} dates {Travel dates} travelers {Travelers and cabin} other {Flight search}}",
              values: { editor: ea },
            })),
            (H[33] = ea),
            (H[34] = S))
          : (S = H[34]),
        H[35] !== V || H[36] !== j || H[37] !== S || H[38] !== ed
          ? ((A = (0, r.jsx)(
              "h2",
              {
                id: V,
                ref: j,
                className: "min-w-0 flex-1 text-sm font-medium outline-none",
                tabIndex: -1,
                children: S,
              },
              ed,
            )),
            (H[35] = V),
            (H[36] = j),
            (H[37] = S),
            (H[38] = ed),
            (H[39] = A))
          : (A = H[39]),
        H[40] !== Z
          ? ((w = Z.formatMessage({ id: "flightSearch.dismiss", defaultMessage: "Close flight search" })),
            (H[40] = Z),
            (H[41] = w))
          : (w = H[41]),
        H[42] === Symbol.for("react.memo_cache_sentinel") ? ((M = (0, r.jsx)(u.Gmf, {})), (H[42] = M)) : (M = H[42]),
        H[43] !== Q || H[44] !== w
          ? ((N = (0, r.jsx)(d.$, {
              color: "ghost",
              radius: "full",
              size: "inputIcon",
              onClick: Q,
              "aria-label": w,
              children: M,
            })),
            (H[43] = Q),
            (H[44] = w),
            (H[45] = N))
          : (N = H[45]),
        H[46] !== A || H[47] !== N || H[48] !== _
          ? ((k = (0, r.jsxs)("div", { className: "flex shrink-0 items-center gap-2 px-4 pt-4", children: [_, A, N] })),
            (H[46] = A),
            (H[47] = N),
            (H[48] = _),
            (H[49] = k))
          : (k = H[49]),
        H[50] !== y ||
        H[51] !== x ||
        H[52] !== ee.cabin_class ||
        H[53] !== ee.destination ||
        H[54] !== ee.max_connections ||
        H[55] !== ee.origin ||
        H[56] !== ee.party_size ||
        H[57] !== ee.trip_type ||
        H[58] !== ea ||
        H[59] !== ec ||
        H[60] !== b
          ? ((O =
              null == ea &&
              (0, r.jsxs)(r.Fragment, {
                children: [
                  (0, r.jsx)(c.Q, {
                    title: (0, r.jsx)(o.A, {
                      id: "flightSearch.confirmDetails",
                      defaultMessage: "Let\u2019s confirm some details for your trip",
                    }),
                  }),
                  (0, r.jsxs)("div", {
                    className: "flex flex-col gap-1 select-none",
                    children: [
                      (0, r.jsx)(K, {
                        buttonRef: (e) => en("origin", e),
                        icon: (0, r.jsx)(u.ZEl, {}),
                        label: (0, r.jsx)(o.A, { id: "flightSearch.origin", defaultMessage: "Departing from" }),
                        onClick: () => ec("origin"),
                        children: ee.origin
                          ? (0, r.jsx)(F, { value: ee.origin })
                          : (0, r.jsx)(o.A, { id: "flightSearch.origin.empty", defaultMessage: "Choose departure" }),
                      }),
                      (0, r.jsx)(K, {
                        buttonRef: (e) => en("destination", e),
                        icon: (0, r.jsx)(u.ZEl, {}),
                        label: (0, r.jsx)(o.A, { id: "flightSearch.destination", defaultMessage: "Arriving at" }),
                        onClick: () => ec("destination"),
                        children: ee.destination
                          ? (0, r.jsx)(F, { value: ee.destination })
                          : (0, r.jsx)(o.A, {
                              id: "flightSearch.destination.empty",
                              defaultMessage: "Choose destination",
                            }),
                      }),
                      (0, r.jsxs)(K, {
                        buttonRef: (e) => en("dates", e),
                        icon: (0, r.jsx)(u.KCO, {}),
                        label: (0, r.jsx)(o.A, { id: "flightSearch.dates", defaultMessage: "Dates" }),
                        onClick: () => ec("dates"),
                        children: [
                          y ??
                            (0, r.jsx)(o.A, { id: "flightSearch.dates.empty", defaultMessage: "Choose travel dates" }),
                          "one_way" === ee.trip_type &&
                            x &&
                            (0, r.jsx)("span", {
                              className: "block text-xs text-secondary",
                              children: (0, r.jsx)(o.A, { id: "flightSearch.oneWay", defaultMessage: "One way" }),
                            }),
                          "round_trip" === ee.trip_type &&
                            x &&
                            !b &&
                            (0, r.jsx)("span", {
                              className: "block text-xs text-secondary",
                              children: (0, r.jsx)(o.A, {
                                id: "flightSearch.addReturn",
                                defaultMessage: "Add a return date",
                              }),
                            }),
                        ],
                      }),
                      (0, r.jsxs)(K, {
                        buttonRef: (e) => en("travelers", e),
                        icon: (0, r.jsx)(u.oJq, {}),
                        label: (0, r.jsx)(o.A, { id: "flightSearch.travelers", defaultMessage: "Travelers, cabin" }),
                        onClick: () => ec("travelers"),
                        children: [
                          (0, r.jsx)(o.A, {
                            id: "flightSearch.travelers.summary",
                            defaultMessage:
                              "{count, plural, one {# adult} other {# adults}} \xb7 {cabin, select, economy {Economy} premium_economy {Premium economy} business {Business} other {First}}",
                            values: { count: ee.party_size, cabin: ee.cabin_class },
                          }),
                          null != ee.max_connections &&
                            (0, r.jsx)("span", {
                              className: "block text-xs text-secondary",
                              children: (0, r.jsx)(o.A, {
                                id: "flightSearch.stops.summary",
                                defaultMessage:
                                  "{count, plural, =0 {Nonstop only} one {# stop or fewer} other {# stops or fewer}}",
                                values: { count: ee.max_connections },
                              }),
                            }),
                        ],
                      }),
                    ],
                  }),
                ],
              })),
            (H[50] = y),
            (H[51] = x),
            (H[52] = ee.cabin_class),
            (H[53] = ee.destination),
            (H[54] = ee.max_connections),
            (H[55] = ee.origin),
            (H[56] = ee.party_size),
            (H[57] = ee.trip_type),
            (H[58] = ea),
            (H[59] = ec),
            (H[60] = b),
            (H[61] = O))
          : (O = H[61]),
        H[62] !== ee || H[63] !== ea || H[64] !== B
          ? ((T =
              ("origin" === ea || "destination" === ea) &&
              (0, r.jsx)(
                E,
                {
                  value: ee[ea],
                  otherLocation: ee["origin" === ea ? "destination" : "origin"],
                  onSelect: (e) => B({ draft: { ...ee, [ea]: e }, editor: null }),
                },
                ea,
              )),
            (H[62] = ee),
            (H[63] = ea),
            (H[64] = B),
            (H[65] = T))
          : (T = H[65]),
        H[66] !== ee || H[67] !== ea || H[68] !== eo || H[69] !== U
          ? ((L = "dates" === ea && (0, r.jsx)(P, { draft: ee, today: U, onChange: eo })),
            (H[66] = ee),
            (H[67] = ea),
            (H[68] = eo),
            (H[69] = U),
            (H[70] = L))
          : (L = H[70]),
        H[71] !== ee || H[72] !== ea || H[73] !== eo
          ? ((R = "travelers" === ea && (0, r.jsx)(J, { draft: ee, onChange: eo })),
            (H[71] = ee),
            (H[72] = ea),
            (H[73] = eo),
            (H[74] = R))
          : (R = H[74]),
        H[75] !== O || H[76] !== T || H[77] !== L || H[78] !== R
          ? ((z = (0, r.jsxs)("div", {
              className: "flex max-h-96 min-h-0 flex-col gap-4 overflow-y-auto overscroll-contain p-4",
              children: [O, T, L, R],
            })),
            (H[75] = O),
            (H[76] = T),
            (H[77] = L),
            (H[78] = R),
            (H[79] = z))
          : (z = H[79]),
        H[80] !== et ||
        H[81] !== q ||
        H[82] !== es ||
        H[83] !== ea ||
        H[84] !== X ||
        H[85] !== Z ||
        H[86] !== B ||
        H[87] !== W
          ? (($ =
              null == ea &&
              (0, r.jsxs)("div", {
                className: "flex shrink-0 flex-col gap-2 border-t border-default p-4",
                children: [
                  (0, r.jsxs)("div", {
                    className: "flex items-center gap-2",
                    children: [
                      (0, r.jsx)("label", {
                        className: "sr-only",
                        htmlFor: q,
                        children: (0, r.jsx)(o.A, {
                          id: "flightSearch.adjustment",
                          defaultMessage: "Adjust your flight search",
                        }),
                      }),
                      (0, r.jsx)(f.pd, {
                        id: q,
                        maxLength: 1e3,
                        name: "flight_search_adjustment",
                        placeholder: Z.formatMessage({
                          id: "flightSearch.adjustment.placeholder",
                          defaultMessage: "Type to adjust search",
                        }),
                        value: et,
                        onChange: (e) => B({ adjustment: e.currentTarget.value }),
                      }),
                      (0, r.jsx)(d.$, {
                        "aria-describedby": es ? void 0 : X,
                        disabled: !es,
                        size: "dialogAction",
                        onClick: W,
                        children: (0, r.jsx)(o.A, { id: "flightSearch.search", defaultMessage: "Search" }),
                      }),
                    ],
                  }),
                  !es &&
                    (0, r.jsx)("p", {
                      id: X,
                      className: "text-xs text-secondary",
                      children: (0, r.jsx)(o.A, {
                        id: "flightSearch.completeDetails",
                        defaultMessage:
                          "Complete your route, travel dates, and 1\u20139 adults, or type a change to continue",
                      }),
                    }),
                ],
              })),
            (H[80] = et),
            (H[81] = q),
            (H[82] = es),
            (H[83] = ea),
            (H[84] = X),
            (H[85] = Z),
            (H[86] = B),
            (H[87] = W),
            (H[88] = $))
          : ($ = H[88]),
        H[89] !== el || H[90] !== ea
          ? ((G =
              ("dates" === ea || "travelers" === ea) &&
              (0, r.jsx)("div", {
                className: "flex shrink-0 justify-end border-t border-default p-4",
                children: (0, r.jsx)(d.$, {
                  size: "dialogAction",
                  onClick: el,
                  children: (0, r.jsx)(o.A, { id: "flightSearch.editor.done", defaultMessage: "Done" }),
                }),
              })),
            (H[89] = el),
            (H[90] = ea),
            (H[91] = G))
          : (G = H[91]),
        H[92] !== V || H[93] !== k || H[94] !== z || H[95] !== $ || H[96] !== G || H[97] !== v
          ? ((I = (0, r.jsxs)(l.A, {
              className:
                "@container max-h-[calc(100dvh/var(--codex-window-zoom)-var(--height-toolbar)-2rem)] min-h-0 min-w-0",
              "aria-labelledby": V,
              role: "region",
              onKeyDown: v,
              children: [k, z, $, G],
            })),
            (H[92] = V),
            (H[93] = k),
            (H[94] = z),
            (H[95] = $),
            (H[96] = G),
            (H[97] = v),
            (H[98] = I))
          : (I = H[98]),
        I
      )
    }
    function K(e) {
      let t,
        a,
        s,
        o,
        l,
        c = (0, n.c)(16),
        { buttonRef: d, children: f, icon: h, label: p, onClick: m } = e,
        g = (0, i.useId)(),
        y = (0, i.useId)(),
        x = `${g} ${y}`
      return (
        c[0] !== p || c[1] !== g
          ? ((t = (0, r.jsx)("span", { id: g, className: "text-xs text-secondary", children: p })),
            (c[0] = p),
            (c[1] = g),
            (c[2] = t))
          : (t = c[2]),
        c[3] !== f || c[4] !== y
          ? ((a = (0, r.jsx)("span", { id: y, className: "text-sm break-words", children: f })),
            (c[3] = f),
            (c[4] = y),
            (c[5] = a))
          : (a = c[5]),
        c[6] !== t || c[7] !== a
          ? ((s = (0, r.jsxs)("span", { className: "flex min-w-0 flex-1 flex-col gap-1", children: [t, a] })),
            (c[6] = t),
            (c[7] = a),
            (c[8] = s))
          : (s = c[8]),
        c[9] === Symbol.for("react.memo_cache_sentinel") ? ((o = (0, r.jsx)(u.uM3, {})), (c[9] = o)) : (o = c[9]),
        c[10] !== d || c[11] !== h || c[12] !== m || c[13] !== x || c[14] !== s
          ? ((l = (0, r.jsxs)("button", {
              ref: d,
              className:
                "group flex min-h-10 w-full cursor-interaction items-center gap-3 rounded-lg px-3 py-3 text-start text-base outline-none select-none hover:bg-secondary-ghost-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 disabled:cursor-default disabled:opacity-50",
              "aria-labelledby": x,
              type: "button",
              onClick: m,
              children: [h, s, o],
            })),
            (c[10] = d),
            (c[11] = h),
            (c[12] = m),
            (c[13] = x),
            (c[14] = s),
            (c[15] = l))
          : (l = c[15]),
        l
      )
    }
  },
  zkPp(e, t, a) {
    a.d(t, { fy: () => p, eb: () => f, Pn: () => h })
    var r = a("alUj"),
      n = a("niyd"),
      i = a("on57"),
      s = a("To5n"),
      o = a("DVfE"),
      l = a("v2mk")
    let c = {
        layout: "",
        spacing: "min-h-10 px-3 py-2.5",
        icon: "min-h-5",
        gap: "gap-0.5",
        rightText: "min-h-5 text-xs",
        secondLine: "gap-2 text-xs",
        secondLineRightText: "min-h-4",
      },
      d = {
        default: {
          layout: "",
          spacing: "min-h-10 px-3 py-3",
          icon: "min-h-6",
          gap: "gap-1",
          rightText: "min-h-6 text-base",
          secondLine: "gap-3 text-sm",
          secondLineRightText: "min-h-[22px]",
        },
        compact: c,
        row: {
          ...c,
          layout: "tableRow-GphDVD",
          spacing: "px-[var(--padding-row-cell-x,var(--padding-row-x))] py-row-y",
        },
        profile: { ...c, layout: "profile-nyFLvQ", spacing: "min-h-18 border-b border-transparent py-4" },
      },
      u = { embedded: "rounded-xl focus-visible:ring-inset", flush: "", plain: "rounded-lg", raised: "rounded-2xl" }
    function f(e) {
      let t,
        a,
        s,
        o,
        l,
        c = (0, n.c)(10)
      c[0] !== e
        ? (({ className: t, density: a, ...s } = e), (c[0] = e), (c[1] = t), (c[2] = a), (c[3] = s))
        : ((t = c[1]), (a = c[2]), (s = c[3]))
      let d = "preview" === a && "previewGroup-UWHyK1"
      return (
        c[4] !== t || c[5] !== d
          ? ((o = (0, i.A)("group-Zlx1HD", d, t)), (c[4] = t), (c[5] = d), (c[6] = o))
          : (o = c[6]),
        c[7] !== s || c[8] !== o
          ? ((l = (0, r.jsx)("div", { ...s, className: o })), (c[7] = s), (c[8] = o), (c[9] = l))
          : (l = c[9]),
        l
      )
    }
    function h(e) {
      let t,
        a,
        s,
        o,
        l = (0, n.c)(8)
      return (
        l[0] !== e ? (({ className: t, ...a } = e), (l[0] = e), (l[1] = t), (l[2] = a)) : ((t = l[1]), (a = l[2])),
        l[3] !== t ? ((s = (0, i.A)("groupItem-WKdBwf", t)), (l[3] = t), (l[4] = s)) : (s = l[4]),
        l[5] !== a || l[6] !== s
          ? ((o = (0, r.jsx)("div", { ...a, className: s })), (l[5] = a), (l[6] = s), (l[7] = o))
          : (o = l[7]),
        o
      )
    }
    function p(e) {
      let t,
        a,
        c,
        f,
        h,
        p,
        m,
        g,
        y,
        x,
        b,
        v,
        _,
        j,
        S,
        A,
        w,
        M,
        N,
        k,
        C,
        D,
        O,
        P,
        T,
        L,
        R,
        z,
        E,
        F,
        $,
        G,
        I,
        J,
        H,
        Y,
        K,
        U = (0, n.c)(102)
      U[0] !== e
        ? (({
            ariaCurrent: t,
            ariaDescribedBy: a,
            ariaLabel: c,
            buttonProps: g,
            children: f,
            className: h,
            centerContent: M,
            compactSecondLine: N,
            density: k,
            hasInteractiveContent: C,
            icon: p,
            isDisabled: D,
            isSelected: m,
            onSelect: x,
            onContextMenu: y,
            rightText: b,
            rightTextPosition: O,
            role: v,
            secondaryTitle: A,
            secondLine: j,
            secondLineRightText: S,
            showDivider: w,
            surface: P,
            tone: T,
            title: R,
            titleAdornment: z,
            titleWrap: L,
            to: E,
            ..._
          } = e),
          (U[0] = e),
          (U[1] = t),
          (U[2] = a),
          (U[3] = c),
          (U[4] = f),
          (U[5] = h),
          (U[6] = p),
          (U[7] = m),
          (U[8] = g),
          (U[9] = y),
          (U[10] = x),
          (U[11] = b),
          (U[12] = v),
          (U[13] = _),
          (U[14] = j),
          (U[15] = S),
          (U[16] = A),
          (U[17] = w),
          (U[18] = M),
          (U[19] = N),
          (U[20] = k),
          (U[21] = C),
          (U[22] = D),
          (U[23] = O),
          (U[24] = P),
          (U[25] = T),
          (U[26] = L),
          (U[27] = R),
          (U[28] = z),
          (U[29] = E))
        : ((t = U[1]),
          (a = U[2]),
          (c = U[3]),
          (f = U[4]),
          (h = U[5]),
          (p = U[6]),
          (m = U[7]),
          (g = U[8]),
          (y = U[9]),
          (x = U[10]),
          (b = U[11]),
          (v = U[12]),
          (_ = U[13]),
          (j = U[14]),
          (S = U[15]),
          (A = U[16]),
          (w = U[17]),
          (M = U[18]),
          (N = U[19]),
          (k = U[20]),
          (C = U[21]),
          (D = U[22]),
          (O = U[23]),
          (P = U[24]),
          (T = U[25]),
          (L = U[26]),
          (R = U[27]),
          (z = U[28]),
          (E = U[29]))
      let B = void 0 !== M && M,
        Q = void 0 !== N && N,
        W = void 0 === k ? "default" : k,
        Z = void 0 !== C && C,
        V = void 0 !== D && D,
        q = void 0 === O ? "top" : O,
        X = void 0 === P ? "plain" : P,
        ee = void 0 === T ? "default" : T,
        et = void 0 !== L && L,
        ea = "default" !== W,
        er = d[W],
        en = w ?? "plain" === X
      U[30] !== x ? ((F = { onSelect: x }), (U[30] = x), (U[31] = F)) : (F = U[31])
      let ei = (0, o.D)(F),
        es = null != b && "center" === q,
        eo = ea && !et
      U[32] !== B ||
      U[33] !== f ||
      U[34] !== Q ||
      U[35] !== W ||
      U[36] !== es ||
      U[37] !== p ||
      U[38] !== ea ||
      U[39] !== b ||
      U[40] !== er.gap ||
      U[41] !== er.icon ||
      U[42] !== er.rightText ||
      U[43] !== er.secondLine ||
      U[44] !== er.secondLineRightText ||
      U[45] !== j ||
      U[46] !== S ||
      U[47] !== A ||
      U[48] !== R ||
      U[49] !== z ||
      U[50] !== et ||
      U[51] !== ee ||
      U[52] !== eo
        ? (($ =
            f ??
            (0, r.jsxs)("div", {
              className: (0, i.A)("relative flex min-w-0 gap-2", B || eo ? "items-center" : "items-start"),
              children: [
                p &&
                  (0, r.jsx)("span", {
                    className: (0, i.A)("flex min-w-4 shrink-0 items-center justify-center", er.icon),
                    children: p,
                  }),
                (0, r.jsxs)("div", {
                  className: (0, i.A)("flex min-w-0 flex-1 flex-col", Q ? "gap-0" : er.gap),
                  children: [
                    (0, r.jsxs)("div", {
                      className: (0, i.A)("flex min-w-0 gap-3", {
                        "items-center": eo && ("row" === W || !j),
                        "items-start": et || ("compact" === W && !!j),
                        "items-baseline": !ea && !et,
                      }),
                      children: [
                        (0, r.jsxs)("div", {
                          className: (0, i.A)(
                            "flex min-w-0 flex-1 items-baseline gap-2",
                            ea && et ? "text-sm leading-5" : "text-base leading-6",
                          ),
                          children: [
                            (0, r.jsx)("span", {
                              className: (0, i.A)(
                                "min-w-0",
                                et ? "wrap-anywhere" : "truncate",
                                "default" === ee && "text-default",
                              ),
                              children: R,
                            }),
                            null != A
                              ? (0, r.jsx)("span", {
                                  className: "max-w-48 shrink-0 truncate text-codex-description",
                                  children: A,
                                })
                              : null,
                            null != z
                              ? (0, r.jsx)("span", { className: "flex min-w-0 shrink self-center", children: z })
                              : null,
                          ],
                        }),
                        null == b || es
                          ? null
                          : (0, r.jsx)("div", {
                              className: (0, i.A)("flex shrink-0 items-center text-codex-description", er.rightText),
                              children: b,
                            }),
                      ],
                    }),
                    j &&
                      (0, r.jsxs)("div", {
                        className: (0, i.A)(
                          "flex min-w-0 items-center justify-between text-codex-description",
                          er.secondLine,
                          ea || Q ? "leading-4" : "leading-[22px]",
                        ),
                        children: [
                          (0, r.jsx)("div", { className: "min-w-0 flex-1", children: j }),
                          S &&
                            (0, r.jsx)("div", {
                              className: (0, i.A)("flex shrink-0 items-center", er.secondLineRightText),
                              children: S,
                            }),
                        ],
                      }),
                  ],
                }),
                es
                  ? (0, r.jsx)("div", {
                      className: "flex min-h-6 shrink-0 items-center self-center text-base text-codex-description",
                      children: b,
                    })
                  : null,
              ],
            })),
          (U[32] = B),
          (U[33] = f),
          (U[34] = Q),
          (U[35] = W),
          (U[36] = es),
          (U[37] = p),
          (U[38] = ea),
          (U[39] = b),
          (U[40] = er.gap),
          (U[41] = er.icon),
          (U[42] = er.rightText),
          (U[43] = er.secondLine),
          (U[44] = er.secondLineRightText),
          (U[45] = j),
          (U[46] = S),
          (U[47] = A),
          (U[48] = R),
          (U[49] = z),
          (U[50] = et),
          (U[51] = ee),
          (U[52] = eo),
          (U[53] = $))
        : ($ = U[53])
      let el = $,
        ec = !V && !m
      if (
        U[54] !== t ||
        U[55] !== a ||
        U[56] !== c ||
        U[57] !== ec ||
        U[58] !== B ||
        U[59] !== h ||
        U[60] !== el ||
        U[61] !== en ||
        U[62] !== Z ||
        U[63] !== ea ||
        U[64] !== V ||
        U[65] !== m ||
        U[66] !== g ||
        U[67] !== y ||
        U[68] !== x ||
        U[69] !== v ||
        U[70] !== _ ||
        U[71] !== er.layout ||
        U[72] !== er.spacing ||
        U[73] !== X ||
        U[74] !== E ||
        U[75] !== ee
      ) {
        I = Symbol.for("react.early_return_sentinel")
        e: if (
          ((G = (0, i.A)(
            "group w-full text-start text-base outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
            "row-_z4Vo0",
            B && "grid items-center",
            er.layout,
            en && "divider-nxTXf9",
            m && "selected-uOOibA",
            V && "disabled-tU2D9v",
            "muted" === ee && [
              m ? "text-default" : "text-secondary",
              !V && "hover:text-default focus-within:text-default",
            ],
            er.spacing,
            "plain" === X && (ea ? "rounded-xl" : "rounded-lg"),
            "raised" === X && [
              "rounded-2xl border border-subtle shadow-card",
              { "hover:border-strong": ec, "bg-surface-elevated/60": !m },
            ],
            V ? "cursor-default opacity-50" : "cursor-interaction",
            {
              "bg-primary-soft-active": "embedded" !== X && !V && m,
              "hover:bg-secondary-ghost-hover": (0, l.E)(X, "plain", "flush") && ec,
            },
            h,
          )),
          (Z || null != E) && "row" !== v)
        ) {
          let e,
            n = {
              className: (0, i.A)(
                "absolute inset-0 cursor-interaction outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 disabled:cursor-default",
                u[X],
              ),
              "aria-current": t,
              "aria-label": c,
              "aria-describedby": a,
            }
          ;(U[78] !== el
            ? ((e = (0, r.jsx)("div", { className: "pointer-events-none relative", children: el })),
              (U[78] = el),
              (U[79] = e))
            : (e = U[79]),
            (I = (0, r.jsxs)("div", {
              ..._,
              className: (0, i.A)("relative", G),
              onContextMenu: y,
              children: [
                null == E || V
                  ? (0, r.jsx)("button", {
                      ...n,
                      type: "button",
                      disabled: V,
                      onClick: x,
                      ...g,
                      className: (0, i.A)(n.className, g?.className),
                    })
                  : (0, r.jsx)(s.N_, { ...n, to: E }),
                e,
              ],
            })))
          break e
        }
        ;((U[54] = t),
          (U[55] = a),
          (U[56] = c),
          (U[57] = ec),
          (U[58] = B),
          (U[59] = h),
          (U[60] = el),
          (U[61] = en),
          (U[62] = Z),
          (U[63] = ea),
          (U[64] = V),
          (U[65] = m),
          (U[66] = g),
          (U[67] = y),
          (U[68] = x),
          (U[69] = v),
          (U[70] = _),
          (U[71] = er.layout),
          (U[72] = er.spacing),
          (U[73] = X),
          (U[74] = E),
          (U[75] = ee),
          (U[76] = G),
          (U[77] = I))
      } else ((G = U[76]), (I = U[77]))
      if (I !== Symbol.for("react.early_return_sentinel")) return I
      let ed = a ?? _["aria-describedby"],
        eu = c ?? _["aria-label"]
      U[80] !== ei || U[81] !== V ? ((J = V ? {} : ei), (U[80] = ei), (U[81] = V), (U[82] = J)) : (J = U[82])
      let ef = v ?? "button",
        eh = "row" === v ? m : void 0
      return (
        U[83] !== ei || U[84] !== V || U[85] !== _
          ? ((H = (e) => {
              ;(V || ei.onClick?.(e), _.onClick?.(e))
            }),
            (Y = (e) => {
              ;(V || ei.onKeyDown?.(e), _.onKeyDown?.(e))
            }),
            (U[83] = ei),
            (U[84] = V),
            (U[85] = _),
            (U[86] = H),
            (U[87] = Y))
          : ((H = U[86]), (Y = U[87])),
        U[88] !== t ||
        U[89] !== el ||
        U[90] !== V ||
        U[91] !== y ||
        U[92] !== _ ||
        U[93] !== G ||
        U[94] !== ed ||
        U[95] !== eu ||
        U[96] !== J ||
        U[97] !== ef ||
        U[98] !== eh ||
        U[99] !== H ||
        U[100] !== Y
          ? ((K = (0, r.jsx)("div", {
              ..._,
              "aria-current": t,
              "aria-describedby": ed,
              "aria-label": eu,
              "aria-disabled": V,
              className: G,
              onContextMenu: y,
              ...J,
              role: ef,
              "aria-selected": eh,
              onClick: H,
              onKeyDown: Y,
              children: el,
            })),
            (U[88] = t),
            (U[89] = el),
            (U[90] = V),
            (U[91] = y),
            (U[92] = _),
            (U[93] = G),
            (U[94] = ed),
            (U[95] = eu),
            (U[96] = J),
            (U[97] = ef),
            (U[98] = eh),
            (U[99] = H),
            (U[100] = Y),
            (U[101] = K))
          : (K = U[101]),
        K
      )
    }
  },
  dS6X(e, t, a) {
    var r = a("UP8A"),
      n = a("v5Cs"),
      i = TypeError
    e.exports = function (e) {
      if (r(e)) return e
      throw new i(n(e) + " is not a function")
    }
  },
  aRew(e, t, a) {
    var r = a("dBSE"),
      n = String,
      i = TypeError
    e.exports = function (e) {
      if (r(e)) return e
      throw new i(n(e) + " is not an object")
    }
  },
  M4Rs(e, t, a) {
    var r = a("lbJk"),
      n = r({}.toString),
      i = r("".slice)
    e.exports = function (e) {
      return i(n(e), 8, -1)
    }
  },
  Szsi(e) {
    e.exports = function (e, t) {
      return { enumerable: !(1 & e), configurable: !(2 & e), writable: !(4 & e), value: t }
    }
  },
  FgJi(e, t, a) {
    var r = a("vlAc"),
      n = Object.defineProperty
    e.exports = function (e, t) {
      try {
        n(r, e, { value: t, configurable: !0, writable: !0 })
      } catch (a) {
        r[e] = t
      }
      return t
    }
  },
  ritu(e, t, a) {
    e.exports = !a("MGoG")(function () {
      return (
        7 !==
        Object.defineProperty({}, 1, {
          get: function () {
            return 7
          },
        })[1]
      )
    })
  },
  be5s(e, t, a) {
    var r = a("vlAc"),
      n = a("dBSE"),
      i = r.document,
      s = n(i) && n(i.createElement)
    e.exports = function (e) {
      return s ? i.createElement(e) : {}
    }
  },
  RpEq(e, t, a) {
    var r = a("vlAc").navigator,
      n = r && r.userAgent
    e.exports = n ? String(n) : ""
  },
  cOJA(e, t, a) {
    var r,
      n,
      i = a("vlAc"),
      s = a("RpEq"),
      o = i.process,
      l = i.Deno,
      c = (o && o.versions) || (l && l.version),
      d = c && c.v8
    ;(d && (n = (r = d.split("."))[0] > 0 && r[0] < 4 ? 1 : +(r[0] + r[1])),
      !n && s && (!(r = s.match(/Edge\/(\d+)/)) || r[1] >= 74) && (r = s.match(/Chrome\/(\d+)/)) && (n = +r[1]),
      (e.exports = n))
  },
  MGoG(e) {
    e.exports = function (e) {
      try {
        return !!e()
      } catch (e) {
        return !0
      }
    }
  },
  kRXN(e, t, a) {
    e.exports = !a("MGoG")(function () {
      var e = function () {}.bind()
      return "function" != typeof e || e.hasOwnProperty("prototype")
    })
  },
  z7cn(e, t, a) {
    var r = a("kRXN"),
      n = Function.prototype.call
    e.exports = r
      ? n.bind(n)
      : function () {
          return n.apply(n, arguments)
        }
  },
  lbJk(e, t, a) {
    var r = a("kRXN"),
      n = Function.prototype,
      i = n.call,
      s = r && n.bind.bind(i, i)
    e.exports = r
      ? s
      : function (e) {
          return function () {
            return i.apply(e, arguments)
          }
        }
  },
  lcaZ(e, t, a) {
    var r = a("vlAc"),
      n = a("UP8A")
    e.exports = function (e, t) {
      var a
      return arguments.length < 2 ? (n((a = r[e])) ? a : void 0) : r[e] && r[e][t]
    }
  },
  Dg3G(e, t, a) {
    var r = a("dS6X"),
      n = a("sFRP")
    e.exports = function (e, t) {
      var a = e[t]
      return n(a) ? void 0 : r(a)
    }
  },
  vlAc(e, t, a) {
    var r = function (e) {
      return e && e.Math === Math && e
    }
    e.exports =
      r("object" == typeof globalThis && globalThis) ||
      r("object" == typeof window && window) ||
      r("object" == typeof self && self) ||
      r("object" == typeof a.g && a.g) ||
      r("object" == typeof this && this) ||
      (function () {
        return this
      })() ||
      Function("return this")()
  },
  QKnk(e, t, a) {
    var r = a("lbJk"),
      n = a("fuV1"),
      i = r({}.hasOwnProperty)
    e.exports =
      Object.hasOwn ||
      function (e, t) {
        return i(n(e), t)
      }
  },
  QqHG(e, t, a) {
    var r = a("ritu"),
      n = a("MGoG"),
      i = a("be5s")
    e.exports =
      !r &&
      !n(function () {
        return (
          7 !==
          Object.defineProperty(i("div"), "a", {
            get: function () {
              return 7
            },
          }).a
        )
      })
  },
  EzAB(e, t, a) {
    var r = a("lbJk"),
      n = a("MGoG"),
      i = a("M4Rs"),
      s = Object,
      o = r("".split)
    e.exports = n(function () {
      return !s("z").propertyIsEnumerable(0)
    })
      ? function (e) {
          return "String" === i(e) ? o(e, "") : s(e)
        }
      : s
  },
  UP8A(e) {
    var t = "object" == typeof document && document.all
    e.exports =
      void 0 === t && void 0 !== t
        ? function (e) {
            return "function" == typeof e || e === t
          }
        : function (e) {
            return "function" == typeof e
          }
  },
  sFRP(e) {
    e.exports = function (e) {
      return null == e
    }
  },
  dBSE(e, t, a) {
    var r = a("UP8A")
    e.exports = function (e) {
      return "object" == typeof e ? null !== e : r(e)
    }
  },
  kPrk(e) {
    e.exports = !1
  },
  vJHk(e, t, a) {
    var r = a("lcaZ"),
      n = a("UP8A"),
      i = a("RmRk"),
      s = a("pyD8"),
      o = Object
    e.exports = s
      ? function (e) {
          return "symbol" == typeof e
        }
      : function (e) {
          var t = r("Symbol")
          return n(t) && i(t.prototype, o(e))
        }
  },
  oP4q(e, t, a) {
    var r = a("ritu"),
      n = a("QqHG"),
      i = a("Q5Uw"),
      s = a("aRew"),
      o = a("Quqj"),
      l = TypeError,
      c = Object.defineProperty,
      d = Object.getOwnPropertyDescriptor,
      u = "enumerable",
      f = "configurable",
      h = "writable"
    t.f = r
      ? i
        ? function (e, t, a) {
            if (
              (s(e), (t = o(t)), s(a), "function" == typeof e && "prototype" === t && "value" in a && h in a && !a[h])
            ) {
              var r = d(e, t)
              r &&
                r[h] &&
                ((e[t] = a.value),
                (a = { configurable: f in a ? a[f] : r[f], enumerable: u in a ? a[u] : r[u], writable: !1 }))
            }
            return c(e, t, a)
          }
        : c
      : function (e, t, a) {
          if ((s(e), (t = o(t)), s(a), n))
            try {
              return c(e, t, a)
            } catch (e) {}
          if ("get" in a || "set" in a) throw new l("Accessors not supported")
          return ("value" in a && (e[t] = a.value), e)
        }
  },
  aNGg(e, t, a) {
    var r = a("ritu"),
      n = a("z7cn"),
      i = a("cyXn"),
      s = a("Szsi"),
      o = a("MV5a"),
      l = a("Quqj"),
      c = a("QKnk"),
      d = a("QqHG"),
      u = Object.getOwnPropertyDescriptor
    t.f = r
      ? u
      : function (e, t) {
          if (((e = o(e)), (t = l(t)), d))
            try {
              return u(e, t)
            } catch (e) {}
          if (c(e, t)) return s(!n(i.f, e, t), e[t])
        }
  },
  RmRk(e, t, a) {
    e.exports = a("lbJk")({}.isPrototypeOf)
  },
  cyXn(e, t) {
    var a = {}.propertyIsEnumerable,
      r = Object.getOwnPropertyDescriptor
    t.f =
      r && !a.call({ 1: 2 }, 1)
        ? function (e) {
            var t = r(this, e)
            return !!t && t.enumerable
          }
        : a
  },
  mGId(e, t, a) {
    var r = a("z7cn"),
      n = a("UP8A"),
      i = a("dBSE"),
      s = TypeError
    e.exports = function (e, t) {
      var a, o
      if (
        ("string" === t && n((a = e.toString)) && !i((o = r(a, e)))) ||
        (n((a = e.valueOf)) && !i((o = r(a, e)))) ||
        ("string" !== t && n((a = e.toString)) && !i((o = r(a, e))))
      )
        return o
      throw new s("Can't convert object to primitive value")
    }
  },
  Rim5(e, t, a) {
    var r = a("sFRP"),
      n = TypeError
    e.exports = function (e) {
      if (r(e)) throw new n("Can't call method on " + e)
      return e
    }
  },
  r60i(e, t, a) {
    var r = a("kPrk"),
      n = a("vlAc"),
      i = a("FgJi"),
      s = "__core-js_shared__",
      o = (e.exports = n[s] || i(s, {}))
    ;(o.versions || (o.versions = [])).push({
      version: "3.46.0",
      mode: r ? "pure" : "global",
      copyright: "\xa9 2014-2025 Denis Pushkarev (zloirock.ru), 2025 CoreJS Company (core-js.io)",
      license: "https://github.com/zloirock/core-js/blob/v3.46.0/LICENSE",
      source: "https://github.com/zloirock/core-js",
    })
  },
  AGIv(e, t, a) {
    var r = a("r60i")
    e.exports = function (e, t) {
      return r[e] || (r[e] = t || {})
    }
  },
  mPJy(e, t, a) {
    var r = a("cOJA"),
      n = a("MGoG"),
      i = a("vlAc").String
    e.exports =
      !!Object.getOwnPropertySymbols &&
      !n(function () {
        var e = Symbol("symbol detection")
        return !i(e) || !(Object(e) instanceof Symbol) || (!Symbol.sham && r && r < 41)
      })
  },
  MV5a(e, t, a) {
    var r = a("EzAB"),
      n = a("Rim5")
    e.exports = function (e) {
      return r(n(e))
    }
  },
  fuV1(e, t, a) {
    var r = a("Rim5"),
      n = Object
    e.exports = function (e) {
      return n(r(e))
    }
  },
  NuUD(e, t, a) {
    var r = a("z7cn"),
      n = a("dBSE"),
      i = a("vJHk"),
      s = a("Dg3G"),
      o = a("mGId"),
      l = a("eUVA"),
      c = TypeError,
      d = l("toPrimitive")
    e.exports = function (e, t) {
      if (!n(e) || i(e)) return e
      var a,
        l = s(e, d)
      if (l) {
        if ((void 0 === t && (t = "default"), !n((a = r(l, e, t))) || i(a))) return a
        throw new c("Can't convert object to primitive value")
      }
      return (void 0 === t && (t = "number"), o(e, t))
    }
  },
  Quqj(e, t, a) {
    var r = a("NuUD"),
      n = a("vJHk")
    e.exports = function (e) {
      var t = r(e, "string")
      return n(t) ? t : t + ""
    }
  },
  v5Cs(e) {
    var t = String
    e.exports = function (e) {
      try {
        return t(e)
      } catch (e) {
        return "Object"
      }
    }
  },
  JZZs(e, t, a) {
    var r = a("lbJk"),
      n = 0,
      i = Math.random(),
      s = r((1.1).toString)
    e.exports = function (e) {
      return "Symbol(" + (void 0 === e ? "" : e) + ")_" + s(++n + i, 36)
    }
  },
  pyD8(e, t, a) {
    e.exports = a("mPJy") && !Symbol.sham && "symbol" == typeof Symbol.iterator
  },
  Q5Uw(e, t, a) {
    var r = a("ritu"),
      n = a("MGoG")
    e.exports =
      r &&
      n(function () {
        return 42 !== Object.defineProperty(function () {}, "prototype", { value: 42, writable: !1 }).prototype
      })
  },
  eUVA(e, t, a) {
    var r = a("vlAc"),
      n = a("AGIv"),
      i = a("QKnk"),
      s = a("JZZs"),
      o = a("mPJy"),
      l = a("pyD8"),
      c = r.Symbol,
      d = n("wks"),
      u = l ? c.for || c : (c && c.withoutSetter) || s
    e.exports = function (e) {
      return (i(d, e) || (d[e] = o && i(c, e) ? c[e] : u("Symbol." + e)), d[e])
    }
  },
}
//# sourceMappingURL=31695.ec26c4ad8e.js.map
