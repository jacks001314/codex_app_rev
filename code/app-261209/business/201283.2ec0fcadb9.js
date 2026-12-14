export const __rspack_esm_ids = [201283]
export const __webpack_modules__ = {
  NoEg(e, t, s) {
    s.d(t, { FeedValidationError: () => P, R: () => v, FeedValidationReport: () => b })
    var i = s("alUj"),
      n = s("niyd"),
      r = s("Uokk"),
      l = s("ASxG"),
      a = s("MM0V"),
      o = s("ZtSy"),
      d = s("GlQn"),
      u = s("v2mk"),
      c = s("eShZ")
    let f = l.Ikc({
      field: l.YjP().optional(),
      issue: l.YjP().optional(),
      item_countries: l.YOg(l.YjP()).optional(),
      supported_countries: l.YOg(l.YjP()).optional(),
      kept_countries: l.YOg(l.YjP()).optional(),
      excluded_countries: l.YOg(l.YjP()).optional(),
      actual_currency: l.YjP().nullable().optional(),
      expected_currency: l.YjP().optional(),
      expected_currencies: l.YOg(l.YjP()).optional(),
    })
    function p(e) {
      let t,
        s = (0, n.c)(4),
        { detail: l } = e
      if (s[0] !== l) {
        t = Symbol.for("react.early_return_sentinel")
        e: {
          let e = f.safeParse(l)
          if (!e.success) {
            t = null
            break e
          }
          let n = e.data
          if (null != n.item_countries && null != n.supported_countries) {
            t = (0, i.jsx)("p", {
              className: "text-secondary",
              children: (0, i.jsx)(r.A, {
                id: "merchantSettings.validation.countryComparison",
                defaultMessage: "Product countries: {actual}. Countries allowed for this feed: {expected}",
                values: { actual: n.item_countries.join(", "), expected: n.supported_countries.join(", ") },
              }),
            })
            break e
          }
          let a = n.expected_currencies ?? (null == n.expected_currency ? [] : [n.expected_currency])
          if (null != n.actual_currency && a.length > 0) {
            let e,
              l = { actual: n.actual_currency, expected: a.join(", ") }
            ;(s[2] !== l
              ? ((e = (0, i.jsx)("p", {
                  className: "text-secondary",
                  children: (0, i.jsx)(r.A, {
                    id: "merchantSettings.validation.currencyComparison",
                    defaultMessage: "Product currency: {actual}. Currencies allowed for this feed: {expected}",
                    values: l,
                  }),
                })),
                (s[2] = l),
                (s[3] = e))
              : (e = s[3]),
              (t = e))
            break e
          }
        }
        ;((s[0] = l), (s[1] = t))
      } else t = s[1]
      return t !== Symbol.for("react.early_return_sentinel") ? t : null
    }
    function m(e) {
      let t,
        s,
        l,
        o,
        d,
        u,
        c = (0, n.c)(21),
        { report: f } = e,
        p = f.eligible_sampled_rows ?? 0,
        m = f.filtered_sampled_rows ?? 0,
        g = f.filter_counts?.defaulted_target_country ?? 0
      return (
        c[0] !== f.supported_countries
          ? ((t = f.supported_countries.join(", ")), (c[0] = f.supported_countries), (c[1] = t))
          : (t = c[1]),
        c[2] !== t
          ? ((s = (0, i.jsx)("p", {
              className: "text-secondary",
              children: (0, i.jsx)(r.A, {
                id: "merchantSettings.validation.configuredMarkets",
                defaultMessage: "Countries allowed for this feed: {countries}",
                values: { countries: t },
              }),
            })),
            (c[2] = t),
            (c[3] = s))
          : (s = c[3]),
        c[4] !== g || c[5] !== f.supported_countries[0] || c[6] !== f.supported_countries.length
          ? ((l =
              g > 0 &&
              1 === f.supported_countries.length &&
              (0, i.jsx)("p", {
                className: "text-secondary",
                children: (0, i.jsx)(r.A, {
                  id: "merchantSettings.validation.defaultedTargetCountry",
                  defaultMessage:
                    "Used {country} for {count, plural, one {# sampled product} other {# sampled products}} missing target_countries.",
                  values: { count: g, country: f.supported_countries[0] },
                }),
              })),
            (c[4] = g),
            (c[5] = f.supported_countries[0]),
            (c[6] = f.supported_countries.length),
            (c[7] = l))
          : (l = c[7]),
        c[8] !== f.filter_counts?.unsupported_country || c[9] !== f.legacy_country_parsing
          ? ((o =
              f.legacy_country_parsing &&
              (f.filter_counts?.unsupported_country ?? 0) > 0 &&
              (0, i.jsx)(a.l, {
                variant: "callout",
                layout: "vertical",
                type: "caution",
                content: (0, i.jsx)(r.A, {
                  id: "merchantSettings.validation.legacyCountryAction",
                  defaultMessage:
                    "OpenAI needs to check this feed\u2019s country configuration. If your product countries are correct, contact support before changing your file.",
                }),
              })),
            (c[8] = f.filter_counts?.unsupported_country),
            (c[9] = f.legacy_country_parsing),
            (c[10] = o))
          : (o = c[10]),
        c[11] !== p || c[12] !== m || c[13] !== f.filter_counts?.partial_country_match || c[14] !== f.filter_samples
          ? ((d =
              p > 0 &&
              (m > 0 || (f.filter_counts?.partial_country_match ?? 0) > 0) &&
              (0, i.jsxs)(i.Fragment, {
                children: [
                  m > 0 &&
                    (0, i.jsx)("p", {
                      children: (0, i.jsx)(r.A, {
                        id: "merchantSettings.validation.partialFilterAction",
                        defaultMessage:
                          "Some sampled products are outside this feed\u2019s allowed countries or currencies. Check these examples if the exclusions are unexpected",
                      }),
                    }),
                  (0, i.jsx)("ul", { className: "flex flex-col gap-3", children: f.filter_samples?.map(h) }),
                ],
              })),
            (c[11] = p),
            (c[12] = m),
            (c[13] = f.filter_counts?.partial_country_match),
            (c[14] = f.filter_samples),
            (c[15] = d))
          : (d = c[15]),
        c[16] !== s || c[17] !== l || c[18] !== o || c[19] !== d
          ? ((u = (0, i.jsxs)("section", { className: "flex flex-col gap-3", children: [s, l, o, d] })),
            (c[16] = s),
            (c[17] = l),
            (c[18] = o),
            (c[19] = d),
            (c[20] = u))
          : (u = c[20]),
        u
      )
    }
    function h(e, t) {
      if ("partial_country_match" === e.error_type) {
        let t = f.safeParse(e.details?.[0])
        if (t.success && t.data.kept_countries?.length && t.data.excluded_countries?.length)
          return (0, i.jsx)(
            "li",
            {
              children: (0, i.jsx)(r.A, {
                id: "merchantSettings.validation.partialCountrySample",
                defaultMessage: "Sample {number} can continue in {kept}. It will be excluded from {excluded}.",
                values: {
                  number: e.row_index + 1,
                  kept: t.data.kept_countries.join(", "),
                  excluded: t.data.excluded_countries.join(", "),
                },
              }),
            },
            e.row_index,
          )
      }
      return (0, i.jsxs)(
        "li",
        {
          children: [
            (0, i.jsx)("p", {
              children: (0, i.jsx)(r.A, {
                id: "merchantSettings.validation.filteredSample",
                defaultMessage: "Excluded sample {number}",
                values: { number: e.row_index + 1 },
              }),
            }),
            e.details?.map((t, s) => {
              let n = f.safeParse(t)
              return (0, i.jsxs)(
                "div",
                {
                  children: [
                    (0, i.jsx)(d.s, {
                      field: n.success ? (n.data.field ?? "product") : "product",
                      reason: e.error_type,
                    }),
                    (0, i.jsx)(p, { detail: t }),
                  ],
                },
                s,
              )
            }),
          ],
        },
        `${e.row_index}:${t}`,
      )
    }
    var g = s("iSMw"),
      _ = s("U5No")
    let x = " [Validation diagnostics truncated to fit the report size limit.]",
      y = l.Ikc({
        field: l.YjP().optional(),
        issue: l.YjP().optional(),
        loc: l.KCZ([l.YjP(), l.YOg(l.KCZ([l.YjP(), l.aig()]))]).optional(),
        type: l.YjP().optional(),
      })
    function b(e) {
      let t,
        s,
        l,
        d,
        c,
        f,
        p,
        h,
        g,
        x,
        y,
        b,
        j,
        w,
        A,
        S,
        P,
        k,
        M,
        N = (0, n.c)(47),
        { report: C, businessProfileId: R } = e,
        q = 0 === C.sampled_count,
        I = C.invalid_count > 0
      if (N[0] !== R || N[1] !== C) {
        let e
        ;((s = (0, _.p)(C, R)),
          N[9] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = {
                invalid: "error",
                empty: "caution",
                incomplete: "error",
                ineligible: "error",
                filtered: "caution",
                valid: "success",
              }),
              (N[9] = e))
            : (e = N[9]))
        let i = e
        ;((p = "flex min-w-0 flex-col gap-4 text-sm select-text"),
          (t = a.l),
          (l = "callout"),
          (d = "vertical"),
          (c = i[s]),
          (f = (0, u.E)(s, "valid", "filtered") ? "status" : "alert"),
          (N[0] = R),
          (N[1] = C),
          (N[2] = t),
          (N[3] = s),
          (N[4] = l),
          (N[5] = d),
          (N[6] = c),
          (N[7] = f),
          (N[8] = p))
      } else ((t = N[2]), (s = N[3]), (l = N[4]), (d = N[5]), (c = N[6]), (f = N[7]), (p = N[8]))
      return (
        N[10] !== C.processing?.filter_counts?.partial_country_match || N[11] !== s
          ? ((h =
              "filtered" === s && (C.processing?.filter_counts?.partial_country_match ?? 0) > 0
                ? (0, i.jsx)(r.A, {
                    id: "merchantSettings.validationReport.partialCountryTitle",
                    defaultMessage: "Some target countries will be excluded",
                  })
                : (0, i.jsx)(r.A, {
                    id: "merchantSettings.validationReport.status",
                    defaultMessage:
                      "{state, select, invalid {Validation errors} empty {No products could be checked} incomplete {Validation is incomplete} ineligible {No sampled products can be accepted} filtered {Some products will be excluded} other {No errors found in the sample}}",
                    values: { state: s },
                  })),
            (N[10] = C.processing?.filter_counts?.partial_country_match),
            (N[11] = s),
            (N[12] = h))
          : (h = N[12]),
        N[13] !== C.invalid_count || N[14] !== C.sampled_count
          ? ((g = (0, i.jsx)("p", {
              children: (0, i.jsx)(r.A, {
                id: "merchantSettings.validationReport.checkedRows",
                defaultMessage: "Checked {sampled} sample rows; {invalid} rows have errors",
                values: { sampled: C.sampled_count, invalid: C.invalid_count },
              }),
            })),
            (N[13] = C.invalid_count),
            (N[14] = C.sampled_count),
            (N[15] = g))
          : (g = N[15]),
        N[16] !== q || N[17] !== I
          ? ((x =
              (I || q) &&
              (0, i.jsx)("p", {
                children: (0, i.jsx)(r.A, {
                  id: "merchantSettings.validationReport.nextStep",
                  defaultMessage:
                    "{empty, select, yes {Check that the feed contains product records, then validate again before submitting} other {Resolve the reported issues, then validate again before submitting}}",
                  values: { empty: q ? "yes" : "no" },
                }),
              })),
            (N[16] = q),
            (N[17] = I),
            (N[18] = x))
          : (x = N[18]),
        N[19] !== s
          ? ((y =
              "incomplete" === s &&
              (0, i.jsx)("p", {
                children: (0, i.jsx)(r.A, {
                  id: "merchantSettings.validationReport.incompleteEligibility",
                  defaultMessage:
                    "The required feed checks did not complete. Validate again before submitting. If this continues, contact OpenAI support",
                }),
              })),
            (N[19] = s),
            (N[20] = y))
          : (y = N[20]),
        N[21] !== s
          ? ((b =
              "ineligible" === s &&
              (0, i.jsx)("p", {
                children: (0, i.jsx)(r.A, {
                  id: "merchantSettings.validationReport.noEligibleProducts",
                  defaultMessage:
                    "Check the sample errors and this feed\u2019s country and currency settings, then validate again. If your product values already match, contact OpenAI support",
                }),
              })),
            (N[21] = s),
            (N[22] = b))
          : (b = N[22]),
        N[23] !== b || N[24] !== g || N[25] !== x || N[26] !== y
          ? ((j = (0, i.jsxs)("div", { className: "flex flex-col gap-2", children: [g, x, y, b] })),
            (N[23] = b),
            (N[24] = g),
            (N[25] = x),
            (N[26] = y),
            (N[27] = j))
          : (j = N[27]),
        N[28] !== t || N[29] !== l || N[30] !== j || N[31] !== d || N[32] !== c || N[33] !== f || N[34] !== h
          ? ((w = (0, i.jsx)(t, { variant: l, layout: d, type: c, role: f, title: h, content: j })),
            (N[28] = t),
            (N[29] = l),
            (N[30] = j),
            (N[31] = d),
            (N[32] = c),
            (N[33] = f),
            (N[34] = h),
            (N[35] = w))
          : (w = N[35]),
        N[36] !== C.processing
          ? ((A = null != C.processing && (0, i.jsx)(m, { report: C.processing })), (N[36] = C.processing), (N[37] = A))
          : (A = N[37]),
        N[38] === Symbol.for("react.memo_cache_sentinel")
          ? ((S = (0, i.jsx)("p", {
              className: "text-secondary",
              children: (0, i.jsx)(r.A, {
                id: "merchantSettings.validationReport.sampleScope",
                defaultMessage:
                  "Only a sample was checked. Processing the full feed and downloading images can reveal additional issues.",
              }),
            })),
            (N[38] = S))
          : (S = N[38]),
        N[39] === Symbol.for("react.memo_cache_sentinel")
          ? ((P = (0, i.jsx)(o.G, {
              href: "https://developers.openai.com/commerce/specs/file-upload/products",
              initiator: "open_in_browser_bridge",
              underline: "always",
              children: (0, i.jsx)(r.A, {
                id: "merchantSettings.feedFormats.specifications",
                defaultMessage: "Feed specifications",
              }),
            })),
            (N[39] = P))
          : (P = N[39]),
        N[40] !== C.error_samples
          ? ((k =
              C.error_samples.length > 0 &&
              (0, i.jsxs)("section", {
                className: "flex flex-col gap-3",
                children: [
                  (0, i.jsx)("h3", {
                    className: "font-semibold",
                    children: (0, i.jsx)(r.A, {
                      id: "merchantSettings.validationReport.examples",
                      defaultMessage: "What to fix",
                    }),
                  }),
                  (0, i.jsx)("p", {
                    className: "text-xs text-secondary",
                    children: (0, i.jsx)(r.A, {
                      id: "merchantSettings.validationReport.sampleNumbers",
                      defaultMessage:
                        "Sample numbers are not source line numbers. Examples may not cover every error in the feed.",
                    }),
                  }),
                  (0, i.jsx)(v, { samples: C.error_samples }),
                ],
              })),
            (N[40] = C.error_samples),
            (N[41] = k))
          : (k = N[41]),
        N[42] !== w || N[43] !== A || N[44] !== k || N[45] !== p
          ? ((M = (0, i.jsxs)("section", { className: p, children: [w, A, S, P, k] })),
            (N[42] = w),
            (N[43] = A),
            (N[44] = k),
            (N[45] = p),
            (N[46] = M))
          : (M = N[46]),
        M
      )
    }
    function v(e) {
      let t,
        s,
        r = (0, n.c)(4),
        { samples: l } = e
      return (
        r[0] !== l ? ((t = l.map(j)), (r[0] = l), (r[1] = t)) : (t = r[1]),
        r[2] !== t
          ? ((s = (0, i.jsx)("ul", { className: "flex flex-col gap-3", children: t })), (r[2] = t), (r[3] = s))
          : (s = r[3]),
        s
      )
    }
    function j(e, t) {
      return (0, i.jsxs)(
        "li",
        {
          className: "flex flex-col gap-2 border-b border-subtle py-3",
          children: [
            (0, i.jsx)("p", {
              className: "font-medium break-words",
              children: (0, i.jsx)(r.A, {
                id: "merchantSettings.validationReport.samplePosition",
                defaultMessage: "Sample {number}",
                values: { number: e.row_index + 1 },
              }),
            }),
            !e.details?.some(A) && (0, i.jsx)(S, { message: e.message }),
            e.details?.map(w),
          ],
        },
        `${e.row_index}:${t}`,
      )
    }
    function w(e, t) {
      let s = y.safeParse(e)
      if (!s.success) return null
      let { field: n, loc: r, issue: l, type: a } = s.data,
        o = n ?? (Array.isArray(r) ? r.join(".") : r)
      return o
        ? (0, i.jsxs)(
            "div",
            { children: [(0, i.jsx)(d.s, { field: o, reason: l ?? a ?? null }), (0, i.jsx)(p, { detail: e })] },
            t,
          )
        : null
    }
    function A(e) {
      let t = y.safeParse(e)
      if (!t.success) return !1
      let { field: s, loc: i } = t.data
      return !!(s ?? (Array.isArray(i) ? i.join(".") : i))
    }
    function S(e) {
      let t,
        s,
        l = (0, n.c)(4),
        { message: a } = e
      return (
        l[0] !== a
          ? ((t = a.endsWith(x)
              ? (0, i.jsx)(r.A, {
                  id: "merchantSettings.validationReport.truncatedSample",
                  defaultMessage: "{diagnostic} [Validation diagnostics truncated to fit the report size limit.]",
                  values: { diagnostic: a.slice(0, -x.length) },
                })
              : a),
            (l[0] = a),
            (l[1] = t))
          : (t = l[1]),
        l[2] !== t ? ((s = (0, i.jsx)("p", { children: t })), (l[2] = t), (l[3] = s)) : (s = l[3]),
        s
      )
    }
    function P(e) {
      let t,
        s,
        o,
        d,
        f,
        p,
        m = (0, n.c)(24),
        { error: h, source: _, renderDetail: x } = e,
        y = h instanceof c.FetchError ? h.status : null
      if (m[0] !== h || m[1] !== x || m[2] !== _ || m[3] !== y) {
        let e = (function (e) {
          if (!c.FetchError.hasStatus(e, 400)) return null
          try {
            return l.Ikc({ detail: l.YjP() }).safeParse(JSON.parse(e.message)).data?.detail ?? null
          } catch {
            return null
          }
        })(h)
        if (h instanceof g.Hh) {
          let e
          ;(m[5] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(r.A, {
                id: "merchantSettings.validationReport.invalidDelimited",
                defaultMessage:
                  "The feed has mismatched columns or quotes. Give every record the same number of columns as the header. Quote cells containing delimiters or newlines, and double any quotes inside a quoted cell.",
              })),
              (m[5] = e))
            : (e = m[5]),
            (t = e))
        } else if (h instanceof g.pe) {
          let e
          ;(m[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(r.A, {
                id: "merchantSettings.validationReport.invalidEncoding",
                defaultMessage:
                  "The file is not valid UTF-8 text. Export it with UTF-8 encoding, gzip it, then validate again.",
              })),
              (m[6] = e))
            : (e = m[6]),
            (t = e))
        } else if (h instanceof g.Mz) {
          let e
          ;(m[7] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(r.A, {
                id: "merchantSettings.validationReport.invalidGzip",
                defaultMessage:
                  "This file is not gzip-compressed. Compress the CSV or JSONL file with gzip, then select it and validate again. Renaming a file to .gz does not compress it.",
              })),
              (m[7] = e))
            : (e = m[7]),
            (t = e))
        } else if (h instanceof g.tx) {
          let e
          ;(m[8] !== h.lineNumber
            ? ((e = (0, i.jsx)(r.A, {
                id: "merchantSettings.validationInvalidJsonlRecord",
                defaultMessage: "Invalid JSONL record on line {line}. Use one JSON object per line.",
                values: { line: h.lineNumber },
              })),
              (m[8] = h.lineNumber),
              (m[9] = e))
            : (e = m[9]),
            (t = e))
        } else if (null != e && ("hosted_url" !== _ || "Invalid Business Profile feed request." !== e)) t = x?.(e) ?? e
        else if (null == y && "file" === _) {
          let e
          ;(m[10] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(r.A, {
                id: "merchantSettings.validationReport.fileUnavailable",
                defaultMessage:
                  "The file could not be read or validated. Check that it decompresses and contains product records, then retry.",
              })),
              (m[10] = e))
            : (e = m[10]),
            (t = e))
        } else if ("file" === _ && (0, u.E)(y, 413, 502, 504)) {
          let e
          ;(m[11] !== y
            ? ((e = (0, i.jsx)(r.A, {
                id: "merchantSettings.validationReport.fileRequestAction",
                defaultMessage:
                  "{status, select, 413 {The validation sample exceeds the request size limit. Check record sizes against the feed specifications, then try again.} 504 {Validation timed out. Retry; if it keeps failing, contact OpenAI support with your feed ID.} other {The validation service could not complete the request. Retry; if it keeps failing, contact OpenAI support with your feed ID.}}",
                values: { status: y },
              })),
              (m[11] = y),
              (m[12] = e))
            : (e = m[12]),
            (t = e))
        } else {
          let e,
            s = y ?? "unknown"
          ;(m[13] !== s
            ? ((e = (0, i.jsx)(r.A, {
                id: "merchantSettings.validationReport.requestAction",
                defaultMessage:
                  "{status, select, 400 {Check the source format and request settings, then retry validation} 401 {Sign in again, then retry validation} 403 {This account does not have access to validate this merchant feed. Ask a workspace administrator to check your access.} 413 {This feed exceeds the hosted validation size limit. Download the feed and validate it using Manual upload.} 429 {Too many validation requests. Wait a moment, then try again.} 502 {The hosted feed could not be fetched or validated. Check that the URL and HTTP headers allow access, then retry.} 504 {Validation timed out. Retry, or download the feed and validate it using Manual upload.} other {A preview can load before validation finishes, so it doesn\u2019t confirm that the feed passed. Fix any row errors shown and retry. If validation still fails, contact OpenAI Support with the time, time zone and any feed or request ID shown.}}",
                values: { status: s },
              })),
              (m[13] = s),
              (m[14] = e))
            : (e = m[14]),
            (t = e))
        }
        ;((m[0] = h), (m[1] = x), (m[2] = _), (m[3] = y), (m[4] = t))
      } else t = m[4]
      let b = h instanceof g.Mz || h instanceof g.tx || 400 === y ? "error" : "caution"
      return (
        m[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, i.jsx)(r.A, {
              id: "merchantSettings.validationReport.incomplete",
              defaultMessage: "Validation could not complete",
            })),
            (m[15] = s))
          : (s = m[15]),
        m[16] !== t ? ((o = (0, i.jsx)("p", { children: t })), (m[16] = t), (m[17] = o)) : (o = m[17]),
        m[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, i.jsx)("p", {
              children: (0, i.jsx)(r.A, {
                id: "merchantSettings.validationReport.retryBeforeSubmit",
                defaultMessage: "Validate again before submitting; no passing result is available",
              }),
            })),
            (m[18] = d))
          : (d = m[18]),
        m[19] !== o
          ? ((f = (0, i.jsxs)("div", { className: "flex flex-col gap-2 select-text", children: [o, d] })),
            (m[19] = o),
            (m[20] = f))
          : (f = m[20]),
        m[21] !== b || m[22] !== f
          ? ((p = (0, i.jsx)(a.l, {
              variant: "callout",
              type: b,
              layout: "vertical",
              role: "alert",
              title: s,
              content: f,
            })),
            (m[21] = b),
            (m[22] = f),
            (m[23] = p))
          : (p = m[23]),
        p
      )
    }
  },
  iSMw(e, t, s) {
    var i = s("ASxG")
    let n = i.g1P(i.YjP(), i.L5J())
    class r extends Error {
      lineNumber
      constructor(e) {
        ;(super("Invalid JSONL record"), (this.lineNumber = e))
      }
    }
    class l extends Error {
      constructor() {
        super("The CSV has mismatched columns or quotes")
      }
    }
    class a extends Error {
      constructor() {
        super("The file is not valid UTF-8 text")
      }
    }
    class o extends Error {
      constructor() {
        super("The file does not have a gzip header.")
      }
    }
    function d(e, t) {
      try {
        return n.parse(JSON.parse(e))
      } catch {
        throw new r(t)
      }
    }
    function u(e) {
      let t = [],
        s = new Set()
      return (
        e.forEach((e, i) => {
          let n = e.trim() || `column_${i}`,
            r = n,
            l = 1
          for (; s.has(r);) ((r = `${n}_${l}`), (l += 1))
          ;(s.add(r), t.push(r))
        }),
        t
      )
    }
    function c(e, t, s, i, n) {
      if (i <= t) return void e.push(s)
      let r = Math.floor(n() * i)
      r < t && (e[r] = s)
    }
    async function f(e) {
      if ("function" == typeof e.arrayBuffer) return new Uint8Array(await e.arrayBuffer())
      if ("u" > typeof FileReader)
        return new Promise((t, s) => {
          let i = new FileReader()
          ;((i.onerror = () => {
            s(Error("Unable to read the selected file."))
          }),
            (i.onload = () => {
              let { result: e } = i
              e instanceof ArrayBuffer
                ? t(new Uint8Array(e))
                : "string" == typeof e
                  ? t(new TextEncoder().encode(e))
                  : s(Error("Unable to read the selected file."))
            }),
            i.readAsArrayBuffer(e))
        })
      if ("function" == typeof e.text) {
        let t = await e.text()
        return new TextEncoder().encode(t)
      }
      throw Error("Unable to read the selected file in this browser.")
    }
    s.d(
      t,
      {},
      {
        Hh: l,
        Mz: o,
        gN: async function (e, t = 100, p = Math.random, m) {
          let h, g
          m?.throwIfAborted()
          let _ = await f(e.slice(0, 2))
          if ((m?.throwIfAborted(), !(_.length >= 2 && 31 === _[0] && 139 === _[1]))) throw new o()
          let x = (g = e.name.toLowerCase()).endsWith(".jsonl.gz")
              ? "jsonl"
              : /\.(tsv|txt)\.gz$/.test(g)
                ? "tsv"
                : "csv",
            y = "tsv" === x ? "	" : ","
          try {
            m?.throwIfAborted()
            let s = e
              .stream()
              .pipeThrough(new DecompressionStream("gzip"), { signal: m })
              .pipeThrough(new TextDecoderStream("utf-8", { fatal: !0 }), { signal: m })
            h =
              "jsonl" === x
                ? await (async function (e, t, s) {
                    let i = e.getReader(),
                      n = [],
                      r = "",
                      l = 0,
                      a = 0
                    try {
                      for (; l < 1e3;) {
                        let { value: e, done: o } = await i.read()
                        if (o) break
                        let u = (r += e).split(/\r?\n/)
                        for (let e of ((r = u.pop() ?? ""), u)) {
                          if (((a += 1), !e.trim())) continue
                          let i = d(e, a)
                          if (((l += 1), c(n, t, i, l, s), l >= 1e3)) break
                        }
                      }
                      if (r.trim() && l < 1e3) {
                        let e = d(r, a + 1)
                        ;((l += 1), c(n, t, e, l, s))
                      }
                    } finally {
                      await i.cancel()
                    }
                    if (0 === n.length) throw Error("Unable to parse any JSONL records from the selected file.")
                    return n
                  })(s, t, p)
                : await (async function (e, t, s, i) {
                    let n = e.getReader(),
                      r = [],
                      a = 0,
                      o = 0,
                      d = null,
                      f = [],
                      p = "",
                      m = !1,
                      h = !1,
                      g = !1,
                      _ = !1,
                      x = () => {
                        let e = [...f, p]
                        if (((f = []), (p = ""), e.every((e) => "" === e))) return
                        if (!d) {
                          d = u(e)
                          return
                        }
                        if (e.length !== d.length) throw new l()
                        let i = {}
                        ;(d.forEach((t, s) => {
                          i[t] = e[s] ?? ""
                        }),
                          (a += 1),
                          (o += 1),
                          c(r, t, i, a, s))
                      },
                      y = (e) => {
                        for (let t = 0; t < e.length; t += 1) {
                          let s = e[t]
                          if (h) {
                            if (((h = !1), '"' === s)) {
                              p += '"'
                              continue
                            }
                            ;((m = !1), (g = !0))
                          }
                          if (g) {
                            if (s !== i && (" " === s || "	" === s)) continue
                            if (s !== i && "\r" !== s && "\n" !== s) throw new l()
                            g = !1
                          }
                          if (!_ || ((_ = !1), "\n" !== s)) {
                            if (m) {
                              if ('"' === s) {
                                h = !0
                                continue
                              }
                              p += s
                              continue
                            }
                            if ('"' === s) {
                              if ("" !== p.trim()) throw new l()
                              ;((p = ""), (m = !0))
                              continue
                            }
                            if (s === i) {
                              ;(f.push(p), (p = ""))
                              continue
                            }
                            if ("\n" === s || "\r" === s) {
                              if (
                                ("\r" === s && "\n" === e[t + 1]
                                  ? (t += 1)
                                  : "\r" === s && t === e.length - 1 && (_ = !0),
                                x(),
                                o >= 1e3)
                              )
                                return
                              continue
                            }
                            p += s
                          }
                        }
                      }
                    try {
                      for (;;) {
                        let { value: e, done: t } = await n.read()
                        if (t || (y(e), o >= 1e3)) break
                      }
                      if (o < 1e3 && m && !h) throw new l()
                    } finally {
                      await n.cancel()
                    }
                    if ((o < 1e3 && (p || f.length > 0) && x(), !d || 0 === r.length))
                      throw Error("Unable to parse any CSV records from the selected file.")
                    return r
                  })(s, t, p, y)
          } catch (c) {
            if (c instanceof r || c instanceof l) throw c
            m?.throwIfAborted()
            let o = await (async function (e) {
              let [t, { ungzip: i }] = await Promise.all([f(e), s.e(463014).then(() => s("TUql"))])
              var n = i(t)
              try {
                return new TextDecoder("utf-8", { fatal: !0 }).decode(n)
              } catch {
                throw new a()
              }
            })(e)
            ;(m?.throwIfAborted(),
              (h = (function (e, t, s) {
                if (e.length <= t) return e.slice()
                let i = e.slice(0, t)
                for (let n = t; n < e.length; n += 1) {
                  let r = Math.floor(s() * (n + 1))
                  r < t && (i[r] = e[n])
                }
                return i
              })(
                "jsonl" === x
                  ? (function (e) {
                      let t = []
                      for (let [s, i] of e.split(/\r?\n/).entries())
                        if (i.trim() && (t.push(d(i, s + 1)), t.length >= 1e3)) break
                      if (0 === t.length) throw Error("Unable to parse any JSONL records from the selected file.")
                      return t
                    })(o)
                  : await (async function (e, t) {
                      let r,
                        { parse: a } = await s.e(749940).then(() => s("otI6"))
                      try {
                        r = a(e, { delimiter: t, columns: u, skip_empty_lines: !0, bom: !0, trim: !0, to: 1e3 })
                      } catch {
                        throw new l()
                      }
                      if (!Array.isArray(r) || 0 === r.length)
                        throw Error("Unable to parse any CSV records from the selected file.")
                      return i.YOg(n).parse(r)
                    })(o, y),
                t,
                p,
              )))
          }
          return { sampleRows: h, fileFormatHint: x }
        },
        pe: a,
        tx: r,
      },
    )
  },
  U5No(e, t, s) {
    function i(e, t) {
      return e.invalid_count > 0
        ? "invalid"
        : 0 === e.sampled_count
          ? "empty"
          : null == e.processing || (null != t && e.processing.business_profile_id !== t)
            ? "incomplete"
            : (e.processing.eligible_sampled_rows ?? 0) === 0
              ? "ineligible"
              : (e.processing.filtered_sampled_rows ?? 0) > 0 ||
                  (e.processing.filter_counts?.partial_country_match ?? 0) > 0
                ? "filtered"
                : "valid"
    }
    s.d(
      t,
      {},
      {
        i: function (e, t) {
          let s = i(e, t)
          return "valid" === s || "filtered" === s
        },
        p: i,
      },
    )
  },
  oIjr(e, t, s) {
    s.d(t, { b: () => eX, BusinessProfileVerificationEntry: () => e1, z: () => e3 })
    var i = s("alUj"),
      n = s("niyd"),
      r = s("V6y6"),
      l = s("Qj3r"),
      a = s("wBBm"),
      o = s("fo2r"),
      d = s("AApV"),
      u = s("ho10"),
      c = s("Uokk"),
      f = s("H5Qk"),
      p = s("To5n"),
      m = s("ASxG"),
      h = s("h6fL"),
      g = s("Kwur"),
      _ = s("fUne"),
      x = s("mUDD"),
      y = s("RNul"),
      b = s("XcNx"),
      v = s("eShZ"),
      j = s("C1dV"),
      w = s("ty20"),
      A = s("zCGz"),
      S = s("x5X9"),
      P = s("C7pe"),
      k = s("Cr32"),
      M = s("Fo5J"),
      N = s("FXwt"),
      C = s("l4He"),
      R = s("EnWC"),
      q = s("qHOU"),
      I = s("VFbM"),
      E = s("Ha7K"),
      U = s("K5Tp"),
      T = s("Qsgo"),
      F = s("kjzf"),
      D = s("FrrB"),
      V = s("uKVr"),
      O = s("T70E"),
      L = s("HqVX"),
      z = s("MnTr"),
      B = s("dIwc"),
      K = s("v2mk"),
      G = s("v1r0"),
      $ = s("nBtg"),
      Q = s("C64k"),
      W = s("on57"),
      H = s("VsZQ"),
      Y = s("MOLT"),
      Z = s("ygO2"),
      J = s("OWtl"),
      X = s("OMIV"),
      ee = s("iC84"),
      et = s("yLSF"),
      es = s("jiu1"),
      ei = s("ZmGv"),
      en = s("jBnF"),
      er = s("bWvL"),
      el = s("zvk9"),
      ea = s("rxm1")
    function eo(e) {
      let t,
        s,
        r,
        l,
        a,
        u,
        f,
        p,
        m,
        g,
        _,
        x,
        y,
        b,
        v = (0, n.c)(46),
        { manager: w, readOnly: A } = e,
        S = void 0 !== A && A,
        { accountId: P } = (0, h.As)(),
        [k] = (0, d.useState)(en.T_)
      v[0] !== w || v[1] !== S ? ((t = S || !(0, j.yL)(w)), (v[0] = w), (v[1] = S), (v[2] = t)) : (t = v[2])
      let M = t,
        N = (0, o._U)(!M && X.JW, ee.Lj)
      v[3] !== w.profile
        ? ((s = (0, ea.a)(w.profile)),
          (r = (0, K.E)(s, "local_business", "ecommerce")),
          (v[3] = w.profile),
          (v[4] = s),
          (v[5] = r))
        : ((s = v[4]), (r = v[5]))
      let C = r,
        R = w.fields
      if (
        v[6] !== C ||
        v[7] !== w.fields ||
        v[8] !== w.profile ||
        v[9] !== s ||
        v[10] !== e ||
        v[11] !== M ||
        v[12] !== N
      ) {
        g = Symbol.for("react.early_return_sentinel")
        e: {
          let t,
            n,
            r = R.filter(em)
          if (((a = C ? r.filter(ec) : r), e.loading)) {
            let e = a.map(ed)
            g = (0, i.jsx)(B.Qw, {
              profileType: s,
              galleryEditor: C,
              uploadsEnabled: N,
              media: e,
              galleryLimit: 50,
              readOnly: M,
            })
            break e
          }
          if ((({ drafts: l, onDraftChange: f, onUploadingChange: p } = e), M || !C)) {
            g = (0, i.jsx)(ef, { profileId: w.profile.business_profile_id, fields: a, showEditingNotice: !M })
            break e
          }
          ;(([u] = a),
            v[20] !== l
              ? ((t = (e) => "photos" !== e.field_key && ((0, $.bD)(e) || null != l[e.field_key])),
                (v[20] = l),
                (v[21] = t))
              : (t = v[21]))
          let o = r.filter(t)
          ;(v[22] !== l || v[23] !== w.profile || v[24] !== f
            ? ((n = (e) =>
                (0, i.jsx)(
                  et.k,
                  {
                    profileId: w.profile.business_profile_id,
                    field: e,
                    label:
                      "logo" === e.field_key
                        ? (0, i.jsx)(c.A, { id: "businessProfiles.photos.logo", defaultMessage: "Business logo" })
                        : (0, i.jsx)(c.A, {
                            id: "businessProfiles.photos.cover",
                            defaultMessage: "Cover photo (optional)",
                          }),
                    draft: l[e.field_key],
                    onDraftChange: (t) => f(e.field_key, t),
                    children: null,
                  },
                  e.field_key,
                )),
              (v[22] = l),
              (v[23] = w.profile),
              (v[24] = f),
              (v[25] = n))
            : (n = v[25]),
            (m = o.map(n)))
        }
        ;((v[6] = C),
          (v[7] = w.fields),
          (v[8] = w.profile),
          (v[9] = s),
          (v[10] = e),
          (v[11] = M),
          (v[12] = N),
          (v[13] = l),
          (v[14] = a),
          (v[15] = u),
          (v[16] = f),
          (v[17] = p),
          (v[18] = m),
          (v[19] = g))
      } else ((l = v[13]), (a = v[14]), (u = v[15]), (f = v[16]), (p = v[17]), (m = v[18]), (g = v[19]))
      if (g !== Symbol.for("react.early_return_sentinel")) return g
      v[26] !== a || v[27] !== w.profile || v[28] !== N
        ? ((_ = N ? null : (0, i.jsx)(ef, { profileId: w.profile.business_profile_id, fields: a })),
          (v[26] = a),
          (v[27] = w.profile),
          (v[28] = N),
          (v[29] = _))
        : (_ = v[29])
      let q = !N
      return (
        v[30] !== P ||
        v[31] !== l ||
        v[32] !== u ||
        v[33] !== w.profile ||
        v[34] !== f ||
        v[35] !== p ||
        v[36] !== k ||
        v[37] !== N
          ? ((x =
              null != u
                ? (0, i.jsx)(
                    eh,
                    {
                      profileId: w.profile.business_profile_id,
                      field: { ...u, can_edit: N && u.can_edit },
                      draft: l.photos,
                      onDraftChange: f,
                      onUploadingChange: p,
                      serializeRequest: k,
                    },
                    `${P}:${w.profile.business_profile_id}`,
                  )
                : null),
            (v[30] = P),
            (v[31] = l),
            (v[32] = u),
            (v[33] = w.profile),
            (v[34] = f),
            (v[35] = p),
            (v[36] = k),
            (v[37] = N),
            (v[38] = x))
          : (x = v[38]),
        v[39] !== q || v[40] !== x
          ? ((y = (0, i.jsx)("div", { hidden: q, children: x })), (v[39] = q), (v[40] = x), (v[41] = y))
          : (y = v[41]),
        v[42] !== m || v[43] !== _ || v[44] !== y
          ? ((b = (0, i.jsxs)(i.Fragment, { children: [m, _, y] })), (v[42] = m), (v[43] = _), (v[44] = y), (v[45] = b))
          : (b = v[45]),
        b
      )
    }
    function ed(e) {
      let t = (0, $.So)(e.editor_value, e.field_key) ?? []
      return { key: e.field_key, count: t.length, visible: t.filter(eu).length }
    }
    function eu(e) {
      return "" !== e.url
    }
    function ec(e) {
      return "photos" === e.field_key
    }
    function ef(e) {
      let t,
        s,
        r,
        l,
        a,
        o = (0, n.c)(17),
        { profileId: d, fields: u, showEditingNotice: f } = e,
        p = void 0 === f || f,
        m = (0, H.A)()
      if (o[0] !== u || o[1] !== d) {
        let e
        ;(o[3] !== d
          ? ((e = (e) =>
              ((0, $.So)(e.editor_value, e.field_key) ?? [])
                .filter(ep)
                .map((t) =>
                  (0, i.jsx)(
                    ei.i,
                    {
                      className: (0, W.A)(
                        "h-full w-80 shrink-0 snap-start",
                        "logo" === e.field_key ? "object-contain" : "object-cover",
                      ),
                      profileId: d,
                      photo: t,
                    },
                    `${e.field_key}:${t.id}`,
                  ),
                )),
            (o[3] = d),
            (o[4] = e))
          : (e = o[4]),
          (t = u.flatMap(e)),
          (o[0] = u),
          (o[1] = d),
          (o[2] = t))
      } else t = o[2]
      let h = t
      return (
        o[5] !== m || o[6] !== h
          ? ((s =
              h.length > 0
                ? (0, i.jsx)("div", {
                    className: "flex h-80 snap-x snap-mandatory gap-1 overflow-x-auto",
                    role: "region",
                    tabIndex: 0,
                    "aria-label": m.formatMessage({
                      id: "businessProfiles.preview.photos",
                      defaultMessage: "Business photos",
                    }),
                    children: h,
                  })
                : null),
            (o[5] = m),
            (o[6] = h),
            (o[7] = s))
          : (s = o[7]),
        o[8] !== h.length || o[9] !== p
          ? ((r =
              p || 0 !== h.length
                ? null
                : (0, i.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, i.jsx)(c.A, {
                      id: "businessProfiles.adminView.noPhotos",
                      defaultMessage: "No photos available",
                    }),
                  })),
            (o[8] = h.length),
            (o[9] = p),
            (o[10] = r))
          : (r = o[10]),
        o[11] !== p
          ? ((l = p
              ? (0, i.jsx)("p", {
                  className: "text-sm text-secondary",
                  children: (0, i.jsx)(c.A, {
                    id: "businessProfiles.editor.photosComingSoon",
                    defaultMessage: "Photo editing is coming soon",
                  }),
                })
              : null),
            (o[11] = p),
            (o[12] = l))
          : (l = o[12]),
        o[13] !== s || o[14] !== r || o[15] !== l
          ? ((a = (0, i.jsxs)("div", { className: "flex flex-col gap-3", children: [s, r, l] })),
            (o[13] = s),
            (o[14] = r),
            (o[15] = l),
            (o[16] = a))
          : (a = o[16]),
        a
      )
    }
    function ep(e) {
      return "" !== e.url
    }
    function em(e) {
      return "photos" === e.section && (0, K.E)(e.field_key, "photos", "logo", "cover")
    }
    function eh(e) {
      let t,
        s,
        r,
        l,
        a,
        u,
        f,
        p,
        m,
        g,
        _,
        x,
        y,
        b,
        v,
        j,
        w = (0, n.c)(71),
        { profileId: A, field: S, draft: P, onDraftChange: k, onUploadingChange: M, serializeRequest: N } = e,
        C = (0, o.gh)(J.u),
        R = (0, H.A)(),
        { accountId: q } = (0, h.As)()
      w[0] !== q || w[1] !== A || w[2] !== N
        ? ((t = () =>
            (0, el.t)(async (e) => {
              null != q && (await N(() => (0, en.a5)(q, A, e)))
            })),
          (w[0] = q),
          (w[1] = A),
          (w[2] = N),
          (w[3] = t))
        : (t = w[3])
      let [I] = (0, d.useState)(t),
        E = (0, d.useRef)(!0),
        U = (0, d.useRef)(null),
        T = (0, d.useRef)(null),
        [F, D] = (0, d.useState)(null),
        [V, O] = (0, d.useState)(!1),
        [L, z] = (0, d.useState)(0),
        [B, G] = (0, d.useState)(null),
        [Q, W] = (0, d.useState)(null),
        X = (0, $.A_)(S, P),
        ee = (0, $.So)(X.value, "photos"),
        ei = P?.operation === "upsert" ? (0, $.xr)(ee, S.editor_value) : ee
      w[4] !== S.discovered_value
        ? ((s = (0, $.So)(S.discovered_value, "photos")), (w[4] = S.discovered_value), (w[5] = s))
        : (s = w[5])
      let ea = s,
        eo = (0, $.So)(S.editor_value, "photos")?.length === 0,
        ed = null == ee || null == ea,
        eu = ed && S.can_clear && null != ea,
        ec = !S.can_edit || null == q || V || ed,
        ef = ee?.length ?? 0,
        ep = ef >= 50,
        em = ec || ep
      w[6] !== R
        ? ((r = R.formatMessage({ id: "businessProfiles.photos.title", defaultMessage: "Photos" })),
          (w[6] = R),
          (w[7] = r))
        : (r = w[7])
      let eh = r
      w[8] !== M || w[9] !== I
        ? ((l = () => {
            let e = U.current
            ;((U.current = null),
              e?.abort(),
              I.discard(),
              null != T.current && URL.revokeObjectURL(T.current),
              (T.current = null),
              null != e && M(!1))
          }),
          (w[8] = M),
          (w[9] = I),
          (w[10] = l))
        : (l = w[10])
      let ew = (0, d.useEffectEvent)(l)
      ;(w[11] !== ew
        ? ((a = () => (
            (E.current = !0),
            () => {
              ;((E.current = !1), ew())
            }
          )),
          (w[11] = ew),
          (w[12] = a))
        : (a = w[12]),
        w[13] === Symbol.for("react.memo_cache_sentinel") ? ((u = []), (w[13] = u)) : (u = w[13]),
        (0, d.useEffect)(a, u),
        w[14] !== S.can_edit
          ? ((f = () => {
              S.can_edit || U.current?.abort()
            }),
            (p = [S.can_edit]),
            (w[14] = S.can_edit),
            (w[15] = f),
            (w[16] = p))
          : ((f = w[15]), (p = w[16])),
        (0, d.useEffect)(f, p))
      let eA = function (e, t, s) {
          if (
            (I.retain(new Set([...e.map(ej), ...(s?.items.flatMap(ev) ?? [])])),
            D(s ?? null),
            W(null),
            0 === e.length && eo)
          )
            return void k("photos", void 0)
          let i = { expected_revision: t ?? X.expectedRevision, idempotency_key: crypto.randomUUID(), confirmed: !0 },
            n =
              S.can_clear &&
              e.length === ea?.length &&
              e.every((e, t) => "discovered" === e.source && e.id === ea[t].id)
          k(
            "photos",
            0 === e.length || n
              ? { ...i, operation: "clear", value: null }
              : { ...i, operation: "upsert", value: JSON.stringify(e) },
          )
        },
        eS = function (e) {
          U.current === e &&
            ((U.current = null),
            O(!1),
            M(!1),
            null != T.current && URL.revokeObjectURL(T.current),
            (T.current = null),
            G(null))
        },
        eP = function (e) {
          for (let { attempt: t, photo: s } of e.items)
            (null != s &&
              ee?.some((e) => {
                let { id: t } = e
                return t === s.id
              })) ||
              I.discard(t)
        },
        ek = async function (e) {
          if (null == q || !S.can_edit || ed || null != U.current) return
          null != F && F !== e && eP(F)
          let t = new AbortController()
          ;((U.current = t), D(e), O(!0), M(!0), W(null))
          let s = null,
            i = function () {
              U.current !== t || t.signal.aborted || z((0, er.mP)(e))
            }
          if (
            (i(),
            await (0, er.sb)(e, {
              signal: t.signal,
              cleanup: I,
              onProgress: i,
              upload: (s, i) =>
                (0, en.DN)({
                  scope: C,
                  accountId: q,
                  transport: (0, en.WT)(q, A),
                  upload: s,
                  signal: t.signal,
                  isCurrent: () => U.current === t,
                  serializeRequest: N,
                  onPrepared: (t) => {
                    if (1 !== e.items.length) return
                    null != T.current && URL.revokeObjectURL(T.current)
                    let s = URL.createObjectURL(t)
                    ;((T.current = s), G(s))
                  },
                  onProgress: i,
                }),
              onFailure: (e) => {
                t.signal.aborted ||
                  U.current !== t ||
                  (e instanceof Y.jF
                    ? null == s && ((0, Y.rV)(C, e), (s = "conversion"))
                    : e instanceof en.jf
                      ? null == s && (s = "name" === e.kind ? "filename" : "invalid")
                      : (s = "upload"))
              },
            }),
            t.signal.aborted || U.current !== t)
          )
            return void eS(t)
          let n = e.items.flatMap(eb),
            r = new Set(n.map(ey))
          ;(n.length > 0 &&
            eA(
              [
                ...e.photos.filter((e) => {
                  let { id: t } = e
                  return !r.has(t)
                }),
                ...n,
              ],
              e.expectedRevision,
              null == s ? void 0 : e,
            ),
            W(s),
            eS(t))
        },
        eM = function () {
          null != F && eP(F)
          let e = U.current
          ;(null != e && (e.abort(), eS(e)), W(null), D(null))
        },
        eN = function (e) {
          if (!ec && 0 !== e.length && null != ee) {
            if (ee.length + e.length > 50) return void W("limit")
            ek({ ...(0, er.qL)(ee, e), expectedRevision: X.expectedRevision })
          }
        },
        eC = et.k,
        eR = (e) => {
          ;(eM(), (null == e || "clear" === e.operation) && I.discard(), k("photos", e))
        }
      w[17] !== k || w[18] !== I
        ? ((m = (e, t) => {
            let s = (0, $.So)(e.value ?? null, "photos") ?? [],
              i = I.submission(new Set(s.map(ex)), t)
            "rejected" === t && i && E.current && (k("photos", void 0), W("save"))
          }),
          (w[17] = k),
          (w[18] = I),
          (w[19] = m))
        : (m = w[19])
      let eq = !V && (X.clearing || (!ed && ef >= 3 && ef <= 50)),
        eI =
          ec || X.clearing || !(ef < 3)
            ? null
            : (0, i.jsx)(c.A, {
                id: "businessProfiles.photos.minimumGuidance",
                defaultMessage: "Add at least {minimum, number} photos before saving",
                values: { minimum: 3 },
              }),
        eE = ep
          ? (0, i.jsx)("p", {
              className: "text-sm text-secondary select-none",
              role: "status",
              children: (0, i.jsx)(c.A, {
                id: "businessProfiles.photos.galleryLimit",
                defaultMessage:
                  "{hasOwnerPhoto, select, true {You can include up to {maximum, number} photos. Remove one of your uploaded photos to make room for another} other {You can include up to {maximum, number} photos}}",
                values: { maximum: 50, hasOwnerPhoto: String(ee?.some(e_) ?? !1) },
              }),
            })
          : null
      w[20] !== eu || w[21] !== ed
        ? ((g = ed
            ? (0, i.jsx)("p", {
                role: "alert",
                className: "text-sm text-secondary",
                children: eu
                  ? (0, i.jsx)(c.A, {
                      id: "businessProfiles.photos.unreadableOwnerMedia",
                      defaultMessage:
                        "These photos couldn\u2019t be read. Choose Restore Defaults to remove the unreadable owner changes before adding photos",
                    })
                  : (0, i.jsx)(c.A, {
                      id: "businessProfiles.photos.unreadableMedia",
                      defaultMessage:
                        "These photos couldn\u2019t be read. Reload the page to try again; discovered photos must be readable before you can add or remove photos",
                    }),
              })
            : null),
          (w[20] = eu),
          (w[21] = ed),
          (w[22] = g))
        : (g = w[22])
      let eU = !0 === S.can_clear || eo
      w[23] !== eA || w[24] !== ee
        ? ((_ = (e) => {
            let t = new Map(ee?.map(eg))
            return (eA(e.map((e) => t.get(e.id) ?? e)), !0)
          }),
          (w[23] = eA),
          (w[24] = ee),
          (w[25] = _))
        : (_ = w[25])
      let eT = V ? F?.items : void 0
      return (
        w[26] !== ec ||
        w[27] !== ei ||
        w[28] !== eh ||
        w[29] !== B ||
        w[30] !== A ||
        w[31] !== eN ||
        w[32] !== eU ||
        w[33] !== _ ||
        w[34] !== eT ||
        w[35] !== em
          ? ((x = (0, i.jsx)(es.w, {
              surface: "editor",
              profileId: A,
              photos: ei,
              label: eh,
              disabled: ec,
              uploadDisabled: em,
              canClear: eU,
              onFiles: eN,
              onChange: _,
              uploadingItems: eT,
              preview: B,
            })),
            (w[26] = ec),
            (w[27] = ei),
            (w[28] = eh),
            (w[29] = B),
            (w[30] = A),
            (w[31] = eN),
            (w[32] = eU),
            (w[33] = _),
            (w[34] = eT),
            (w[35] = em),
            (w[36] = x))
          : (x = w[36]),
        w[37] !== eu || w[38] !== eM || w[39] !== S.can_edit || w[40] !== S.revision || w[41] !== k || w[42] !== I
          ? ((y = eu
              ? (0, i.jsx)(Z.$, {
                  type: "button",
                  color: "ghost",
                  size: "formAction",
                  disabled: !S.can_edit,
                  onClick: () => {
                    ;(eM(),
                      I.discard(),
                      k("photos", {
                        expected_revision: S.revision,
                        idempotency_key: crypto.randomUUID(),
                        confirmed: !0,
                        operation: "clear",
                        value: null,
                      }))
                  },
                  children: (0, i.jsx)(c.A, {
                    id: "businessProfiles.field.restore",
                    defaultMessage: "Restore Defaults",
                  }),
                })
              : null),
            (w[37] = eu),
            (w[38] = eM),
            (w[39] = S.can_edit),
            (w[40] = S.revision),
            (w[41] = k),
            (w[42] = I),
            (w[43] = y))
          : (y = w[43]),
        w[44] !== eM || w[45] !== L || w[46] !== F || w[47] !== V
          ? ((b = V
              ? (0, i.jsxs)("div", {
                  className: "flex items-center justify-between gap-3",
                  children: [
                    (0, i.jsx)("p", {
                      className: "text-sm text-secondary",
                      role: "status",
                      children: (0, i.jsx)(c.A, {
                        id: "businessProfiles.photos.batchProgress",
                        defaultMessage: "Uploading {count, plural, one {photo} other {photos}}\u2026 {progress}%",
                        values: { count: F?.items.length ?? 1, progress: Math.round(L) },
                      }),
                    }),
                    (0, i.jsx)(Z.$, {
                      type: "button",
                      color: "secondary",
                      size: "formAction",
                      onClick: eM,
                      children: (0, i.jsx)(c.A, {
                        id: "businessProfiles.photos.cancelUpload",
                        defaultMessage: "Cancel upload",
                      }),
                    }),
                  ],
                })
              : null),
            (w[44] = eM),
            (w[45] = L),
            (w[46] = F),
            (w[47] = V),
            (w[48] = b))
          : (b = w[48]),
        w[49] !== ec || w[50] !== Q || w[51] !== ef || w[52] !== ek || w[53] !== F
          ? ((v =
              null != Q
                ? (0, i.jsxs)("div", {
                    className: "flex flex-col items-start gap-3",
                    children: [
                      (0, i.jsxs)("p", {
                        className: "text-sm text-danger",
                        role: "alert",
                        children: [
                          "limit" === Q
                            ? (0, i.jsx)(c.A, {
                                id: "businessProfiles.photos.selectionLimit",
                                defaultMessage:
                                  "Choose no more than {remaining, plural, one {# additional photo} other {# additional photos}}",
                                values: { remaining: 50 - ef },
                              })
                            : null,
                          (0, K.E)(Q, "invalid", "filename", "conversion") ? (0, i.jsx)(es.d, { kind: Q }) : null,
                          "save" === Q
                            ? (0, i.jsx)(c.A, {
                                id: "businessProfiles.photos.saveRejected",
                                defaultMessage:
                                  "This photo change couldn\u2019t be saved. Upload the photos again to retry",
                              })
                            : null,
                          "upload" === Q
                            ? (0, i.jsx)(c.A, {
                                id: "businessProfiles.photos.batchUploadFailed",
                                defaultMessage:
                                  "{count, plural, one {Couldn\u2019t upload this photo} other {Some photos couldn\u2019t be uploaded}}. Try again",
                                values: { count: F?.items.length ?? 1 },
                              })
                            : null,
                        ],
                      }),
                      null != F && "upload" === Q
                        ? (0, i.jsx)(Z.$, {
                            type: "button",
                            color: "secondary",
                            size: "formAction",
                            disabled: ec,
                            onClick: () => void ek(F),
                            children: (0, i.jsx)(c.A, {
                              id: "businessProfiles.photos.retryUpload",
                              defaultMessage: "Try again",
                            }),
                          })
                        : null,
                    ],
                  })
                : null),
            (w[49] = ec),
            (w[50] = Q),
            (w[51] = ef),
            (w[52] = ek),
            (w[53] = F),
            (w[54] = v))
          : (v = w[54]),
        w[55] !== eC ||
        w[56] !== P ||
        w[57] !== S ||
        w[58] !== eh ||
        w[59] !== A ||
        w[60] !== eR ||
        w[61] !== m ||
        w[62] !== eq ||
        w[63] !== eI ||
        w[64] !== eE ||
        w[65] !== g ||
        w[66] !== x ||
        w[67] !== y ||
        w[68] !== b ||
        w[69] !== v
          ? ((j = (0, i.jsxs)(eC, {
              profileId: A,
              field: S,
              label: eh,
              draft: P,
              onDraftChange: eR,
              onSubmissionState: m,
              valid: eq,
              disabledSaveTooltip: eI,
              children: [eE, g, x, y, b, v],
            })),
            (w[55] = eC),
            (w[56] = P),
            (w[57] = S),
            (w[58] = eh),
            (w[59] = A),
            (w[60] = eR),
            (w[61] = m),
            (w[62] = eq),
            (w[63] = eI),
            (w[64] = eE),
            (w[65] = g),
            (w[66] = x),
            (w[67] = y),
            (w[68] = b),
            (w[69] = v),
            (w[70] = j))
          : (j = w[70]),
        j
      )
    }
    function eg(e) {
      return [e.id, e]
    }
    function e_(e) {
      return "owner" === e.source
    }
    function ex(e) {
      return e.id
    }
    function ey(e) {
      let { id: t } = e
      return t
    }
    function eb(e) {
      let { photo: t } = e
      return null == t ? [] : [t]
    }
    function ev(e) {
      let { attempt: t } = e
      return null == t.reservation ? [] : [t.reservation.upload_id]
    }
    function ej(e) {
      return e.id
    }
    var ew = s("hCJq")
    function eA(e) {
      let t,
        s,
        r,
        l = (0, n.c)(12),
        { manager: a, section: o, readOnly: d } = e,
        u = void 0 !== d && d
      if (l[0] !== a.fields || l[1] !== o) {
        let e
        l[4] !== o ? ((e = (e) => e.section === o), (l[4] = o), (l[5] = e)) : (e = l[5])
        let i = a.fields.find(e),
          n = i?.editor_value
        if ("hours" === o && null != n) {
          let e = (0, $.Cd)(n)
          t =
            null == e || new Set(e.days.map(eS)).size !== e.days.length
              ? null
              : Q.p.map((t) => {
                  let s = e.days.find((e) => e.day === t)
                  return s && !s.closed ? s.intervals.length : 0
                })
        }
        ;(null != n && ("delivery" === o ? (s = (0, $.oR)(n, G.GN)) : "returns" === o && (s = (0, $.oR)(n, G.VD))),
          (l[0] = a.fields),
          (l[1] = o),
          (l[2] = t),
          (l[3] = s))
      } else ((t = l[2]), (s = l[3]))
      return (
        l[6] !== t || l[7] !== a || l[8] !== s || l[9] !== u || l[10] !== o
          ? ((r = (0, i.jsx)(z.C, {
              className: "min-w-0",
              children:
                "photos" === o
                  ? (0, i.jsx)(eo, { loading: !0, manager: a, readOnly: u })
                  : (0, i.jsx)(B.Ln, {
                      section: o,
                      policy: s,
                      policyChoices: (0, K.E)(o, "returns", "delivery") ? ew.I[o] : void 0,
                      returnWindowPresets: G.Iw,
                      hourIntervals: t,
                      readOnly: u,
                      inlineContact: u,
                    }),
            })),
            (l[6] = t),
            (l[7] = a),
            (l[8] = s),
            (l[9] = u),
            (l[10] = o),
            (l[11] = r))
          : (r = l[11]),
        r
      )
    }
    function eS(e) {
      let { day: t } = e
      return t
    }
    var eP = s("cwoy"),
      ek = s("Bnmq")
    function eM(e) {
      let t,
        s,
        r,
        l,
        a,
        u,
        f,
        p,
        m,
        g,
        _,
        x = (0, n.c)(38),
        { grouped: y, showActions: b, profileId: v, section: j, children: A } = e,
        S = void 0 === b || b,
        { accountId: P } = (0, h.As)()
      x[0] !== P || x[1] !== v || x[2] !== j
        ? ((t = { accountId: P, profileId: v, section: j }), (x[0] = P), (x[1] = v), (x[2] = j), (x[3] = t))
        : (t = x[3])
      let k = (0, o.uO)(ek.aC, t)
      ;(x[4] !== y ? ((s = () => y), (r = [y]), (x[4] = y), (x[5] = s), (x[6] = r)) : ((s = x[5]), (r = x[6])),
        (0, d.useImperativeHandle)(k.mount, s, r))
      let M = (0, o.Ul)(k.states$),
        N = (0, o.Ul)(k.submission$),
        C = null != N,
        R = (0, o.Ul)(k.partiallySaved$)
      x[7] !== M ? ((l = Object.values(M).filter(eE)), (x[7] = M), (x[8] = l)) : (l = x[8])
      let q = l
      x[9] !== q ? ((a = q.filter(eI)), (x[9] = q), (x[10] = a)) : (a = x[10])
      let I = a
      x[11] !== q || x[12] !== C ? ((u = C || q.some(eq)), (x[11] = q), (x[12] = C), (x[13] = u)) : (u = x[13])
      let E = u
      if ("retry" === N || (!C && I.some(eR))) {
        let e
        ;(x[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(c.A, { id: "businessProfiles.about.button.retry", defaultMessage: "Retry save" })),
            (x[14] = e))
          : (e = x[14]),
          (f = e))
      } else {
        let e
        ;(x[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(c.A, { id: "businessProfiles.about.button.save", defaultMessage: "Save" })), (x[15] = e))
          : (e = x[15]),
          (f = e))
      }
      return (
        x[16] !== A || x[17] !== y || x[18] !== C
          ? ((p = y ? (0, i.jsx)("fieldset", { className: "min-w-0", disabled: C, children: A }) : A),
            (x[16] = A),
            (x[17] = y),
            (x[18] = C),
            (x[19] = p))
          : (p = x[19]),
        x[20] !== E || x[21] !== I || x[22] !== y || x[23] !== R
          ? ((m =
              y && R && I.length > 0 && !E
                ? (0, i.jsx)("p", {
                    role: "status",
                    className: "text-sm text-secondary select-none",
                    children: (0, i.jsx)(c.A, {
                      id: "businessProfiles.about.partialSave",
                      defaultMessage:
                        "Some changes were saved. Your remaining changes are still here. Try saving again.",
                    }),
                  })
                : null),
            (x[20] = E),
            (x[21] = I),
            (x[22] = y),
            (x[23] = R),
            (x[24] = m))
          : (m = x[24]),
        x[25] !== E ||
        x[26] !== I ||
        x[27] !== q ||
        x[28] !== k ||
        x[29] !== y ||
        x[30] !== C ||
        x[31] !== f ||
        x[32] !== S
          ? ((g =
              y && S
                ? (0, i.jsxs)("div", {
                    className: "flex flex-col items-stretch gap-3 select-none sm:flex-row sm:items-center sm:gap-2",
                    children: [
                      (0, i.jsx)(w.d, {
                        size: "formAction",
                        color: "outlineGhost",
                        type: "button",
                        disabled: 0 === I.length || E || q.some(eC),
                        onClick: k.discardLocal,
                        children: (0, i.jsx)(c.A, {
                          id: "businessProfiles.about.button.discard",
                          defaultMessage: "Discard changes",
                        }),
                      }),
                      (0, i.jsx)(w.d, {
                        size: "formAction",
                        color: "primary",
                        type: "button",
                        disabled: 0 === I.length || E || I.some(eN),
                        loading: C,
                        onClick: () => void k.submit(),
                        children: f,
                      }),
                    ],
                  })
                : null),
            (x[25] = E),
            (x[26] = I),
            (x[27] = q),
            (x[28] = k),
            (x[29] = y),
            (x[30] = C),
            (x[31] = f),
            (x[32] = S),
            (x[33] = g))
          : (g = x[33]),
        x[34] !== g || x[35] !== p || x[36] !== m
          ? ((_ = (0, i.jsxs)(i.Fragment, { children: [p, m, g] })), (x[34] = g), (x[35] = p), (x[36] = m), (x[37] = _))
          : (_ = x[37]),
        _
      )
    }
    function eN(e) {
      return !e.canSave
    }
    function eC(e) {
      return e.unconfirmed
    }
    function eR(e) {
      return e.retry
    }
    function eq(e) {
      return e.busy
    }
    function eI(e) {
      return e.dirty
    }
    function eE(e) {
      return null != e
    }
    var eU = s("GYJ9"),
      eT = s("oFFd"),
      eF = s("cvkI"),
      eD = s("EsVX"),
      eV = s("vjY3"),
      eO = s("Gnfq")
    function eL(e) {
      let t,
        s,
        a,
        o,
        u,
        c,
        f,
        p = (0, n.c)(21),
        { manager: m, section: g, loading: _ } = e,
        x = (0, r.jE)(),
        { accountId: y } = (0, h.As)()
      p[0] !== y || p[1] !== m.profile.business_profile_id
        ? ((t = {
            queryKey: ["business-profiles", y, m.profile.business_profile_id, "manager"],
            queryFn: F.hT,
            staleTime: 1 / 0,
            gcTime: 0,
          }),
          (p[0] = y),
          (p[1] = m.profile.business_profile_id),
          (p[2] = t))
        : (t = p[2])
      let { data: b } = (0, l.I)(t),
        v = b ?? m
      p[3] !== y || p[4] !== v.profile.business_profile_id
        ? ((s = ["business-profiles", y, v.profile.business_profile_id, "verification-drafts"]),
          (p[3] = y),
          (p[4] = v.profile.business_profile_id),
          (p[5] = s))
        : (s = p[5])
      let j = s
      p[6] !== j
        ? ((a = { queryKey: j, queryFn: F.hT, staleTime: 1 / 0, gcTime: 0 }), (p[6] = j), (p[7] = a))
        : (a = p[7])
      let { data: w } = (0, l.I)(a),
        A = eH(v, w)
      p[8] === Symbol.for("react.memo_cache_sentinel") ? ((o = {}), (p[8] = o)) : (o = p[8])
      let [S, P] = (0, d.useState)(o),
        k = { ...S }
      for (let e of A.fields) {
        let t = e.current_revision?.flow_id,
          s =
            Object.values(w ?? {}).find((t) => t.fieldKey === e.field_key && "conflict" === t.localSubmission) ??
            (null == t ? void 0 : w?.[t])
        null == s ||
          ("conflict" !== s.localSubmission &&
            (e.current_revision?.id === e.approved_revision?.id ||
              (0, $.bD)(e) ||
              (!s.retry && null == e.latest_failure))) ||
          (Object.hasOwn(k, e.field_key) && null != k[e.field_key]) ||
          (k[e.field_key] = s.request)
      }
      let [M, N] = (0, d.useState)(!1),
        C =
          M ||
          A.fields.some((e) => {
            let t = Object.hasOwn(k, e.field_key) ? k[e.field_key] : void 0
            return (0, $.CI)(e, t)
          })
      p[9] !== v || p[10] !== x || p[11] !== j
        ? ((u = function (e, t) {
            ;(P((s) => ({ ...s, [e]: t })),
              x.setQueryData(j, (t) =>
                Object.fromEntries(
                  Object.entries(t ?? {}).filter((t) => {
                    let [s, i] = t
                    return (
                      i.fieldKey !== e ||
                      ("conflict" !== i.localSubmission &&
                        v.fields.some((t) => t.field_key === e && (0, $.bD)(t) && t.current_revision?.flow_id === s))
                    )
                  }),
                ),
              ))
          }),
          (p[9] = v),
          (p[10] = x),
          (p[11] = j),
          (p[12] = u))
        : (u = p[12])
      let R = u,
        [q, I] = (0, d.useState)(0),
        E = A.fields.map((e) => {
          let t = Object.hasOwn(k, e.field_key) ? k[e.field_key] : void 0
          if (null == t) return e
          let s = "clear" === t.operation ? e.discovered_value : (t.value ?? null)
          if ("upsert" === t.operation && "photos" === e.field_key) {
            let t = (0, $.So)(s, "photos"),
              i = (0, $.xr)(t, e.editor_value)
            i !== t && (s = JSON.stringify(i))
          }
          if (
            "upsert" === t.operation &&
            ("phone" === e.field_key || "email" === e.field_key || "website" === e.field_key)
          ) {
            let i = L.i0[e.field_key].safeParse(t.value)
            s = i.success ? i.data : null
          }
          return { ...e, preview_value: s }
        })
      p[13] !== A || p[14] !== E ? ((c = { ...A, fields: E }), (p[13] = A), (p[14] = E), (p[15] = c)) : (c = p[15])
      let U = c,
        T = null != k.name,
        D =
          void 0 !== _ && _
            ? (0, i.jsx)(eA, { manager: A, section: g })
            : (0, i.jsxs)(i.Fragment, {
                children: [
                  (0, i.jsx)(eT.L, {
                    dirty: C,
                    onDiscard: () => {
                      for (let [e, t] of Object.entries(k)) null != t && R(e, void 0)
                      ;(N(!1), I(ez))
                    },
                  }),
                  (0, i.jsx)(
                    eM,
                    {
                      grouped: "about" === g,
                      profileId: A.profile.business_profile_id,
                      section: g,
                      children: (0, i.jsx)(e$, {
                        manager: A,
                        section: g,
                        drafts: k,
                        onDraftChange: R,
                        onUploadingChange: N,
                        photoUploadGeneration: q,
                      }),
                    },
                    g,
                  ),
                ],
              })
      return (
        p[16] !== U || p[17] !== g || p[18] !== D || p[19] !== T
          ? ((f = (0, i.jsx)(eP.v, { manager: U, section: g, previewName: T, children: D })),
            (p[16] = U),
            (p[17] = g),
            (p[18] = D),
            (p[19] = T),
            (p[20] = f))
          : (f = p[20]),
        f
      )
    }
    function ez(e) {
      return e + 1
    }
    function eB(e) {
      let t,
        s = (0, n.c)(16),
        { manager: r, section: l, loading: a } = e,
        { accountId: d } = (0, h.As)(),
        u = (0, o.Ul)(j.wE)
      if (u?.mode === "admin_view") {
        let e, t, n, a
        s[0] !== r ? ((e = eH(r)), (s[0] = r), (s[1] = e)) : (e = s[1])
        let o = e
        return (
          s[2] === Symbol.for("react.memo_cache_sentinel") ? ((t = {}), (s[2] = t)) : (t = s[2]),
          s[3] !== o || s[4] !== l
            ? ((n = (0, i.jsx)(e$, {
                manager: o,
                section: l,
                readOnly: !0,
                drafts: t,
                onDraftChange: eG,
                onUploadingChange: eK,
              })),
              (s[3] = o),
              (s[4] = l),
              (s[5] = n))
            : (n = s[5]),
          s[6] !== o || s[7] !== l || s[8] !== n
            ? ((a = (0, i.jsx)(eP.v, { manager: o, section: l, children: n })),
              (s[6] = o),
              (s[7] = l),
              (s[8] = n),
              (s[9] = a))
            : (a = s[9]),
          a
        )
      }
      if (!(0, j.yL)(r)) {
        let e
        return (
          s[10] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, i.jsx)(eV.CV, {})), (s[10] = e)) : (e = s[10]),
          e
        )
      }
      let c = `${d}:${r.profile.business_profile_id}`
      return (
        s[11] !== a || s[12] !== r || s[13] !== l || s[14] !== c
          ? ((t = (0, i.jsx)(eL, { manager: r, section: l, loading: a }, c)),
            (s[11] = a),
            (s[12] = r),
            (s[13] = l),
            (s[14] = c),
            (s[15] = t))
          : (t = s[15]),
        t
      )
    }
    function eK() {}
    function eG() {}
    function e$(e) {
      let t,
        s,
        r,
        l,
        a = (0, n.c)(50),
        {
          manager: o,
          section: d,
          drafts: u,
          onDraftChange: f,
          onUploadingChange: p,
          photoUploadGeneration: m,
          readOnly: h,
        } = e,
        g = void 0 === m ? 0 : m,
        _ = void 0 !== h && h
      a[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, i.jsx)(D.A, {
            title: (0, i.jsx)(c.A, {
              id: "businessProfiles.editor.photosComingSoon",
              defaultMessage: "Photo editing is coming soon",
            }),
          })),
          (a[0] = t))
        : (t = a[0])
      let x = t
      if ("about" === d) {
        let e
        ;(a[1] !== u || a[2] !== o || a[3] !== f
          ? ((e = (0, i.jsx)(V.c, { manager: o, drafts: u, onDraftChange: f })),
            (a[1] = u),
            (a[2] = o),
            (a[3] = f),
            (a[4] = e))
          : (e = a[4]),
          (x = e))
      }
      a[5] !== o.fields ? ((s = o.fields.find(eW)), (a[5] = o.fields), (a[6] = s)) : (s = a[6])
      let y = s
      if ("contact" === d) {
        let e
        ;(a[7] !== u || a[8] !== o || a[9] !== f || a[10] !== _
          ? ((e = (0, i.jsx)(O.Z, { readOnly: _, manager: o, drafts: u, onDraftChange: f })),
            (a[7] = u),
            (a[8] = o),
            (a[9] = f),
            (a[10] = _),
            (a[11] = e))
          : (e = a[11]),
          (x = e))
      }
      if ("location" === d && null != y) {
        let e, t
        ;(a[12] !== f ? ((e = (e) => f("address", e)), (a[12] = f), (a[13] = e)) : (e = a[13]),
          a[14] !== y || a[15] !== u.address || a[16] !== o.profile.business_profile_id || a[17] !== e
            ? ((t = (0, i.jsx)(eF.g, {
                profileId: o.profile.business_profile_id,
                field: y,
                draft: u.address,
                onDraftChange: e,
              })),
              (a[14] = y),
              (a[15] = u.address),
              (a[16] = o.profile.business_profile_id),
              (a[17] = e),
              (a[18] = t))
            : (t = a[18]),
          (x = t))
      }
      if ("photos" === d) {
        let e
        ;(a[19] !== u || a[20] !== o || a[21] !== f || a[22] !== p || a[23] !== g || a[24] !== _
          ? ((e = (0, i.jsx)(eo, { readOnly: _, manager: o, drafts: u, onDraftChange: f, onUploadingChange: p }, g)),
            (a[19] = u),
            (a[20] = o),
            (a[21] = f),
            (a[22] = p),
            (a[23] = g),
            (a[24] = _),
            (a[25] = e))
          : (e = a[25]),
          (x = e))
      }
      a[26] !== o.fields ? ((r = o.fields.find(eQ)), (a[26] = o.fields), (a[27] = r)) : (r = a[27])
      let b = r
      if ("hours" === d && null != b) {
        let e, t
        ;(a[28] !== f ? ((e = (e) => f("hours", e)), (a[28] = f), (a[29] = e)) : (e = a[29]),
          a[30] !== u.hours ||
          a[31] !== b ||
          a[32] !== o.profile.business_profile_id ||
          a[33] !== o.timezone ||
          a[34] !== e
            ? ((t = (0, i.jsx)(eU.O, {
                profileId: o.profile.business_profile_id,
                field: b,
                timezone: o.timezone,
                draft: u.hours,
                onDraftChange: e,
              })),
              (a[30] = u.hours),
              (a[31] = b),
              (a[32] = o.profile.business_profile_id),
              (a[33] = o.timezone),
              (a[34] = e),
              (a[35] = t))
            : (t = a[35]),
          (x = t))
      }
      if (a[36] !== o.fields || a[37] !== d) {
        let e
        ;(a[39] !== d
          ? ((e = (e) =>
              ("delivery" === d && "delivery_policy" === e.field_key) ||
              ("returns" === d && "returns_policy" === e.field_key)),
            (a[39] = d),
            (a[40] = e))
          : (e = a[40]),
          (l = o.fields.find(e)),
          (a[36] = o.fields),
          (a[37] = d),
          (a[38] = l))
      } else l = a[38]
      let v = l
      if (null != v && (0, eO.Ys)(o, d)) {
        let e,
          t,
          s = u[v.field_key]
        ;(a[41] !== f || a[42] !== v.field_key
          ? ((e = (e) => f(v.field_key, e)), (a[41] = f), (a[42] = v.field_key), (a[43] = e))
          : (e = a[43]),
          a[44] !== o.policy_currency ||
          a[45] !== o.profile.business_profile_id ||
          a[46] !== v ||
          a[47] !== s ||
          a[48] !== e
            ? ((t = (0, i.jsx)(eD.B, {
                profileId: o.profile.business_profile_id,
                field: v,
                currency: o.policy_currency,
                draft: s,
                onDraftChange: e,
              })),
              (a[44] = o.policy_currency),
              (a[45] = o.profile.business_profile_id),
              (a[46] = v),
              (a[47] = s),
              (a[48] = e),
              (a[49] = t))
            : (t = a[49]),
          (x = t))
      }
      return x
    }
    function eQ(e) {
      return "hours" === e.field_key
    }
    function eW(e) {
      return "address" === e.field_key
    }
    function eH(e, t) {
      return {
        ...e,
        fields: e.fields.map((s) =>
          (0, j.yL)(e) && "name" === s.field_key
            ? (0, $.bD)(s)
              ? { ...s, editor_value: (0, $.An)(s) }
              : s
            : (0, j.yL)(e) && ["phone", "email", "website"].includes(s.field_key)
              ? s
              : (0, $.bD)(s) ||
                  (void 0 === s.pending_revision_id &&
                    null != s.current_revision &&
                    t?.[s.current_revision.flow_id] != null &&
                    s.current_revision.id !== s.approved_revision?.id &&
                    null == s.latest_failure)
                ? { ...s, editor_value: (0, $.An)(s), preview_value: (0, $.An)(s) }
                : s,
        ),
      }
    }
    var eY = s("py8O"),
      eZ = s("wv9C")
    let eJ = m.OZ5({ protocol: /^https$/ }).refine((e) => {
      let t = new URL(e)
      return (
        "https://withpersona.com" === t.origin &&
        "/verify" === t.pathname &&
        "" === t.username &&
        "" === t.password &&
        1 === t.searchParams.getAll("inquiry-id").length &&
        !!t.searchParams.get("inquiry-id")?.trim() &&
        1 === t.searchParams.getAll("session-token").length &&
        !!t.searchParams.get("session-token")?.trim()
      )
    })
    function eX(e) {
      let t,
        s,
        r,
        l,
        a = (0, n.c)(19)
      a[0] !== e
        ? (({ manager: t, section: r, ...s } = e), (a[0] = e), (a[1] = t), (a[2] = s), (a[3] = r))
        : ((t = a[1]), (s = a[2]), (r = a[3]))
      let d = (0, o.Ul)(j.wE)
      if (d?.mode === "admin_view") {
        let e
        if (null != s.pendingSection) {
          let e, n
          return (
            a[4] !== t || a[5] !== s.pendingSection
              ? ((e = (0, i.jsx)(eA, { manager: t, section: s.pendingSection, readOnly: !0 })),
                (a[4] = t),
                (a[5] = s.pendingSection),
                (a[6] = e))
              : (e = a[6]),
            a[7] !== t || a[8] !== s.pendingSection || a[9] !== e
              ? ((n = (0, i.jsx)(eP.v, { manager: t, section: s.pendingSection, children: e })),
                (a[7] = t),
                (a[8] = s.pendingSection),
                (a[9] = e),
                (a[10] = n))
              : (n = a[10]),
            n
          )
        }
        return (
          a[11] !== t || a[12] !== r
            ? ((e = (0, i.jsx)(eB, { manager: t, section: r }, r)), (a[11] = t), (a[12] = r), (a[13] = e))
            : (e = a[13]),
          e
        )
      }
      if (!(0, j.yL)(t)) {
        let e
        return (
          a[14] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, i.jsx)(eV.CV, {})), (a[14] = e)) : (e = a[14]),
          e
        )
      }
      return (
        a[15] !== t || a[16] !== s || a[17] !== r
          ? ((l = (0, i.jsx)(e0, { manager: t, section: r, ...s })), (a[15] = t), (a[16] = s), (a[17] = r), (a[18] = l))
          : (l = a[18]),
        l
      )
    }
    function e0(e) {
      var t, s
      let r,
        l,
        a,
        o,
        d,
        u = (0, n.c)(23),
        { manager: c, section: f, pendingSection: m, loadingSection: h, loadingContent: g } = e,
        _ = void 0 !== h && h,
        x = (0, p.Zp)(),
        y = m ?? f,
        b = m ?? f
      u[0] !== c || u[1] !== y || u[2] !== b
        ? ((r = (0, i.jsx)(eB, { manager: c, section: b, loading: !0 }, y)),
          (u[0] = c),
          (u[1] = y),
          (u[2] = b),
          (u[3] = r))
        : (r = u[3])
      let v = r
      u[4] !== c.profile.business_profile_id || u[5] !== x
        ? ((l = () => void x((0, eO.Ds)(c.profile.business_profile_id))),
          (u[4] = c.profile.business_profile_id),
          (u[5] = x),
          (u[6] = l))
        : (l = u[6])
      let j = m ?? f,
        w = m ?? f
      return (
        u[7] !== _ || u[8] !== c || u[9] !== m || u[10] !== f
          ? ((a =
              null != m ||
              (_ &&
                ((t = c),
                !(
                  "photos" !== (s = f) &&
                  {
                    about: ek.Aj,
                    contact: ["phone", "email", "website"],
                    location: ["address"],
                    hours: ["hours"],
                    delivery: ["delivery_policy"],
                    returns: ["returns_policy"],
                  }[s].every((e) => {
                    let s = t.fields.find((t) => t.field_key === e)
                    return (
                      null != s &&
                      s.current_revision?.id === s.approved_revision?.id &&
                      null == s.pending_revision_id &&
                      null == s.latest_failure
                    )
                  })
                )))),
            (u[7] = _),
            (u[8] = c),
            (u[9] = m),
            (u[10] = f),
            (u[11] = a))
          : (a = u[11]),
        u[12] !== c || u[13] !== j || u[14] !== w || u[15] !== a
          ? ((o = (0, i.jsx)(eB, { manager: c, section: w, loading: a }, j)),
            (u[12] = c),
            (u[13] = j),
            (u[14] = w),
            (u[15] = a),
            (u[16] = o))
          : (o = u[16]),
        u[17] !== g || u[18] !== v || u[19] !== c || u[20] !== l || u[21] !== o
          ? ((d = (0, i.jsx)(e1, {
              manager: c,
              showSavedCase: !0,
              loadingContent: g,
              loadingFallback: v,
              onExit: l,
              children: o,
            })),
            (u[17] = g),
            (u[18] = v),
            (u[19] = c),
            (u[20] = l),
            (u[21] = o),
            (u[22] = d))
          : (d = u[22]),
        d
      )
    }
    function e1(e) {
      let t,
        s,
        r = (0, n.c)(19),
        {
          manager: l,
          children: a,
          onExit: o,
          verificationContext: d,
          loadingContent: u,
          loadingFallback: f,
          showSavedCase: p,
          retryChallengeId: m,
          purpose: g,
          feedSetupSession: _,
          agentApi: x,
          publishAgentName: b,
        } = e,
        v = void 0 !== p && p,
        j = void 0 === g ? "edit" : g,
        { accountId: w } = (0, h.As)()
      r[0] !== u || r[1] !== f || r[2] !== o || r[3] !== b
        ? ((t =
            null == b
              ? (f ?? u ?? (0, i.jsx)(y.y, {}))
              : (0, i.jsx)(e9, {
                  publishPrompt: !0,
                  onExit: o,
                  title: (0, i.jsx)(c.A, { ...te.title }),
                  dismissLabel: tt,
                  actions: null,
                  children: (0, i.jsxs)("div", {
                    className: "flex items-center gap-2",
                    role: "status",
                    children: [(0, i.jsx)(y.y, {}), (0, i.jsx)(c.A, { ...te.checking })],
                  }),
                })),
          (r[0] = u),
          (r[1] = f),
          (r[2] = o),
          (r[3] = b),
          (r[4] = t))
        : (t = r[4])
      let A = t
      return (
        r[5] !== w ||
        r[6] !== x ||
        r[7] !== a ||
        r[8] !== _ ||
        r[9] !== u ||
        r[10] !== l ||
        r[11] !== o ||
        r[12] !== A ||
        r[13] !== b ||
        r[14] !== j ||
        r[15] !== m ||
        r[16] !== v ||
        r[17] !== d
          ? ((s =
              null == w
                ? (0, i.jsx)(i.Fragment, { children: A })
                : (0, i.jsx)(
                    e2,
                    {
                      accountId: w,
                      manager: l,
                      loadingContent: u,
                      loadingFallback: A,
                      onExit: o,
                      verificationContext: d,
                      showSavedCase: v,
                      retryChallengeId: m,
                      purpose: j,
                      feedSetupSession: _,
                      agentApi: x,
                      publishAgentName: b,
                      children: a,
                    },
                    `${w}:${l.profile.business_profile_id}:${j}`,
                  )),
            (r[5] = w),
            (r[6] = x),
            (r[7] = a),
            (r[8] = _),
            (r[9] = u),
            (r[10] = l),
            (r[11] = o),
            (r[12] = A),
            (r[13] = b),
            (r[14] = j),
            (r[15] = m),
            (r[16] = v),
            (r[17] = d),
            (r[18] = s))
          : (s = r[18]),
        s
      )
    }
    function e2(e) {
      let t,
        s,
        o,
        u,
        f,
        p,
        m,
        h,
        _,
        x,
        y,
        b,
        j,
        k,
        M,
        N,
        C,
        R,
        q,
        I,
        E,
        U,
        T,
        F,
        D,
        V,
        O = (0, n.c)(140),
        {
          accountId: L,
          manager: z,
          children: B,
          onExit: K,
          verificationContext: G,
          loadingContent: $,
          loadingFallback: Q,
          showSavedCase: W,
          retryChallengeId: H,
          purpose: Y,
          feedSetupSession: Z,
          agentApi: J,
          publishAgentName: X,
        } = e,
        ee = (0, r.jE)(),
        et = z.profile.business_profile_id,
        es =
          "add-products" === Y ||
          "agent-builder" === Y ||
          "connect-ad-accounts" === Y ||
          !0 === z.capabilities.requires_business_verification,
        ei = "agent-builder" === Y && J?.usesDevelopmentVerification ? J : null
      O[0] !== L || O[1] !== Z || O[2] !== et || O[3] !== ee || O[4] !== ei
        ? ((t = Z ?? (null == ei ? (0, eZ.o)(ee, L, et) : void 0)),
          (O[0] = L),
          (O[1] = Z),
          (O[2] = et),
          (O[3] = ee),
          (O[4] = ei),
          (O[5] = t))
        : (t = O[5])
      let en = t,
        er = null == en || "connect-ad-accounts" === Y || ("add-products" === Y && null == Z)
      O[6] !== L || O[7] !== et || O[8] !== Y || O[9] !== en
        ? ((s = (0, P.d)(L, et, en, Y)), (O[6] = L), (O[7] = et), (O[8] = Y), (O[9] = en), (O[10] = s))
        : (s = O[10])
      let el = s,
        ea = ei?.verificationQueryKey ?? el.queryKey,
        eo = (0, d.useRef)(0),
        ed = (0, d.useRef)(null),
        eu = (0, d.useRef)(!1),
        ec = (0, d.useRef)(null),
        [ef, ep] = (0, d.useState)(!1),
        [em, eh] = (0, d.useState)(!1),
        [eg, e_] = (0, d.useState)(H),
        [ex, ey] = (0, d.useState)(!1)
      ;(O[11] === Symbol.for("react.memo_cache_sentinel")
        ? ((o = () => (
            (eu.current = !0),
            () => {
              eu.current = !1
            }
          )),
          (u = []),
          (O[11] = o),
          (O[12] = u))
        : ((o = O[11]), (u = O[12])),
        (0, d.useEffect)(o, u),
        O[13] !== Y || O[14] !== er
          ? ((f = (e) => (!er && ("agent-builder" !== Y || e.state.data?.status !== "approved")) || "always"),
            (O[13] = Y),
            (O[14] = er),
            (O[15] = f))
          : (f = O[15]),
        O[16] !== el.queryFn || O[17] !== ei
          ? ((p =
              null == ei
                ? el.queryFn
                : (e) => {
                    let { signal: t } = e
                    return ei.loadVerification(t)
                  }),
            (O[16] = el.queryFn),
            (O[17] = ei),
            (O[18] = p))
          : (p = O[18]))
      let eb = es && !em
      O[19] !== ea || O[20] !== el || O[21] !== f || O[22] !== p || O[23] !== eb
        ? ((m = { ...el, staleTime: el.staleTime, queryKey: ea, refetchOnMount: f, queryFn: p, enabled: eb }),
          (O[19] = ea),
          (O[20] = el),
          (O[21] = f),
          (O[22] = p),
          (O[23] = eb),
          (O[24] = m))
        : (m = O[24])
      let {
        data: ev,
        error: ej,
        fetchStatus: ew,
        isFetching: eA,
        isFetchedAfterMount: eS,
        isStale: eP,
        refetch: ek,
      } = (0, l.I)(m)
      O[25] !== ek ? ((h = { mutationFn: () => ek({ cancelRefetch: !1 }) }), (O[25] = ek), (O[26] = h)) : (h = O[26])
      let { mutate: eM, isPending: eN } = (0, a.n)(h),
        eC = (0, d.useId)(),
        [eR, eq] = (0, d.useState)(null),
        eI = ev?.status === "in_progress" || ev?.status === "under_review",
        eE = ev?.can_verify && null != ev.challenge_id && eI
      ;(O[27] !== L || O[28] !== eC || O[29] !== et
        ? ((_ = ["business-profile-verification-check", L, et, eC]),
          (O[27] = L),
          (O[28] = eC),
          (O[29] = et),
          (O[30] = _))
        : (_ = O[30]),
        O[31] !== ev || O[32] !== ej || O[33] !== ew || O[34] !== eS || O[35] !== er || O[36] !== es || O[37] !== ei
          ? ((x = (e) =>
              "error" !== e.state.status &&
              es &&
              null == ei &&
              null != ev &&
              null == ej &&
              "idle" === ew &&
              (!er || eS)),
            (O[31] = ev),
            (O[32] = ej),
            (O[33] = ew),
            (O[34] = eS),
            (O[35] = er),
            (O[36] = es),
            (O[37] = ei),
            (O[38] = x))
          : (x = O[38]),
        O[39] !== L || O[40] !== eE || O[41] !== ev || O[42] !== et || O[43] !== ee || O[44] !== ea
          ? ((y = async () => {
              if (!eE || null == ev.challenge_id) return null
              let e = eo.current
              try {
                let { verification: t } = await g.Request.safePost(
                  "/chat/frontend/v1/business-profiles/{business_profile_id}/manager/business-verification",
                  {
                    additionalHeaders: { "ChatGPT-Account-ID": L, "x-openai-use-sheep": "1" },
                    parameters: { path: { business_profile_id: et } },
                    requestBody: { action: "check", challenge_id: ev.challenge_id },
                    expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 426, 429],
                    retry: "never",
                    signal: AbortSignal.timeout(3e4),
                  },
                )
                eu.current &&
                  eo.current === e &&
                  (ee.cancelQueries({ queryKey: ea, exact: !0 }), ee.setQueryData(ea, t))
              } catch (e) {
                throw (
                  e instanceof v.FetchError && [401, 403, 426].includes(e.status)
                    ? ee.invalidateQueries({ queryKey: ["business-profiles", L, et] })
                    : e instanceof v.FetchError &&
                      [404, 409].includes(e.status) &&
                      ee.invalidateQueries({ queryKey: ea, exact: !0 }),
                  e
                )
              }
              return null
            }),
            (O[39] = L),
            (O[40] = eE),
            (O[41] = ev),
            (O[42] = et),
            (O[43] = ee),
            (O[44] = ea),
            (O[45] = y))
          : (y = O[45]),
        O[46] !== _ || O[47] !== x || O[48] !== y
          ? ((b = {
              queryKey: _,
              enabled: x,
              queryFn: y,
              staleTime: "static",
              gcTime: 0,
              retry: !1,
              retryOnMount: !1,
              refetchOnWindowFocus: !1,
              refetchOnReconnect: !1,
            }),
            (O[46] = _),
            (O[47] = x),
            (O[48] = y),
            (O[49] = b))
          : (b = O[49]))
      let { isFetching: eU, error: eT, refetch: eF } = (0, l.I)(b),
        eD = eU && eE,
        eV = ej ?? eT
      O[50] !== eV
        ? ((j = eV instanceof v.FetchError && [401, 403, 404, 426].includes(eV.status)), (O[50] = eV), (O[51] = j))
        : (j = O[51])
      let eO = j,
        eL = eV instanceof v.FetchError && 409 === eV.status,
        ez = ev?.challenge_id != null && (W || eR === ev.challenge_id),
        eB = ev?.status === "in_progress" && null == ev.url,
        eK = eD || eN,
        eG = !eO && !eL && ev?.can_verify && "failed" === ev.status && null == ev.challenge_id,
        e$ =
          !eD &&
          null == eT &&
          !eG &&
          !eL &&
          es &&
          (eS || (!er && "idle" === ew && null == ej)) &&
          ev?.can_verify === !0 &&
          !eO &&
          ("not_started" === ev.status ||
            "declined" === ev.status ||
            "failed" === ev.status ||
            "expired" === ev.status ||
            ("in_progress" === ev.status && null != ev.url))
      ;(null == eg ||
        (null == ej && (null == ev || (ev.can_verify && "declined" === ev.status && ev.challenge_id === eg))) ||
        e_(void 0),
        ex && !e$ && ey(!1),
        !es && ef
          ? ep(!1)
          : !es ||
            ef ||
            ev?.status !== "approved" ||
            (er || "agent-builder" === Y ? !eS : eP) ||
            eA ||
            null != ej ||
            ep(!0),
        O[52] !== L || O[53] !== e$ || O[54] !== ev || O[55] !== et || O[56] !== ee || O[57] !== ea
          ? ((k = async (e) => {
              if (!e$ || null == ev) return !1
              e_(void 0)
              let t = eo.current,
                s = "retry"
              "not_started" === ev.status ? (s = "start") : "in_progress" === ev.status && (s = "resume")
              let i = "start" === s ? void 0 : ev.challenge_id,
                n = { action: s, challenge_id: i }
              return (
                "resume" !== s &&
                  ((ec.current?.action !== s || ec.current.challenge_id !== i) &&
                    (ec.current = { ...n, idempotency_key: crypto.randomUUID() }),
                  (n = ec.current)),
                eh(!0),
                ee
                  .cancelQueries({ queryKey: ea, exact: !0 })
                  .then(async () => {
                    if (!eu.current || eo.current !== t) return !1
                    let { verification: s, launch_url: i } = await g.Request.safePost(
                      "/chat/frontend/v1/business-profiles/{business_profile_id}/manager/business-verification",
                      {
                        additionalHeaders: { "ChatGPT-Account-ID": L, "x-openai-use-sheep": "1" },
                        parameters: { path: { business_profile_id: et } },
                        requestBody: n,
                        expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 426, 429],
                        retry: "never",
                      },
                    )
                    if (
                      !eu.current ||
                      eo.current !== t ||
                      ((ec.current = null),
                      ee.setQueryData(ea, s),
                      "in_progress" !== s.status || !s.can_verify || null == i)
                    )
                      return !1
                    let r = eJ.safeParse(i)
                    if (!r.success) throw Error("Verification provider unavailable")
                    return ((ed.current = s.challenge_id), await e(r.data), !0)
                  })
                  .catch((e) => {
                    throw (
                      e instanceof v.FetchError && [401, 403, 426].includes(e.status)
                        ? ee.invalidateQueries({ queryKey: ["business-profiles", L, et] })
                        : e instanceof v.FetchError &&
                          [404, 409].includes(e.status) &&
                          ee.invalidateQueries({ queryKey: ea, exact: !0 }),
                      e
                    )
                  })
                  .finally(() => {
                    eu.current && eo.current === t && eh(!1)
                  })
              )
            }),
            (O[52] = L),
            (O[53] = e$),
            (O[54] = ev),
            (O[55] = et),
            (O[56] = ee),
            (O[57] = ea),
            (O[58] = k))
          : (k = O[58]))
      let eQ = k
      O[59] !== K
        ? ((M = () => {
            ;((eo.current = eo.current + 1), K())
          }),
          (O[59] = K),
          (O[60] = M))
        : (M = O[60])
      let eW = M
      if (!es || (ev?.status === "approved" && !eO && ef)) {
        let e
        return (
          O[61] !== B ? ((e = (0, i.jsx)(i.Fragment, { children: B })), (O[61] = B), (O[62] = e)) : (e = O[62]),
          e
        )
      }
      if (
        null == ej &&
        (null == ev || (!ef && "approved" === ev.status && (!eS || (null != en && eP))) || (er && !eS && eA))
      ) {
        let e
        return (
          O[63] !== Q ? ((e = (0, i.jsx)(i.Fragment, { children: Q })), (O[63] = Q), (O[64] = e)) : (e = O[64]),
          e
        )
      }
      let eH = null != X && ev?.can_verify === !0 && "not_started" === ev.status && null == ev.challenge_id,
        eY =
          "edit" === Y &&
          null == eV &&
          ev?.can_verify &&
          ("not_started" === ev.status || ("in_progress" === ev.status && !eB)),
        eX = eY ? te.identityTitle : te.title
      O[65] === Symbol.for("react.memo_cache_sentinel")
        ? ((N = {
            "agent-builder": te.agentBuilderRequired,
            "add-products": te.addProductsRequired,
            "connect-ad-accounts": te.connectAdAccountsRequired,
            edit: te.required,
          }),
          (O[65] = N))
        : (N = O[65])
      let e0 = N[Y]
      if ((eH && ((eX = te.publishTitle), (e0 = te.publishRequired)), eG)) eX = te.declinedTitle
      else if (ev?.status === "under_review") e0 = te.review
      else if (eB) e0 = te.processing
      else if (ev?.status === "declined") (eO || (eX = te.declinedTitle), (e0 = te.declined))
      else if (ev?.status === "failed" || ev?.status === "expired") {
        let e
        ;(O[66] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = {
              "agent-builder": te.agentBuilderRetry,
              "add-products": te.addProductsRetry,
              "connect-ad-accounts": te.connectAdAccountsRetry,
              edit: te.retry,
            }),
            (O[66] = e))
          : (e = O[66]),
          (e0 = e[Y]))
      }
      if (eG) {
        let e
        ;(O[67] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)("p", {
              role: "status",
              children: (0, i.jsx)(c.A, {
                id: "businessProfiles.businessVerification.finalDecline.description",
                defaultMessage: "Your business verification was declined",
              }),
            })),
            (O[67] = e))
          : (e = O[67]),
          (C = e),
          (R = null))
      } else if (null == ev || eL || eO || ("approved" === ev.status && null != ej && !ef)) {
        let e, t, s, n
        ;(O[68] !== eO
          ? ((e = (0, i.jsx)("p", {
              role: "alert",
              children: eO
                ? (0, i.jsx)(c.A, {
                    id: "businessProfiles.businessVerification.unavailable",
                    defaultMessage: "Business verification is unavailable. Return to your business and try again.",
                  })
                : (0, i.jsx)(c.A, { ...te.loadError }),
            })),
            (O[68] = eO),
            (O[69] = e))
          : (e = O[69]),
          (C = e))
        let r = eN || eD
        ;(O[70] !== eT || O[71] !== eF || O[72] !== ej || O[73] !== eM
          ? ((t = () => {
              null == ej && null != eT ? eF({ cancelRefetch: !1 }) : eM()
            }),
            (O[70] = eT),
            (O[71] = eF),
            (O[72] = ej),
            (O[73] = eM),
            (O[74] = t))
          : (t = O[74]),
          O[75] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, i.jsx)(c.A, { ...te.retryLoad })), (O[75] = s))
            : (s = O[75]),
          O[76] !== r || O[77] !== t
            ? ((n = (0, i.jsx)(w.d, {
                className: "w-full",
                color: "primary",
                size: "modalPrimary",
                loading: r,
                onClick: t,
                children: s,
              })),
              (O[76] = r),
              (O[77] = t),
              (O[78] = n))
            : (n = O[78]),
          (R = n))
      } else {
        let e,
          t,
          s,
          n,
          r,
          l = S.e.retryAction
        ;(eH
          ? (l = te.verifyWithId)
          : "not_started" === ev.status
            ? (l = null == ev.challenge_id ? te.start : te.continue)
            : "in_progress" === ev.status && (l = te.continue),
          O[79] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = {
                "connect-ad-accounts": (0, i.jsx)(c.A, {
                  id: "businessProfiles.businessVerification.connectAdAccounts.ownerRequired",
                  defaultMessage:
                    "The business owner needs to verify this business before you can connect an ad account",
                }),
                "agent-builder": (0, i.jsx)(c.A, {
                  id: "businessProfiles.businessVerification.agentBuilder.ownerRequired",
                  defaultMessage: "Only a business owner can complete identity verification",
                }),
                "add-products": (0, i.jsx)(c.A, {
                  id: "businessProfiles.businessVerification.addProducts.ownerRequired",
                  defaultMessage: "The business owner needs to verify this business before you can add a product feed",
                }),
                edit: (0, i.jsx)(c.A, {
                  id: "businessProfiles.businessVerification.ownerRequired",
                  defaultMessage: "The business owner needs to verify this business before you can edit its profile",
                }),
              }),
              (O[79] = e))
            : (e = O[79]))
        let a = e[Y],
          o = eI ? te.checkStatus : te.retryLoad
        ;(eK && (o = te.checking),
          O[80] !== eT || O[81] !== ev || O[82] !== e0 || O[83] !== ej || O[84] !== a
            ? ((t =
                null != ej || null != eT
                  ? (0, i.jsx)("p", {
                      role: "alert",
                      children: (0, i.jsx)(c.A, {
                        id: "businessProfiles.businessVerification.refreshError",
                        defaultMessage: "We couldn\u2019t refresh your business verification status. Try again.",
                      }),
                    })
                  : (0, i.jsx)("p", { role: "status", children: ev.can_verify ? (0, i.jsx)(c.A, { ...e0 }) : a })),
              (O[80] = eT),
              (O[81] = ev),
              (O[82] = e0),
              (O[83] = ej),
              (O[84] = a),
              (O[85] = t))
            : (t = O[85]),
          (C = t),
          O[86] !== e$ ||
          O[87] !== ew ||
          O[88] !== eQ ||
          O[89] !== l ||
          O[90] !== ee ||
          O[91] !== ea ||
          O[92] !== eN ||
          O[93] !== eg ||
          O[94] !== eY ||
          O[95] !== eH
            ? ((s = e$
                ? (0, i.jsx)(A.t, {
                    size: eH ? "promotionalAction" : "modalPrimary",
                    fullWidth: !0,
                    disabled: eN,
                    launchOnMount: null != eg && "idle" === ew,
                    onLaunch: eQ,
                    onComplete: () => {
                      let e = ed.current
                      ;(eq(e),
                        ee.setQueryData(ea, (t) =>
                          t?.status === "in_progress" && null != e && t.challenge_id === e
                            ? { ...t, status: "under_review", url: null }
                            : t,
                        ))
                    },
                    onActiveChange: ey,
                    label: eY ? void 0 : (0, i.jsx)(c.A, { ...l }),
                  })
                : null),
              (O[86] = e$),
              (O[87] = ew),
              (O[88] = eQ),
              (O[89] = l),
              (O[90] = ee),
              (O[91] = ea),
              (O[92] = eN),
              (O[93] = eg),
              (O[94] = eY),
              (O[95] = eH),
              (O[96] = s))
            : (s = O[96]),
          O[97] !== e$ ||
          O[98] !== eT ||
          O[99] !== eK ||
          O[100] !== eF ||
          O[101] !== eE ||
          O[102] !== eD ||
          O[103] !== ev ||
          O[104] !== ej ||
          O[105] !== em ||
          O[106] !== eB ||
          O[107] !== eM ||
          O[108] !== ez ||
          O[109] !== o ||
          O[110] !== ei
            ? ((n =
                eD ||
                null != eT ||
                null != ej ||
                (ez && (eB || "under_review" === ev.status)) ||
                ((!ev.can_verify || null != ei) && "under_review" === ev.status)
                  ? (0, i.jsx)(w.d, {
                      className: "w-full justify-center",
                      color: e$ ? "secondary" : "primary",
                      size: e$ ? "medium" : "modalPrimary",
                      "aria-busy": eK,
                      disabled: em || eK,
                      onClick: () => {
                        eE && null == ei ? eF({ cancelRefetch: !1 }) : eM()
                      },
                      children: (0, i.jsx)(c.A, { ...o }),
                    })
                  : null),
              (O[97] = e$),
              (O[98] = eT),
              (O[99] = eK),
              (O[100] = eF),
              (O[101] = eE),
              (O[102] = eD),
              (O[103] = ev),
              (O[104] = ej),
              (O[105] = em),
              (O[106] = eB),
              (O[107] = eM),
              (O[108] = ez),
              (O[109] = o),
              (O[110] = ei),
              (O[111] = n))
            : (n = O[111]),
          O[112] !== s || O[113] !== n
            ? ((r = (0, i.jsxs)(i.Fragment, { children: [s, n] })), (O[112] = s), (O[113] = n), (O[114] = r))
            : (r = O[114]),
          (R = r))
      }
      ;(O[115] !== X
        ? ((q =
            null != X
              ? tt
              : (0, i.jsx)(c.A, {
                  id: "businessProfiles.businessVerification.agentBuilder.close",
                  defaultMessage: "Close",
                })),
          (O[115] = X),
          (O[116] = q))
        : (q = O[116]),
        O[117] === Symbol.for("react.memo_cache_sentinel")
          ? ((I = (0, i.jsx)(c.A, {
              id: "businessProfiles.businessVerification.addProducts.back",
              defaultMessage: "Back to products",
            })),
            (O[117] = I))
          : (I = O[117]),
        O[118] !== q
          ? ((E = { "connect-ad-accounts": ts, "agent-builder": q, "add-products": I, edit: ts }),
            (O[118] = q),
            (O[119] = E))
          : (E = O[119]))
      let e1 = E[Y],
        e2 = "edit" === Y || "agent-builder" === Y ? $ : null
      return (
        O[120] !== X ? ((U = { name: X }), (O[120] = X), (O[121] = U)) : (U = O[121]),
        O[122] !== U || O[123] !== eX
          ? ((T = (0, i.jsx)(c.A, { ...eX, values: U })), (O[122] = U), (O[123] = eX), (O[124] = T))
          : (T = O[124]),
        O[125] !== e1 || O[126] !== eG
          ? ((F = eG
              ? (0, i.jsx)(c.A, {
                  id: "businessProfiles.businessVerification.editRejected.close",
                  defaultMessage: "Close",
                })
              : e1),
            (O[125] = e1),
            (O[126] = eG),
            (O[127] = F))
          : (F = O[127]),
        O[128] !== R ||
        O[129] !== C ||
        O[130] !== eW ||
        O[131] !== ex ||
        O[132] !== eH ||
        O[133] !== T ||
        O[134] !== F ||
        O[135] !== G
          ? ((D = (0, i.jsxs)(e9, {
              publishPrompt: eH,
              personaActive: ex,
              onExit: eW,
              title: T,
              actions: R,
              dismissLabel: F,
              children: [G, C],
            })),
            (O[128] = R),
            (O[129] = C),
            (O[130] = eW),
            (O[131] = ex),
            (O[132] = eH),
            (O[133] = T),
            (O[134] = F),
            (O[135] = G),
            (O[136] = D))
          : (D = O[136]),
        O[137] !== e2 || O[138] !== D
          ? ((V = (0, i.jsxs)(i.Fragment, { children: [e2, D] })), (O[137] = e2), (O[138] = D), (O[139] = V))
          : (V = O[139]),
        V
      )
    }
    function e3(e) {
      let t,
        s,
        o,
        u,
        f,
        p,
        m,
        g,
        _,
        x,
        b,
        j,
        A,
        S,
        P,
        N,
        E,
        T,
        F,
        D,
        V,
        O,
        L,
        z,
        B,
        K,
        G = (0, n.c)(153),
        { profileId: $, rejectedInquiryId: Q, launchRetry: W, returnedFromRetry: H, accountId: Y, onExit: Z } = e,
        J = (0, U.D)(Y),
        X = (0, r.jE)(),
        { userId: ee } = (0, h.As)()
      G[0] !== Y || G[1] !== $ || G[2] !== ee
        ? ((t = ["business-profiles", Y, "creation", ee, $]), (G[0] = Y), (G[1] = $), (G[2] = ee), (G[3] = t))
        : (t = G[3])
      let et = t
      G[4] !== X || G[5] !== et
        ? ((s = () => X.getQueryState(et)?.dataUpdateCount ?? 0), (G[4] = X), (G[5] = et), (G[6] = s))
        : (s = G[6])
      let [es] = (0, d.useState)(s)
      G[7] !== Y ? ((o = () => (0, q.YH)(Y)), (G[7] = Y), (G[8] = o)) : (o = G[8])
      let [ei] = (0, d.useState)(o),
        [en, er] = (0, d.useState)(null)
      ;(G[9] !== ei
        ? ((u = () => ei.attach()), (f = [ei]), (G[9] = ei), (G[10] = u), (G[11] = f))
        : ((u = G[10]), (f = G[11])),
        (0, d.useEffect)(u, f))
      let el = null == Q || null != en
      ;(G[12] !== $ || G[13] !== ei || G[14] !== en
        ? ((p = (e) => {
            let { signal: t } = e
            return null == en ? ei.readSavedStatus($, t) : ei.read($, t)
          }),
          (G[12] = $),
          (G[13] = ei),
          (G[14] = en),
          (G[15] = p))
        : (p = G[15]),
        G[16] !== en
          ? ((m = (e) => {
              let { state: t } = e
              return (
                !!(null != en && Date.now() < en.deadline) &&
                "success" === t.status &&
                t.data?.creation?.inquiry_id === en.inquiryId &&
                "under_review" === t.data.creation.status &&
                15e3
              )
            }),
            (G[16] = en),
            (G[17] = m))
          : (m = G[17]))
      let ea = null == Q ? 0 : 1 / 0
      G[18] !== et || G[19] !== m || G[20] !== ea || G[21] !== el || G[22] !== p
        ? ((g = {
            queryKey: et,
            enabled: el,
            queryFn: p,
            refetchInterval: m,
            refetchIntervalInBackground: !1,
            staleTime: ea,
            refetchOnMount: !0,
            retryOnMount: !0,
            retry: !1,
            refetchOnWindowFocus: !1,
            refetchOnReconnect: !1,
          }),
          (G[18] = et),
          (G[19] = m),
          (G[20] = ea),
          (G[21] = el),
          (G[22] = p),
          (G[23] = g))
        : (g = G[23])
      let { data: eo, isError: ed, isFetchedAfterMount: eu, isFetching: ec, refetch: ef } = (0, l.I)(g),
        ep = eu && (X.getQueryState(et)?.dataUpdateCount ?? 0) > es ? (eo?.creation ?? void 0) : void 0,
        [em, eh] = (0, d.useState)(!1),
        [eg, e_] = (0, d.useState)(!1),
        ex = ep?.status,
        ey = null != Q && (null == ep || ("rejected" === ex && ep.inquiry_id === Q)),
        eb = "rejected" === ex && !1
      G[24] !== ep ? ((_ = (0, q.Z0)(ep)), (G[24] = ep), (G[25] = _)) : (_ = G[25])
      let ev = _
      if (G[26] !== ep || G[27] !== em || G[28] !== ex) {
        let e =
          null == ep
            ? void 0
            : { name: ep.details.name, businessType: ep.details.business_type, values: ep.details.values }
        ;((x = (ep?.is_draft === !0 || em) && "pending" === ex && null != e ? (0, M.Rw)(e, ep, !0, !0) : void 0),
          (G[26] = ep),
          (G[27] = em),
          (G[28] = ex),
          (G[29] = x))
      } else x = G[29]
      let ej = x
      G[30] !== $ || G[31] !== X || G[32] !== et || G[33] !== ei
        ? ((b = function (e) {
            if ((ei.throwIfAborted(), e.creation?.business_profile_id !== $))
              throw Error("Business profile verification response did not match")
            X.setQueryData(et, { ...e, launch_url: null })
          }),
          (G[30] = $),
          (G[31] = X),
          (G[32] = et),
          (G[33] = ei),
          (G[34] = b))
        : (b = G[34])
      let ew = b
      G[35] !== Y || G[36] !== Z || G[37] !== $ || G[38] !== X || G[39] !== J || G[40] !== eb || G[41] !== ex
        ? ((j = () => {
            eb
              ? (Z(), J($))
              : "approved" === ex && (Z(), X.invalidateQueries({ queryKey: ["business-profiles", Y], predicate: e8 }))
          }),
          (G[35] = Y),
          (G[36] = Z),
          (G[37] = $),
          (G[38] = X),
          (G[39] = J),
          (G[40] = eb),
          (G[41] = ex),
          (G[42] = j))
        : (j = G[42])
      let eA = (0, d.useEffectEvent)(j)
      ;(G[43] !== eA
        ? ((A = () => {
            eA()
          }),
          (G[43] = eA),
          (G[44] = A))
        : (A = G[44]),
        G[45] !== eb || G[46] !== ex ? ((S = [ex, eb]), (G[45] = eb), (G[46] = ex), (G[47] = S)) : (S = G[47]),
        (0, d.useEffect)(A, S),
        G[48] !== Y || G[49] !== $ || G[50] !== X || G[51] !== ey
          ? ((P = (e) => {
              !ey &&
                e instanceof v.FetchError &&
                [401, 403, 404, 409, 426].includes(e.status) &&
                X.invalidateQueries({ queryKey: ["business-profiles", Y, $] })
            }),
            (G[48] = Y),
            (G[49] = $),
            (G[50] = X),
            (G[51] = ey),
            (G[52] = P))
          : (P = G[52]),
        G[53] !== ew || G[54] !== P
          ? ((N = { mutationFn: e6, onSuccess: ew, onError: P }), (G[53] = ew), (G[54] = P), (G[55] = N))
          : (N = G[55]))
      let { mutate: eS, mutateAsync: eP, isPending: ek, isIdle: eM, isError: eN, error: eC } = (0, a.n)(N)
      G[56] !== ey || G[57] !== eC ? ((E = ey ? e7(eC) : void 0), (G[56] = ey), (G[57] = eC), (G[58] = E)) : (E = G[58])
      let eR = E
      G[59] !== ew || G[60] !== $ || G[61] !== ei
        ? ((T = async function (e) {
            if ((ei.throwIfAborted(), !(e instanceof v.FetchError) || ![400, 422].includes(e.status))) return !1
            let t = await ei.read($)
            return (
              ew(t),
              eh(!0),
              null != t.creation &&
                ("pending" !== t.creation.status ||
                  null !=
                    (0, M.Rw)(
                      {
                        name: t.creation.details.name,
                        businessType: t.creation.details.business_type,
                        values: t.creation.details.values,
                      },
                      t.creation,
                      !0,
                      !0,
                    ))
            )
          }),
          (G[59] = ew),
          (G[60] = $),
          (G[61] = ei),
          (G[62] = T))
        : (T = G[62])
      let eq = T
      G[63] !== $ || G[64] !== eq || G[65] !== Q || G[66] !== ey || G[67] !== ei || G[68] !== eP
        ? ((F = async function (e) {
            try {
              let t = await eP(() => (ey && null != Q ? ei.retryPersona($, Q) : ei.resume($, "launch")))
              if (t.creation?.is_draft === !0) return (eh(!0), !1)
              if (
                null == t.launch_url ||
                null == t.creation ||
                !["pending", "under_review"].includes(t.creation.status) ||
                !1 === t.creation.persona_requires_action
              )
                return !1
              let s = eJ.parse(t.launch_url)
              return (await e(s), !0)
            } catch (e) {
              if ((ey && null != e7(e)) || (!ey && (await eq(e)))) return !1
              throw e
            }
          }),
          (G[63] = $),
          (G[64] = eq),
          (G[65] = Q),
          (G[66] = ey),
          (G[67] = ei),
          (G[68] = eP),
          (G[69] = F))
        : (F = G[69])
      let eI = F
      G[70] !== X || G[71] !== et || G[72] !== Q || G[73] !== ei
        ? ((D = function (e) {
            let t = X.getQueryData(et)
            if (t?.creation == null) return
            let s = ei.submittedPersonaCreation(t.creation, e)
            ;(X.setQueryData(et, { ...t, creation: s }),
              null != Q &&
                e !== Q &&
                s.inquiry_id === e &&
                "under_review" === s.status &&
                er({ inquiryId: e, deadline: Date.now() + 9e5 }))
          }),
          (G[70] = X),
          (G[71] = et),
          (G[72] = Q),
          (G[73] = ei),
          (G[74] = D))
        : (D = G[74])
      let eE = D,
        eU = !1 === ev || (null == ev && "under_review" === ex),
        eT = (null == ep && !ed && !ey) || "approved" === ex || eb,
        eF = null,
        eD = te.title
      G[75] !== ep ? ((V = (0, q.b)(ep)), (G[75] = ep), (G[76] = V)) : (V = G[76])
      let eV = V,
        eO = eV || (eU && (null != en || (void 0 !== H && H && "under_review" === ex)))
      G[77] !== eV || G[78] !== eS || G[79] !== $ || G[80] !== ei || G[81] !== en
        ? ((O = () => eS(() => (eV && null == en ? ei.resume($, "status") : ei.readSavedStatus($)))),
          (G[77] = eV),
          (G[78] = eS),
          (G[79] = $),
          (G[80] = ei),
          (G[81] = en),
          (G[82] = O))
        : (O = G[82])
      let eL = O
      if (eO && !eN) {
        let e,
          t,
          s = ek || ec
        ;(G[83] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(c.A, { ...te.checkStatus })), (G[83] = e))
          : (e = G[83]),
          G[84] !== eL || G[85] !== s
            ? ((t = (0, i.jsx)(w.d, {
                className: "w-full justify-center",
                color: "primary",
                size: "modalPrimary",
                loading: s,
                onClick: eL,
                children: e,
              })),
              (G[84] = eL),
              (G[85] = s),
              (G[86] = t))
            : (t = G[86]),
          (eF = t))
      } else if (null == ej && !eU && null == eR && (ey || "pending" === ex || "under_review" === ex)) {
        let e, t, s
        eD = te.identityTitle
        let n = ep?.workspace_selection_made ? ep.business_profile_id : void 0,
          r = ep?.workspace_selection_made ? (ep.workspace_id ?? null) : void 0
        G[87] !== ep?.inquiry_id || G[88] !== $ || G[89] !== ei || G[90] !== ex
          ? ((e = ep?.inquiry_id == null && "pending" === ex ? (e) => ei.findVerificationMatch($, e) : void 0),
            (G[87] = ep?.inquiry_id),
            (G[88] = $),
            (G[89] = ei),
            (G[90] = ex),
            (G[91] = e))
          : (e = G[91])
        let l = ey && void 0 !== W && W && eM
        ;(G[92] !== ey
          ? ((t = ey ? (0, i.jsx)(c.A, { ...C.W.verifyAgain }) : void 0), (G[92] = ey), (G[93] = t))
          : (t = G[93]),
          G[94] !== ek ||
          G[95] !== eI ||
          G[96] !== Z ||
          G[97] !== eE ||
          G[98] !== n ||
          G[99] !== r ||
          G[100] !== e ||
          G[101] !== l ||
          G[102] !== t
            ? ((s = (0, i.jsx)(R.W, {
                sourceCreationId: n,
                workspaceId: r,
                findMatch: e,
                size: "modalPrimary",
                fullWidth: !0,
                launchOnMount: l,
                disabled: ek,
                onLaunch: eI,
                onComplete: eE,
                onActiveChange: e_,
                onCancel: Z,
                label: t,
              })),
              (G[94] = ek),
              (G[95] = eI),
              (G[96] = Z),
              (G[97] = eE),
              (G[98] = n),
              (G[99] = r),
              (G[100] = e),
              (G[101] = l),
              (G[102] = t),
              (G[103] = s))
            : (s = G[103]),
          (eF = s))
      }
      if (null != ej && null != ep) {
        let e,
          t,
          s,
          n,
          r,
          l = ep.details.values[ej] ?? ""
        ;(G[104] !== ej || G[105] !== ep.contact_verifications
          ? ((e = ep.contact_verifications?.find((e) => e.field === ej)),
            (G[104] = ej),
            (G[105] = ep.contact_verifications),
            (G[106] = e))
          : (e = G[106]),
          G[107] !== ej || G[108] !== $ || G[109] !== ei || G[110] !== eP
            ? ((t = (e) => eP(() => ei.send($, ej, e)).then(e5)),
              (G[107] = ej),
              (G[108] = $),
              (G[109] = ei),
              (G[110] = eP),
              (G[111] = t))
            : (t = G[111]),
          G[112] !== $ || G[113] !== ei || G[114] !== eP
            ? ((s = () => eP(() => ei.read($)).then(e4)), (G[112] = $), (G[113] = ei), (G[114] = eP), (G[115] = s))
            : (s = G[115]),
          G[116] !== ej || G[117] !== ep.contact_verifications || G[118] !== $ || G[119] !== ei || G[120] !== eP
            ? ((n = async (e) => {
                let t = ep.contact_verifications?.find((e) => e.field === ej)
                if (t?.challenge_id == null) return !1
                let s = await eP(() => ei.verify($, ej, t.challenge_id, e))
                return s.creation?.contact_verifications?.some((e) => e.field === ej && "verified" === e.status) ?? !1
              }),
              (G[116] = ej),
              (G[117] = ep.contact_verifications),
              (G[118] = $),
              (G[119] = ei),
              (G[120] = eP),
              (G[121] = n))
            : (n = G[121]),
          G[122] !== ek || G[123] !== ej || G[124] !== l || G[125] !== e || G[126] !== t || G[127] !== s || G[128] !== n
            ? ((r = (0, i.jsx)(
                k.a,
                { field: ej, target: l, verification: e, busy: ek, onSend: t, onCheck: s, onVerify: n },
                ej,
              )),
              (G[122] = ek),
              (G[123] = ej),
              (G[124] = l),
              (G[125] = e),
              (G[126] = t),
              (G[127] = s),
              (G[128] = n),
              (G[129] = r))
            : (r = G[129]),
          (L = r))
      } else if (eT) {
        let e
        ;(G[130] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)("div", { role: "status", children: (0, i.jsx)(y.y, {}) })), (G[130] = e))
          : (e = G[130]),
          (L = e))
      } else if (null != eR) {
        let e
        ;(G[131] !== eR
          ? ((e = (0, i.jsx)("p", { role: "alert", children: (0, i.jsx)(c.A, { ...eR }) })),
            (G[131] = eR),
            (G[132] = e))
          : (e = G[132]),
          (L = e))
      } else if ((!ey && null == ep) || (eO && eN)) {
        let e, t
        ;(G[133] !== eO || G[134] !== eL || G[135] !== ef
          ? ((e = eO ? eL : () => void ef({ cancelRefetch: !1 })),
            (G[133] = eO),
            (G[134] = eL),
            (G[135] = ef),
            (G[136] = e))
          : (e = G[136]),
          G[137] !== e ? ((t = (0, i.jsx)(I.j, { onRetry: e })), (G[137] = e), (G[138] = t)) : (t = G[138]),
          (L = t))
      } else if (eU) {
        let e
        ;(G[139] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsxs)("div", {
              className: "flex flex-col items-center gap-2",
              role: "status",
              children: [
                (0, i.jsxs)("div", {
                  className: "flex items-center gap-2 font-medium text-primary",
                  children: [(0, i.jsx)(y.y, {}), (0, i.jsx)(c.A, { ...C.W.reviewInProgressTitle })],
                }),
                (0, i.jsx)("p", { children: (0, i.jsx)(c.A, { ...te.review }) }),
              ],
            })),
            (G[139] = e))
          : (e = G[139]),
          (L = e))
      } else {
        let e,
          t = "cancelled" === ex ? C.W.cancelledTitle : te.required
        ;(G[140] !== t
          ? ((e = (0, i.jsx)("p", { role: "status", children: (0, i.jsx)(c.A, { ...t }) })), (G[140] = t), (G[141] = e))
          : (e = G[141]),
          (L = e))
      }
      let ez = eT ? "sr-only" : void 0
      return (
        G[142] !== eD ? ((z = (0, i.jsx)(c.A, { ...eD })), (G[142] = eD), (G[143] = z)) : (z = G[143]),
        G[144] !== ez || G[145] !== z
          ? ((B = (0, i.jsx)("span", { className: ez, children: z })), (G[144] = ez), (G[145] = z), (G[146] = B))
          : (B = G[146]),
        G[147] !== eF || G[148] !== L || G[149] !== Z || G[150] !== eg || G[151] !== B
          ? ((K = (0, i.jsx)(e9, {
              personaActive: eg,
              onExit: Z,
              title: B,
              actions: eF,
              dismissLabel: ts,
              children: L,
            })),
            (G[147] = eF),
            (G[148] = L),
            (G[149] = Z),
            (G[150] = eg),
            (G[151] = B),
            (G[152] = K))
          : (K = G[152]),
        K
      )
    }
    function e4() {}
    function e5() {}
    function e6(e) {
      return e()
    }
    function e8(e) {
      return "creation" !== e.queryKey[2]
    }
    function e7(e) {
      if (!(e instanceof v.FetchError)) return
      let t = (0, N.k)(e)
      return null != t
        ? C.W[t]
        : (0, E.Ml)(e)
          ? C.W.alreadySubmitted
          : (0, E.DR)(e)
            ? C.W.submissionInProgress
            : "business_profile_creation_persona_retry_unavailable" === e.errorCode
              ? te.retryUnavailable
              : 403 === e.status
                ? te.retryAccess
                : 429 === e.status
                  ? eY.f.onboardingRateLimited
                  : 409 === e.status
                    ? te.retryChanged
                    : [401, 404, 422].includes(e.status)
                      ? te.retryUnavailable
                      : void 0
    }
    function e9(e) {
      let t,
        s,
        r,
        l,
        a,
        o,
        c,
        f,
        p,
        m,
        h,
        g,
        y,
        v,
        j = (0, n.c)(46),
        { title: A, children: S, actions: P, dismissLabel: k, publishPrompt: M, personaActive: N, onExit: C } = e,
        R = void 0 !== M && M,
        q = void 0 !== N && N
      j[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, b.x)({ browser: !0 })), (j[0] = t)) : (t = j[0])
      let I = t,
        [E, U] = (0, d.useState)(null)
      ;(j[1] !== E
        ? ((s = () => {
            let e = E?.closest('[role="dialog"]')
            if (I && e instanceof HTMLElement) return (0, T.$)(e)
          }),
          (r = [I, E]),
          (j[1] = E),
          (j[2] = s),
          (j[3] = r))
        : ((s = j[2]), (r = j[3])),
        (0, d.useLayoutEffect)(s, r))
      let F = R ? "centeredText" : "confirmation",
        D = R ? "bg-media-scrim/10! backdrop-filter-none! dark:bg-media-scrim/50!" : void 0,
        V = R ? "ghostSecondary" : "ghost",
        O = R ? "promotionalLink" : "medium"
      ;(j[4] !== k || j[5] !== C || j[6] !== V || j[7] !== O
        ? ((l = (0, i.jsx)(w.d, { className: "w-full justify-center", color: V, size: O, onClick: C, children: k })),
          (j[4] = k),
          (j[5] = C),
          (j[6] = V),
          (j[7] = O),
          (j[8] = l))
        : (l = j[8]),
        j[9] !== P || j[10] !== l
          ? ((a = (0, i.jsxs)(x.Es, { className: "flex-col", expandSingleButton: !1, children: [P, l] })),
            (j[9] = P),
            (j[10] = l),
            (j[11] = a))
          : (a = j[11]))
      let L = a
      j[12] !== D || j[13] !== F
        ? ((o = I
            ? (0, u.createPortal)((0, i.jsx)(_.Xi, { "aria-hidden": !0, variant: F, className: D }), document.body)
            : null),
          (j[12] = D),
          (j[13] = F),
          (j[14] = o))
        : (o = j[14])
      let z = R ? "feature" : "compact",
        B = !q,
        K = !q,
        G = !!q || void 0
      ;(j[15] !== q
        ? ((c = (e) => {
            q && e.preventDefault()
          }),
          (f = (e) => {
            q && e.preventDefault()
          }),
          (j[15] = q),
          (j[16] = c),
          (j[17] = f))
        : ((c = j[16]), (f = j[17])),
        j[18] !== K || j[19] !== G || j[20] !== c || j[21] !== f
          ? ((p = { "aria-describedby": void 0, "aria-modal": K, inert: G, onInteractOutside: c, onEscapeKeyDown: f }),
            (j[18] = K),
            (j[19] = G),
            (j[20] = c),
            (j[21] = f),
            (j[22] = p))
          : (p = j[22]),
        j[23] !== C || j[24] !== q
          ? ((m = (e) => {
              e || q || C()
            }),
            (j[23] = C),
            (j[24] = q),
            (j[25] = m))
          : (m = j[25]))
      let $ = R ? "chatgpt" : "confirmation",
        Q = R ? "gap-8! p-6 pt-14 text-center sm:p-10" : void 0
      return (
        j[26] !== S || j[27] !== R || j[28] !== A
          ? ((h = R
              ? (0, i.jsxs)("div", {
                  className: "flex flex-col gap-4",
                  children: [
                    (0, i.jsx)(_.L3, {
                      variant: "promotional",
                      className: "text-heading-lg leading-7 font-semibold wrap-anywhere",
                      children: A,
                    }),
                    (0, i.jsx)("div", {
                      className: "flex flex-col items-center gap-3 text-onboarding-body text-secondary",
                      children: S,
                    }),
                  ],
                })
              : (0, i.jsxs)(i.Fragment, {
                  children: [
                    (0, i.jsx)(x.c7, { title: (0, i.jsx)(_.L3, { variant: "confirmation", children: A }) }),
                    (0, i.jsx)("div", {
                      className: "flex flex-col items-center gap-3 text-center text-secondary",
                      children: S,
                    }),
                  ],
                })),
            (j[26] = S),
            (j[27] = R),
            (j[28] = A),
            (j[29] = h))
          : (h = j[29]),
        j[30] !== L || j[31] !== $ || j[32] !== Q || j[33] !== h
          ? ((g = (0, i.jsx)("div", {
              ref: U,
              children: (0, i.jsxs)(x.R4, { variant: $, size: "viewport", className: Q, children: [h, L] }),
            })),
            (j[30] = L),
            (j[31] = $),
            (j[32] = Q),
            (j[33] = h),
            (j[34] = g))
          : (g = j[34]),
        j[35] !== D || j[36] !== z || j[37] !== B || j[38] !== p || j[39] !== m || j[40] !== g || j[41] !== F
          ? ((y = (0, i.jsx)(_.lG, {
              open: !0,
              modal: !I,
              size: z,
              variant: F,
              overlayClassName: D,
              showDialogClose: B,
              contentProps: p,
              onOpenChange: m,
              children: g,
            })),
            (j[35] = D),
            (j[36] = z),
            (j[37] = B),
            (j[38] = p),
            (j[39] = m),
            (j[40] = g),
            (j[41] = F),
            (j[42] = y))
          : (y = j[42]),
        j[43] !== o || j[44] !== y
          ? ((v = (0, i.jsxs)(i.Fragment, { children: [o, y] })), (j[43] = o), (j[44] = y), (j[45] = v))
          : (v = j[45]),
        v
      )
    }
    let te = (0, f.YK)({
        retryUnavailable: {
          id: "businessProfiles.businessVerification.retryUnavailable",
          defaultMessage:
            "This draft can\u2019t start another identity check. Return to Business Hub to see its current status.",
        },
        retryChanged: {
          id: "businessProfiles.businessVerification.retryChanged",
          defaultMessage: "This verification has changed. Return to your business profile to see its current status.",
        },
        retryAccess: {
          id: "businessProfiles.businessVerification.retryAccess",
          defaultMessage: "Contact support for help verifying this business profile.",
        },
        checking: { id: "businessProfiles.verification.checkingStatus", defaultMessage: "Checking\u2026" },
        checkStatus: { id: "businessProfiles.businessVerification.check", defaultMessage: "Check status" },
        retryLoad: { id: "businessProfiles.businessVerification.retryLoad", defaultMessage: "Try again" },
        loadError: {
          id: "businessProfiles.businessVerification.loadError",
          defaultMessage: "We couldn\u2019t load your current business verification status. Try again.",
        },
        declinedTitle: {
          id: "businessProfiles.businessVerification.declined.title",
          defaultMessage: "Verification declined",
        },
        title: { id: "businessProfiles.businessVerification.title", defaultMessage: "Verify your business" },
        identityTitle: {
          id: "businessProfiles.businessVerification.identityTitle",
          defaultMessage: "Verify your identity",
        },
        back: { id: "businessProfiles.businessVerification.back", defaultMessage: "Back to business" },
        publishTitle: {
          id: "businessProfiles.businessVerification.agentPublish.title",
          defaultMessage: "Verify that you\u2019re authorized to edit {name} agent",
        },
        publishRequired: {
          id: "businessProfiles.businessVerification.agentPublish.description",
          defaultMessage: "Verify your identity with a government-issued ID to continue publishing this agent.",
        },
        verifyWithId: {
          id: "businessProfiles.businessVerification.agentPublish.action",
          defaultMessage: "Verify with ID",
        },
        agentBuilderRequired: {
          id: "businessProfiles.businessVerification.agentBuilder.description",
          defaultMessage: "Verify your identity to confirm that you can manage this business",
        },
        agentBuilderRetry: {
          id: "businessProfiles.businessVerification.agentBuilder.retryDescription",
          defaultMessage: "We couldn\u2019t verify your business. Try identity verification again.",
        },
        connectAdAccountsRequired: {
          id: "businessProfiles.businessVerification.connectAdAccounts.description",
          defaultMessage: "Verify your authority to manage this business before connecting an ad account",
        },
        connectAdAccountsRetry: {
          id: "businessProfiles.businessVerification.connectAdAccounts.retryDescription",
          defaultMessage: "We couldn\u2019t verify your business. Try again to connect an ad account.",
        },
        start: { id: "businessProfiles.businessVerification.start", defaultMessage: "Start verification" },
        continue: { id: "businessProfiles.businessVerification.continue", defaultMessage: "Continue verification" },
        required: {
          id: "businessProfiles.businessVerification.description",
          defaultMessage:
            "To help keep your business secure, verify your identity with a government-issued ID. You may also be asked for a selfie.",
        },
        addProductsRequired: {
          id: "businessProfiles.businessVerification.addProducts.description",
          defaultMessage: "Verify your authority to manage this business before adding a product feed",
        },
        review: {
          id: "businessProfiles.businessVerification.review",
          defaultMessage: "Your business verification is under review. You can return later to check the status.",
        },
        processing: {
          id: "businessProfiles.businessVerification.processing",
          defaultMessage:
            "Your business verification is still being processed. You can return later to check the status.",
        },
        declined: {
          id: "businessProfiles.businessVerification.declined.description",
          defaultMessage:
            "Your business verification was declined. You can try again to verify your authority to manage this business.",
        },
        retry: {
          id: "businessProfiles.businessVerification.retryDescription",
          defaultMessage: "We couldn\u2019t verify your business. Try again to continue to the editor.",
        },
        addProductsRetry: {
          id: "businessProfiles.businessVerification.addProducts.retryDescription",
          defaultMessage: "We couldn\u2019t verify your business. Try again to add a product feed.",
        },
      }),
      tt = (0, i.jsx)(c.A, { id: "businessProfiles.businessVerification.agentPublish.back", defaultMessage: "Back" }),
      ts = (0, i.jsx)("span", { className: "underline", children: (0, i.jsx)(c.A, { ...te.back }) })
  },
  naYv(e, t, s) {
    var i = s("alUj"),
      n = s("niyd"),
      r = s("awoV"),
      l = s("NZod"),
      a = s("O9aH"),
      o = s("on57"),
      d = s("fo2r"),
      u = s("VsZQ"),
      c = s("HOLv"),
      f = s("khOd"),
      p = s("nBtg"),
      m = s("lCCB"),
      h = s("ZmGv"),
      g = s("rxm1"),
      _ = s("ZEZM")
    function x(e) {
      return "name" === e.field_key
    }
    s.d(
      t,
      {},
      {
        S: function (e) {
          let t,
            s,
            a,
            d,
            u = (0, n.c)(17),
            { manager: f } = e,
            _ = (0, m.V)(f, "overview")
          if (null != _) return _
          let { profile: x } = f,
            y = x.logo_url
          u[0] !== y || u[1] !== f || u[2] !== x.business_profile_id
            ? ((t = y
                ? { id: x.business_profile_id, url: y, alt: "" }
                : (function (e) {
                    if ("local_business" !== (0, g.a)(e.profile)) return null
                    let t = e.fields.find((e) => "photos" === e.field_key)
                    for (let e of [t?.discovered_value, t?.preview_value]) {
                      let t = (0, p.oR)(e ?? null, p.I_)?.find((e) => "" !== e.url)
                      if (null != t) return t
                    }
                    return null
                  })(f)),
              (u[0] = y),
              (u[1] = f),
              (u[2] = x.business_profile_id),
              (u[3] = t))
            : (t = u[3])
          let b = t
          if (null == b) {
            let e = (0, g.a)(x)
            if ("local_business" === e) {
              let e
              ;(u[4] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, i.jsx)(c.I, { asset: l.K })), (u[4] = e))
                : (e = u[4]),
                (s = e))
            } else {
              let t
              if ("ecommerce" !== e) return null
              ;(u[5] === Symbol.for("react.memo_cache_sentinel")
                ? ((t = (0, i.jsx)(c.I, { asset: r.j })), (u[5] = t))
                : (t = u[5]),
                (s = t))
            }
          } else {
            let e,
              t,
              n = x.business_profile_id,
              r = y ? "object-contain" : "object-cover"
            ;(u[6] !== r ? ((e = (0, o.A)("size-full", r)), (u[6] = r), (u[7] = e)) : (e = u[7]),
              u[8] !== b || u[9] !== x.business_profile_id || u[10] !== e
                ? ((t = (0, i.jsx)(h.i, { profileId: n, photo: b, className: e })),
                  (u[8] = b),
                  (u[9] = x.business_profile_id),
                  (u[10] = e),
                  (u[11] = t))
                : (t = u[11]),
              (s = t))
          }
          let v = null == b && "bg-callout-surface"
          return (
            u[12] !== v
              ? ((a = (0, o.A)("grid size-13 shrink-0 place-items-center overflow-hidden rounded-[14px]", v)),
                (u[12] = v),
                (u[13] = a))
              : (a = u[13]),
            u[14] !== s || u[15] !== a
              ? ((d = (0, i.jsx)("div", { "aria-hidden": "true", className: a, children: s })),
                (u[14] = s),
                (u[15] = a),
                (u[16] = d))
              : (d = u[16]),
            d
          )
        },
        c: function (e) {
          let t,
            s,
            r,
            l,
            p = (0, n.c)(16),
            { manager: m, variant: h, pendingCreation: g } = e,
            y = void 0 === h ? "editor" : h,
            b = void 0 !== g && g,
            v = (0, u.A)(),
            j = (0, d.Ul)(f.GB),
            w = b || !0 === m.profile.creation_publication_paused,
            A = (b && m.fields.find(x)?.preview_value) || m.profile.display_name,
            S = "editor" === y && !j && "text-heading-app leading-tight font-normal",
            P = "editor" === y && _.A.legacyMobileTitle
          return (
            p[0] !== S || p[1] !== P
              ? ((t = (0, o.A)("min-w-0 break-words select-text", S, P)), (p[0] = S), (p[1] = P), (p[2] = t))
              : (t = p[2]),
            p[3] !== v || p[4] !== w
              ? ((s = w
                  ? (0, i.jsxs)("span", {
                      className: "ms-2 inline-flex items-center gap-2 align-middle",
                      children: [
                        (0, i.jsx)(c.I, { asset: a.u, className: "grayscale" }),
                        (0, i.jsx)("span", {
                          className:
                            "rounded-full bg-secondary-soft px-2 py-0.5 text-xs leading-4 font-semibold text-secondary uppercase",
                          children: v.formatMessage({
                            id: "businessProfiles.dashboard.draft",
                            defaultMessage: "Draft",
                          }),
                        }),
                      ],
                    })
                  : null),
                (p[3] = v),
                (p[4] = w),
                (p[5] = s))
              : (s = p[5]),
            p[6] !== v || p[7] !== m.profile || p[8] !== w || p[9] !== y
              ? ((r =
                  w || "overview" === y || "owner" !== m.profile.relationship
                    ? null
                    : (0, i.jsx)(c.I, {
                        className: "ms-2 inline-block align-middle",
                        asset: a.u,
                        label: v.formatMessage({
                          id: "businessProfiles.dashboard.claimedBusiness",
                          defaultMessage: "Claimed business",
                        }),
                      })),
                (p[6] = v),
                (p[7] = m.profile),
                (p[8] = w),
                (p[9] = y),
                (p[10] = r))
              : (r = p[10]),
            p[11] !== A || p[12] !== t || p[13] !== s || p[14] !== r
              ? ((l = (0, i.jsxs)("span", { className: t, children: [A, s, r] })),
                (p[11] = A),
                (p[12] = t),
                (p[13] = s),
                (p[14] = r),
                (p[15] = l))
              : (l = p[15]),
            l
          )
        },
      },
    )
  },
  cwoy(e, t, s) {
    var i = s("alUj"),
      n = s("niyd"),
      r = s("on57"),
      l = s("fo2r"),
      a = s("AApV"),
      o = s("VsZQ"),
      d = s("Uokk"),
      u = s("H5Qk"),
      c = s("To5n"),
      f = s("ASxG"),
      p = s("MCtJ"),
      m = s("ygO2"),
      h = s("fUne"),
      g = s("bVeK"),
      _ = s("BrP7"),
      x = s("i4z1"),
      y = s("C1dV"),
      b = s("jUt5"),
      v = s("naYv"),
      j = s("ghcH"),
      w = s("Gnfq")
    let A = f.Ikc({ businessProfilePreviewOrigin: f.YjP() })
    function S(e) {
      return { key: e, name: (0, i.jsx)(d.A, { ...k[e] }) }
    }
    function P(e) {
      return e.section
    }
    let k = (0, u.YK)({
      preview: { id: "businessProfiles.editor.preview", defaultMessage: "Profile preview" },
      hours: { id: "businessProfiles.editor.tab.hours", defaultMessage: "Hours" },
      contact: { id: "businessProfiles.editor.tab.contact", defaultMessage: "Contact" },
      location: { id: "businessProfiles.editor.tab.location", defaultMessage: "Location" },
      about: { id: "businessProfiles.editor.tab.about", defaultMessage: "About" },
      photos: { id: "businessProfiles.editor.tab.photos", defaultMessage: "Photos" },
      delivery: { id: "businessProfiles.editor.tab.delivery", defaultMessage: "Delivery" },
      returns: { id: "businessProfiles.editor.tab.returns", defaultMessage: "Returns" },
    })
    s.d(
      t,
      {},
      {
        v: function (e) {
          let t,
            s,
            u,
            f,
            M,
            N,
            C,
            R,
            q,
            I,
            E,
            U,
            T,
            F,
            D,
            V,
            O,
            L,
            z,
            B,
            K,
            G,
            $,
            Q,
            W,
            H,
            Y,
            Z,
            J,
            X,
            ee,
            et,
            es,
            ei,
            en,
            er,
            el,
            ea,
            eo,
            ed,
            eu = (0, n.c)(112),
            { manager: ec, section: ef, previewName: ep, children: em } = e,
            eh = void 0 !== ep && ep,
            eg = (0, o.A)(),
            e_ = (0, l.Ul)(y.wE),
            ex = e_?.mode === "admin_view",
            ey = (0, y.yL)(ec) ? ec : null,
            eb = !ex && null != ey,
            ev = e_?.mode ?? "owner",
            ej = (0, c.Zp)(),
            ew = (0, c.zy)(),
            [eA, eS] = (0, c.ok)()
          eu[0] !== eA ? ((t = eA.get("preview")), (eu[0] = eA), (eu[1] = t)) : (t = eu[1])
          let eP = "1" === t,
            ek = (0, a.useRef)(null),
            eM = (0, a.useRef)(null),
            [eN, eC] = (0, a.useState)(!1)
          ;(eu[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = () => {
                let e = eM.current
                if (null == e) return
                let t = () => eC(e.getBoundingClientRect().width > 0)
                t()
                let s = new ResizeObserver(t)
                return (s.observe(e), () => s.disconnect())
              }),
              (u = []),
              (eu[2] = s),
              (eu[3] = u))
            : ((s = eu[2]), (u = eu[3])),
            (0, a.useEffect)(s, u),
            eu[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((f = () => {
                  let e = ek.current,
                    t = e?.querySelector('[role="tab"][aria-selected="true"]')
                  if (null == e || null == t) return
                  let s = () => {
                    let s = e.getBoundingClientRect(),
                      i = t.getBoundingClientRect()
                    if (0 === s.width) return
                    let n = 0
                    ;(i.left < s.left ? (n = i.left - s.left) : i.right > s.right && (n = i.right - s.right),
                      0 !== n && e.scrollBy({ left: (n * e.offsetWidth) / s.width, behavior: "instant" }))
                  }
                  s()
                  let i = new ResizeObserver(s)
                  return (i.observe(e), i.observe(t), () => i.disconnect())
                }),
                (eu[4] = f))
              : (f = eu[4]),
            eu[5] !== eg.locale || eu[6] !== ec.capabilities.editable_sections || eu[7] !== ec.fields || eu[8] !== ef
              ? ((M = [ef, eg.locale, ec.fields, ec.capabilities.editable_sections]),
                (eu[5] = eg.locale),
                (eu[6] = ec.capabilities.editable_sections),
                (eu[7] = ec.fields),
                (eu[8] = ef),
                (eu[9] = M))
              : (M = eu[9]),
            (0, a.useLayoutEffect)(f, M),
            eu[10] !== ew.pathname || eu[11] !== ew.state || eu[12] !== ej || eu[13] !== eA || eu[14] !== eS
              ? ((N = function () {
                  let e = A.safeParse(ew.state)
                  if (e.success && e.data.businessProfilePreviewOrigin === ew.pathname) return void ej(-1)
                  let t = new URLSearchParams(eA)
                  ;(t.delete("preview"), eS(t, { replace: !0 }))
                }),
                (eu[10] = ew.pathname),
                (eu[11] = ew.state),
                (eu[12] = ej),
                (eu[13] = eA),
                (eu[14] = eS),
                (eu[15] = N))
              : (N = eu[15]))
          let eR = N,
            eq = eb && "ps-[max(--spacing(3),var(--app-shell-titlebar-left-inset,0px))]"
          ;(eu[16] !== eq
            ? ((C = (0, r.A)("flex items-center justify-between p-3 select-none", eq)), (eu[16] = eq), (eu[17] = C))
            : (C = eu[17]),
            eu[18] !== ev || eu[19] !== ec.profile.business_profile_id || eu[20] !== ej
              ? ((R = () => void ej((0, w.Ds)(ec.profile.business_profile_id, "insights", ev))),
                (eu[18] = ev),
                (eu[19] = ec.profile.business_profile_id),
                (eu[20] = ej),
                (eu[21] = R))
              : (R = eu[21]),
            eu[22] === Symbol.for("react.memo_cache_sentinel")
              ? ((q = (0, i.jsx)(b.M, { variant: "edit" })), (eu[22] = q))
              : (q = eu[22]),
            eu[23] !== R
              ? ((I = (0, i.jsx)(m.$, { color: "ghostActive", size: "dialogGhost", onClick: R, children: q })),
                (eu[23] = R),
                (eu[24] = I))
              : (I = eu[24]),
            eu[25] !== eb || eu[26] !== ec
              ? ((E = eb ? null : (0, i.jsx)(v.c, { manager: ec })), (eu[25] = eb), (eu[26] = ec), (eu[27] = E))
              : (E = eu[27]),
            eu[28] !== eR || eu[29] !== ew.pathname || eu[30] !== eA || eu[31] !== eS
              ? ((U = (e) => {
                  if (!e) return void eR()
                  let t = new URLSearchParams(eA)
                  ;(t.set("preview", "1"), eS(t, { state: { businessProfilePreviewOrigin: ew.pathname } }))
                }),
                (eu[28] = eR),
                (eu[29] = ew.pathname),
                (eu[30] = eA),
                (eu[31] = eS),
                (eu[32] = U))
              : (U = eu[32]),
            eu[33] !== eg ? ((T = eg.formatMessage(k.preview)), (eu[33] = eg), (eu[34] = T)) : (T = eu[34]),
            eu[35] === Symbol.for("react.memo_cache_sentinel")
              ? ((F = (0, i.jsx)(g.Q1h, {})), (eu[35] = F))
              : (F = eu[35]),
            eu[36] !== T
              ? ((D = (0, i.jsx)(m.$, { color: "ghostActive", size: "entityHeader", "aria-label": T, children: F })),
                (eu[36] = T),
                (eu[37] = D))
              : (D = eu[37]),
            eu[38] === Symbol.for("react.memo_cache_sentinel")
              ? ((V = { "aria-describedby": void 0 }), (eu[38] = V))
              : (V = eu[38]),
            eu[39] === Symbol.for("react.memo_cache_sentinel")
              ? ((O = (0, i.jsx)(b.M, { variant: "edit" })), (eu[39] = O))
              : (O = eu[39]),
            eu[40] !== eR
              ? ((L = (0, i.jsx)(m.$, { color: "ghostActive", size: "dialogGhost", onClick: eR, children: O })),
                (eu[40] = eR),
                (eu[41] = L))
              : (L = eu[41]),
            eu[42] === Symbol.for("react.memo_cache_sentinel")
              ? ((z = (0, i.jsx)(h.L3, {
                  className: "text-base font-medium",
                  children: (0, i.jsx)(d.A, { ...k.preview }),
                })),
                (eu[42] = z))
              : (z = eu[42]),
            eu[43] !== L
              ? ((B = (0, i.jsxs)("div", { className: "flex items-center gap-3 p-3 select-none", children: [L, z] })),
                (eu[43] = L),
                (eu[44] = B))
              : (B = eu[44]),
            eu[45] !== ec || eu[46] !== eh || eu[47] !== eP || eu[48] !== ef
              ? ((K = eP ? (0, i.jsx)(j.Z, { manager: ec, section: ef, previewName: eh, inDialog: !0 }) : null),
                (eu[45] = ec),
                (eu[46] = eh),
                (eu[47] = eP),
                (eu[48] = ef),
                (eu[49] = K))
              : (K = eu[49]),
            eu[50] !== K
              ? ((G = (0, i.jsx)("div", { className: "min-h-0 flex-1 overflow-y-auto", children: K })),
                (eu[50] = K),
                (eu[51] = G))
              : (G = eu[51]),
            eu[52] !== B || eu[53] !== G
              ? (($ = (0, i.jsxs)("div", {
                  className: "flex h-full min-h-0 flex-col bg-surface text-default",
                  children: [B, G],
                })),
                (eu[52] = B),
                (eu[53] = G),
                (eu[54] = $))
              : ($ = eu[54]),
            eu[55] !== eP || eu[56] !== U || eu[57] !== D || eu[58] !== $
              ? ((Q = (0, i.jsx)("div", {
                  className: "@5xl/business-editor:hidden",
                  children: (0, i.jsx)(h.lG, {
                    open: eP,
                    onOpenChange: U,
                    triggerContent: D,
                    showDialogClose: !1,
                    unstyledContent: !0,
                    viewportSized: !0,
                    contentProps: V,
                    children: $,
                  }),
                })),
                (eu[55] = eP),
                (eu[56] = U),
                (eu[57] = D),
                (eu[58] = $),
                (eu[59] = Q))
              : (Q = eu[59]),
            eu[60] !== I || eu[61] !== E || eu[62] !== Q || eu[63] !== C
              ? ((W = (0, i.jsxs)("div", { className: C, children: [I, E, Q] })),
                (eu[60] = I),
                (eu[61] = E),
                (eu[62] = Q),
                (eu[63] = C),
                (eu[64] = W))
              : (W = eu[64]))
          let eI = eb ? "pb-8 @5xl/business-editor:pb-16" : "py-8 @5xl/business-editor:py-16"
          return (
            eu[65] !== eI
              ? ((H = (0, r.A)("mx-auto flex w-full max-w-lg flex-col gap-6 px-6 @5xl/business-editor:px-0", eI)),
                (eu[65] = eI),
                (eu[66] = H))
              : (H = eu[66]),
            eu[67] !== ex
              ? ((Y = (0, i.jsx)("h1", {
                  className: "text-heading-lg leading-tight font-normal md:text-heading-app",
                  children: ex
                    ? (0, i.jsx)(d.A, { id: "businessProfiles.viewProfile", defaultMessage: "View profile" })
                    : (0, i.jsx)(d.A, { id: "businessProfiles.editor.title", defaultMessage: "Edit business details" }),
                })),
                (Z = ex
                  ? (0, i.jsx)("p", {
                      role: "status",
                      children: (0, i.jsx)(d.A, {
                        id: "businessProfiles.adminView.readOnly",
                        defaultMessage: "Admin view \xb7 Read only",
                      }),
                    })
                  : null),
                (eu[67] = ex),
                (eu[68] = Y),
                (eu[69] = Z))
              : ((Y = eu[68]), (Z = eu[69])),
            eu[70] !== ec.last_applied_at
              ? ((J =
                  null != ec.last_applied_at
                    ? (0, i.jsx)("p", {
                        className: "text-base text-secondary",
                        children: (0, i.jsx)(d.A, {
                          id: "businessProfiles.editor.lastApplied",
                          defaultMessage: "Last updated {updatedAt, date, short}",
                          values: { updatedAt: new Date(ec.last_applied_at) },
                        }),
                      })
                    : null),
                (eu[70] = ec.last_applied_at),
                (eu[71] = J))
              : (J = eu[71]),
            eu[72] !== Y || eu[73] !== Z || eu[74] !== J
              ? ((X = (0, i.jsxs)("div", { className: "flex flex-col gap-1 select-none", children: [Y, Z, J] })),
                (eu[72] = Y),
                (eu[73] = Z),
                (eu[74] = J),
                (eu[75] = X))
              : (X = eu[75]),
            eu[76] !== ec
              ? ((ee = x._I
                  .filter(
                    (e) =>
                      (0, w.Ys)(ec, e) &&
                      (ec.capabilities.editable_sections.includes(e) ||
                        (ec.available_sections ?? ec.fields.map(P)).includes(e)),
                  )
                  .map(S)),
                (eu[76] = ec),
                (eu[77] = ee))
              : (ee = eu[77]),
            eu[78] !== ev || eu[79] !== ec.profile.business_profile_id || eu[80] !== ej
              ? ((et = (e) => {
                  ej((0, w.Ds)(ec.profile.business_profile_id, `edit/${e}`, ev))
                }),
                (eu[78] = ev),
                (eu[79] = ec.profile.business_profile_id),
                (eu[80] = ej),
                (eu[81] = et))
              : (et = eu[81]),
            eu[82] !== eg
              ? ((es = eg.formatMessage({
                  id: "businessProfiles.editor.navigation",
                  defaultMessage: "Profile sections",
                })),
                (eu[82] = eg),
                (eu[83] = es))
              : (es = eu[83]),
            eu[84] !== ef || eu[85] !== ee || eu[86] !== et || eu[87] !== es
              ? ((ei = (0, i.jsx)(_.t, {
                  tabListRef: ek,
                  tabs: ee,
                  selectedKey: ef,
                  onSelect: et,
                  variant: "editor",
                  scrollable: !0,
                  ariaLabel: es,
                })),
                (eu[84] = ef),
                (eu[85] = ee),
                (eu[86] = et),
                (eu[87] = es),
                (eu[88] = ei))
              : (ei = eu[88]),
            eu[89] !== em || eu[90] !== H || eu[91] !== X || eu[92] !== ei
              ? ((en = (0, i.jsxs)("div", { className: H, children: [X, ei, em] })),
                (eu[89] = em),
                (eu[90] = H),
                (eu[91] = X),
                (eu[92] = ei),
                (eu[93] = en))
              : (en = eu[93]),
            eu[94] !== W || eu[95] !== en
              ? ((er = (0, i.jsxs)("div", {
                  className: "flex min-w-0 flex-1 flex-col overflow-y-auto",
                  children: [W, en],
                })),
                (eu[94] = W),
                (eu[95] = en),
                (eu[96] = er))
              : (er = eu[96]),
            eu[97] !== eg ? ((el = eg.formatMessage(k.preview)), (eu[97] = eg), (eu[98] = el)) : (el = eu[98]),
            eu[99] !== eb || eu[100] !== ec || eu[101] !== eh || eu[102] !== eN || eu[103] !== ef
              ? ((ea = eN
                  ? (0, i.jsxs)(i.Fragment, {
                      children: [
                        (0, i.jsx)(j.Z, { manager: ec, section: ef, previewName: eh }),
                        eb
                          ? (0, i.jsx)("p", {
                              className:
                                "mt-auto shrink-0 p-6 text-center text-[13px] leading-[18px] font-normal tracking-[-0.08px] text-secondary",
                              children: (0, i.jsx)(d.A, {
                                id: "businessProfiles.editor.previewDisclaimer",
                                defaultMessage:
                                  "This is a preview. What customers see may vary based on what\u2019s most relevant to their conversation.",
                              }),
                            })
                          : null,
                      ],
                    })
                  : null),
                (eu[99] = eb),
                (eu[100] = ec),
                (eu[101] = eh),
                (eu[102] = eN),
                (eu[103] = ef),
                (eu[104] = ea))
              : (ea = eu[104]),
            eu[105] !== el || eu[106] !== ea
              ? ((eo = (0, i.jsx)("aside", {
                  ref: eM,
                  className:
                    "my-4 me-4 hidden min-h-0 w-105 shrink-0 flex-col overflow-y-auto rounded-3xl border border-default bg-surface shadow-sm @5xl/business-editor:flex",
                  "aria-label": el,
                  children: ea,
                })),
                (eu[105] = el),
                (eu[106] = ea),
                (eu[107] = eo))
              : (eo = eu[107]),
            eu[108] !== eb || eu[109] !== er || eu[110] !== eo
              ? ((ed = (0, i.jsx)("div", {
                  className: "@container/business-editor flex h-full min-h-0 flex-1 overflow-hidden",
                  children: (0, i.jsxs)(p.bn, { contentInset: "when-present", enabled: eb, children: [er, eo] }),
                })),
                (eu[108] = eb),
                (eu[109] = er),
                (eu[110] = eo),
                (eu[111] = ed))
              : (ed = eu[111]),
            ed
          )
        },
      },
    )
  },
  kPWY(e, t, s) {
    var i = s("zoXj"),
      n = s("Kwur"),
      r = s("Fl1P")
    let l = "2026-06-15",
      a = "2026-10-14-commerce-policies"
    function o(e) {
      return e.agreement_version === l && e.consent_version === a
    }
    s.d(
      t,
      {},
      {
        Sq: l,
        WC: function (e, t, s) {
          let l = { accountId: e, userId: t, profileId: s }
          return (0, i.j)({
            queryKey: ["business-profile-feed-agreement", t, e, s],
            enabled: null != t,
            queryFn: async ({ signal: i }) => {
              if (null == t) throw Error("Merchant identity unavailable")
              let a = await n.Request.safeGet("/shopping/business-profiles/{business_profile_id}/merchant-agreement", {
                expectedIdentity: { accountId: e, userId: t },
                parameters: { path: { business_profile_id: s } },
                signal: i,
                retry: !1,
                expectedErrorStatuses: [401, 403, 404, 503],
              }).catch((0, r.Z)(l, "agreement_status", i))
              if (a.user_id !== t || a.business_profile_id !== s)
                throw Error("Business Profile agreement identity changed")
              return (
                i.aborted ||
                  "agreement_required" !== a.access ||
                  (0, r.Rq)(l, "agreement_version", o(a) ? null : "agreement_version"),
                a
              )
            },
            staleTime: 0,
            gcTime: 0,
            retry: !1,
            refetchOnWindowFocus: "always",
          })
        },
        _R: o,
        aL: a,
      },
    )
  },
  WIbF(e, t, s) {
    var i = s("alUj"),
      n = s("niyd"),
      r = s("DZTm"),
      l = s("Qj3r"),
      a = s("wBBm"),
      o = s("on57"),
      d = s("AApV"),
      u = s("Uokk"),
      c = s("h6fL"),
      f = s("Kwur"),
      p = s("Bbed"),
      m = s("RNul"),
      h = s("ty20"),
      g = s("Fl1P"),
      _ = s("tzGG"),
      x = s("VVBW"),
      y = s("g2zx"),
      b = s("kPWY")
    let v = (0, p._)(r.l)
    function j(e) {
      let t,
        s,
        r,
        l,
        c,
        p,
        j,
        w,
        A,
        S,
        P,
        k,
        M,
        N,
        C = (0, n.c)(51),
        {
          agreement: R,
          requireCurrentRead: q,
          onBack: I,
          accountId: E,
          userId: U,
          manager: T,
          profilePicker: F,
          fallbackActions: D,
          loadingFallback: V,
          children: O,
          onExit: L,
        } = e,
        { data: z, error: B, isFetchedAfterMount: K, refetch: G } = R,
        $ = T.profile.business_profile_id
      C[0] !== E || C[1] !== $ || C[2] !== U
        ? ((t = { accountId: E, userId: U, profileId: $ }), (C[0] = E), (C[1] = $), (C[2] = U), (C[3] = t))
        : (t = C[3])
      let Q = t,
        W = (0, d.useRef)(null)
      ;(C[4] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = () => () => W.current?.abort()), (r = []), (C[4] = s), (C[5] = r))
        : ((s = C[4]), (r = C[5])),
        (0, d.useEffect)(s, r))
      let H = void 0 !== q && q && !K ? void 0 : z,
        Y = null == H && null == B
      C[6] !== H ? ((l = null != H && (0, b._R)(H)), (C[6] = H), (C[7] = l)) : (l = C[7])
      let Z = l && H?.access === "agreement_required"
      C[8] !== E || C[9] !== Z || C[10] !== $ || C[11] !== G || C[12] !== Q || C[13] !== U
        ? ((c = {
            mutationFn: async () => {
              if (null == U || !Z || null != W.current) return
              let e = new AbortController()
              return (
                (W.current = e),
                f.Request.safePost("/shopping/business-profiles/{business_profile_id}/merchant-agreement", {
                  expectedIdentity: { accountId: E, userId: U },
                  parameters: { path: { business_profile_id: $ } },
                  signal: e.signal,
                  retry: "never",
                  expectedErrorStatuses: [401, 403, 404, 409, 422, 503],
                  requestBody: { agreement_version: b.Sq, consent_version: b.aL, accepted_terms: !0 },
                })
                  .catch((0, g.Z)(Q, "agreement_accept", e.signal))
                  .then(async (t) => {
                    if ((e.signal.throwIfAborted(), t.user_id !== U || t.business_profile_id !== $))
                      throw Error("Business Profile acceptance identity changed")
                    await G()
                  })
                  .finally(() => {
                    W.current === e && (W.current = null)
                  })
              )
            },
            retry: !1,
            gcTime: 0,
          }),
          (C[8] = E),
          (C[9] = Z),
          (C[10] = $),
          (C[11] = G),
          (C[12] = Q),
          (C[13] = U),
          (C[14] = c))
        : (c = C[14])
      let { mutate: J, error: X, isPending: ee } = (0, a.n)(c),
        et = B ?? X
      if (null == B && H?.access === "allowed" && null != H.accepted_at) {
        let e
        return (
          C[15] !== O ? ((e = (0, i.jsx)(i.Fragment, { children: O })), (C[15] = O), (C[16] = e)) : (e = C[16]),
          e
        )
      }
      if (Y && null != V) {
        let e
        return (
          C[17] !== V ? ((e = (0, i.jsx)(i.Fragment, { children: V })), (C[17] = V), (C[18] = e)) : (e = C[18]),
          e
        )
      }
      return (
        C[19] !== T ? ((p = (0, i.jsx)(y.G, { manager: T })), (C[19] = T), (C[20] = p)) : (p = C[20]),
        C[21] === Symbol.for("react.memo_cache_sentinel")
          ? ((j = (0, o.A)(
              "m-auto flex w-full max-w-xl flex-col gap-6 px-8 py-32",
              "[&_form]:gap-5 [&_form]:text-sm [&_form]:leading-5 [&_form]:text-secondary [&_form>div]:mt-1 [&_form>div]:gap-2",
              "[&_form_a]:font-normal [&_form_a]:text-inherit! [&_form_a]:decoration-dotted!",
              "[&_form_button]:min-h-10.5 [&_form_button]:px-4 [&_form_button]:py-2 [&_form_button]:text-sm [&_form_button]:leading-5 [&_form_button]:font-medium",
              "[&_form_button[type=button]]:border-default [&_form_button[type=button]]:bg-transparent [&_form_button[type=button]:hover]:bg-primary-ghost-hover",
            )),
            (C[21] = j))
          : (j = C[21]),
        C[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, i.jsx)("h1", {
              className: "text-heading-app leading-8.5 font-normal tracking-[0.38px] select-none",
              children: (0, i.jsx)(u.A, {
                id: "businessProfiles.feeds.agreementTitle",
                defaultMessage: "Add your products to ChatGPT",
              }),
            })),
            (C[22] = w))
          : (w = C[22]),
        C[23] !== G || C[24] !== et
          ? ((A = null != et ? (0, i.jsx)(_.AB, { error: et, onRetry: () => void G() }) : null),
            (C[23] = G),
            (C[24] = et),
            (C[25] = A))
          : (A = C[25]),
        C[26] !== Y ? ((S = Y ? (0, i.jsx)(m.y, {}) : null), (C[26] = Y), (C[27] = S)) : (S = C[27]),
        C[28] !== Z || C[29] !== B || C[30] !== J || C[31] !== I || C[32] !== L || C[33] !== ee
          ? ((P =
              null == B && Z
                ? (0, i.jsx)(v, {
                    submitButton: h.d,
                    openTarget: "external-browser",
                    submitting: ee,
                    onSubmit: (e) => {
                      ;(e.preventDefault(), ee || null != W.current || J())
                    },
                    onBack: I ?? L,
                  })
                : null),
            (C[28] = Z),
            (C[29] = B),
            (C[30] = J),
            (C[31] = I),
            (C[32] = L),
            (C[33] = ee),
            (C[34] = P))
          : (P = C[34]),
        C[35] !== Z || C[36] !== B || C[37] !== Y || C[38] !== G
          ? ((k =
              Y || null != B || Z
                ? null
                : (0, i.jsxs)(i.Fragment, {
                    children: [
                      (0, i.jsx)("p", {
                        role: "alert",
                        children: (0, i.jsx)(u.A, {
                          id: "businessProfiles.feeds.agreementUnavailable",
                          defaultMessage:
                            "Agreement acceptance isn\u2019t available right now. Please refresh or contact support.",
                        }),
                      }),
                      (0, i.jsx)(h.d, {
                        className: "self-start",
                        color: "secondary",
                        onClick: () => void G(),
                        children: (0, i.jsx)(u.A, {
                          id: "merchantSettings.agreement.refresh",
                          defaultMessage: "Refresh status",
                        }),
                      }),
                    ],
                  })),
            (C[35] = Z),
            (C[36] = B),
            (C[37] = Y),
            (C[38] = G),
            (C[39] = k))
          : (k = C[39]),
        C[40] !== D || C[41] !== F || C[42] !== A || C[43] !== S || C[44] !== P || C[45] !== k
          ? ((M = (0, i.jsxs)("div", { className: j, children: [w, F, A, S, P, k, D] })),
            (C[40] = D),
            (C[41] = F),
            (C[42] = A),
            (C[43] = S),
            (C[44] = P),
            (C[45] = k),
            (C[46] = M))
          : (M = C[46]),
        C[47] !== L || C[48] !== M || C[49] !== p
          ? ((N = (0, i.jsx)(x.I, { preview: p, onExit: L, children: M })),
            (C[47] = L),
            (C[48] = M),
            (C[49] = p),
            (C[50] = N))
          : (N = C[50]),
        N
      )
    }
    s.d(
      t,
      {},
      {
        B: j,
        K: function (e) {
          let t,
            s,
            r = (0, n.c)(15),
            {
              accountId: a,
              manager: o,
              profilePicker: d,
              fallbackActions: u,
              loadingFallback: f,
              children: p,
              onExit: m,
            } = e,
            { userId: h } = (0, c.As)()
          r[0] !== a || r[1] !== o.profile.business_profile_id || r[2] !== h
            ? ((t = (0, b.WC)(a, h, o.profile.business_profile_id)),
              (r[0] = a),
              (r[1] = o.profile.business_profile_id),
              (r[2] = h),
              (r[3] = t))
            : (t = r[3])
          let g = (0, l.I)(t),
            _ = `${h}:${a}:${o.profile.business_profile_id}`
          return (
            r[4] !== a ||
            r[5] !== g ||
            r[6] !== p ||
            r[7] !== u ||
            r[8] !== f ||
            r[9] !== o ||
            r[10] !== m ||
            r[11] !== d ||
            r[12] !== _ ||
            r[13] !== h
              ? ((s = (0, i.jsx)(
                  j,
                  {
                    agreement: g,
                    accountId: a,
                    userId: h,
                    manager: o,
                    profilePicker: d,
                    fallbackActions: u,
                    loadingFallback: f,
                    onExit: m,
                    children: p,
                  },
                  _,
                )),
                (r[4] = a),
                (r[5] = g),
                (r[6] = p),
                (r[7] = u),
                (r[8] = f),
                (r[9] = o),
                (r[10] = m),
                (r[11] = d),
                (r[12] = _),
                (r[13] = h),
                (r[14] = s))
              : (s = r[14]),
            s
          )
        },
      },
    )
  },
  lCCB(e, t, s) {
    var i = s("alUj"),
      n = s("niyd"),
      r = s("JyQW"),
      l = s("awoV"),
      a = s("on57"),
      o = s("fo2r"),
      d = s("VsZQ"),
      u = s("h6fL"),
      c = s("ygO2"),
      f = s("fUne"),
      p = s("mUDD"),
      m = s("HOLv"),
      h = s("bVeK"),
      g = s("Bbed"),
      _ = s("RNul"),
      x = s("OMIV"),
      y = s("iC84"),
      b = s("C1dV"),
      v = s("ZmGv"),
      j = s("rxm1")
    let w = (0, g._)(
      () =>
        s
          .e(843313)
          .then(() => s("pTte"))
          .then((e) => e.LogoUpload),
      { fallback: (0, i.jsx)(_.y, {}), propagateLoadError: !0 },
    )
    function A(e) {
      return "logo" === e.field_key
    }
    s.d(
      t,
      {},
      {
        V: function (e, t) {
          let s,
            g,
            _,
            S,
            P,
            k,
            M,
            N,
            C,
            R,
            q,
            I = (0, n.c)(31),
            E = (0, d.A)(),
            { accountId: U } = (0, u.As)(),
            T = (0, o.Ul)(b.wE),
            { profile: F } = e,
            D =
              T?.mode !== "admin_view" &&
              (0, b.yL)(e) &&
              F.can_manage &&
              !F.access_revoked &&
              "ecommerce" === (0, j.a)(F) &&
              e.capabilities.editable_sections.includes("photos"),
            V = (0, o._U)(!!D && x.JW, y.Lj)
          I[0] !== e.fields ? ((s = e.fields.find(A)), (I[0] = e.fields), (I[1] = s)) : (s = I[1])
          let O = s
          if (!V || !D || !O?.can_edit || null == U) return null
          let L = F.business_profile_id
          I[2] !== F.logo_url || I[3] !== L
            ? ((g = F.logo_url
                ? (0, i.jsx)(v.i, {
                    profileId: L,
                    photo: { id: L, url: F.logo_url, alt: "" },
                    className: "size-full object-contain",
                  })
                : (0, i.jsx)(m.I, { asset: l.j })),
              (I[2] = F.logo_url),
              (I[3] = L),
              (I[4] = g))
            : (g = I[4])
          let z = g
          I[5] !== E
            ? ((_ = E.formatMessage({ id: "businessProfiles.logo.edit", defaultMessage: "Edit logo" })),
              (I[5] = E),
              (I[6] = _))
            : (_ = I[6])
          let B = _,
            K = "builder" === t ? "rounded-full" : "rounded-2xl"
          return (
            I[7] !== K
              ? ((S = (0, a.A)(
                  "group relative grid size-13 shrink-0 place-items-center overflow-hidden bg-callout-surface",
                  K,
                )),
                (I[7] = K),
                (I[8] = S))
              : (S = I[8]),
            I[9] === Symbol.for("react.memo_cache_sentinel")
              ? ((P = (0, i.jsx)("span", {
                  className:
                    "absolute inset-0 grid place-items-center bg-media-scrim/50 text-media-foreground opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100",
                  children: (0, i.jsx)(h.aRI, {}),
                })),
                (I[9] = P))
              : (P = I[9]),
            I[10] !== z || I[11] !== B || I[12] !== S
              ? ((k = (0, i.jsxs)(c.$, {
                  type: "button",
                  unstyled: !0,
                  "aria-label": B,
                  className: S,
                  children: [z, P],
                })),
                (I[10] = z),
                (I[11] = B),
                (I[12] = S),
                (I[13] = k))
              : (k = I[13]),
            I[14] !== B || I[15] !== k
              ? ((M = (0, i.jsx)(r.m, { content: B, side: "top", children: k })), (I[14] = B), (I[15] = k), (I[16] = M))
              : (M = I[16]),
            I[17] !== B
              ? ((N = (0, i.jsx)(p.c7, { title: (0, i.jsx)(f.L3, { children: B }) })), (I[17] = B), (I[18] = N))
              : (N = I[18]),
            I[19] !== U || I[20] !== O || I[21] !== z || I[22] !== L
              ? ((C = (0, i.jsx)(w, { accountId: U, profileId: L, field: O, image: z })),
                (I[19] = U),
                (I[20] = O),
                (I[21] = z),
                (I[22] = L),
                (I[23] = C))
              : (C = I[23]),
            I[24] !== N || I[25] !== C
              ? ((R = (0, i.jsxs)(p.R4, { children: [N, C] })), (I[24] = N), (I[25] = C), (I[26] = R))
              : (R = I[26]),
            I[27] !== L || I[28] !== R || I[29] !== M
              ? ((q = (0, i.jsx)(f.lG, { size: "medium", triggerContent: M, children: R }, L)),
                (I[27] = L),
                (I[28] = R),
                (I[29] = M),
                (I[30] = q))
              : (q = I[30]),
            q
          )
        },
      },
    )
  },
  ghcH(e, t, s) {
    var i = s("alUj"),
      n = s("niyd"),
      r = s("V6y6"),
      l = s("fo2r"),
      a = s("Uokk"),
      o = s("h6fL"),
      d = s("DcH0"),
      u = s("C1dV"),
      c = s("XpF1"),
      f = s("wv9C"),
      p = s("Xt1K"),
      m = s("g2zx"),
      h = s("vjY3")
    function g(e) {
      let t,
        s = (0, n.c)(10),
        { manager: l, section: a, previewName: d, inDialog: u } = e,
        { accountId: g } = (0, o.As)(),
        x = (0, r.jE)(),
        y = (0, f.o)(x, g, l.profile.business_profile_id),
        { data: b, isError: v, error: j, refetch: w } = (0, p.r)(l)
      if (v) {
        let e, t
        return (
          s[0] !== w ? ((e = () => void w()), (s[0] = w), (s[1] = e)) : (e = s[1]),
          s[2] !== j || s[3] !== e
            ? ((t = (0, i.jsx)(h.iM, { error: j, onRetry: e })), (s[2] = j), (s[3] = e), (s[4] = t))
            : (t = s[4]),
          t
        )
      }
      if (null == b) {
        let e
        return (
          s[5] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, i.jsx)(_, {})), (s[5] = e)) : (e = s[5]),
          e
        )
      }
      let A = (0, c.M6)(g ?? "", l.profile.business_profile_id),
        S = x.getQueryData([...A, "complete", null, y?.key ?? null])
      s[6] !== g || s[7] !== l.profile.business_profile_id || s[8] !== x
        ? ((t = x.getQueryData(["business-profiles", g, l.profile.business_profile_id, "accepted-fields"])),
          (s[6] = g),
          (s[7] = l.profile.business_profile_id),
          (s[8] = x),
          (s[9] = t))
        : (t = s[9])
      let P = t,
        k = l.fields.filter((e) => {
          if (e.section === a || P?.[e.field_key] != null || null != S) return !0
          let t = x.getQueryData([...A, "section", e.section, y?.key ?? null])
          return t?.fields.some((t) => t.field_key === e.field_key)
        }),
        M = { ...b, fields: [...b.fields.filter((e) => !k.some((t) => t.field_key === e.field_key)), ...k] }
      return (0, i.jsx)(m.G, {
        isEditorPreview: !0,
        manager: M,
        inDialog: void 0 !== u && u,
        previewName: void 0 !== d && d,
      })
    }
    function _(e) {
      let t,
        s,
        r,
        l,
        o,
        u = (0, n.c)(5)
      return (
        u[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, i.jsx)("span", {
              className: "sr-only",
              children: (0, i.jsx)(a.A, {
                id: "businessProfiles.preview.loading",
                defaultMessage: "Loading profile preview",
              }),
            })),
            (u[0] = t))
          : (t = u[0]),
        u[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, i.jsx)(d._, { className: "h-80 w-full", variant: "prominent" })), (u[1] = s))
          : (s = u[1]),
        u[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, i.jsxs)("div", {
              className: "flex flex-col gap-2",
              children: [
                (0, i.jsx)(d._, { className: "h-7 w-3/4 rounded-md", variant: "prominent" }),
                (0, i.jsx)(d._, { className: "h-5 w-1/2 rounded-md", variant: "prominent" }),
              ],
            })),
            (u[2] = r))
          : (r = u[2]),
        u[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, i.jsxs)("div", {
              className: "flex gap-2",
              children: [
                (0, i.jsx)(d._, { className: "h-9 w-28 rounded-full", variant: "prominent" }),
                (0, i.jsx)(d._, { className: "h-9 w-24 rounded-full", variant: "prominent" }),
              ],
            })),
            (u[3] = l))
          : (l = u[3]),
        u[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, i.jsxs)("div", {
              role: "status",
              children: [
                t,
                (0, i.jsxs)("div", {
                  "aria-hidden": "true",
                  className: "flex flex-col gap-5 pb-12",
                  children: [
                    s,
                    (0, i.jsxs)("div", {
                      className: "flex flex-col gap-5 px-6",
                      children: [
                        r,
                        l,
                        (0, i.jsxs)("div", {
                          className: "flex flex-col gap-4 border-t border-default pt-4",
                          children: [
                            (0, i.jsx)(d._, { className: "h-5 w-2/3 rounded-md", variant: "prominent" }),
                            (0, i.jsx)(d._, { className: "h-5 w-full rounded-md", variant: "prominent" }),
                            (0, i.jsx)(d._, { className: "h-5 w-3/4 rounded-md", variant: "prominent" }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            })),
            (u[4] = o))
          : (o = u[4]),
        o
      )
    }
    s.d(
      t,
      {},
      {
        Z: function (e) {
          let t,
            s,
            r,
            a = (0, n.c)(10)
          a[0] !== e ? (({ manager: t, ...s } = e), (a[0] = e), (a[1] = t), (a[2] = s)) : ((t = a[1]), (s = a[2]))
          let o = (0, l.Ul)(u.wE)
          if (o?.mode === "admin_view") {
            let e
            return (
              a[3] !== t || a[4] !== s.inDialog
                ? ((e = (0, i.jsx)(m.G, { isEditorPreview: !0, manager: t, inDialog: s.inDialog })),
                  (a[3] = t),
                  (a[4] = s.inDialog),
                  (a[5] = e))
                : (e = a[5]),
              e
            )
          }
          if (!(0, u.yL)(t)) {
            let e
            return (
              a[6] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, i.jsx)(h.CV, {})), (a[6] = e)) : (e = a[6]),
              e
            )
          }
          return (
            a[7] !== t || a[8] !== s
              ? ((r = (0, i.jsx)(g, { manager: t, ...s })), (a[7] = t), (a[8] = s), (a[9] = r))
              : (r = a[9]),
            r
          )
        },
      },
    )
  },
  Xt1K(e, t, s) {
    var i = s("niyd"),
      n = s("V6y6"),
      r = s("Qj3r"),
      l = s("h6fL"),
      a = s("g5Mm"),
      o = s("wv9C")
    s.d(
      t,
      {},
      {
        r: function (e) {
          let t,
            s,
            d,
            u = (0, i.c)(8),
            { accountId: c } = (0, l.As)(),
            f = (0, n.jE)()
          if (u[0] !== c || u[1] !== e.profile.business_profile_id || u[2] !== f) {
            let i = (0, o.o)(f, c, e.profile.business_profile_id)
            ;((s = r.I),
              (t = (0, a.xs)(f, c ?? "", e.profile.business_profile_id, "preview", void 0, i)),
              (u[0] = c),
              (u[1] = e.profile.business_profile_id),
              (u[2] = f),
              (u[3] = t),
              (u[4] = s))
          } else ((t = u[3]), (s = u[4]))
          let p = null != c
          return (
            u[5] !== t || u[6] !== p
              ? ((d = { ...t, enabled: p, staleTime: 1 / 0, refetchOnMount: !0 }), (u[5] = t), (u[6] = p), (u[7] = d))
              : (d = u[7]),
            s(d)
          )
        },
      },
    )
  },
  lFwx(e, t, s) {
    var i = s("zoXj"),
      n = s("Kwur"),
      r = s("W7Gu")
    s.d(
      t,
      {},
      {
        A: function (e, t, s, l = !0) {
          return (0, i.j)({
            queryKey: ["business-profiles", e, t, "hosted-url", s],
            queryFn: ({ signal: i }) =>
              n.Request.safeGet("/shopping/business-profiles/{business_profile_id}/feeds/{feed_id}/hosted-url", {
                additionalHeaders: { "ChatGPT-Account-ID": e },
                parameters: { path: { business_profile_id: t, feed_id: s } },
                expectedErrorStatuses: [401, 403, 404],
                signal: i,
              }),
            ...r.I,
            staleTime: 3e5,
            gcTime: 9e5,
            enabled: l,
            retry: !1,
          })
        },
        I: function (e, t, s, l) {
          return (0, i.j)({
            queryKey: ["business-profiles", e, t, "sftp", s],
            queryFn: ({ signal: i }) =>
              n.Request.safeGet("/shopping/business-profiles/{business_profile_id}/feeds/{feed_id}/sftp", {
                additionalHeaders: { "ChatGPT-Account-ID": e },
                parameters: { path: { business_profile_id: t, feed_id: s } },
                expectedErrorStatuses: [401, 403, 404],
                signal: i,
              }).catch((e) => {
                throw (l?.(e, i), e)
              }),
            ...r.I,
            staleTime: 3e5,
            refetchOnWindowFocus: !1,
            gcTime: 9e5,
            retry: !1,
          })
        },
      },
    )
  },
  VPzX(e, t, s) {
    s.d(t, { B: () => es })
    var i = s("alUj"),
      n = s("niyd"),
      r = s("V6y6"),
      l = s("Qj3r"),
      a = s("AApV"),
      o = s("Uokk"),
      d = s("To5n"),
      u = s("ygO2"),
      c = s("Bbed"),
      f = s("BSnr"),
      p = s("WIbF"),
      m = s("XEoY"),
      h = s("NRby"),
      g = s("wBBm"),
      _ = s("h6fL"),
      x = s("Kwur"),
      y = s("eShZ"),
      b = s("ty20"),
      v = s("W7Gu"),
      j = s("wJOJ"),
      w = s("gtGM"),
      A = s("Fl1P"),
      S = s("tzGG")
    function P(e) {
      let t,
        s,
        u,
        c,
        p,
        m,
        h,
        P,
        M,
        N,
        C,
        R,
        q,
        I,
        E,
        U,
        T,
        F,
        D,
        V,
        O = (0, n.c)(91),
        { accountId: L, profileId: z, feedId: B, onAccepted: K } = e,
        { userId: G } = (0, _.As)()
      O[0] !== L || O[1] !== B || O[2] !== z || O[3] !== G
        ? ((t = { accountId: L, userId: G, profileId: z, feedId: B }),
          (O[0] = L),
          (O[1] = B),
          (O[2] = z),
          (O[3] = G),
          (O[4] = t))
        : (t = O[4])
      let $ = t,
        Q = (0, a.useRef)(null),
        W = (0, a.useRef)(null)
      ;(O[5] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = () => () => W.current?.abort()), (u = []), (O[5] = s), (O[6] = u))
        : ((s = O[5]), (u = O[6])),
        (0, a.useEffect)(s, u))
      let [H, Y] = (0, d.ok)(),
        Z = (0, r.jE)()
      O[7] !== L || O[8] !== B || O[9] !== z
        ? ((c = ["business-profiles", L, z, "hosted-url", B]), (O[7] = L), (O[8] = B), (O[9] = z), (O[10] = c))
        : (c = O[10])
      let J = c
      ;(O[11] !== L || O[12] !== B || O[13] !== z
        ? ((p = (e) => {
            let { signal: t } = e
            return x.Request.safeGet("/shopping/business-profiles/{business_profile_id}/feeds/{feed_id}/hosted-url", {
              additionalHeaders: { "ChatGPT-Account-ID": L },
              parameters: { path: { business_profile_id: z, feed_id: B } },
              expectedErrorStatuses: [401, 403, 404],
              signal: t,
            })
          }),
          (O[11] = L),
          (O[12] = B),
          (O[13] = z),
          (O[14] = p))
        : (p = O[14]),
        O[15] !== J || O[16] !== p
          ? ((m = { queryKey: J, queryFn: p, ...v.I, staleTime: 3e5, gcTime: 9e5, retry: !1 }),
            (O[15] = J),
            (O[16] = p),
            (O[17] = m))
          : (m = O[17]))
      let { data: X, dataUpdatedAt: ee, error: et, refetch: es } = (0, l.I)(m)
      O[18] !== L || O[19] !== X || O[20] !== B || O[21] !== z || O[22] !== $
        ? ((h = {
            mutationFn: async (e) => {
              if (X?.source_url == null) throw Error("Configure a Hosted source before validating")
              let t = new AbortController()
              return (
                W.current?.abort(),
                (W.current = t),
                (0, j.B)({
                  accountId: L,
                  profileId: z,
                  source: { source_url: X.source_url },
                  getFeedId: () => Promise.resolve(B),
                  signal: t.signal,
                  onRequestError: (e) => {
                    t.signal.aborted || (0, A.Nd)($, "hosted_validate", e)
                  },
                })
                  .then((t) => ({ result: t, dataUpdatedAt: e }))
                  .finally(() => {
                    W.current === t && (W.current = null)
                  })
              )
            },
            retry: !1,
            gcTime: 0,
          }),
          (O[18] = L),
          (O[19] = X),
          (O[20] = B),
          (O[21] = z),
          (O[22] = $),
          (O[23] = h))
        : (h = O[23])
      let { mutate: ei, data: en, isPending: er, error: el, variables: ea, reset: eo } = (0, g.n)(h),
        ed = en?.dataUpdatedAt === ee ? en.result : void 0
      O[24] !== z || O[25] !== ed ? ((P = (0, j.Rj)(ed, z)), (O[24] = z), (O[25] = ed), (O[26] = P)) : (P = O[26])
      let eu = P
      O[27] !== H || O[28] !== Y
        ? ((M = function (e) {
            if (y.FetchError.hasStatus(e, 403) && "business_profile_merchant_agreement_required" === e.errorCode) {
              let e = new URLSearchParams(H)
              ;(e.set("hosted", "1"), Y(e))
            }
          }),
          (O[27] = H),
          (O[28] = Y),
          (O[29] = M))
        : (M = O[29])
      let ec = M
      ;(O[30] !== L || O[31] !== B || O[32] !== z || O[33] !== $
        ? ((N = () =>
            x.Request.safePost(
              "/shopping/business-profiles/{business_profile_id}/feeds/{feed_id}/hosted-url/schedule/disable",
              {
                additionalHeaders: { "ChatGPT-Account-ID": L },
                parameters: { path: { business_profile_id: z, feed_id: B } },
                expectedErrorStatuses: [401, 403, 404, 409],
              },
            ).catch((0, A.Z)($, "hosted_schedule_disable"))),
          (O[30] = L),
          (O[31] = B),
          (O[32] = z),
          (O[33] = $),
          (O[34] = N))
        : (N = O[34]),
        O[35] !== L || O[36] !== B || O[37] !== z || O[38] !== Z || O[39] !== J
          ? ((C = () => {
              ;(Z.setQueryData(J, k),
                Z.invalidateQueries({
                  queryKey: ["business-profiles", L, z, "feed-connection-summaries"],
                  predicate: (e) => Array.isArray(e.queryKey[4]) && e.queryKey[4].includes(B),
                }))
            }),
            (O[35] = L),
            (O[36] = B),
            (O[37] = z),
            (O[38] = Z),
            (O[39] = J),
            (O[40] = C))
          : (C = O[40]),
        O[41] !== N || O[42] !== C
          ? ((R = { mutationFn: N, onSuccess: C, retry: !1, gcTime: 0 }), (O[41] = N), (O[42] = C), (O[43] = R))
          : (R = O[43]))
      let { mutate: ef, isPending: ep, error: em } = (0, g.n)(R)
      ;(O[44] !== L || O[45] !== B || O[46] !== z || O[47] !== $
        ? ((q = (e) => {
            let { createRequestId: t } = e
            return x.Request.safePost(
              "/shopping/business-profiles/{business_profile_id}/feeds/{feed_id}/hosted-url/runs",
              {
                additionalHeaders: { "ChatGPT-Account-ID": L },
                parameters: { path: { business_profile_id: z, feed_id: B } },
                requestBody: { create_request_id: t },
                expectedErrorStatuses: [400, 401, 403, 404, 409, 422],
              },
            ).catch((0, A.Z)($, "hosted_run_create"))
          }),
          (O[44] = L),
          (O[45] = B),
          (O[46] = z),
          (O[47] = $),
          (O[48] = q))
        : (q = O[48]),
        O[49] !== L || O[50] !== B || O[51] !== z || O[52] !== Z
          ? ((I = () => {
              Z.invalidateQueries({
                queryKey: ["business-profiles", L, z],
                predicate: (e) =>
                  ("feed-connection-summaries" === e.queryKey[3] &&
                    Array.isArray(e.queryKey[4]) &&
                    e.queryKey[4].includes(B)) ||
                  ("feed-uploads" === e.queryKey[3] && e.queryKey[4] === B) ||
                  (e.queryKey[3] === B && "uploads" === e.queryKey[4]),
              })
            }),
            (O[49] = L),
            (O[50] = B),
            (O[51] = z),
            (O[52] = Z),
            (O[53] = I))
          : (I = O[53]),
        O[54] !== q || O[55] !== I
          ? ((E = { mutationFn: q, onSuccess: I, retry: !1, gcTime: 0 }), (O[54] = q), (O[55] = I), (O[56] = E))
          : (E = O[56]))
      let { mutate: eh, isPending: eg, error: e_, variables: ex } = (0, g.n)(E)
      return (
        O[57] === Symbol.for("react.memo_cache_sentinel")
          ? ((U = (0, i.jsx)(f.X.Header, {
              title: (0, i.jsx)(o.A, { id: "businessProfiles.feeds.hosted.section", defaultMessage: "Hosted URL" }),
            })),
            (O[57] = U))
          : (U = O[57]),
        O[58] !== et || O[59] !== es
          ? ((T = null != et ? (0, i.jsx)(S.AB, { error: et, onRetry: () => void es() }) : null),
            (O[58] = et),
            (O[59] = es),
            (O[60] = T))
          : (T = O[60]),
        O[61] !== X || O[62] !== et
          ? ((F =
              null == et && null == X
                ? (0, i.jsx)("p", {
                    role: "status",
                    children: (0, i.jsx)(o.A, {
                      id: "businessProfiles.feeds.hosted.loading",
                      defaultMessage: "Loading source settings\u2026",
                    }),
                  })
                : null),
            (O[61] = X),
            (O[62] = et),
            (O[63] = F))
          : (F = O[63]),
        O[64] !== X ||
        O[65] !== ee ||
        O[66] !== et ||
        O[67] !== ec ||
        O[68] !== K ||
        O[69] !== H ||
        O[70] !== ef ||
        O[71] !== em ||
        O[72] !== ep ||
        O[73] !== z ||
        O[74] !== eo ||
        O[75] !== eh ||
        O[76] !== e_ ||
        O[77] !== ex?.retry ||
        O[78] !== eg ||
        O[79] !== Y ||
        O[80] !== ei ||
        O[81] !== eu ||
        O[82] !== er ||
        O[83] !== ed ||
        O[84] !== el ||
        O[85] !== ea
          ? ((D =
              null == et && null != X
                ? (0, i.jsxs)(i.Fragment, {
                    children: [
                      null == X.source_url
                        ? (0, i.jsx)("p", {
                            className: "text-sm text-secondary",
                            children: (0, i.jsx)(o.A, {
                              id: "businessProfiles.feeds.hosted.empty",
                              defaultMessage: "Fetch your feed from a URL once or on a schedule",
                            }),
                          })
                        : (0, i.jsxs)(i.Fragment, {
                            children: [
                              (0, i.jsx)("p", { className: "text-sm break-words select-text", children: X.source_url }),
                              (0, i.jsx)("p", {
                                className: "text-sm text-secondary",
                                children: (0, i.jsx)(o.A, {
                                  id: "businessProfiles.feeds.hosted.scheduleStatus",
                                  defaultMessage:
                                    "{frequency, select, hourly {Hourly refresh} daily {Daily refresh} weekly {Weekly refresh} biweekly {Refresh every two weeks} other {One-time}}{paused, select, yes { \xb7 Paused} other {}}",
                                  values: {
                                    frequency: X.recurring_schedule?.frequency ?? "once",
                                    paused: X.recurring_schedule?.enabled === !1 ? "yes" : "no",
                                  },
                                }),
                              }),
                            ],
                          }),
                      (0, i.jsxs)("div", {
                        className: "flex flex-wrap items-center gap-2 select-none",
                        children: [
                          (0, i.jsx)(b.d, {
                            color: "secondary",
                            disabled: eg || ep,
                            onClick: () => {
                              let e = new URLSearchParams(H)
                              ;(e.set("hosted", "1"), Y(e))
                            },
                            children: (0, i.jsx)(o.A, {
                              id: "businessProfiles.feeds.hosted.configure",
                              defaultMessage: "Configure URL",
                            }),
                          }),
                          null != X.source_url
                            ? (0, i.jsx)(b.d, {
                                color: "secondary",
                                loading: eg || er,
                                disabled: eg || er || ep,
                                onClick: () => {
                                  null != Q.current || eu
                                    ? (null == Q.current && (Q.current = crypto.randomUUID()),
                                      eh(
                                        { createRequestId: Q.current, retry: null != e_ },
                                        {
                                          onError: ec,
                                          onSuccess: (e) => {
                                            ;((Q.current = null), eo(), K(e.upload_id))
                                            let t = new URLSearchParams(H)
                                            ;(t.delete("run"),
                                              t.delete("upload_cursor"),
                                              t.set("upload_id", e.upload_id),
                                              Y(t))
                                          },
                                        },
                                      ))
                                    : ei(ee, { onError: ec })
                                },
                                children:
                                  null != e_ || eg || eu
                                    ? (0, i.jsx)(o.A, {
                                        id: "businessProfiles.feeds.hosted.runNow",
                                        defaultMessage: "{retry, select, yes {Retry run} other {Run now}}",
                                        values: { retry: null != e_ || (eg && ex?.retry) ? "yes" : "no" },
                                      })
                                    : (0, i.jsx)(o.A, {
                                        id: "businessProfiles.feeds.validateProducts",
                                        defaultMessage: "Validate",
                                      }),
                              })
                            : null,
                          X.recurring_schedule?.enabled
                            ? (0, i.jsx)(b.d, {
                                color: "secondary",
                                loading: ep,
                                disabled: ep || eg,
                                onClick: () => {
                                  ;(W.current?.abort(), eo(), ef())
                                },
                                children: (0, i.jsx)(o.A, {
                                  id: "businessProfiles.feeds.hosted.pause",
                                  defaultMessage: "Pause schedule",
                                }),
                              })
                            : null,
                        ],
                      }),
                      (0, i.jsx)(w.B, { validation: ed, error: ea === ee ? el : null, profileId: z }),
                      null != em ? (0, i.jsx)(S.AB, { error: em }) : null,
                      null != e_ ? (0, i.jsx)(S.AB, { error: e_ }) : null,
                    ],
                  })
                : null),
            (O[64] = X),
            (O[65] = ee),
            (O[66] = et),
            (O[67] = ec),
            (O[68] = K),
            (O[69] = H),
            (O[70] = ef),
            (O[71] = em),
            (O[72] = ep),
            (O[73] = z),
            (O[74] = eo),
            (O[75] = eh),
            (O[76] = e_),
            (O[77] = ex?.retry),
            (O[78] = eg),
            (O[79] = Y),
            (O[80] = ei),
            (O[81] = eu),
            (O[82] = er),
            (O[83] = ed),
            (O[84] = el),
            (O[85] = ea),
            (O[86] = D))
          : (D = O[86]),
        O[87] !== T || O[88] !== F || O[89] !== D
          ? ((V = (0, i.jsxs)(f.X, { children: [U, (0, i.jsxs)(f.X.Content, { children: [T, F, D] })] })),
            (O[87] = T),
            (O[88] = F),
            (O[89] = D),
            (O[90] = V))
          : (V = O[90]),
        V
      )
    }
    function k(e) {
      return e?.recurring_schedule == null ? e : { ...e, recurring_schedule: { ...e.recurring_schedule, enabled: !1 } }
    }
    var M = s("oXx6"),
      N = s("JyQW"),
      C = s("NFGs"),
      R = s.n(C),
      q = s("H5Qk"),
      I = s("AWNZ"),
      E = s("ZEx5"),
      U = s("v2mk"),
      T = s("C1dV"),
      F = s("X7jl"),
      D = s("Tox4"),
      V = s("neoc"),
      O = s("G6H4")
    function L(e) {
      let t,
        s,
        a,
        u,
        c,
        p,
        m,
        h,
        g,
        _,
        y,
        b,
        j,
        w,
        A,
        P = (0, n.c)(64),
        { accountId: k, profileId: M, feedId: N, acceptedUploadId: C, acceptedAt: U, adminView: F } = e,
        [D, V] = (0, d.ok)(),
        O = (0, r.jE)()
      P[0] !== D ? ((t = D.get("upload_cursor")), (P[0] = D), (P[1] = t)) : (t = P[1])
      let L = t
      P[2] !== F || P[3] !== D
        ? ((s = null == F ? D.get("run") : null), (P[2] = F), (P[3] = D), (P[4] = s))
        : (s = P[4])
      let B = s
      P[5] !== D ? ((a = D.get("upload_id")), (P[5] = D), (P[6] = a)) : (a = P[6])
      let Q = a,
        Z = null
      if (null != B) {
        let e
        ;(P[7] !== B ? ((e = { kind: "run", id: B }), (P[7] = B), (P[8] = e)) : (e = P[8]), (Z = e))
      } else if (null != Q) {
        let e
        ;(P[9] !== Q ? ((e = { kind: "upload", id: Q }), (P[9] = Q), (P[10] = e)) : (e = P[10]), (Z = e))
      }
      P[11] !== k || P[12] !== F || P[13] !== L || P[14] !== N || P[15] !== M
        ? ((u = ["business-profiles", k, M, "feed-uploads", N, L, ...(0, T.Ot)(F)]),
          (P[11] = k),
          (P[12] = F),
          (P[13] = L),
          (P[14] = N),
          (P[15] = M),
          (P[16] = u))
        : (u = P[16])
      let J = u
      ;(P[17] !== J
        ? ((c = (e, t) =>
            t?.queryKey.length === J.length && t.queryKey.every((e, t) => 5 === t || e === J[t]) ? e : void 0),
          (P[17] = J),
          (P[18] = c))
        : (c = P[18]),
        P[19] !== C || P[20] !== k || P[21] !== F || P[22] !== L || P[23] !== N || P[24] !== M || P[25] !== O
          ? ((p = async (e) => {
              let { signal: t, queryKey: s } = e,
                i = O.getQueryData(s),
                n = new Map(
                  O.getQueryCache()
                    .findAll({ queryKey: ["business-profiles", k, M, "feed-connection-summaries"] })
                    .map(G),
                ),
                r = await x.Request.safeGet(
                  "/shopping/business-profiles/{business_profile_id}/feeds/{feed_id}/uploads",
                  {
                    additionalHeaders: { "ChatGPT-Account-ID": k },
                    parameters: {
                      path: { business_profile_id: M, feed_id: N },
                      query: { limit: 10, cursor: L ?? void 0, ...(0, T.C0)(F) },
                    },
                    expectedIdentity: F,
                    expectedErrorStatuses: [400, 401, 403, 404],
                    signal: t,
                  },
                ),
                l = R()(r.items, K)
              return (
                r.items.some((e) =>
                  W(
                    i?.items.find((t) => t.upload_id === e.upload_id)?.status ??
                      (e.upload_id === C ? "received" : void 0),
                    e.status,
                  ),
                )
                  ? H(O, k, M, N, F)
                  : null == L &&
                    null != l &&
                    !i?.items.some((e) => e.upload_id === l.upload_id) &&
                    W("processing", l.status) &&
                    H(O, k, M, N, F, { summaryVersions: n, upload: l }),
                r
              )
            }),
            (P[19] = C),
            (P[20] = k),
            (P[21] = F),
            (P[22] = L),
            (P[23] = N),
            (P[24] = M),
            (P[25] = O),
            (P[26] = p))
          : (p = P[26]),
        P[27] !== J || P[28] !== c || P[29] !== p
          ? ((m = {
              queryKey: J,
              placeholderData: c,
              queryFn: p,
              ...v.I,
              staleTime: 3e5,
              gcTime: 9e5,
              retry: !1,
              refetchInterval: z,
              refetchIntervalInBackground: !1,
            }),
            (P[27] = J),
            (P[28] = c),
            (P[29] = p),
            (P[30] = m))
          : (m = P[30]))
      let { data: X, error: ee, isFetching: et, isPlaceholderData: es, refetch: ei } = (0, l.I)(m)
      return (
        P[31] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, i.jsx)(o.A, { id: "businessProfiles.feeds.runs", defaultMessage: "Upload history" })),
            (P[31] = h))
          : (h = P[31]),
        P[32] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, i.jsx)(o.A, { id: "businessProfiles.feeds.refreshHistory", defaultMessage: "Refresh history" })),
            (P[32] = g))
          : (g = P[32]),
        P[33] !== et || P[34] !== ei
          ? ((_ = (0, i.jsx)(f.X.Header, {
              title: h,
              actions: (0, i.jsx)(S.gh, { color: "ghost", disabled: et, refresh: ei, children: g }),
            })),
            (P[33] = et),
            (P[34] = ei),
            (P[35] = _))
          : (_ = P[35]),
        P[36] !== ee || P[37] !== ei
          ? ((y = null != ee ? (0, i.jsx)(S.AB, { error: ee, onRetry: () => void ei() }) : null),
            (P[36] = ee),
            (P[37] = ei),
            (P[38] = y))
          : (y = P[38]),
        P[39] !== X || P[40] !== ee
          ? ((b =
              null == ee && null == X
                ? (0, i.jsx)("p", {
                    role: "status",
                    children: (0, i.jsx)(o.A, {
                      id: "businessProfiles.feeds.loadingRuns",
                      defaultMessage: "Loading uploads\u2026",
                    }),
                  })
                : null),
            (P[39] = X),
            (P[40] = ee),
            (P[41] = b))
          : (b = P[41]),
        P[42] !== U ||
        P[43] !== C ||
        P[44] !== k ||
        P[45] !== F ||
        P[46] !== L ||
        P[47] !== X ||
        P[48] !== ee ||
        P[49] !== N ||
        P[50] !== et ||
        P[51] !== es ||
        P[52] !== D ||
        P[53] !== M ||
        P[54] !== Z ||
        P[55] !== V
          ? ((j =
              null == ee && null != X
                ? (0, i.jsxs)(i.Fragment, {
                    children: [
                      0 === X.items.length
                        ? (0, i.jsx)("p", {
                            className: "text-sm text-secondary",
                            children: (0, i.jsx)(o.A, {
                              id: "businessProfiles.feeds.noRuns",
                              defaultMessage: "No uploads yet",
                            }),
                          })
                        : (0, i.jsx)(E.t, {
                            children: X.items.map((e) =>
                              (0, i.jsx)(
                                I.kG,
                                {
                                  label: (0, i.jsx)(q.XU, {
                                    value: e.uploaded_at,
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                    hour: "numeric",
                                    minute: "numeric",
                                  }),
                                  description: (0, i.jsx)(Y, { status: e.status }),
                                  onClick: () => {
                                    let t = new URLSearchParams(D)
                                    ;(t.delete("run"), t.set("upload_id", e.upload_id), V(t))
                                  },
                                },
                                e.upload_id,
                              ),
                            ),
                          }),
                      (0, i.jsx)(S.ly, {
                        cursor: L,
                        nextCursor: X.next_cursor,
                        isFetching: et,
                        isPlaceholderData: es,
                        onNavigate: (e) => {
                          let t = new URLSearchParams(D)
                          ;(null == e ? t.delete("upload_cursor") : t.set("upload_cursor", e), V(t))
                        },
                      }),
                      null != Z
                        ? (0, i.jsx)(
                            $,
                            {
                              accountId: k,
                              profileId: M,
                              feedId: N,
                              selection: Z,
                              adminView: F,
                              acceptedAt: "upload" === Z.kind && Z.id === C ? U : null,
                            },
                            `${Z.kind}:${Z.id}`,
                          )
                        : null,
                    ],
                  })
                : null),
            (P[42] = U),
            (P[43] = C),
            (P[44] = k),
            (P[45] = F),
            (P[46] = L),
            (P[47] = X),
            (P[48] = ee),
            (P[49] = N),
            (P[50] = et),
            (P[51] = es),
            (P[52] = D),
            (P[53] = M),
            (P[54] = Z),
            (P[55] = V),
            (P[56] = j))
          : (j = P[56]),
        P[57] !== y || P[58] !== b || P[59] !== j
          ? ((w = (0, i.jsxs)(f.X.Content, { children: [y, b, j] })),
            (P[57] = y),
            (P[58] = b),
            (P[59] = j),
            (P[60] = w))
          : (w = P[60]),
        P[61] !== _ || P[62] !== w
          ? ((A = (0, i.jsxs)(f.X, { children: [_, w] })), (P[61] = _), (P[62] = w), (P[63] = A))
          : (A = P[63]),
        A
      )
    }
    function z(e) {
      return null == e.state.error && !!e.state.data?.items.some(B) && 3e3
    }
    function B(e) {
      return ["received", "scanning", "processing"].includes(e.status)
    }
    function K(e) {
      return Date.parse(e.uploaded_at)
    }
    function G(e) {
      return [e.queryHash, e.state.dataUpdateCount]
    }
    function $(e) {
      let t,
        s,
        d,
        u,
        c,
        f,
        p,
        m,
        h,
        g,
        _,
        b = (0, n.c)(56),
        { accountId: j, profileId: w, feedId: A, selection: P, acceptedAt: k, adminView: M } = e,
        N = (0, r.jE)(),
        C = "run" === P.kind ? "feed-run" : "feed-upload"
      ;(b[0] !== j || b[1] !== M || b[2] !== A || b[3] !== w || b[4] !== P.id || b[5] !== C
        ? ((t = ["business-profiles", j, w, C, A, P.id, ...(0, T.Ot)(M)]),
          (b[0] = j),
          (b[1] = M),
          (b[2] = A),
          (b[3] = w),
          (b[4] = P.id),
          (b[5] = C),
          (b[6] = t))
        : (t = b[6]),
        b[7] !== k ||
        b[8] !== j ||
        b[9] !== M ||
        b[10] !== A ||
        b[11] !== w ||
        b[12] !== N ||
        b[13] !== P.id ||
        b[14] !== P.kind
          ? ((s = async (e) => {
              let { signal: t, queryKey: s } = e,
                i = N.getQueryData(s),
                n = await ("run" === P.kind
                  ? x.Request.safeGet("/shopping/feeds/{feed_id}/runs/{run_id}", {
                      additionalHeaders: { "ChatGPT-Account-ID": j },
                      parameters: {
                        path: { feed_id: A, run_id: P.id },
                        query: { business_profile_id: w, feed_type: "snapshot", include_upload_observation: !0 },
                      },
                      expectedIdentity: M,
                      expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 429],
                      signal: t,
                    }).then(Q)
                  : x.Request.safeGet(
                      "/shopping/business-profiles/{business_profile_id}/feeds/{feed_id}/uploads/{upload_id}",
                      {
                        additionalHeaders: { "ChatGPT-Account-ID": j },
                        parameters: {
                          path: { business_profile_id: w, feed_id: A, upload_id: P.id },
                          query: (0, T.C0)(M),
                        },
                        expectedIdentity: M,
                        expectedErrorStatuses: [401, 403, 404],
                        signal: t,
                      },
                    ))
              if ("upload" === P.kind && null != k && null == i) {
                let e = { queryKey: ["business-profiles", j, w, "feed-uploads", A, null, ...(0, T.Ot)(M)], exact: !0 },
                  t = N.getQueryData(e.queryKey)
                t?.items.some((e) => e.upload_id === P.id) || N.invalidateQueries(e)
              }
              return (W(i?.status ?? (null != k ? "received" : void 0), n.status) && H(N, j, w, A, M), n)
            }),
            (b[7] = k),
            (b[8] = j),
            (b[9] = M),
            (b[10] = A),
            (b[11] = w),
            (b[12] = N),
            (b[13] = P.id),
            (b[14] = P.kind),
            (b[15] = s))
          : (s = b[15]),
        b[16] !== k
          ? ((d = (e) => {
              let t = e.state.error
              return y.FetchError.hasStatus(t, 404) && null != k && e.state.errorUpdatedAt - k < 6e4
                ? 3e3
                : !!(null == t && ["received", "scanning", "processing"].includes(e.state.data?.status ?? "")) && 3e3
            }),
            (b[16] = k),
            (b[17] = d))
          : (d = b[17]),
        b[18] !== t || b[19] !== s || b[20] !== d
          ? ((u = { queryKey: t, queryFn: s, ...v.I, staleTime: 3e5, gcTime: 9e5, retry: !1, refetchInterval: d }),
            (b[18] = t),
            (b[19] = s),
            (b[20] = d),
            (b[21] = u))
          : (u = b[21]))
      let { data: R, error: q, errorUpdatedAt: I, isFetching: E, refetch: U } = (0, l.I)(u),
        [D, V] = (0, a.useState)(!1),
        O = ("upload" === P.kind && y.FetchError.hasStatus(q, 404)) || (D && E && null == R)
      if ((O !== D && V(O), O)) {
        let e,
          t,
          s,
          n,
          r = null != k && I - k < 6e4
        return (
          b[22] !== r
            ? ((e = (0, i.jsx)("p", {
                children: r
                  ? (0, i.jsx)(o.A, {
                      id: "businessProfiles.feeds.waitingForHistory",
                      defaultMessage: "Run accepted; waiting for processing status\u2026",
                    })
                  : (0, i.jsx)(o.A, {
                      id: "businessProfiles.feeds.historyUnavailable",
                      defaultMessage: "Processing status is not available yet; check again",
                    }),
              })),
              (b[22] = r),
              (b[23] = e))
            : (e = b[23]),
          b[24] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, i.jsx)(o.A, { id: "businessProfiles.feeds.checkStatus", defaultMessage: "Check status" })),
              (b[24] = t))
            : (t = b[24]),
          b[25] !== E || b[26] !== U
            ? ((s = (0, i.jsx)(S.gh, { color: "secondary", disabled: E, refresh: U, children: t })),
              (b[25] = E),
              (b[26] = U),
              (b[27] = s))
            : (s = b[27]),
          b[28] !== e || b[29] !== s
            ? ((n = (0, i.jsxs)("div", { className: "flex flex-col gap-2", role: "status", children: [e, s] })),
              (b[28] = e),
              (b[29] = s),
              (b[30] = n))
            : (n = b[30]),
          n
        )
      }
      if (null != q) {
        let e, t
        return (
          b[31] !== U ? ((e = () => void U()), (b[31] = U), (b[32] = e)) : (e = b[32]),
          b[33] !== q || b[34] !== e
            ? ((t = (0, i.jsx)(S.AB, { error: q, onRetry: e })), (b[33] = q), (b[34] = e), (b[35] = t))
            : (t = b[35]),
          t
        )
      }
      if (null == R) {
        let e
        return (
          b[36] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)("p", {
                role: "status",
                children: (0, i.jsx)(o.A, {
                  id: "businessProfiles.feeds.loadingRun",
                  defaultMessage: "Loading run\u2026",
                }),
              })),
              (b[36] = e))
            : (e = b[36]),
          e
        )
      }
      return (
        b[37] !== P.id
          ? ((c = (0, i.jsx)("p", { className: "text-sm select-text", children: P.id })), (b[37] = P.id), (b[38] = c))
          : (c = b[38]),
        b[39] !== R.status ? ((f = (0, i.jsx)(Y, { status: R.status })), (b[39] = R.status), (b[40] = f)) : (f = b[40]),
        b[41] !== R.rows_accepted || b[42] !== R.rows_rejected
          ? ((p =
              null != R.rows_accepted && null != R.rows_rejected
                ? (0, i.jsx)("p", {
                    children: (0, i.jsx)(o.A, {
                      id: "businessProfiles.feeds.rowCounts",
                      defaultMessage: "{accepted, number} accepted \xb7 {rejected, number} rejected",
                      values: { accepted: R.rows_accepted, rejected: R.rows_rejected },
                    }),
                  })
                : null),
            (b[41] = R.rows_accepted),
            (b[42] = R.rows_rejected),
            (b[43] = p))
          : (p = b[43]),
        b[44] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, i.jsx)("p", {
              className: "text-sm text-secondary",
              children: (0, i.jsx)(o.A, {
                id: "businessProfiles.feeds.indexingStatus",
                defaultMessage: "Products may take time to appear after processing",
              }),
            })),
            (b[44] = m))
          : (m = b[44]),
        b[45] !== R.diagnostics.length || b[46] !== R.status
          ? ((h =
              0 === R.diagnostics.length && ["failed", "completed_with_errors"].includes(R.status)
                ? (0, i.jsx)(F.E, { code: "unclassified" })
                : null),
            (b[45] = R.diagnostics.length),
            (b[46] = R.status),
            (b[47] = h))
          : (h = b[47]),
        b[48] !== R
          ? ((g = R.diagnostics.map((e, t) =>
              (0, i.jsx)(
                Z,
                { diagnostic: e, hosted: "upload_id" in R && R.upload_id.startsWith("hosted_") },
                `${e.code}:${e.field}:${t}`,
              ),
            )),
            (b[48] = R),
            (b[49] = g))
          : (g = b[49]),
        b[50] !== h || b[51] !== g || b[52] !== c || b[53] !== f || b[54] !== p
          ? ((_ = (0, i.jsxs)("div", {
              className: "flex flex-col gap-2",
              role: "status",
              children: [c, f, p, m, h, g],
            })),
            (b[50] = h),
            (b[51] = g),
            (b[52] = c),
            (b[53] = f),
            (b[54] = p),
            (b[55] = _))
          : (_ = b[55]),
        _
      )
    }
    function Q(e) {
      return {
        status: e.status,
        rows_accepted: e.rows_accepted,
        rows_rejected: e.rows_rejected,
        diagnostics: e.diagnostics ?? [],
      }
    }
    function W(e, t) {
      return (
        ["received", "scanning", "processing"].includes(e ?? "") &&
        ["completed", "completed_with_errors", "failed", "skipped"].includes(t)
      )
    }
    function H(e, t, s, i, n, r) {
      let l = (0, T.Ot)(n)
      e.invalidateQueries(
        {
          queryKey: ["business-profiles", t, s],
          predicate: (t) => {
            let s = t.queryKey,
              n = "feed-connection-summaries" === s[3] && Array.isArray(s[4]) && s[4].includes(i),
              a = s[3] === i && "uploads" === s[4],
              o = n ? 5 : 6
            if (!(n || a) || s.length !== o + l.length || !l.every((e, t) => s[o + t] === e)) return !1
            if (null != r) {
              if (t.state.isInvalidated) return !1
              let n = Date.parse(r.upload.uploaded_at)
              if (a) {
                let t = e.getQueryData(s)
                if (null == t || ("number" == typeof s[5] && n < Date.now() - 24 * s[5] * 60 * 60 * 1e3)) return !1
                let i = R()(t.uploads, (e) => Date.parse(e.uploaded_at))
                return (
                  null == i ||
                  n > Date.parse(i.uploaded_at) ||
                  (n === Date.parse(i.uploaded_at) && r.upload.status !== i.status)
                )
              }
              let l = e.getQueryData(s)
              if (
                !l?.some((e) => {
                  if (e.feed_id !== i) return !1
                  let s = e.connection_status
                  if (s?.latest_upload_at != null) {
                    let e = Date.parse(s.latest_upload_at)
                    return n > e || (n === e && r.upload.status !== s.latest_upload_status)
                  }
                  return (
                    r.summaryVersions.get(t.queryHash) === t.state.dataUpdateCount &&
                    W(e.connection_status?.latest_upload_status ?? void 0, "completed")
                  )
                })
              )
                return !1
            }
            return !0
          },
        },
        { cancelRefetch: !1 },
      )
    }
    function Y(e) {
      let t,
        s,
        r,
        l,
        a = (0, n.c)(10),
        { status: d } = e,
        u = "scanning" !== d
      a[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, i.jsx)(o.A, {
            id: "businessProfiles.feeds.sftp.processingDelay",
            defaultMessage: "Your upload may take about 5 minutes to start processing.",
          })),
          (a[0] = t))
        : (t = a[0])
      let c = "scanning" === d ? 0 : void 0,
        f = "scanning" === d ? "cursor-help underline decoration-dotted underline-offset-4" : void 0
      return (
        a[1] !== d
          ? ((s = (0, i.jsx)(o.A, {
              id: "businessProfiles.feeds.processingState",
              defaultMessage:
                "{status, select, uploading {Waiting for upload} received {Upload accepted} scanning {Waiting for processing} processing {Validating and publishing} completed {Feed processed} completed_with_errors {Processed with rejected rows or warnings} failed {Processing failed} skipped {Processing skipped} other {Status unavailable}}",
              values: { status: d },
            })),
            (a[1] = d),
            (a[2] = s))
          : (s = a[2]),
        a[3] !== c || a[4] !== f || a[5] !== s
          ? ((r = (0, i.jsx)("span", { tabIndex: c, className: f, children: s })),
            (a[3] = c),
            (a[4] = f),
            (a[5] = s),
            (a[6] = r))
          : (r = a[6]),
        a[7] !== u || a[8] !== r
          ? ((l = (0, i.jsx)(N.m, { disabled: u, content: t, children: r })), (a[7] = u), (a[8] = r), (a[9] = l))
          : (l = a[9]),
        l
      )
    }
    function Z(e) {
      let t,
        s,
        r,
        l,
        a = (0, n.c)(13),
        { diagnostic: d, hosted: u } = e
      return (
        a[0] !== d.code || a[1] !== d.format_reason || a[2] !== u
          ? ((t =
              "unsupported_file_type" === d.code
                ? (0, i.jsxs)(i.Fragment, {
                    children: [
                      (0, i.jsx)(V.Z, { reason: d.format_reason, hosted: u }),
                      (0, i.jsx)("p", {
                        children: (0, i.jsx)(V.Z, { action: !0, reason: d.format_reason, hosted: u }),
                      }),
                      null == d.format_reason ? (0, i.jsx)(O.zQ, {}) : null,
                    ],
                  })
                : (0, i.jsxs)(i.Fragment, {
                    children: [
                      (0, i.jsx)(o.A, {
                        id: "businessProfiles.feeds.diagnosticWithFields",
                        defaultMessage:
                          "{code, select, missing_required_column {A required field is missing} invalid_value {A row contains an invalid value} invalid_gzip {The file could not be decompressed as gzip} unsupported_file_type {The file format is unsupported or could not be read} invalid_sftp_directory_layout {Check the SFTP upload directory} other {Processing reported an issue}}",
                        values: { code: d.code },
                      }),
                      (0, i.jsx)(F.E, { code: d.code }),
                    ],
                  })),
            (a[0] = d.code),
            (a[1] = d.format_reason),
            (a[2] = u),
            (a[3] = t))
          : (t = a[3]),
        a[4] !== d.code || a[5] !== d.field
          ? ((s =
              null != d.field
                ? (0, i.jsxs)("p", {
                    children: [
                      (0, i.jsx)(o.A, {
                        id: "businessProfiles.feeds.diagnosticField",
                        defaultMessage: "Field: {field}",
                        values: { field: d.field },
                      }),
                      (0, U.E)(d.code, "invalid_value", "missing_required_column")
                        ? (0, i.jsx)("span", { className: "block", children: (0, i.jsx)(D.g, { field: d.field }) })
                        : null,
                    ],
                  })
                : null),
            (a[4] = d.code),
            (a[5] = d.field),
            (a[6] = s))
          : (s = a[6]),
        a[7] !== d.rows_affected
          ? ((r =
              null != d.rows_affected
                ? (0, i.jsx)("p", {
                    children: (0, i.jsx)(o.A, {
                      id: "businessProfiles.feeds.diagnosticCount",
                      defaultMessage: "Affected rows: {count, number}",
                      values: { count: d.rows_affected },
                    }),
                  })
                : null),
            (a[7] = d.rows_affected),
            (a[8] = r))
          : (r = a[8]),
        a[9] !== t || a[10] !== s || a[11] !== r
          ? ((l = (0, i.jsxs)("div", { className: "text-sm select-text", children: [t, s, r] })),
            (a[9] = t),
            (a[10] = s),
            (a[11] = r),
            (a[12] = l))
          : (l = a[12]),
        l
      )
    }
    var J = s("VVBW"),
      X = s("sNdy")
    let ee = (0, c._)(async () => (await s.e(318589).then(() => s("hikh"))).FeedUploadFlow, {
        fallback: ({ onClose: e }) => (0, i.jsx)(J.a, { onExit: e }),
      }),
      et = (0, c._)(async () => (await s.e(138524).then(() => s("KfbV"))).FeedUpdate, {
        fallback: ({ onClose: e }) => (0, i.jsx)(J.a, { onExit: e }),
      })
    function es(e) {
      let t,
        s,
        c,
        g,
        _,
        x,
        y,
        b,
        v,
        j,
        w,
        A,
        k,
        N,
        C,
        R,
        q = (0, n.c)(146),
        { accountId: I, profileId: E, feedId: U, manager: T, onExit: F, adminView: D } = e,
        [V, O] = (0, d.ok)()
      q[0] !== I || q[1] !== D || q[2] !== T || q[3] !== F || q[4] !== V || q[5] !== O
        ? ((t = function (e) {
            return null != D
              ? (0, i.jsx)(i.Fragment, {})
              : (0, i.jsx)(p.K, {
                  accountId: I,
                  manager: T,
                  onExit:
                    F ??
                    (() => {
                      let e = new URLSearchParams(V)
                      ;(e.delete("upload"), e.delete("sftp"), e.delete("hosted"), O(e))
                    }),
                  children: e,
                })
          }),
          (q[0] = I),
          (q[1] = D),
          (q[2] = T),
          (q[3] = F),
          (q[4] = V),
          (q[5] = O),
          (q[6] = t))
        : (t = q[6])
      let z = t,
        [B, K] = (0, a.useState)(null)
      q[7] !== V ? ((s = V.get("upload")), (q[7] = V), (q[8] = s)) : (s = q[8])
      let G = s,
        $ = null == D && ("1" === G || "file" === G),
        Q = null == D && "1" === V.get("sftp")
      q[9] !== V || q[10] !== O
        ? ((c = function (e) {
            let t = new URLSearchParams(V)
            ;(t.delete("sftp"),
              t.delete("hosted"),
              t.delete("submitted_run"),
              e ? t.set("upload", "1") : t.delete("upload"),
              O(t))
          }),
          (q[9] = V),
          (q[10] = O),
          (q[11] = c))
        : (c = q[11])
      let W = c,
        H = (0, r.jE)()
      q[12] !== I || q[13] !== D || q[14] !== U || q[15] !== E
        ? ((g = (0, M.wW)(I, E, U, D)), (q[12] = I), (q[13] = D), (q[14] = U), (q[15] = E), (q[16] = g))
        : (g = q[16])
      let { data: Y, error: Z, refetch: es } = (0, l.I)(g),
        ei = (0, m.a)(Z)
      q[17] !== V || q[18] !== O
        ? ((_ = function (e) {
            let t = new URLSearchParams(V)
            ;(t.delete("hosted"), t.delete("upload"), e ? t.set("sftp", "1") : t.delete("sftp"), O(t))
          }),
          (q[17] = V),
          (q[18] = O),
          (q[19] = _))
        : (_ = q[19])
      let en = _
      q[20] !== V || q[21] !== $
        ? ((x = V.has("update") || ($ && "1" !== V.get("add"))), (q[20] = V), (q[21] = $), (q[22] = x))
        : (x = q[22])
      let er = x
      q[23] !== F || q[24] !== V || q[25] !== O
        ? ((y =
            F ??
            (() => {
              let e = new URLSearchParams(V)
              ;(e.delete("update"),
                e.delete("upload"),
                e.delete("hosted"),
                e.delete("sftp"),
                e.delete("submitted_run"),
                O(e))
            })),
          (q[23] = F),
          (q[24] = V),
          (q[25] = O),
          (q[26] = y))
        : (y = q[26])
      let el = y
      if (null == D && (er || $ || Q || "1" === V.get("hosted")) && null == Z && null == Y) {
        let e
        return (q[27] !== el ? ((e = (0, i.jsx)(J.a, { onExit: el })), (q[27] = el), (q[28] = e)) : (e = q[28]), e)
      }
      if (null == D && er && !Z && null != Y && !Y.archived) {
        let e, t, s
        return (
          q[29] !== I || q[30] !== Y.feed_id || q[31] !== E
            ? ((e = JSON.stringify([I, E, Y.feed_id])), (q[29] = I), (q[30] = Y.feed_id), (q[31] = E), (q[32] = e))
            : (e = q[32]),
          q[33] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (e) => K({ id: e, at: Date.now() })), (q[33] = t))
            : (t = q[33]),
          q[34] !== I || q[35] !== el || q[36] !== Y || q[37] !== T || q[38] !== e
            ? ((s = (0, i.jsx)(et, { accountId: I, manager: T, feed: Y, onAccepted: t, onClose: el }, e)),
              (q[34] = I),
              (q[35] = el),
              (q[36] = Y),
              (q[37] = T),
              (q[38] = e),
              (q[39] = s))
            : (s = q[39]),
          s
        )
      }
      if (null == D && Q && !ei && null != Y && !Y.archived) {
        let e, t, s, n, r
        return (
          q[40] !== Z || q[41] !== es
            ? ((e = null != Z ? (0, i.jsx)(S.AB, { error: Z, onRetry: () => void es() }) : null),
              (q[40] = Z),
              (q[41] = es),
              (q[42] = e))
            : (e = q[42]),
          q[43] !== W ? ((t = () => W(!0)), (q[43] = W), (q[44] = t)) : (t = q[44]),
          q[45] !== F || q[46] !== en
            ? ((s = F ?? (() => en(!1))), (q[45] = F), (q[46] = en), (q[47] = s))
            : (s = q[47]),
          q[48] !== I || q[49] !== Y.feed_id || q[50] !== T || q[51] !== s || q[52] !== t
            ? ((n = (0, i.jsx)(X.W, { accountId: I, manager: T, feedId: Y.feed_id, onBack: t, onClose: s })),
              (q[48] = I),
              (q[49] = Y.feed_id),
              (q[50] = T),
              (q[51] = s),
              (q[52] = t),
              (q[53] = n))
            : (n = q[53]),
          q[54] !== n || q[55] !== e
            ? ((r = (0, i.jsxs)("div", { className: "flex h-full min-h-0 flex-col", children: [e, n] })),
              (q[54] = n),
              (q[55] = e),
              (q[56] = r))
            : (r = q[56]),
          r
        )
      }
      if (null == D && "1" === V.get("hosted") && null == Z && null != Y && !Y.archived) {
        let e,
          t,
          s,
          n,
          r,
          l = `${I}:${T.profile.business_profile_id}:${Y.feed_id}`
        return (
          q[57] !== W ? ((e = () => W(!0)), (q[57] = W), (q[58] = e)) : (e = q[58]),
          q[59] !== F || q[60] !== V || q[61] !== O
            ? ((t = () => {
                if (null != F) return void F()
                let e = new URLSearchParams(V)
                ;(e.delete("hosted"), O(e))
              }),
              (q[59] = F),
              (q[60] = V),
              (q[61] = O),
              (q[62] = t))
            : (t = q[62]),
          q[63] !== I || q[64] !== F || q[65] !== V || q[66] !== E || q[67] !== H || q[68] !== O
            ? ((s = (e) => {
                if (null != F) return void F()
                K({ id: e, at: Date.now() })
                let t = new URLSearchParams(V)
                ;(t.delete("hosted"),
                  t.delete("upload"),
                  t.delete("run"),
                  t.delete("upload_cursor"),
                  t.delete("submitted_run"),
                  t.set("upload_id", e),
                  O(t),
                  H.invalidateQueries({ queryKey: ["business-profiles", I, E] }))
              }),
              (q[63] = I),
              (q[64] = F),
              (q[65] = V),
              (q[66] = E),
              (q[67] = H),
              (q[68] = O),
              (q[69] = s))
            : (s = q[69]),
          q[70] !== I || q[71] !== Y.feed_id || q[72] !== T || q[73] !== t || q[74] !== s || q[75] !== l || q[76] !== e
            ? ((n = (0, i.jsx)(
                h.i,
                { accountId: I, manager: T, feedId: Y.feed_id, onBack: e, onClose: t, onSubmitted: s },
                l,
              )),
              (q[70] = I),
              (q[71] = Y.feed_id),
              (q[72] = T),
              (q[73] = t),
              (q[74] = s),
              (q[75] = l),
              (q[76] = e),
              (q[77] = n))
            : (n = q[77]),
          q[78] !== z || q[79] !== n ? ((r = z(n)), (q[78] = z), (q[79] = n), (q[80] = r)) : (r = q[80]),
          r
        )
      }
      if (null == D && $ && null == Z && null != Y && !Y.archived) {
        let e,
          t,
          s,
          n,
          r,
          l,
          a,
          o = "file" === G,
          d = `${I}:${T.profile.business_profile_id}:${Y.feed_id}`
        return (
          q[81] !== Y.feed_id ? ((e = async () => Y.feed_id), (q[81] = Y.feed_id), (q[82] = e)) : (e = q[82]),
          q[83] !== F || q[84] !== W ? ((t = F ?? (() => W(!1))), (q[83] = F), (q[84] = W), (q[85] = t)) : (t = q[85]),
          q[86] !== en ? ((s = () => en(!0)), (q[86] = en), (q[87] = s)) : (s = q[87]),
          q[88] !== V || q[89] !== O
            ? ((n = () => {
                let e = new URLSearchParams(V)
                ;(e.delete("upload"), e.delete("sftp"), e.set("hosted", "1"), O(e))
              }),
              (q[88] = V),
              (q[89] = O),
              (q[90] = n))
            : (n = q[90]),
          q[91] !== F || q[92] !== V || q[93] !== O
            ? ((r = (e) => {
                if (null != F) return void F()
                let t = new URLSearchParams(V)
                ;(t.delete("upload"), t.delete("upload_id"), t.delete("submitted_run"), t.set("run", e), O(t))
              }),
              (q[91] = F),
              (q[92] = V),
              (q[93] = O),
              (q[94] = r))
            : (r = q[94]),
          q[95] !== I ||
          q[96] !== T ||
          q[97] !== e ||
          q[98] !== t ||
          q[99] !== s ||
          q[100] !== n ||
          q[101] !== r ||
          q[102] !== o ||
          q[103] !== d
            ? ((l = (0, i.jsx)(
                ee,
                {
                  startWithFile: o,
                  accountId: I,
                  manager: T,
                  getFeedId: e,
                  onClose: t,
                  onSftp: s,
                  onUseHosted: n,
                  onSubmitted: r,
                },
                d,
              )),
              (q[95] = I),
              (q[96] = T),
              (q[97] = e),
              (q[98] = t),
              (q[99] = s),
              (q[100] = n),
              (q[101] = r),
              (q[102] = o),
              (q[103] = d),
              (q[104] = l))
            : (l = q[104]),
          q[105] !== z || q[106] !== l ? ((a = z(l)), (q[105] = z), (q[106] = l), (q[107] = a)) : (a = q[107]),
          a
        )
      }
      ;(q[108] !== D || q[109] !== F || q[110] !== O
        ? ((b = F ?? (() => O(null == D ? {} : { view: "admin" }))),
          (q[108] = D),
          (q[109] = F),
          (q[110] = O),
          (q[111] = b))
        : (b = q[111]),
        q[112] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, i.jsx)(o.A, { id: "businessProfiles.feeds.back", defaultMessage: "All feeds" })), (q[112] = v))
          : (v = q[112]),
        q[113] !== b
          ? ((j = (0, i.jsx)(u.$, { color: "ghost", onClick: b, children: v })), (q[113] = b), (q[114] = j))
          : (j = q[114]),
        q[115] !== Z || q[116] !== es
          ? ((w = null != Z ? (0, i.jsx)(S.AB, { error: Z, onRetry: () => void es() }) : null),
            (q[115] = Z),
            (q[116] = es),
            (q[117] = w))
          : (w = q[117]),
        q[118] !== Z || q[119] !== Y
          ? ((A =
              null == Z && null == Y
                ? (0, i.jsx)("p", {
                    role: "status",
                    children: (0, i.jsx)(o.A, {
                      id: "businessProfiles.feeds.loadingFeed",
                      defaultMessage: "Loading feed\u2026",
                    }),
                  })
                : null),
            (q[118] = Z),
            (q[119] = Y),
            (q[120] = A))
          : (A = q[120]),
        q[121] !== Z || q[122] !== Y?.archived
          ? ((k =
              null == Z && Y?.archived
                ? (0, i.jsx)("p", {
                    role: "status",
                    children: (0, i.jsx)(o.A, {
                      id: "businessProfiles.feeds.archivedUnavailable",
                      defaultMessage: "This feed is no longer available",
                    }),
                  })
                : null),
            (q[121] = Z),
            (q[122] = Y?.archived),
            (q[123] = k))
          : (k = q[123]),
        q[124] !== B?.at ||
        q[125] !== B?.id ||
        q[126] !== I ||
        q[127] !== D ||
        q[128] !== Z ||
        q[129] !== Y ||
        q[130] !== V ||
        q[131] !== E ||
        q[132] !== O ||
        q[133] !== en
          ? ((N =
              null != Z || null == Y || Y.archived
                ? null
                : (0, i.jsxs)(i.Fragment, {
                    children: [
                      (0, i.jsx)(f.X.Header, {
                        title: (0, i.jsx)("span", { className: "select-text", children: Y.feed_id }),
                        actions:
                          null != D
                            ? void 0
                            : (0, i.jsx)(u.$, {
                                color: "primary",
                                onClick: () => {
                                  let e = new URLSearchParams(V)
                                  ;(e.set("update", "1"), O(e))
                                },
                                children: (0, i.jsx)(o.A, {
                                  id: "businessProfiles.feeds.updateProducts",
                                  defaultMessage: "Update products",
                                }),
                              }),
                      }),
                      null == D
                        ? (0, i.jsx)(
                            P,
                            {
                              accountId: I,
                              profileId: E,
                              feedId: Y.feed_id,
                              onAccepted: (e) => K({ id: e, at: Date.now() }),
                            },
                            `${I}:${E}:${Y.feed_id}`,
                          )
                        : null,
                      (0, i.jsx)(L, {
                        accountId: I,
                        profileId: E,
                        feedId: Y.feed_id,
                        acceptedUploadId: B?.id ?? null,
                        acceptedAt: B?.at ?? null,
                        adminView: D,
                      }),
                      null == D
                        ? (0, i.jsx)(u.$, {
                            color: "secondary",
                            onClick: () => en(!0),
                            children: (0, i.jsx)(o.A, {
                              id: "businessProfiles.feeds.sftp.connectTitle",
                              defaultMessage: "Connect with SFTP",
                            }),
                          })
                        : null,
                    ],
                  })),
            (q[124] = B?.at),
            (q[125] = B?.id),
            (q[126] = I),
            (q[127] = D),
            (q[128] = Z),
            (q[129] = Y),
            (q[130] = V),
            (q[131] = E),
            (q[132] = O),
            (q[133] = en),
            (q[134] = N))
          : (N = q[134]),
        q[135] !== j || q[136] !== w || q[137] !== A || q[138] !== k || q[139] !== N
          ? ((C = (0, i.jsxs)("div", { className: "flex min-w-0 flex-col gap-4", children: [j, w, A, k, N] })),
            (q[135] = j),
            (q[136] = w),
            (q[137] = A),
            (q[138] = k),
            (q[139] = N),
            (q[140] = C))
          : (C = q[140]))
      let ea = C
      return (
        q[141] !== D || q[142] !== el || q[143] !== ea || q[144] !== er
          ? ((R =
              null == D && er
                ? (0, i.jsx)(J.I, {
                    onExit: el,
                    children: (0, i.jsx)("div", { className: "m-auto w-full max-w-xl px-8 py-20", children: ea }),
                  })
                : ea),
            (q[141] = D),
            (q[142] = el),
            (q[143] = ea),
            (q[144] = er),
            (q[145] = R))
          : (R = q[145]),
        R
      )
    }
  },
  gRkg(e, t, s) {
    var i = s("alUj"),
      n = s("niyd"),
      r = s("Bzbu"),
      l = s("Uokk"),
      a = s("MM0V"),
      o = s("HOLv"),
      d = s("NoEg"),
      u = s("v2mk"),
      c = s("G6H4")
    function f(e) {
      let { field: t, expected: s } = e
      return (0, i.jsx)(
        "li",
        {
          children: (0, i.jsx)(l.A, {
            id: "businessProfiles.feeds.fileError.fieldType",
            defaultMessage:
              "{expected, select, text {Field {field}: the value must be text. Replace it with a JSON string in double quotes} other {Field {field}: the value must be text or a number. Replace it with a JSON string or number}}",
            values: { field: t, expected: s },
          }),
        },
        t,
      )
    }
    function p(e) {
      let t,
        s,
        r = (0, n.c)(3),
        { sampleNumber: a } = e
      return (
        r[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, i.jsx)(l.A, {
              id: "businessProfiles.feeds.fileError.invalidPriceTitle",
              defaultMessage: "Invalid price",
            })),
            (r[0] = t))
          : (t = r[0]),
        r[1] !== a
          ? ((s = (0, i.jsx)(m, {
              title: t,
              content: (0, i.jsx)(l.A, {
                id: "businessProfiles.feeds.fileError.invalidPriceDescription",
                defaultMessage:
                  "The price in sample {number} is invalid. Use an amount and currency, for example 12.99 USD, then upload the file again.",
                values: { number: a },
              }),
            })),
            (r[1] = a),
            (r[2] = s))
          : (s = r[2]),
        s
      )
    }
    function m(e) {
      let t,
        s,
        l,
        d,
        u = (0, n.c)(8),
        { title: c, content: f } = e
      return (
        u[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, i.jsx)(o.I, { asset: r.b, className: "text-warning" })), (u[0] = t))
          : (t = u[0]),
        u[1] !== c
          ? ((s = (0, i.jsx)("span", { className: "text-warning", children: c })), (u[1] = c), (u[2] = s))
          : (s = u[2]),
        u[3] !== f
          ? ((l = (0, i.jsx)("div", { className: "text-warning", children: f })), (u[3] = f), (u[4] = l))
          : (l = u[4]),
        u[5] !== s || u[6] !== l
          ? ((d = (0, i.jsx)(a.l, {
              type: "warning",
              variant: "settings",
              layout: "verticalIcon",
              icon: t,
              role: "alert",
              title: s,
              content: l,
            })),
            (u[5] = s),
            (u[6] = l),
            (u[7] = d))
          : (d = u[7]),
        d
      )
    }
    s.d(
      t,
      {},
      {
        bU: p,
        dS: function (e) {
          let t,
            s,
            r,
            a = (0, n.c)(6),
            { samples: o } = e,
            u = 1 === o.length ? o[0] : void 0,
            c = u?.details
          if (
            null != u &&
            c?.length === 1 &&
            c[0]?.field === "price" &&
            ("invalid_price" === c[0].issue || "expected_price_with_currency" === c[0].issue)
          ) {
            let e,
              t = u.row_index + 1
            return (a[0] !== t ? ((e = (0, i.jsx)(p, { sampleNumber: t })), (a[0] = t), (a[1] = e)) : (e = a[1]), e)
          }
          return (
            a[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, i.jsx)(l.A, {
                  id: "businessProfiles.feeds.fileError.invalidFieldsTitle",
                  defaultMessage: "Invalid product fields",
                })),
                (a[2] = t))
              : (t = a[2]),
            a[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((s = (0, i.jsx)(l.A, {
                  id: "businessProfiles.feeds.fileError.invalidFieldsDescription",
                  defaultMessage: "Fix the errors in the sampled products, then upload the file again.",
                })),
                (a[3] = s))
              : (s = a[3]),
            a[4] !== o
              ? ((r = (0, i.jsx)(m, {
                  title: t,
                  content: (0, i.jsxs)("div", {
                    className: "flex flex-col gap-2",
                    children: [s, (0, i.jsx)(d.R, { samples: o })],
                  }),
                })),
                (a[4] = o),
                (a[5] = r))
              : (r = a[5]),
            r
          )
        },
        mx: function (e) {
          let t,
            s,
            d,
            p,
            h,
            g,
            _,
            x = (0, n.c)(21),
            { error: y, manualUpload: b } = e,
            v = void 0 === b || b,
            { code: j, context: w } = y
          if ("gzipped_parquet" === j) {
            let e, t
            return (
              x[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, i.jsx)(o.I, { asset: r.b, className: "text-danger" })), (x[0] = e))
                : (e = x[0]),
              x[1] === Symbol.for("react.memo_cache_sentinel")
                ? ((t = (0, i.jsx)(a.l, {
                    type: "error",
                    variant: "settings",
                    layout: "verticalIcon",
                    icon: e,
                    role: "alert",
                    content: (0, i.jsx)(c.Hf, {}),
                  })),
                  (x[1] = t))
                : (t = x[1]),
              t
            )
          }
          if ("missing_title" === j) {
            let e, t
            return (
              x[2] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, i.jsx)(l.A, {
                    id: "businessProfiles.feeds.fileError.missingColumnsTitle",
                    defaultMessage: "Missing required columns",
                  })),
                  (x[2] = e))
                : (e = x[2]),
              x[3] === Symbol.for("react.memo_cache_sentinel")
                ? ((t = (0, i.jsx)(m, {
                    title: e,
                    content: (0, i.jsx)(l.A, {
                      id: "businessProfiles.feeds.fileError.missingColumnsDescription",
                      defaultMessage:
                        "Your file is missing these columns: {columnNames}. Add them, then upload the file again.",
                      values: { columnNames: "title" },
                    }),
                  })),
                  (x[3] = t))
                : (t = x[3]),
              t
            )
          }
          x[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = [
                "unsupported_type",
                "invalid_gzip",
                "json_format",
                "invalid_json",
                "invalid_json_record",
                "invalid_delimited",
              ]),
              (x[4] = t))
            : (t = x[4])
          let A = t.includes(j)
          return (
            x[5] === Symbol.for("react.memo_cache_sentinel")
              ? ((s = (0, i.jsx)(o.I, { asset: r.b, className: "text-danger" })), (x[5] = s))
              : (s = x[5]),
            x[6] !== j
              ? ((d = (0, i.jsx)("p", {
                  children: (0, i.jsx)(l.A, {
                    id: "businessProfiles.feeds.fileError.cause",
                    defaultMessage:
                      "{code, select, empty {This file is empty} too_large {This file exceeds 20 MiB, either as uploaded or after decompression} unsupported_type {This file type is not supported} invalid_gzip {This file could not be decompressed as gzip} json_format {This JSON file is not in the required gzip-compressed JSONL format} invalid_json {A JSONL line is not valid JSON} invalid_json_record {A JSONL product has an invalid structure or field type} invalid_delimited {The file has invalid CSV or TSV quoting} missing_title {No title or name column was found in the header row} no_products {This file has no product rows} other {This file could not be read}}",
                    values: { code: j },
                  }),
                })),
                (x[6] = j),
                (x[7] = d))
              : (d = x[7]),
            x[8] !== w
              ? ((p =
                  w?.line != null
                    ? (0, i.jsx)("p", {
                        children: (0, i.jsx)(l.A, {
                          id: "businessProfiles.feeds.fileError.line",
                          defaultMessage: "Line: {line, number}",
                          values: { line: w.line },
                        }),
                      })
                    : null),
                (x[8] = w),
                (x[9] = p))
              : (p = x[9]),
            x[10] !== j || x[11] !== w
              ? ((h = (0, u.E)(j, "unsupported_type", "json_format")
                  ? null
                  : (0, i.jsx)("ul", {
                      className: "flex list-disc flex-col gap-1 ps-5",
                      children:
                        "invalid_json_record" === j && w?.invalidFields != null && w.invalidFields.length > 0
                          ? w.invalidFields.map(f)
                          : (0, i.jsx)("li", {
                              children: (0, i.jsx)(l.A, {
                                id: "businessProfiles.feeds.fileError.action",
                                defaultMessage:
                                  "{code, select, empty {Export a file containing at least one product, then select it again} too_large {Reduce the file to 20 MiB or less before and after decompression, or use Hosted URL or SFTP} invalid_gzip {Compress the original file with gzip and confirm that it decompresses before selecting it again} invalid_json {Write one complete JSON object per line. Use double quotes for keys and text, escape quotes inside text, and remove trailing commas} invalid_json_record {Replace the invalid record with a JSON object containing product fields, then select the corrected file} invalid_delimited {Enclose cells containing delimiters, quotes or line breaks in double quotes. Double any quotes inside a cell and close every quoted cell} missing_title {Add a title column with a name for each product. Use commas for CSV and tabs for TSV or TXT so the header is read correctly} no_products {Add at least one product row after the CSV or TSV header, or one product object per JSONL line, then select the file again} other {Download or export a fresh copy of the file, confirm it opens locally, then select it again}}",
                                values: { code: j },
                              }),
                            }),
                    })),
                (x[10] = j),
                (x[11] = w),
                (x[12] = h))
              : (h = x[12]),
            x[13] !== v || x[14] !== A
              ? ((g = A ? (0, i.jsx)(c.zQ, { manualUpload: v, inErrorBanner: !0 }) : null),
                (x[13] = v),
                (x[14] = A),
                (x[15] = g))
              : (g = x[15]),
            x[16] !== d || x[17] !== p || x[18] !== h || x[19] !== g
              ? ((_ = (0, i.jsx)(a.l, {
                  type: "error",
                  variant: "settings",
                  layout: "verticalIcon",
                  icon: s,
                  role: "alert",
                  content: (0, i.jsxs)("div", { className: "flex flex-col gap-2", children: [d, p, h, g] }),
                })),
                (x[16] = d),
                (x[17] = p),
                (x[18] = h),
                (x[19] = g),
                (x[20] = _))
              : (_ = x[20]),
            _
          )
        },
      },
    )
  },
  ahBJ(e, t, s) {
    var i = s("ASxG"),
      n = s("v2mk"),
      r = s("BOYr")
    class l extends Error {
      code
      context
      constructor(e, t) {
        ;(super(e), (this.code = e), (this.context = t))
      }
    }
    let a = i.Ikc({
      id: i.KCZ([i.YjP(), i.aig()]).nullish(),
      title: i.YjP().nullish(),
      name: i.YjP().nullish(),
      price: i.KCZ([i.YjP(), i.aig()]).nullish(),
      image_link: i.YjP().nullish(),
      product_review_rating: i.KCZ([i.YjP(), i.aig()]).nullish(),
    })
    function o(e) {
      return /(?:^|\.)parquet\.(?:gz|gzip)$/i.test(e)
    }
    function d(e) {
      let t,
        s = e.image_link
      if (s)
        try {
          let e = new URL(s)
          ;(0, r.B)(e) && (t = e.href)
        } catch {}
      return {
        name: e.title || e.name || e.id || "",
        price: e.price ?? "",
        image: t,
        rating: e.product_review_rating ?? "",
      }
    }
    s.d(
      t,
      {},
      {
        CH: o,
        Cf: async function (e, t) {
          if (0 === e.size) throw new l("empty")
          if (e.size > 0x1400000) throw new l("too_large")
          if (o(e.name)) throw new l("gzipped_parquet")
          if (!/\.(csv|txt|tsv|parquet|(csv|tsv|jsonl)\.gz)$/i.test(e.name))
            throw new l(/\.(json|jsonl|ndjson)$/i.test(e.name) ? "json_format" : "unsupported_type")
          if ((t.throwIfAborted(), /\.parquet$/i.test(e.name)))
            return { file: e, sourceName: e.name, products: null, previewLimited: !1 }
          let s = (
              /\.gz$/i.test(e.name) ? e.stream().pipeThrough(new DecompressionStream("gzip")) : e.stream()
            ).getReader(),
            i = [],
            r = 0
          try {
            for (;;) {
              t.throwIfAborted()
              let e = await s.read()
              if (e.done) break
              if ((r += e.value.byteLength) > 0x1400000) throw new l("too_large")
              let n = 1048576 - (r - e.value.byteLength)
              n > 0 && i.push(e.value.slice(0, n))
            }
          } catch (s) {
            if (t.aborted || s instanceof l) throw s
            throw new l(/\.gz$/i.test(e.name) ? "invalid_gzip" : "unreadable")
          } finally {
            try {
              await s.cancel()
            } catch {}
            s.releaseLock()
          }
          t.throwIfAborted()
          let u = await new Blob(i).text(),
            c = r > 1048576,
            f = c,
            p = []
          if (/\.jsonl\.gz$/i.test(e.name)) {
            let e = 0
            for (let t of u.matchAll(/[^\n]*(?:\n|$)/g)) {
              let s
              e++
              let i = t[0]
              if (c && !i.endsWith("\n")) break
              if ("" === i.trim()) continue
              if (10 === p.length) {
                f = !0
                break
              }
              try {
                s = JSON.parse(i)
              } catch {
                throw new l("invalid_json", { line: e })
              }
              if (Array.isArray(s)) throw new l("json_format", { line: e })
              let n = a.safeParse(s)
              if (!n.success)
                throw new l("invalid_json_record", {
                  line: e,
                  invalidFields: n.error.issues.flatMap((e) => {
                    let t = e.path[0]
                    return "string" == typeof t && Object.hasOwn(a.shape, t)
                      ? [
                          {
                            field: t,
                            expected: ["title", "name", "image_link"].includes(t) ? "text" : "text_or_number",
                          },
                        ]
                      : []
                  }),
                })
              let r = n.data
              p.push(d(Object.fromEntries(Object.entries(r).map(([e, t]) => [e, null == t ? "" : String(t)]))))
            }
          } else {
            if (/^[\s\uFEFF]*(?:\{\s*"|\[\s*\{)/.test(u)) throw new l("json_format")
            let s = (async function* (e, t, s, i) {
                let r = [],
                  a = "",
                  o = !1,
                  d = !1
                for (let u = 0; u <= e.length; u++) {
                  u % 65536 == 0 && (await new Promise((e) => setTimeout(e, 0)), s.throwIfAborted())
                  let c = e[u]
                  if (null == c && i) return
                  if (o) {
                    if (null == c) throw new l("invalid_delimited")
                    '"' === c ? ('"' === e[u + 1] ? ((a += '"'), u++) : ((o = !1), (d = !0))) : (a += c)
                  } else if (c === t || (0, n.E)(c, "\n", "\r") || null == c)
                    (r.push(a),
                      (a = ""),
                      (d = !1),
                      c !== t &&
                        (r.some((e) => "" !== e.trim()) && (yield r), (r = []), "\r" === c && "\n" === e[u + 1] && u++))
                  else if ('"' !== c || "" !== a || d) {
                    if (d || '"' === c) throw new l("invalid_delimited")
                    a += c
                  } else o = !0
                }
              })(u.replace(/^\uFEFF/, ""), /\.(tsv|txt)(\.gz)?$/i.test(e.name) ? "	" : ",", t, c),
              i = await s.next(),
              r = new Set(),
              a = i.value?.map((e, t) => {
                let s = e.trim() || `column_${t}`,
                  i = s,
                  n = 1
                for (; r.has(i);) i = `${s}_${n++}`
                return (r.add(i), i)
              })
            if (null == a ? !c : !a.some((e) => ["title", "name"].includes(e))) throw new l("missing_title")
            for await (let e of s) {
              if (10 === p.length) {
                f = !0
                break
              }
              if (null == a) break
              p.push(d(Object.fromEntries(a.map((t, s) => [t, e[s] ?? ""]))))
            }
          }
          if (0 === p.length && !f) throw new l("no_products")
          let m = e
          if (!/\.gz$/i.test(e.name)) {
            let s = await new Response(e.stream().pipeThrough(new CompressionStream("gzip"))).blob()
            ;(t.throwIfAborted(),
              (m = new File([s], e.name.replace(/\.txt$/i, ".tsv") + ".gz", { type: "application/gzip" })))
          }
          return { file: m, sourceName: e.name, products: p, previewLimited: f }
        },
        z8: l,
        zB: ".csv,.txt,.tsv,.gz,.parquet,application/gzip",
      },
    )
  },
  NRby(e, t, s) {
    s.d(t, { i: () => z, c: () => B })
    var i = s("alUj"),
      n = s("niyd"),
      r = s("V6y6"),
      l = s("Qj3r"),
      a = s("wBBm"),
      o = s("AApV"),
      d = s("Uokk"),
      u = s("VsZQ"),
      c = s("H5Qk"),
      f = s("To5n"),
      p = s("h6fL"),
      m = s("Kwur"),
      h = s("mUDD"),
      g = s("RNul"),
      _ = s("zLIa"),
      x = s("U5No"),
      y = s("AWNZ"),
      b = s("ZEx5"),
      v = s("v2mk"),
      j = s("eShZ"),
      w = s("ty20"),
      A = s("lFwx"),
      S = s("gRkg"),
      P = s("ahBJ"),
      k = s("G6H4"),
      M = s("e5OY")
    async function N(e, t, s, i, n, r) {
      let l = await m.Request.safePost(
        "/shopping/business-profiles/{business_profile_id}/feeds/{feed_id}/hosted-url/runs",
        {
          additionalHeaders: { "ChatGPT-Account-ID": t },
          parameters: { path: { business_profile_id: s, feed_id: i } },
          requestBody: { create_request_id: n, ...(null != r && { expected_source_revision: r }) },
          expectedErrorStatuses: [400, 401, 403, 404, 409, 422],
        },
      )
      return (
        e.setQueryData((0, M.t)(t, s, i), l.upload_id),
        e.invalidateQueries({
          queryKey: ["business-profiles", t, s],
          predicate: (e) =>
            ("feed-connection-summaries" === e.queryKey[3] &&
              Array.isArray(e.queryKey[4]) &&
              e.queryKey[4].includes(i)) ||
            ("feed-uploads" === e.queryKey[3] && e.queryKey[4] === i) ||
            (e.queryKey[3] === i && "uploads" === e.queryKey[4]),
        }),
        l
      )
    }
    var C = s("ASxG"),
      R = s("wJOJ"),
      q = s("gtGM"),
      I = s("tzGG"),
      E = s("VVBW")
    let U = C.Ikc({ id: C.uRe(), revision: C.YjP().min(1).optional() })
    function T(e) {
      let t,
        s,
        l,
        u,
        c,
        f,
        p,
        h,
        g,
        x,
        y,
        b,
        v,
        k,
        M,
        C,
        T,
        O,
        L,
        z,
        B,
        K,
        G,
        $,
        Q,
        W,
        H,
        Y,
        Z,
        J,
        X,
        ee,
        et,
        es,
        ei,
        en,
        er,
        el,
        ea,
        eo,
        ed,
        eu,
        ec,
        ef,
        ep = (0, n.c)(126),
        { accountId: em, profileId: eh, feedId: eg, configuration: e_, onSaved: ex, onAccepted: ey, onBack: eb } = e,
        ev = (0, r.jE)()
      ep[0] !== em || ep[1] !== eg || ep[2] !== eh
        ? ((t = JSON.stringify(["hosted-run", em, eh, eg])), (ep[0] = em), (ep[1] = eg), (ep[2] = eh), (ep[3] = t))
        : (t = ep[3])
      let ej = t
      ep[4] !== ej
        ? ((s = () => {
            try {
              return U.parse(JSON.parse(sessionStorage.getItem(ej) ?? "null"))
            } catch {
              return null
            }
          }),
          (ep[4] = ej),
          (ep[5] = s))
        : (s = ep[5])
      let [ew, eA] = (0, o.useState)(s)
      ep[6] !== ej
        ? ((l = function (e) {
            eA(e)
            try {
              null == e ? sessionStorage.removeItem(ej) : sessionStorage.setItem(ej, JSON.stringify(e))
            } catch {}
          }),
          (ep[6] = ej),
          (ep[7] = l))
        : (l = ep[7])
      let eS = l,
        eP = e_.recurring_schedule,
        ek = eP?.enabled ? eP.frequency : "once"
      ;(ep[8] === Symbol.for("react.memo_cache_sentinel")
        ? ((u = ["once", "hourly", "daily", "weekly", "biweekly"]), (ep[8] = u))
        : (u = ep[8]),
        ep[9] !== eP?.frequency
          ? ((c = u.filter((e) => "hourly" !== e || eP?.frequency === "hourly")), (ep[9] = eP?.frequency), (ep[10] = c))
          : (c = ep[10]))
      let eM = c,
        [eN, eC] = (0, o.useState)(e_.source_url ?? ""),
        [eR, eq] = (0, o.useState)(ek),
        [eI, eE] = (0, o.useState)(""),
        [eU, eT] = (0, o.useState)(""),
        [eF, eD] = (0, o.useState)(!1),
        [eV, eO] = (0, o.useState)(),
        eL = (0, o.useRef)(null)
      ;(ep[11] === Symbol.for("react.memo_cache_sentinel")
        ? ((f = () => () => eL.current?.abort()), (p = []), (ep[11] = f), (ep[12] = p))
        : ((f = ep[11]), (p = ep[12])),
        (0, o.useEffect)(f, p),
        ep[13] !== eN ? ((h = URL.parse(eN.trim())), (ep[13] = eN), (ep[14] = h)) : (h = ep[14]))
      let ez = h
      ep[15] !== e_.has_credentials || ep[16] !== e_.source_url || ep[17] !== ez
        ? ((g = e_.has_credentials && null != ez && ez.origin !== URL.parse(e_.source_url ?? "")?.origin),
          (ep[15] = e_.has_credentials),
          (ep[16] = e_.source_url),
          (ep[17] = ez),
          (ep[18] = g))
        : (g = ep[18])
      let eB = g,
        eK = eI.length > 0 && eU.length > 0
      ep[19] !== eF || ep[20] !== e_.source_url || ep[21] !== eK || ep[22] !== eN
        ? ((x = eN.trim() !== e_.source_url || eK || eF),
          (ep[19] = eF),
          (ep[20] = e_.source_url),
          (ep[21] = eK),
          (ep[22] = eN),
          (ep[23] = x))
        : (x = ep[23])
      let eG = x
      ep[24] !== eG || ep[25] !== eN
        ? ((y = eG && (0, P.CH)((0, R.eg)(eN) ?? "")), (ep[24] = eG), (ep[25] = eN), (ep[26] = y))
        : (y = ep[26])
      let e$ = y,
        eQ = (eG || eR !== ek) && !e$ && ez?.protocol === "https:" && ("" === eI) == ("" === eU) && (!eB || eF || eK)
      ep[27] !== em ||
      ep[28] !== eF ||
      ep[29] !== eg ||
      ep[30] !== eR ||
      ep[31] !== eU ||
      ep[32] !== eh ||
      ep[33] !== eK ||
      ep[34] !== eG ||
      ep[35] !== eN ||
      ep[36] !== eI
        ? ((b = async function () {
            let e = {
              source_url: eN.trim(),
              ...(eK ? { username: eI, password: eU } : {}),
              ...(eF && !eK ? { clear_credentials: !0 } : {}),
            }
            if (eG) {
              let t = new AbortController()
              eL.current = t
              let s = await (0, R.B)({
                accountId: em,
                profileId: eh,
                source: e,
                getFeedId: () => Promise.resolve(eg),
                signal: t.signal,
              })
              if ((t.signal.throwIfAborted(), !(0, R.Rj)(s, eh))) return void eO(s)
            }
            return m.Request.safePut("/shopping/business-profiles/{business_profile_id}/feeds/{feed_id}/hosted-url", {
              additionalHeaders: { "ChatGPT-Account-ID": em },
              parameters: { path: { business_profile_id: eh, feed_id: eg } },
              requestBody: { ...e, frequency: eR, enabled: "once" !== eR },
              expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 429],
            })
          }),
          (ep[27] = em),
          (ep[28] = eF),
          (ep[29] = eg),
          (ep[30] = eR),
          (ep[31] = eU),
          (ep[32] = eh),
          (ep[33] = eK),
          (ep[34] = eG),
          (ep[35] = eN),
          (ep[36] = eI),
          (ep[37] = b))
        : (b = ep[37])
      let eW = b
      ep[38] !== em ||
      ep[39] !== eg ||
      ep[40] !== ex ||
      ep[41] !== ew ||
      ep[42] !== eh ||
      ep[43] !== ev ||
      ep[44] !== eS ||
      ep[45] !== eW
        ? ((v = {
            mutationFn: async () => {
              let e = ew
              if (null == e) {
                let t = await eW()
                if (null == t) return
                ;(eS((e = { id: crypto.randomUUID(), revision: t.source_revision || void 0 })),
                  ex(t),
                  eT(""),
                  eE(""),
                  eD(!1))
              }
              try {
                let t = await N(ev, em, eh, eg, e.id, e.revision)
                return (eS(null), t)
              } catch (e) {
                if (j.FetchError.hasStatus(e, 400, 409)) {
                  eS(null)
                  let e = (0, A.A)(em, eh, eg)
                  await ev.invalidateQueries(e)
                  let t = ev.getQueryData(e.queryKey)
                  if (null != t) {
                    eC(t.source_url ?? "")
                    let e = t.recurring_schedule
                    eq(e?.enabled ? e.frequency : "once")
                  }
                }
                throw e
              }
            },
            retry: !1,
            gcTime: 0,
          }),
          (ep[38] = em),
          (ep[39] = eg),
          (ep[40] = ex),
          (ep[41] = ew),
          (ep[42] = eh),
          (ep[43] = ev),
          (ep[44] = eS),
          (ep[45] = eW),
          (ep[46] = v))
        : (v = ep[46])
      let { mutate: eH, isPending: eY, error: eZ } = (0, a.n)(v),
        eJ = !eY && (eQ || null != ew)
      ep[47] === Symbol.for("react.memo_cache_sentinel")
        ? ((k = (0, i.jsx)(d.A, {
            id: "businessProfiles.feeds.hosted.updateTitle",
            defaultMessage: "Update products with hosted URL",
          })),
          (ep[47] = k))
        : (k = ep[47])
      let eX = k
      ;(ep[48] !== eJ || ep[49] !== eH || ep[50] !== ey
        ? ((M = (e) => {
            ;(e.preventDefault(),
              eJ &&
                eH(void 0, {
                  onSuccess: (e) => {
                    null != e && ey(e)
                  },
                }))
          }),
          (ep[48] = eJ),
          (ep[49] = eH),
          (ep[50] = ey),
          (ep[51] = M))
        : (M = ep[51]),
        ep[52] === Symbol.for("react.memo_cache_sentinel")
          ? ((C = (0, i.jsx)("div", {
              className: "flex flex-col gap-1",
              children: (0, i.jsx)("h1", {
                className: "text-heading-lg leading-tight font-normal md:text-heading-app",
                children: eX,
              }),
            })),
            (ep[52] = C))
          : (C = ep[52]))
      let e0 = eY || null != ew
      ;(ep[53] === Symbol.for("react.memo_cache_sentinel") ? ((T = () => eO(void 0)), (ep[53] = T)) : (T = ep[53]),
        ep[54] === Symbol.for("react.memo_cache_sentinel")
          ? ((O = (0, i.jsx)(d.A, { id: "businessProfiles.feeds.hosted.fileUrl", defaultMessage: "File URL" })),
            (ep[54] = O))
          : (O = ep[54]),
        ep[55] === Symbol.for("react.memo_cache_sentinel")
          ? ((L = (e) => {
              ;(eC(e.target.value), eD(!1))
            }),
            (ep[55] = L))
          : (L = ep[55]),
        ep[56] !== eN
          ? ((z = (0, i.jsxs)("label", {
              className: "flex flex-col gap-2 text-sm font-medium",
              children: [
                O,
                (0, i.jsx)(_.pd, {
                  variant: "onboarding",
                  type: "url",
                  required: !0,
                  maxLength: 4096,
                  value: eN,
                  onChange: L,
                }),
              ],
            })),
            (ep[56] = eN),
            (ep[57] = z))
          : (z = ep[57]),
        ep[58] === Symbol.for("react.memo_cache_sentinel")
          ? ((B = (0, i.jsx)("span", {
              children: (0, i.jsx)(d.A, {
                id: "businessProfiles.feeds.hosted.usernameOptional",
                defaultMessage: "Username <optional>(optional)</optional>",
                values: { optional: V },
              }),
            })),
            (ep[58] = B))
          : (B = ep[58]))
      let e1 = eU.length > 0
      ;(ep[59] === Symbol.for("react.memo_cache_sentinel")
        ? ((K = (e) => eE(e.target.value)), (ep[59] = K))
        : (K = ep[59]),
        ep[60] !== e1 || ep[61] !== eI
          ? ((G = (0, i.jsxs)("label", {
              className: "flex flex-col gap-2 text-sm font-medium",
              children: [
                B,
                (0, i.jsx)(_.pd, { variant: "onboarding", autoComplete: "off", value: eI, required: e1, onChange: K }),
              ],
            })),
            (ep[60] = e1),
            (ep[61] = eI),
            (ep[62] = G))
          : (G = ep[62]),
        ep[63] === Symbol.for("react.memo_cache_sentinel")
          ? (($ = (0, i.jsx)("span", {
              children: (0, i.jsx)(d.A, {
                id: "businessProfiles.feeds.hosted.passwordOptional",
                defaultMessage: "Password <optional>(optional)</optional>",
                values: { optional: D },
              }),
            })),
            (ep[63] = $))
          : ($ = ep[63]))
      let e2 = eI.length > 0
      ;(ep[64] === Symbol.for("react.memo_cache_sentinel")
        ? ((Q = (e) => eT(e.target.value)), (ep[64] = Q))
        : (Q = ep[64]),
        ep[65] !== eU || ep[66] !== e2
          ? ((W = (0, i.jsxs)("label", {
              className: "flex flex-col gap-2 text-sm font-medium",
              children: [
                $,
                (0, i.jsx)(_.pd, {
                  variant: "onboarding",
                  type: "password",
                  autoComplete: "new-password",
                  value: eU,
                  required: e2,
                  onChange: Q,
                }),
              ],
            })),
            (ep[65] = eU),
            (ep[66] = e2),
            (ep[67] = W))
          : (W = ep[67]),
        ep[68] !== eB || ep[69] !== e_.has_credentials
          ? ((H =
              e_.has_credentials && !eB
                ? (0, i.jsx)("p", {
                    className: "text-xs text-secondary",
                    children: (0, i.jsx)(d.A, {
                      id: "businessProfiles.feeds.hosted.savedCredentials",
                      defaultMessage: "Leave both fields empty to keep saved credentials",
                    }),
                  })
                : null),
            (ep[68] = eB),
            (ep[69] = e_.has_credentials),
            (ep[70] = H))
          : (H = ep[70]),
        ep[71] !== eB || ep[72] !== eF || ep[73] !== eK
          ? ((Y =
              eB && !eK
                ? (0, i.jsxs)("label", {
                    className: "flex items-center gap-2 text-sm",
                    children: [
                      (0, i.jsx)("input", {
                        className: "size-4 appearance-auto",
                        type: "checkbox",
                        checked: eF,
                        onChange: (e) => eD(e.target.checked),
                      }),
                      (0, i.jsx)(d.A, {
                        id: "businessProfiles.feeds.hosted.removePreviousHostCredentials",
                        defaultMessage: "Remove the credentials saved for the previous host",
                      }),
                    ],
                  })
                : null),
            (ep[71] = eB),
            (ep[72] = eF),
            (ep[73] = eK),
            (ep[74] = Y))
          : (Y = ep[74]),
        ep[75] === Symbol.for("react.memo_cache_sentinel")
          ? ((Z = (0, i.jsx)(d.A, {
              id: "businessProfiles.feeds.hosted.updateCadenceLabel",
              defaultMessage: "Update cadence",
            })),
            (ep[75] = Z))
          : (Z = ep[75]),
        ep[76] !== eM
          ? ((J = (e) => {
              let t = eM.find((t) => t === e.target.value)
              null != t && eq(t)
            }),
            (X = eM.map(F)),
            (ep[76] = eM),
            (ep[77] = J),
            (ep[78] = X))
          : ((J = ep[77]), (X = ep[78])),
        ep[79] !== eR || ep[80] !== J || ep[81] !== X
          ? ((ee = (0, i.jsxs)("label", {
              className: "flex flex-col gap-2 text-sm font-medium",
              children: [
                Z,
                (0, i.jsx)("select", {
                  className: "h-10 w-full appearance-auto rounded-lg border border-default bg-surface px-3 font-normal",
                  value: eR,
                  onChange: J,
                  children: X,
                }),
              ],
            })),
            (ep[79] = eR),
            (ep[80] = J),
            (ep[81] = X),
            (ep[82] = ee))
          : (ee = ep[82]),
        ep[83] !== e0 || ep[84] !== z || ep[85] !== G || ep[86] !== W || ep[87] !== H || ep[88] !== Y || ep[89] !== ee
          ? ((et = (0, i.jsxs)("fieldset", {
              className: "flex flex-col gap-3",
              disabled: e0,
              onChange: T,
              children: [z, G, W, H, Y, ee],
            })),
            (ep[83] = e0),
            (ep[84] = z),
            (ep[85] = G),
            (ep[86] = W),
            (ep[87] = H),
            (ep[88] = Y),
            (ep[89] = ee),
            (ep[90] = et))
          : (et = ep[90]),
        ep[91] !== e$
          ? ((es = e$ ? (0, i.jsx)(S.mx, { error: new P.z8("gzipped_parquet"), manualUpload: !1 }) : null),
            (ep[91] = e$),
            (ep[92] = es))
          : (es = ep[92]),
        ep[93] !== eh || ep[94] !== eV
          ? ((ei = eV?.status === "checked" ? (0, i.jsx)(q.B, { validation: eV, error: null, profileId: eh }) : null),
            (ep[93] = eh),
            (ep[94] = eV),
            (ep[95] = ei))
          : (ei = ep[95]),
        ep[96] !== eZ
          ? ((en = null != eZ ? (0, i.jsx)(I.AB, { error: eZ }) : null), (ep[96] = eZ), (ep[97] = en))
          : (en = ep[97]),
        ep[98] === Symbol.for("react.memo_cache_sentinel")
          ? ((er = (0, i.jsx)(d.A, { id: "businessProfiles.feeds.uploadBack", defaultMessage: "Back" })), (ep[98] = er))
          : (er = ep[98]),
        ep[99] !== eY || ep[100] !== eb
          ? ((el = (0, i.jsx)(w.d, {
              color: "outlineGhost",
              size: "formAction",
              radius: "full",
              type: "button",
              disabled: eY,
              onClick: eb,
              children: er,
            })),
            (ep[99] = eY),
            (ep[100] = eb),
            (ep[101] = el))
          : (el = ep[101]))
      let e3 = !eJ
      return (
        ep[102] !== ew
          ? ((ea =
              null != ew
                ? (0, i.jsx)(d.A, { id: "businessProfiles.feeds.retry", defaultMessage: "Try again" })
                : (0, i.jsx)(d.A, { id: "businessProfiles.feeds.hosted.updateConnect", defaultMessage: "Connect" })),
            (ep[102] = ew),
            (ep[103] = ea))
          : (ea = ep[103]),
        ep[104] !== eY || ep[105] !== e3 || ep[106] !== ea
          ? ((eo = (0, i.jsx)(w.d, {
              color: "primary",
              size: "formAction",
              radius: "full",
              type: "submit",
              loading: eY,
              disabled: e3,
              children: ea,
            })),
            (ep[104] = eY),
            (ep[105] = e3),
            (ep[106] = ea),
            (ep[107] = eo))
          : (eo = ep[107]),
        ep[108] !== el || ep[109] !== eo
          ? ((ed = (0, i.jsxs)("div", { className: "flex gap-2", children: [el, eo] })),
            (ep[108] = el),
            (ep[109] = eo),
            (ep[110] = ed))
          : (ed = ep[110]),
        ep[111] !== eZ || ep[112] !== ew
          ? ((eu =
              null != ew && null != eZ
                ? (0, i.jsx)("p", {
                    role: "status",
                    children: (0, i.jsx)(d.A, {
                      id: "businessProfiles.feeds.hosted.changesSaved",
                      defaultMessage: "Feed settings saved.",
                    }),
                  })
                : null),
            (ep[111] = eZ),
            (ep[112] = ew),
            (ep[113] = eu))
          : (eu = ep[113]),
        ep[114] !== M ||
        ep[115] !== et ||
        ep[116] !== es ||
        ep[117] !== ei ||
        ep[118] !== en ||
        ep[119] !== ed ||
        ep[120] !== eu
          ? ((ec = (0, i.jsxs)("form", {
              className: "m-auto flex w-full max-w-xl flex-col gap-6 px-8 py-20",
              onSubmit: M,
              children: [C, et, es, ei, en, ed, eu],
            })),
            (ep[114] = M),
            (ep[115] = et),
            (ep[116] = es),
            (ep[117] = ei),
            (ep[118] = en),
            (ep[119] = ed),
            (ep[120] = eu),
            (ep[121] = ec))
          : (ec = ep[121]),
        ep[122] !== eY || ep[123] !== eb || ep[124] !== ec
          ? ((ef = (0, i.jsx)(E.I, { title: eX, busy: eY, onExit: eb, children: ec })),
            (ep[122] = eY),
            (ep[123] = eb),
            (ep[124] = ec),
            (ep[125] = ef))
          : (ef = ep[125]),
        ef
      )
    }
    function F(e) {
      return (0, i.jsx)(
        "option",
        {
          value: e,
          children: (0, i.jsx)(d.A, {
            id: "businessProfiles.feeds.hosted.editFrequencyOption",
            defaultMessage:
              "{frequency, select, once {No automatic refresh} hourly {Hourly} daily {Daily} weekly {Weekly} other {Every two weeks}}",
            values: { frequency: e },
          }),
        },
        e,
      )
    }
    function D(e) {
      return (0, i.jsx)("span", { className: "font-normal text-tertiary", children: e }, "optional")
    }
    function V(e) {
      return (0, i.jsx)("span", { className: "font-normal text-tertiary", children: e }, "optional")
    }
    var O = s("Fl1P"),
      L = s("vXZF")
    function z(e) {
      let t,
        s,
        a,
        o,
        u = (0, n.c)(55),
        { accountId: c, manager: p, feedId: m, existingFeedName: h, onBack: _, onClose: x, onSubmitted: y } = e,
        b = p.profile.business_profile_id,
        v = (0, r.jE)(),
        [j, S] = (0, f.ok)()
      u[0] !== j ? ((t = j.get("submitted_run")), (u[0] = j), (u[1] = t)) : (t = u[1])
      let P = t,
        k = null == P
      u[2] !== c || u[3] !== m || u[4] !== b || u[5] !== k
        ? ((s = (0, A.A)(c, b, m, k)), (u[2] = c), (u[3] = m), (u[4] = b), (u[5] = k), (u[6] = s))
        : (s = u[6])
      let M = s,
        { data: N, error: C, refetch: R } = (0, l.I)(M)
      if (null != P) {
        let e, t
        return (
          u[7] !== y || u[8] !== P ? ((e = () => y(P)), (u[7] = y), (u[8] = P), (u[9] = e)) : (e = u[9]),
          u[10] !== p || u[11] !== e
            ? ((t = (0, i.jsx)(L.H, { manager: p, onClose: e })), (u[10] = p), (u[11] = e), (u[12] = t))
            : (t = u[12]),
          t
        )
      }
      if (null != C || null == N) {
        let e, t, s, n
        return (
          u[13] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(d.A, { id: "businessProfiles.feeds.uploadBack", defaultMessage: "Back" })), (u[13] = e))
            : (e = u[13]),
          u[14] !== _
            ? ((t = (0, i.jsx)("div", { children: (0, i.jsx)(w.d, { color: "ghost", onClick: _, children: e }) })),
              (u[14] = _),
              (u[15] = t))
            : (t = u[15]),
          u[16] !== C || u[17] !== R
            ? ((s = null != C ? (0, i.jsx)(I.AB, { error: C, onRetry: () => void R() }) : (0, i.jsx)(g.y, {})),
              (u[16] = C),
              (u[17] = R),
              (u[18] = s))
            : (s = u[18]),
          u[19] !== t || u[20] !== s
            ? ((n = (0, i.jsxs)("div", { className: "flex flex-col gap-4 p-6", children: [t, s] })),
              (u[19] = t),
              (u[20] = s),
              (u[21] = n))
            : (n = u[21]),
          n
        )
      }
      if (null != h) {
        let e, t, s, n
        return (
          u[22] !== c || u[23] !== m || u[24] !== b
            ? ((e = JSON.stringify([c, b, m])), (u[22] = c), (u[23] = m), (u[24] = b), (u[25] = e))
            : (e = u[25]),
          u[26] !== b || u[27] !== S
            ? ((t = (e) => S((t) => $(t, b, e), { replace: !0 })), (u[26] = b), (u[27] = S), (u[28] = t))
            : (t = u[28]),
          u[29] !== c || u[30] !== m || u[31] !== M.queryKey || u[32] !== b || u[33] !== v
            ? ((s = (e) => {
                ;(v.setQueryData(M.queryKey, e),
                  v.invalidateQueries({
                    queryKey: ["business-profiles", c, b, "feed-connection-summaries"],
                    predicate: (e) => Array.isArray(e.queryKey[4]) && e.queryKey[4].includes(m),
                  }))
              }),
              (u[29] = c),
              (u[30] = m),
              (u[31] = M.queryKey),
              (u[32] = b),
              (u[33] = v),
              (u[34] = s))
            : (s = u[34]),
          u[35] !== c ||
          u[36] !== N ||
          u[37] !== m ||
          u[38] !== _ ||
          u[39] !== b ||
          u[40] !== e ||
          u[41] !== t ||
          u[42] !== s
            ? ((n = (0, i.jsx)(
                T,
                { accountId: c, profileId: b, feedId: m, configuration: N, onBack: _, onAccepted: t, onSaved: s },
                e,
              )),
              (u[35] = c),
              (u[36] = N),
              (u[37] = m),
              (u[38] = _),
              (u[39] = b),
              (u[40] = e),
              (u[41] = t),
              (u[42] = s),
              (u[43] = n))
            : (n = u[43]),
          n
        )
      }
      let q = `${c}:${b}:${m}`
      return (
        u[44] !== m ? ((a = async () => m), (u[44] = m), (u[45] = a)) : (a = u[45]),
        u[46] !== c ||
        u[47] !== N ||
        u[48] !== p ||
        u[49] !== _ ||
        u[50] !== x ||
        u[51] !== y ||
        u[52] !== q ||
        u[53] !== a
          ? ((o = (0, i.jsx)(
              B,
              { accountId: c, manager: p, configuration: N, getFeedId: a, onBack: _, onClose: x, onSubmitted: y },
              q,
            )),
            (u[46] = c),
            (u[47] = N),
            (u[48] = p),
            (u[49] = _),
            (u[50] = x),
            (u[51] = y),
            (u[52] = q),
            (u[53] = a),
            (u[54] = o))
          : (o = u[54]),
        o
      )
    }
    function B(e) {
      let t,
        s,
        l,
        c,
        g,
        A,
        M,
        C,
        U,
        T,
        F,
        D,
        V,
        z,
        B,
        W,
        H,
        Y,
        Z,
        J,
        X,
        ee,
        et,
        es,
        ei,
        en,
        er,
        el,
        ea = (0, n.c)(119),
        { accountId: eo, manager: ed, configuration: eu, getFeedId: ec, onBack: ef, onClose: ep, onSubmitted: em } = e,
        { userId: eh } = (0, p.As)(),
        eg = eu?.feed_id
      ea[0] !== eo || ea[1] !== ed.profile.business_profile_id || ea[2] !== eg || ea[3] !== eh
        ? ((t = { accountId: eo, userId: eh, profileId: ed.profile.business_profile_id, feedId: eg }),
          (ea[0] = eo),
          (ea[1] = ed.profile.business_profile_id),
          (ea[2] = eg),
          (ea[3] = eh),
          (ea[4] = t))
        : (t = ea[4])
      let e_ = t,
        ex = (0, o.useRef)(!1),
        ey = (0, r.jE)(),
        eb = (0, u.A)(),
        [ev, ej] = (0, f.ok)()
      ea[5] !== ev ? ((s = ev.get("submitted_run")), (ea[5] = ev), (ea[6] = s)) : (s = ea[6])
      let ew = s,
        [eA, eS] = (0, o.useState)("source"),
        [eP, ek] = (0, o.useState)(eu?.source_url ?? "")
      ea[7] !== eP ? ((l = (0, R.eg)(eP)), (ea[7] = eP), (ea[8] = l)) : (l = ea[8])
      let eM = l,
        [eN, eC] = (0, o.useState)(""),
        [eR, eq] = (0, o.useState)(""),
        [eI, eE] = (0, o.useState)(!1),
        [eU, eT] = (0, o.useState)(
          (0, v.E)(eu?.recurring_schedule?.frequency, "weekly", "biweekly") ? eu.recurring_schedule.frequency : "daily",
        ),
        eF = (0, o.useRef)(null),
        [eD, eV] = (0, o.useState)(),
        eO = ed.profile.business_profile_id
      ea[9] !== eP ? ((c = eP.trim()), (ea[9] = eP), (ea[10] = c)) : (c = ea[10])
      let eL = eN || eR ? eN : void 0,
        ez = eN || eR ? eR : void 0
      ea[11] !== eI || ea[12] !== c || ea[13] !== eL || ea[14] !== ez
        ? ((g = { source_url: c, username: eL, password: ez, clear_credentials: eI }),
          (ea[11] = eI),
          (ea[12] = c),
          (ea[13] = eL),
          (ea[14] = ez),
          (ea[15] = g))
        : (g = ea[15])
      let eB = g
      ea[16] !== ec || ea[17] !== eM
        ? ((A = function () {
            return ((eF.current = eF.current ?? eM ?? null), ec(eF.current ?? void 0))
          }),
          (ea[16] = ec),
          (ea[17] = eM),
          (ea[18] = A))
        : (A = ea[18])
      let eK = A,
        eG = (0, o.useRef)(null)
      ;(ea[19] === Symbol.for("react.memo_cache_sentinel")
        ? ((M = () => () => eG.current?.abort()), (C = []), (ea[19] = M), (ea[20] = C))
        : ((M = ea[19]), (C = ea[20])),
        (0, o.useEffect)(M, C),
        ea[21] !== eo || ea[22] !== eO || ea[23] !== eK || ea[24] !== eB || ea[25] !== eM
          ? ((U = {
              mutationFn: async () => {
                let e = (0, R.lL)(eM)
                if (null != e) throw e
                let t = new AbortController()
                return (
                  eG.current?.abort(),
                  (eG.current = t),
                  (0, R.B)({ accountId: eo, profileId: eO, source: eB, getFeedId: eK, signal: t.signal })
                )
              },
              retry: !1,
              gcTime: 0,
            }),
            (ea[21] = eo),
            (ea[22] = eO),
            (ea[23] = eK),
            (ea[24] = eB),
            (ea[25] = eM),
            (ea[26] = U))
          : (U = ea[26]))
      let { mutate: e$, isPending: eQ, data: eW, error: eH, reset: eY } = (0, a.n)(U),
        eZ = eH instanceof P.z8 ? eH : null
      ea[27] !== eo ? ((T = { "ChatGPT-Account-ID": eo }), (ea[27] = eo), (ea[28] = T)) : (T = ea[28])
      let eJ = T
      ea[29] !== eo ||
      ea[30] !== eJ ||
      ea[31] !== eU ||
      ea[32] !== ed.profile.business_profile_id ||
      ea[33] !== eO ||
      ea[34] !== ey ||
      ea[35] !== eK ||
      ea[36] !== eD ||
      ea[37] !== e_ ||
      ea[38] !== eB
        ? ((F = {
            mutationFn: async () => {
              let e = await eK(),
                t = {
                  queryKey: ["business-profiles", eo, ed.profile.business_profile_id, "feed-connection-summaries"],
                  predicate: (t) => Array.isArray(t.queryKey[4]) && t.queryKey[4].includes(e),
                },
                s = !1,
                i = { path: { business_profile_id: ed.profile.business_profile_id, feed_id: e } },
                n = eD
              if (null == n) {
                let r = await m.Request.safePut(
                  "/shopping/business-profiles/{business_profile_id}/feeds/{feed_id}/hosted-url",
                  {
                    additionalHeaders: eJ,
                    parameters: i,
                    requestBody: { ...eB, frequency: eU, enabled: !0 },
                    expectedErrorStatuses: [400, 401, 403, 404, 409, 422],
                  },
                ).catch((0, O.Z)({ ...e_, feedId: e }, "hosted_schedule"))
                ;(ey.setQueryData(["business-profiles", eo, ed.profile.business_profile_id, "hosted-url", e], r),
                  (s = !0),
                  ey.invalidateQueries({ ...t, refetchType: "none" }),
                  eV((n = { id: crypto.randomUUID(), revision: r.source_revision || void 0 })),
                  eC(""),
                  eq(""))
              }
              return N(ey, eo, eO, e, n.id, n.revision).catch((i) => {
                throw (
                  (0, O.Nd)({ ...e_, feedId: e }, "hosted_run_create", i),
                  s && ey.invalidateQueries({ ...t, refetchType: "active" }),
                  i
                )
              })
            },
            retry: !1,
            gcTime: 0,
          }),
          (ea[29] = eo),
          (ea[30] = eJ),
          (ea[31] = eU),
          (ea[32] = ed.profile.business_profile_id),
          (ea[33] = eO),
          (ea[34] = ey),
          (ea[35] = eK),
          (ea[36] = eD),
          (ea[37] = e_),
          (ea[38] = eB),
          (ea[39] = F))
        : (F = ea[39])
      let { mutate: eX, isPending: e0, error: e1, reset: e2 } = (0, a.n)(F)
      ea[40] !== e2 || ea[41] !== eY
        ? ((D = function () {
            ;(eY(), e2())
          }),
          (ea[40] = e2),
          (ea[41] = eY),
          (ea[42] = D))
        : (D = ea[42])
      let e3 = D,
        e4 = eQ || e0
      ea[43] !== e1 || ea[44] !== eD
        ? ((V = null != eD && j.FetchError.hasStatus(e1, 400, 409)), (ea[43] = e1), (ea[44] = eD), (ea[45] = V))
        : (V = ea[45])
      let e5 = V
      ea[46] !== eO || ea[47] !== eW
        ? ((z =
            eW?.status === "parquet_format_checked" ||
            (eW?.status === "checked" && "valid" !== (0, x.p)(eW.report, eO))),
          (ea[46] = eO),
          (ea[47] = eW),
          (ea[48] = z))
        : (z = ea[48])
      let e6 = z
      if (null != ew) {
        let e, t
        return (
          ea[49] !== em || ea[50] !== ew
            ? ((e = () => em(ew)), (ea[49] = em), (ea[50] = ew), (ea[51] = e))
            : (e = ea[51]),
          ea[52] !== ed || ea[53] !== e
            ? ((t = (0, i.jsx)(L.H, { manager: ed, onClose: e })), (ea[52] = ed), (ea[53] = e), (ea[54] = t))
            : (t = ea[54]),
          t
        )
      }
      ;(ea[55] !== e4 ||
      ea[56] !== eX ||
      ea[57] !== eO ||
      ea[58] !== e5 ||
      ea[59] !== ej ||
      ea[60] !== eA ||
      ea[61] !== e$
        ? ((B = (e) => {
            ;(e.preventDefault(),
              e4 ||
                e5 ||
                ("source" === eA
                  ? e$(void 0, {
                      onSuccess: (e) => {
                        ;(0, R.Rj)(e, eO) && eS("cadence")
                      },
                    })
                  : eX(void 0, { onSuccess: (e) => ej((t) => $(t, eO, e), { replace: !0 }) })))
          }),
          (ea[55] = e4),
          (ea[56] = eX),
          (ea[57] = eO),
          (ea[58] = e5),
          (ea[59] = ej),
          (ea[60] = eA),
          (ea[61] = e$),
          (ea[62] = B))
        : (B = ea[62]),
        ea[63] !== eA
          ? ((W = (0, i.jsx)("h1", {
              className: "text-heading-lg leading-tight font-normal select-none md:text-heading-app",
              children:
                "source" === eA
                  ? (0, i.jsx)(d.A, {
                      id: "businessProfiles.feeds.hosted.connectTitle",
                      defaultMessage: "Use a hosted URL",
                    })
                  : (0, i.jsx)(d.A, {
                      id: "businessProfiles.feeds.hosted.cadenceTitle",
                      defaultMessage: "Set update cadence",
                    }),
            })),
            (ea[63] = eA),
            (ea[64] = W))
          : (W = ea[64]))
      let e8 = e4 || null != eD
      ;(ea[65] !== eI ||
      ea[66] !== eu?.has_credentials ||
      ea[67] !== eZ ||
      ea[68] !== eU ||
      ea[69] !== eb ||
      ea[70] !== eR ||
      ea[71] !== e3 ||
      ea[72] !== e_ ||
      ea[73] !== eM ||
      ea[74] !== eP ||
      ea[75] !== eA ||
      ea[76] !== eN
        ? ((H =
            "source" === eA
              ? (0, i.jsxs)(i.Fragment, {
                  children: [
                    (0, i.jsxs)(h.RW, {
                      children: [
                        (0, i.jsx)("label", {
                          htmlFor: "feed-source-url",
                          className: "text-sm font-medium select-none",
                          children: (0, i.jsx)(d.A, {
                            id: "businessProfiles.feeds.hosted.fileUrl",
                            defaultMessage: "File URL",
                          }),
                        }),
                        (0, i.jsx)(_.pd, {
                          id: "feed-source-url",
                          variant: "onboarding",
                          type: "url",
                          required: !0,
                          pattern: "https://.*",
                          placeholder: "https://",
                          maxLength: 4096,
                          value: eP,
                          onBlur: (e) => {
                            ;(ex.current &&
                              eP.trim() &&
                              (0, O.Rq)(
                                e_,
                                "hosted_url",
                                e.currentTarget.validity.valid && null == (0, R.lL)(eM) ? null : "invalid_url",
                              ),
                              (ex.current = !1))
                          },
                          onChange: (e) => {
                            ;((ex.current = !0), e3(), ek(e.target.value))
                          },
                          "aria-invalid": null != eZ || void 0,
                          "aria-describedby": eZ ? "feed-source-url-format-error" : "feed-source-url-help",
                        }),
                        (0, i.jsx)("p", {
                          id: "feed-source-url-help",
                          className: "text-sm text-secondary",
                          children: (0, i.jsx)(d.A, {
                            id: "businessProfiles.feeds.hosted.directFileLink",
                            defaultMessage:
                              "Enter a direct HTTPS link to your feed file. The default download limit is 10 GiB per file.",
                          }),
                        }),
                        null == eZ
                          ? (0, i.jsx)(k.zQ, {})
                          : (0, i.jsx)("div", {
                              id: "feed-source-url-format-error",
                              children: (0, i.jsx)(S.mx, { error: eZ, manualUpload: !1 }),
                            }),
                      ],
                    }),
                    (0, i.jsxs)(h.RW, {
                      children: [
                        (0, i.jsx)("label", {
                          htmlFor: "feed-source-username",
                          className: "text-sm font-medium select-none",
                          children: (0, i.jsx)(d.A, {
                            id: "businessProfiles.feeds.hosted.usernameOptional",
                            defaultMessage: "Username <optional>(optional)</optional>",
                            values: { optional: G },
                          }),
                        }),
                        (0, i.jsx)(_.pd, {
                          id: "feed-source-username",
                          variant: "onboarding",
                          autoComplete: "off",
                          value: eN,
                          required: eR.length > 0,
                          onChange: (e) => {
                            ;(e3(), eC(e.target.value), eE(!1))
                          },
                        }),
                      ],
                    }),
                    (0, i.jsxs)(h.RW, {
                      children: [
                        (0, i.jsx)("label", {
                          htmlFor: "feed-source-password",
                          className: "text-sm font-medium select-none",
                          children: (0, i.jsx)(d.A, {
                            id: "businessProfiles.feeds.hosted.passwordOptional",
                            defaultMessage: "Password <optional>(optional)</optional>",
                            values: { optional: K },
                          }),
                        }),
                        (0, i.jsx)(_.pd, {
                          id: "feed-source-password",
                          variant: "onboarding",
                          type: "password",
                          autoComplete: "new-password",
                          value: eR,
                          required: eN.length > 0,
                          onChange: (e) => {
                            ;(e3(), eq(e.target.value), eE(!1))
                          },
                        }),
                      ],
                    }),
                    eu?.has_credentials
                      ? (0, i.jsxs)(i.Fragment, {
                          children: [
                            (0, i.jsx)("p", {
                              className: "text-sm text-secondary",
                              children: (0, i.jsx)(d.A, {
                                id: "businessProfiles.feeds.hosted.savedCredentials",
                                defaultMessage: "Leave both fields empty to keep saved credentials",
                              }),
                            }),
                            (0, i.jsx)(w.d, {
                              color: "secondary",
                              disabled: eI,
                              onClick: () => {
                                ;(e3(), eE(!0), eC(""), eq(""))
                              },
                              children: (0, i.jsx)(d.A, {
                                id: "businessProfiles.feeds.hosted.removeCredentials",
                                defaultMessage: "Remove saved credentials",
                              }),
                            }),
                          ],
                        })
                      : null,
                  ],
                })
              : (0, i.jsx)("div", {
                  role: "radiogroup",
                  "aria-label": eb.formatMessage({
                    id: "businessProfiles.feeds.hosted.updateCadence",
                    defaultMessage: "Update cadence",
                  }),
                  children: (0, i.jsx)(b.t, {
                    variant: "form",
                    children: ["daily", "weekly", "biweekly"].map((e) =>
                      (0, i.jsx)(
                        y.lu,
                        {
                          id: `feed-frequency-${e}`,
                          ariaLabel: eb.formatMessage(Q[e]),
                          label: (0, i.jsx)(d.A, { ...Q[e] }),
                          description: null,
                          name: "feed-frequency",
                          value: e,
                          checked: eU === e,
                          onChange: () => eT(e),
                          variant: "form",
                        },
                        e,
                      ),
                    ),
                  }),
                })),
          (ea[65] = eI),
          (ea[66] = eu?.has_credentials),
          (ea[67] = eZ),
          (ea[68] = eU),
          (ea[69] = eb),
          (ea[70] = eR),
          (ea[71] = e3),
          (ea[72] = e_),
          (ea[73] = eM),
          (ea[74] = eP),
          (ea[75] = eA),
          (ea[76] = eN),
          (ea[77] = H))
        : (H = ea[77]),
        ea[78] !== e8 || ea[79] !== H
          ? ((Y = (0, i.jsx)("fieldset", { className: "flex flex-col gap-3", disabled: e8, children: H })),
            (ea[78] = e8),
            (ea[79] = H),
            (ea[80] = Y))
          : (Y = ea[80]),
        ea[81] !== eZ || ea[82] !== eO || ea[83] !== e6 || ea[84] !== eW || ea[85] !== eH
          ? ((Z =
              null == eZ && (e6 || null != eH) ? (0, i.jsx)(q.B, { validation: eW, error: eH, profileId: eO }) : null),
            (ea[81] = eZ),
            (ea[82] = eO),
            (ea[83] = e6),
            (ea[84] = eW),
            (ea[85] = eH),
            (ea[86] = Z))
          : (Z = ea[86]),
        ea[87] !== e1
          ? ((J = null != e1 ? (0, i.jsx)(I.AB, { error: e1 }) : null), (ea[87] = e1), (ea[88] = J))
          : (J = ea[88]))
      let e7 = e4 || (null != eD && !e5)
      ;(ea[89] !== ef || ea[90] !== ep || ea[91] !== e3 || ea[92] !== e5 || ea[93] !== eA
        ? ((X = () => {
            e5 ? ep() : (e3(), "cadence" === eA ? eS("source") : ef())
          }),
          (ea[89] = ef),
          (ea[90] = ep),
          (ea[91] = e3),
          (ea[92] = e5),
          (ea[93] = eA),
          (ea[94] = X))
        : (X = ea[94]),
        ea[95] === Symbol.for("react.memo_cache_sentinel")
          ? ((ee = (0, i.jsx)(d.A, { id: "businessProfiles.feeds.uploadBack", defaultMessage: "Back" })), (ea[95] = ee))
          : (ee = ea[95]),
        ea[96] !== e7 || ea[97] !== X
          ? ((et = (0, i.jsx)(w.d, {
              color: "outlineGhost",
              size: "formAction",
              radius: "full",
              disabled: e7,
              onClick: X,
              children: ee,
            })),
            (ea[96] = e7),
            (ea[97] = X),
            (ea[98] = et))
          : (et = ea[98]))
      let e9 = e4 || e5
      return (
        ea[99] !== eA
          ? ((es =
              "source" === eA
                ? (0, i.jsx)(d.A, {
                    id: "businessProfiles.feeds.hosted.continueAfterValidation",
                    defaultMessage: "Continue",
                  })
                : (0, i.jsx)(d.A, { id: "businessProfiles.feeds.hosted.submit", defaultMessage: "Submit" })),
            (ea[99] = eA),
            (ea[100] = es))
          : (es = ea[100]),
        ea[101] !== e4 || ea[102] !== e9 || ea[103] !== es
          ? ((ei = (0, i.jsx)(w.d, {
              color: "primary",
              size: "formAction",
              radius: "full",
              type: "submit",
              loading: e4,
              disabled: e9,
              children: es,
            })),
            (ea[101] = e4),
            (ea[102] = e9),
            (ea[103] = es),
            (ea[104] = ei))
          : (ei = ea[104]),
        ea[105] !== et || ea[106] !== ei
          ? ((en = (0, i.jsxs)("div", { className: "flex gap-2 select-none", children: [et, ei] })),
            (ea[105] = et),
            (ea[106] = ei),
            (ea[107] = en))
          : (en = ea[107]),
        ea[108] !== B || ea[109] !== W || ea[110] !== Y || ea[111] !== Z || ea[112] !== J || ea[113] !== en
          ? ((er = (0, i.jsxs)("form", {
              className: "m-auto flex w-full max-w-xl flex-col gap-6 px-8 py-20",
              onSubmit: B,
              children: [W, Y, Z, J, en],
            })),
            (ea[108] = B),
            (ea[109] = W),
            (ea[110] = Y),
            (ea[111] = Z),
            (ea[112] = J),
            (ea[113] = en),
            (ea[114] = er))
          : (er = ea[114]),
        ea[115] !== e4 || ea[116] !== ep || ea[117] !== er
          ? ((el = (0, i.jsx)(E.I, { onExit: ep, busy: e4, children: er })),
            (ea[115] = e4),
            (ea[116] = ep),
            (ea[117] = er),
            (ea[118] = el))
          : (el = ea[118]),
        el
      )
    }
    function K(e) {
      return (0, i.jsx)("span", { className: "font-normal text-tertiary", children: e })
    }
    function G(e) {
      return (0, i.jsx)("span", { className: "font-normal text-tertiary", children: e })
    }
    function $(e, t, s) {
      let i = new URLSearchParams(e)
      return (
        i.delete("update"),
        i.delete("upload"),
        i.set("profile", t),
        i.set("feed", s.feed_id),
        i.set("hosted", "1"),
        i.set("submitted_run", s.upload_id),
        i
      )
    }
    let Q = (0, c.YK)({
      daily: { id: "businessProfiles.feeds.hosted.daily", defaultMessage: "Daily" },
      weekly: { id: "businessProfiles.feeds.hosted.weekly", defaultMessage: "Weekly" },
      biweekly: { id: "businessProfiles.feeds.hosted.biweekly", defaultMessage: "Every two weeks" },
    })
  },
  gtGM(e, t, s) {
    var i = s("alUj"),
      n = s("niyd"),
      r = s("Uokk"),
      l = s("MM0V"),
      a = s("Bbed"),
      o = s("XEoY"),
      d = s("gRkg"),
      u = s("ahBJ"),
      c = s("tzGG")
    let f = (0, a._)(async () => (await Promise.resolve().then(() => s("NoEg"))).FeedValidationReport),
      p = (0, a._)(async () => (await Promise.resolve().then(() => s("NoEg"))).FeedValidationError)
    function m(e) {
      let t =
        /^Record near line (\d+) has (\d+) columns; the header has (\d+)\. Use the same number of columns in every record\. Quote cells containing delimiters or newlines\.$/.exec(
          e,
        )
      if (t) {
        let [, e, s, n] = t
        return (0, i.jsx)(r.A, {
          id: "businessProfiles.feeds.hosted.columnMismatch",
          defaultMessage:
            "The header has {expected, plural, one {# column} other {# columns}}, but the record near line {line, number} has {actual, number}. Use the same number of columns in every record and quote fields containing delimiters or line breaks.",
          values: { line: Number(e), actual: Number(s), expected: Number(n) },
        })
      }
      let s =
        /^Invalid quoted record near line (\d+)\. Quote cells containing delimiters or newlines, and double quotes inside a quoted cell\.$/.exec(
          e,
        )
      if (s)
        return (0, i.jsx)(r.A, {
          id: "businessProfiles.feeds.hosted.invalidQuotes",
          defaultMessage:
            "Check the quotes in the record near line {line, number}. Enclose fields containing delimiters or line breaks in double quotes, and double any quotes inside a quoted field.",
          values: { line: Number(s[1]) },
        })
      let n = /^Hosted URL host resolves to a blocked address: (\S+)\.$/.exec(e)
      return n
        ? (0, i.jsx)(r.A, {
            id: "businessProfiles.feeds.hosted.blockedAddress",
            defaultMessage:
              "The feed URL or one of its redirects resolves to a restricted address ({address}). Use a public HTTPS URL and check any redirects.",
            values: { address: n[1] },
          })
        : null
    }
    s.d(
      t,
      {},
      {
        B: function (e) {
          let t,
            s = (0, n.c)(8),
            { validation: a, error: h, profileId: g } = e
          if (h instanceof u.z8) {
            let e
            return (
              s[0] !== h
                ? ((e = (0, i.jsx)(d.mx, { error: h, manualUpload: !1 })), (s[0] = h), (s[1] = e))
                : (e = s[1]),
              e
            )
          }
          if (null != h) {
            let e
            return (
              s[2] !== h
                ? ((e = (0, o.a)(h)
                    ? (0, i.jsx)(c.AB, { error: h })
                    : (0, i.jsx)(p, { error: h, source: "hosted_url", renderDetail: m })),
                  (s[2] = h),
                  (s[3] = e))
                : (e = s[3]),
              e
            )
          }
          if (a?.status === "parquet_format_checked") {
            let e
            return (
              s[4] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, i.jsx)(l.l, {
                    variant: "callout",
                    type: "infoAccent",
                    content: (0, i.jsx)(r.A, {
                      id: "businessProfiles.feeds.hosted.parquetFormatChecked",
                      defaultMessage:
                        "Parquet format detected. This file is too large to preview. Its products will be checked during processing.",
                    }),
                  })),
                  (s[4] = e))
                : (e = s[4]),
              e
            )
          }
          return (
            s[5] !== g || s[6] !== a
              ? ((t = a?.status === "checked" ? (0, i.jsx)(f, { report: a.report, businessProfileId: g }) : null),
                (s[5] = g),
                (s[6] = a),
                (s[7] = t))
              : (t = s[7]),
            t
          )
        },
      },
    )
  },
  wJOJ(e, t, s) {
    var i = s("zkY4"),
      n = s("Kwur"),
      r = s("U5No"),
      l = s("eShZ"),
      a = s("ahBJ")
    function o(e) {
      let t = URL.parse(e.trim())?.pathname.split("/").pop()
      try {
        return null == t ? void 0 : decodeURIComponent(t)
      } catch {
        return t
      }
    }
    s.d(
      t,
      {},
      {
        B: async function ({ accountId: e, profileId: t, source: s, getFeedId: i, signal: r, onRequestError: d }) {
          r.throwIfAborted()
          let u = o(s.source_url)
          if (/\.(?:json|jsonl|ndjson)$/i.test(u ?? "")) throw new a.z8("json_format")
          if (/\.(?:pdf|xlsx?|docx?|pptx?|zip)$/i.test(u ?? "")) throw new a.z8("unsupported_type")
          let c = await i(u)
          r.throwIfAborted()
          try {
            let i = await n.Request.safePost("/shopping/feeds/{feed_id}/validate", {
              additionalHeaders: { "ChatGPT-Account-ID": e },
              parameters: { path: { feed_id: c }, query: { business_profile_id: t } },
              requestBody: { source: "hosted_url", profile_source: s, require_supported_filename: !1 },
              expectedErrorStatuses: [400, 401, 403, 404, 409, 413, 422, 429, 502, 504],
              signal: r,
            }).catch((e) => {
              throw (d?.(e, c), e)
            })
            return (r.throwIfAborted(), { status: "checked", report: i })
          } catch (e) {
            if ((r.throwIfAborted(), e instanceof l.FetchError)) {
              if (400 === e.status && "hosted_feed_invalid_format" === e.errorCode) throw new a.z8("unsupported_type")
              if (413 === e.status && "hosted_parquet_sample_too_large" === e.errorCode)
                return { status: "parquet_format_checked" }
            }
            throw e
          }
        },
        Rj: function (e, t) {
          return e?.status === "parquet_format_checked" || (e?.status === "checked" && (0, r.i)(e.report, t))
        },
        eg: o,
        lL: function (e) {
          if (!e) return null
          if ((0, a.CH)(e)) return new a.z8("gzipped_parquet")
          if (/\.(?:json|jsonl|ndjson)$/i.test(e)) return new a.z8("json_format")
          let t = e.replace(/\.(?:gz|gzip)$/i, "")
          if (
            /\.(?:parquet|(?:csv|tsv|txt)(?:\.(?:gz|gzip))?|jsonl\.(?:gz|gzip))$/i.test(e) ||
            /\.(?:php\d*|phtml|pl|svc)$/i.test(e) ||
            !t.includes(".")
          )
            return null
          let s = (0, i.lookup)(t)
          return s && "application/octet-stream" !== s ? new a.z8("unsupported_type") : null
        },
      },
    )
  },
  VVBW(e, t, s) {
    var i = s("alUj"),
      n = s("niyd"),
      r = s("on57"),
      l = s("VsZQ"),
      a = s("Uokk"),
      o = s("ygO2"),
      d = s("fUne"),
      u = s("bVeK")
    function c(e) {
      let t,
        s,
        c,
        p,
        m,
        h,
        g,
        _,
        x,
        y,
        b = (0, n.c)(24),
        { children: v, title: j, preview: w, showPreview: A, busy: S, completed: P, onExit: k } = e,
        M = void 0 !== A && A,
        N = void 0 !== S && S,
        C = void 0 !== P && P,
        R = (0, l.A)()
      return (
        b[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = { "aria-describedby": void 0, onEscapeKeyDown: f }), (b[0] = t))
          : (t = b[0]),
        b[1] !== j
          ? ((s =
              j ??
              (0, i.jsx)(a.A, { id: "businessProfiles.feeds.setupDialogTitle", defaultMessage: "Product feed setup" })),
            (b[1] = j),
            (b[2] = s))
          : (s = b[2]),
        b[3] !== s
          ? ((c = (0, i.jsx)(d.L3, { className: "sr-only", children: s })), (b[3] = s), (b[4] = c))
          : (c = b[4]),
        b[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, i.jsx)(u.KBq, {})),
            (m = (0, i.jsx)(a.A, { id: "businessProfiles.feeds.businessBack", defaultMessage: "ChatGPT" })),
            (b[5] = p),
            (b[6] = m))
          : ((p = b[5]), (m = b[6])),
        b[7] !== N || b[8] !== k
          ? ((h = (0, i.jsx)("div", {
              className: "absolute start-3 top-3 select-none",
              children: (0, i.jsxs)(o.$, {
                color: "ghostActive",
                size: "dialogGhost",
                disabled: N,
                onClick: k,
                children: [p, m],
              }),
            })),
            (b[7] = N),
            (b[8] = k),
            (b[9] = h))
          : (h = b[9]),
        b[10] !== v || b[11] !== h
          ? ((g = (0, i.jsxs)("div", { className: "flex min-w-0 flex-1 flex-col overflow-y-auto", children: [h, v] })),
            (b[10] = v),
            (b[11] = h),
            (b[12] = g))
          : (g = b[12]),
        b[13] !== C || b[14] !== R || b[15] !== w || b[16] !== M
          ? ((_ =
              C || M
                ? (0, i.jsx)("aside", {
                    className: (0, r.A)(
                      "hidden h-full shrink-0 overflow-y-auto @5xl/business-editor:block",
                      C ? "w-1/2 bg-surface-secondary" : "w-105 border-s border-default",
                    ),
                    "aria-label": R.formatMessage({
                      id: "businessProfiles.feeds.previewPanel",
                      defaultMessage: "Business profile preview",
                    }),
                    children: w,
                  })
                : null),
            (b[13] = C),
            (b[14] = R),
            (b[15] = w),
            (b[16] = M),
            (b[17] = _))
          : (_ = b[17]),
        b[18] !== g || b[19] !== _
          ? ((x = (0, i.jsxs)("div", {
              className:
                "@container/business-editor relative flex h-full min-h-0 w-full overflow-hidden bg-surface text-default",
              children: [g, _],
            })),
            (b[18] = g),
            (b[19] = _),
            (b[20] = x))
          : (x = b[20]),
        b[21] !== x || b[22] !== c
          ? ((y = (0, i.jsxs)(d.lG, {
              open: !0,
              showDialogClose: !1,
              shouldIgnoreClickOutside: !0,
              unstyledContent: !0,
              viewportSized: !0,
              contentProps: t,
              children: [c, x],
            })),
            (b[21] = x),
            (b[22] = c),
            (b[23] = y))
          : (y = b[23]),
        y
      )
    }
    function f(e) {
      return e.preventDefault()
    }
    s.d(
      t,
      {},
      {
        I: c,
        a: function (e) {
          let t,
            s,
            r = (0, n.c)(3),
            { onExit: l } = e
          return (
            r[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, i.jsx)("p", {
                  role: "status",
                  className: "m-auto p-6 select-none",
                  children: (0, i.jsx)(a.A, {
                    id: "businessProfiles.feeds.updateLoading",
                    defaultMessage: "Loading feed details\u2026",
                  }),
                })),
                (r[0] = t))
              : (t = r[0]),
            r[1] !== l ? ((s = (0, i.jsx)(c, { onExit: l, children: t })), (r[1] = l), (r[2] = s)) : (s = r[2]),
            s
          )
        },
      },
    )
  },
  sNdy(e, t, s) {
    var i = s("alUj"),
      n = s("niyd"),
      r = s("Qj3r"),
      l = s("Uokk"),
      a = s("h6fL"),
      o = s("ygO2"),
      d = s("Bbed"),
      u = s("XEoY"),
      c = s("lFwx"),
      f = s("Fl1P"),
      p = s("tzGG"),
      m = s("VVBW")
    let h = (0, d._)(async () => (await s.e(862553).then(() => s("mIK0"))).FeedSftpFlow, {
      fallback: ({ onClose: e }) => (0, i.jsx)(m.a, { onExit: e }),
    })
    s.d(
      t,
      {},
      {
        W: function (e) {
          let t,
            s,
            d,
            g,
            _ = (0, n.c)(37),
            { accountId: x, manager: y, feedId: b, existingFeedName: v, onBack: j, onClose: w } = e,
            { userId: A } = (0, a.As)(),
            S = y.profile.business_profile_id
          ;(_[0] !== x || _[1] !== b || _[2] !== S || _[3] !== A
            ? ((t = (e, t) => {
                ;(0, f.Z)({ accountId: x, userId: A, profileId: S, feedId: b }, "sftp_details", t)(e)
              }),
              (_[0] = x),
              (_[1] = b),
              (_[2] = S),
              (_[3] = A),
              (_[4] = t))
            : (t = _[4]),
            _[5] !== x || _[6] !== b || _[7] !== S || _[8] !== t
              ? ((s = (0, c.I)(x, S, b, t)), (_[5] = x), (_[6] = b), (_[7] = S), (_[8] = t), (_[9] = s))
              : (s = _[9]))
          let { data: P, error: k, refetch: M } = (0, r.I)(s)
          if ((0, u.a)(k) || null == P) {
            let e, t, s, n, r, a
            if (null == k) {
              let e
              return (_[10] !== w ? ((e = (0, i.jsx)(m.a, { onExit: w })), (_[10] = w), (_[11] = e)) : (e = _[11]), e)
            }
            return (
              _[12] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, i.jsx)(l.A, { id: "businessProfiles.feeds.sftp.back", defaultMessage: "Back" })),
                  (_[12] = e))
                : (e = _[12]),
              _[13] !== j
                ? ((t = (0, i.jsx)(o.$, { color: "secondary", onClick: j, children: e })), (_[13] = j), (_[14] = t))
                : (t = _[14]),
              _[15] !== M ? ((s = () => void M()), (_[15] = M), (_[16] = s)) : (s = _[16]),
              _[17] !== k || _[18] !== s
                ? ((n = (0, i.jsx)(p.AB, { error: k, onRetry: s })), (_[17] = k), (_[18] = s), (_[19] = n))
                : (n = _[19]),
              _[20] !== t || _[21] !== n
                ? ((r = (0, i.jsxs)("div", {
                    className: "m-auto flex w-full max-w-xl flex-col gap-4 px-8 py-20",
                    children: [t, n],
                  })),
                  (_[20] = t),
                  (_[21] = n),
                  (_[22] = r))
                : (r = _[22]),
              _[23] !== w || _[24] !== r
                ? ((a = (0, i.jsx)(m.I, { onExit: w, children: r })), (_[23] = w), (_[24] = r), (_[25] = a))
                : (a = _[25]),
              a
            )
          }
          return (
            _[26] !== b ? ((d = async () => b), (_[26] = b), (_[27] = d)) : (d = _[27]),
            _[28] !== x ||
            _[29] !== P ||
            _[30] !== v ||
            _[31] !== b ||
            _[32] !== y ||
            _[33] !== j ||
            _[34] !== w ||
            _[35] !== d
              ? ((g = (0, i.jsx)(h, {
                  accountId: x,
                  manager: y,
                  initialFeedId: b,
                  getFeedId: d,
                  existingFeedName: v,
                  configuration: P,
                  onBack: j,
                  onClose: w,
                })),
                (_[28] = x),
                (_[29] = P),
                (_[30] = v),
                (_[31] = b),
                (_[32] = y),
                (_[33] = j),
                (_[34] = w),
                (_[35] = d),
                (_[36] = g))
              : (g = _[36]),
            g
          )
        },
      },
    )
  },
  vXZF(e, t, s) {
    s.d(t, { H: () => c })
    var i = s("alUj"),
      n = s("niyd"),
      r = s("Uokk"),
      l = s("ygO2"),
      a = s("aqd9"),
      o = s("DcH0"),
      d = s("g2zx"),
      u = s("VVBW")
    function c(e) {
      let t,
        s,
        o,
        c,
        p,
        m,
        h,
        g,
        _,
        x,
        y,
        b = (0, n.c)(18),
        { manager: v, onClose: j } = e
      return (
        b[0] !== v
          ? ((t = (0, i.jsx)("div", {
              className: "h-132 overflow-hidden opacity-30",
              children: (0, i.jsx)(d.G, { manager: v, showMediaPlaceholder: !0 }),
            })),
            (b[0] = v),
            (b[1] = t))
          : (t = b[1]),
        b[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, i.jsx)("h2", {
              className: "px-6 py-3 text-heading-md leading-tight font-medium opacity-30",
              children: (0, i.jsx)(r.A, {
                id: "businessProfiles.feeds.processingProducts",
                defaultMessage: "Products",
              }),
            })),
            (b[2] = s))
          : (s = b[2]),
        b[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, i.jsx)("div", {
              ref: a.d,
              className: "products-ZlBFAY flex gap-3 px-6 pb-4",
              children: [0, 1, 2].map(f),
            })),
            (b[3] = o))
          : (o = b[3]),
        b[4] !== t
          ? ((c = (0, i.jsxs)("div", {
              className: "mx-auto -mt-48 w-full max-w-sm overflow-hidden rounded-3xl bg-surface-card",
              children: [t, s, o],
            })),
            (b[4] = t),
            (b[5] = c))
          : (c = b[5]),
        b[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, i.jsx)("div", {
              className:
                "pointer-events-none absolute inset-x-0 top-0 h-86 bg-linear-to-b from-surface-tertiary to-transparent",
            })),
            (b[6] = p))
          : (p = b[6]),
        b[7] !== c
          ? ((m = (0, i.jsxs)("div", {
              inert: !0,
              "aria-hidden": !0,
              className: "relative h-full overflow-hidden bg-surface-tertiary",
              children: [c, p],
            })),
            (b[7] = c),
            (b[8] = m))
          : (m = b[8]),
        b[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, i.jsx)("h1", {
              className: "text-heading-lg leading-tight font-normal md:text-heading-app",
              children: (0, i.jsx)(r.A, {
                id: "businessProfiles.feeds.uploadProcessing",
                defaultMessage: "We\u2019re processing your products",
              }),
            })),
            (b[9] = h))
          : (h = b[9]),
        b[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, i.jsxs)("div", {
              role: "status",
              className: "flex flex-col gap-1.5",
              children: [
                h,
                (0, i.jsx)("p", {
                  className: "text-sm leading-5 text-secondary",
                  children: (0, i.jsx)(r.A, {
                    id: "businessProfiles.feeds.uploadProcessingDescription",
                    defaultMessage:
                      "Your products are being checked before they can appear on your business profile. This may take a few minutes to a few hours.",
                  }),
                }),
              ],
            })),
            (b[10] = g))
          : (g = b[10]),
        b[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((_ = (0, i.jsx)(r.A, {
              id: "businessProfiles.feeds.uploadBackToBusiness",
              defaultMessage: "Back to business page",
            })),
            (b[11] = _))
          : (_ = b[11]),
        b[12] !== j
          ? ((x = (0, i.jsx)("div", {
              className: "flex min-h-full flex-col bg-surface-card",
              children: (0, i.jsxs)("div", {
                className: "m-auto flex w-full max-w-xl flex-col items-start gap-12 px-8 py-20 select-none",
                children: [
                  g,
                  (0, i.jsx)(l.$, {
                    type: "button",
                    color: "primary",
                    size: "formAction",
                    radius: "full",
                    onClick: j,
                    children: _,
                  }),
                ],
              }),
            })),
            (b[12] = j),
            (b[13] = x))
          : (x = b[13]),
        b[14] !== j || b[15] !== x || b[16] !== m
          ? ((y = (0, i.jsx)(u.I, { onExit: j, completed: !0, preview: m, children: x })),
            (b[14] = j),
            (b[15] = x),
            (b[16] = m),
            (b[17] = y))
          : (y = b[17]),
        y
      )
    }
    function f(e) {
      return (0, i.jsx)(
        "div",
        {
          className: "h-75 w-40 shrink-0",
          children: (0, i.jsx)(o._, { animate: !1, variant: "prominent", className: "size-40 rounded-2xl" }),
        },
        e,
      )
    }
  },
  DZTm(e, t, s) {
    s.d(
      t,
      {},
      {
        l: async function () {
          return (await s.e(256186).then(() => s("jqO9"))).MerchantAgreementForm
        },
        x: async function () {
          return (await Promise.all([s.e(485418), s.e(380966)]).then(() => s("HFjV"))).MerchantSettingsPage
        },
      },
    )
  },
  BSnr(e, t, s) {
    s.d(t, { X: () => l })
    var i = s("alUj"),
      n = s("niyd"),
      r = s("on57")
    let l = Object.assign(
      function (e) {
        let t,
          s,
          l = (0, n.c)(6),
          { children: a, id: o, className: d } = e
        return (
          l[0] !== d ? ((t = (0, r.A)("flex flex-col", d)), (l[0] = d), (l[1] = t)) : (t = l[1]),
          l[2] !== a || l[3] !== o || l[4] !== t
            ? ((s = (0, i.jsx)("section", { id: o, className: t, children: a })),
              (l[2] = a),
              (l[3] = o),
              (l[4] = t),
              (l[5] = s))
            : (s = l[5]),
          s
        )
      },
      {
        Header: function (e) {
          let t,
            s,
            l,
            a,
            o,
            d,
            u,
            c = (0, n.c)(36),
            {
              title: f,
              subtitle: p,
              actions: m,
              actionsAlignment: h,
              className: g,
              size: _,
              showDivider: x,
              titleGap: y,
              spacing: b,
              subtitlePlacement: v,
              subtitleWrap: j,
            } = e,
            w = void 0 === _ ? "default" : _,
            A = void 0 === b ? "default" : b,
            S = void 0 === v ? "below-title" : v,
            P = void 0 === j ? "balance" : j,
            k = null != f,
            M = null != p,
            N = null != m,
            C = "compact" === w
          c[0] !== C || c[1] !== w || c[2] !== p || c[3] !== S || c[4] !== P
            ? ((t = p
                ? (0, i.jsx)("div", {
                    className: (0, r.A)(
                      "font-normal text-secondary group-data-[density=compact]/settings:text-wrap",
                      "balance" === P ? "text-balance" : "text-wrap",
                      C && "text-xs leading-4",
                      "overview" === w && "text-settings-overview-subtitle",
                      !C && "overview" !== w && "text-sm leading-[18px]",
                      "below-header" === S && "w-full",
                    ),
                    children: p,
                  })
                : null),
              (c[0] = C),
              (c[1] = w),
              (c[2] = p),
              (c[3] = S),
              (c[4] = P),
              (c[5] = t))
            : (t = c[5])
          let R = t
          if (!k && !M && !N) {
            let e
            return (
              c[6] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, i.jsx)(i.Fragment, {})), (c[6] = e))
                : (e = c[6]),
              e
            )
          }
          let q =
              k &&
              (void 0 === x || x) &&
              "overview" !== w &&
              "[[data-settings-panel]_&]:border-b [[data-settings-panel]_&]:border-default",
            I = "below-header" === S ? "flex-wrap gap-x-4 gap-y-0.5" : "gap-4",
            E = M && "compact" === A && "pb-2",
            U = M && "compact" !== A && "pb-3",
            T = !M && "overview" === w && "items-center pb-3"
          c[7] !== g ||
          c[8] !== M ||
          c[9] !== C ||
          c[10] !== w ||
          c[11] !== A ||
          c[12] !== E ||
          c[13] !== U ||
          c[14] !== T ||
          c[15] !== q ||
          c[16] !== I
            ? ((s = (0, r.A)(
                "flex justify-between group-data-[density=compact]/settings:min-h-0 group-data-[density=compact]/settings:pb-3",
                q,
                I,
                E,
                U,
                T,
                !M &&
                  "overview" !== w &&
                  (0, r.A)("items-center pb-1.5", "compact" === A ? "min-h-8" : "min-h-toolbar"),
                M && C && "items-center",
                M && !C && "items-start",
                g,
              )),
              (c[7] = g),
              (c[8] = M),
              (c[9] = C),
              (c[10] = w),
              (c[11] = A),
              (c[12] = E),
              (c[13] = U),
              (c[14] = T),
              (c[15] = q),
              (c[16] = I),
              (c[17] = s))
            : (s = c[17])
          let F =
            "none" === (void 0 === y ? "default" : y)
              ? "gap-0"
              : "gap-0.5 group-data-[density=compact]/settings:gap-0.75"
          ;(c[18] !== F ? ((l = (0, r.A)("flex min-w-0 flex-1 flex-col", F)), (c[18] = F), (c[19] = l)) : (l = c[19]),
            c[20] !== M || c[21] !== w || c[22] !== f
              ? ((a = f
                  ? (0, i.jsx)("div", {
                      className: (0, r.A)(
                        "text-default group-data-[density=compact]/settings:text-lg group-data-[density=compact]/settings:leading-5",
                        "overview" === w ? "text-settings-overview-title font-settings-overview" : "font-medium",
                        "compact" === w && "text-sm leading-[18px]",
                        ("large" === w || ("default" === w && M)) && "text-lg",
                        ("base" === w || ("default" === w && !M)) && "text-base",
                      ),
                      children: f,
                    })
                  : null),
                (c[20] = M),
                (c[21] = w),
                (c[22] = f),
                (c[23] = a))
              : (a = c[23]))
          let D = "below-title" === S ? R : null
          ;(c[24] !== l || c[25] !== a || c[26] !== D
            ? ((o = (0, i.jsxs)("div", { className: l, children: [a, D] })),
              (c[24] = l),
              (c[25] = a),
              (c[26] = D),
              (c[27] = o))
            : (o = c[27]),
            c[28] !== m || c[29] !== h
              ? ((d = m
                  ? (0, i.jsx)("div", {
                      className: (0, r.A)("flex items-center gap-2", "end" === h && "self-end"),
                      children: m,
                    })
                  : null),
                (c[28] = m),
                (c[29] = h),
                (c[30] = d))
              : (d = c[30]))
          let V = "below-header" === S ? R : null
          return (
            c[31] !== s || c[32] !== o || c[33] !== d || c[34] !== V
              ? ((u = (0, i.jsxs)("div", { className: s, children: [o, d, V] })),
                (c[31] = s),
                (c[32] = o),
                (c[33] = d),
                (c[34] = V),
                (c[35] = u))
              : (u = c[35]),
            u
          )
        },
        Content: function (e) {
          let t,
            s,
            l = (0, n.c)(5),
            { children: a, className: o } = e
          return (
            l[0] !== o ? ((t = (0, r.A)("flex flex-col gap-1.5", o)), (l[0] = o), (l[1] = t)) : (t = l[1]),
            l[2] !== a || l[3] !== t
              ? ((s = (0, i.jsx)("div", { className: t, children: a })), (l[2] = a), (l[3] = t), (l[4] = s))
              : (s = l[4]),
            s
          )
        },
        Footer: function (e) {
          let t,
            s,
            l = (0, n.c)(6),
            { children: a, className: o, variant: d } = e,
            u =
              "action" === (void 0 === d ? "description" : d)
                ? "pt-4 text-sm leading-5"
                : "px-4 pt-1.5 text-xs leading-4"
          return (
            l[0] !== o || l[1] !== u
              ? ((t = (0, r.A)("text-balance text-secondary", u, o)), (l[0] = o), (l[1] = u), (l[2] = t))
              : (t = l[2]),
            l[3] !== a || l[4] !== t
              ? ((s = (0, i.jsx)("div", { className: t, children: a })), (l[3] = a), (l[4] = t), (l[5] = s))
              : (s = l[5]),
            s
          )
        },
      },
    )
  },
}
//# sourceMappingURL=201283.2ec0fcadb9.js.map
