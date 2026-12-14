export const __rspack_esm_ids = [348465]
export const __webpack_modules__ = {
  WP03(e, t, n) {
    var a = n("cCxc"),
      i = n("xunV"),
      s = n("YktH")
    function l(e) {
      return this instanceof l ? ((this.nodes = a(e)), this) : new l(e)
    }
    ;((l.prototype.toString = function () {
      return Array.isArray(this.nodes) ? s(this.nodes) : ""
    }),
      (l.prototype.walk = function (e, t) {
        return (i(this.nodes, e, t), this)
      }),
      (l.unit = n("OnRA")),
      (l.walk = i),
      (l.stringify = s),
      (e.exports = l))
  },
  cCxc(e) {
    var t = /^[a-f0-9?-]+$/i
    e.exports = function (e) {
      for (
        var n,
          a,
          i,
          s,
          l,
          o,
          r,
          c,
          d,
          u = [],
          p = e,
          h = 0,
          m = p.charCodeAt(h),
          g = p.length,
          _ = [{ nodes: u }],
          f = 0,
          y = "",
          b = "",
          v = "";
        h < g;
      )
        if (m <= 32) {
          n = h
          do ((n += 1), (m = p.charCodeAt(n)))
          while (m <= 32)
          ;((s = p.slice(h, n)),
            (i = u[u.length - 1]),
            41 === m && f
              ? (v = s)
              : i && "div" === i.type
                ? ((i.after = s), (i.sourceEndIndex += s.length))
                : 44 === m ||
                    58 === m ||
                    (47 === m &&
                      42 !== p.charCodeAt(n + 1) &&
                      (!d || (d && "function" === d.type && "calc" !== d.value)))
                  ? (b = s)
                  : u.push({ type: "space", sourceIndex: h, sourceEndIndex: n, value: s }),
            (h = n))
        } else if (39 === m || 34 === m) {
          ;((n = h), (s = { type: "string", sourceIndex: h, quote: (a = 39 === m ? "'" : '"') }))
          do
            if (((l = !1), ~(n = p.indexOf(a, n + 1)))) for (o = n; 92 === p.charCodeAt(o - 1);) ((o -= 1), (l = !l))
            else ((p += a), (n = p.length - 1), (s.unclosed = !0))
          while (l)
          ;((s.value = p.slice(h + 1, n)),
            (s.sourceEndIndex = s.unclosed ? n : n + 1),
            u.push(s),
            (h = n + 1),
            (m = p.charCodeAt(h)))
        } else if (47 === m && 42 === p.charCodeAt(h + 1))
          ((n = p.indexOf("*/", h)),
            (s = { type: "comment", sourceIndex: h, sourceEndIndex: n + 2 }),
            -1 === n && ((s.unclosed = !0), (n = p.length), (s.sourceEndIndex = n)),
            (s.value = p.slice(h + 2, n)),
            u.push(s),
            (h = n + 2),
            (m = p.charCodeAt(h)))
        else if ((47 === m || 42 === m) && d && "function" === d.type && "calc" === d.value)
          ((s = p[h]),
            u.push({ type: "word", sourceIndex: h - b.length, sourceEndIndex: h + s.length, value: s }),
            (h += 1),
            (m = p.charCodeAt(h)))
        else if (47 === m || 44 === m || 58 === m)
          ((s = p[h]),
            u.push({
              type: "div",
              sourceIndex: h - b.length,
              sourceEndIndex: h + s.length,
              value: s,
              before: b,
              after: "",
            }),
            (b = ""),
            (h += 1),
            (m = p.charCodeAt(h)))
        else if (40 === m) {
          n = h
          do ((n += 1), (m = p.charCodeAt(n)))
          while (m <= 32)
          if (
            ((c = h),
            (s = { type: "function", sourceIndex: h - y.length, value: y, before: p.slice(c + 1, n) }),
            (h = n),
            "url" === y && 39 !== m && 34 !== m)
          ) {
            n -= 1
            do
              if (((l = !1), ~(n = p.indexOf(")", n + 1))))
                for (o = n; 92 === p.charCodeAt(o - 1);) ((o -= 1), (l = !l))
              else ((p += ")"), (n = p.length - 1), (s.unclosed = !0))
            while (l)
            r = n
            do ((r -= 1), (m = p.charCodeAt(r)))
            while (m <= 32)
            ;(c < r
              ? (h !== r + 1
                  ? (s.nodes = [{ type: "word", sourceIndex: h, sourceEndIndex: r + 1, value: p.slice(h, r + 1) }])
                  : (s.nodes = []),
                s.unclosed && r + 1 !== n
                  ? ((s.after = ""),
                    s.nodes.push({ type: "space", sourceIndex: r + 1, sourceEndIndex: n, value: p.slice(r + 1, n) }))
                  : ((s.after = p.slice(r + 1, n)), (s.sourceEndIndex = n)))
              : ((s.after = ""), (s.nodes = [])),
              (h = n + 1),
              (s.sourceEndIndex = s.unclosed ? n : h),
              (m = p.charCodeAt(h)),
              u.push(s))
          } else
            ((f += 1), (s.after = ""), (s.sourceEndIndex = h + 1), u.push(s), _.push(s), (u = s.nodes = []), (d = s))
          y = ""
        } else if (41 === m && f)
          ((h += 1),
            (m = p.charCodeAt(h)),
            (d.after = v),
            (d.sourceEndIndex += v.length),
            (v = ""),
            (f -= 1),
            (_[_.length - 1].sourceEndIndex = h),
            _.pop(),
            (u = (d = _[f]).nodes))
        else {
          n = h
          do (92 === m && (n += 1), (n += 1), (m = p.charCodeAt(n)))
          while (
            n < g &&
            !(
              m <= 32 ||
              39 === m ||
              34 === m ||
              44 === m ||
              58 === m ||
              47 === m ||
              40 === m ||
              (42 === m && d && "function" === d.type && "calc" === d.value) ||
              (47 === m && "function" === d.type && "calc" === d.value) ||
              (41 === m && f)
            )
          )
          ;((s = p.slice(h, n)),
            40 === m
              ? (y = s)
              : (117 === s.charCodeAt(0) || 85 === s.charCodeAt(0)) && 43 === s.charCodeAt(1) && t.test(s.slice(2))
                ? u.push({ type: "unicode-range", sourceIndex: h, sourceEndIndex: n, value: s })
                : u.push({ type: "word", sourceIndex: h, sourceEndIndex: n, value: s }),
            (h = n))
        }
      for (h = _.length - 1; h; h -= 1) ((_[h].unclosed = !0), (_[h].sourceEndIndex = p.length))
      return _[0].nodes
    }
  },
  YktH(e) {
    function t(e, t) {
      var a,
        i,
        s = e.type,
        l = e.value
      if (t && void 0 !== (i = t(e))) return i
      if ("word" === s || "space" === s);
      else if ("string" === s) return (a = e.quote || "") + l + (e.unclosed ? "" : a)
      else if ("comment" === s) return "/*" + l + (e.unclosed ? "" : "*/")
      else if ("div" === s) return (e.before || "") + l + (e.after || "")
      else if (Array.isArray(e.nodes))
        return ((a = n(e.nodes, t)), "function" !== s)
          ? a
          : l + "(" + (e.before || "") + a + (e.after || "") + (e.unclosed ? "" : ")")
      return l
    }
    function n(e, n) {
      var a, i
      if (Array.isArray(e)) {
        for (a = "", i = e.length - 1; ~i; i -= 1) a = t(e[i], n) + a
        return a
      }
      return t(e, n)
    }
    e.exports = n
  },
  OnRA(e) {
    e.exports = function (e) {
      var t,
        n,
        a,
        i = 0,
        s = e.length
      if (
        0 === s ||
        !(function (e) {
          var t,
            n = e.charCodeAt(0)
          if (43 === n || 45 === n) {
            if ((t = e.charCodeAt(1)) >= 48 && t <= 57) return !0
            var a = e.charCodeAt(2)
            return 46 === t && !!(a >= 48) && !!(a <= 57)
          }
          return 46 === n ? !!((t = e.charCodeAt(1)) >= 48) && !!(t <= 57) : !!(n >= 48) && !!(n <= 57)
        })(e)
      )
        return !1
      for ((43 === (t = e.charCodeAt(i)) || 45 === t) && i++; i < s && !((t = e.charCodeAt(i)) < 48) && !(t > 57);)
        i += 1
      if (((t = e.charCodeAt(i)), (n = e.charCodeAt(i + 1)), 46 === t && n >= 48 && n <= 57))
        for (i += 2; i < s && !((t = e.charCodeAt(i)) < 48) && !(t > 57);) i += 1
      if (
        ((t = e.charCodeAt(i)),
        (n = e.charCodeAt(i + 1)),
        (a = e.charCodeAt(i + 2)),
        (101 === t || 69 === t) && ((n >= 48 && n <= 57) || ((43 === n || 45 === n) && a >= 48 && a <= 57)))
      )
        for (i += 43 === n || 45 === n ? 3 : 2; i < s && !((t = e.charCodeAt(i)) < 48) && !(t > 57);) i += 1
      return { number: e.slice(0, i), unit: e.slice(i) }
    }
  },
  xunV(e) {
    e.exports = function e(t, n, a) {
      var i, s, l, o
      for (i = 0, s = t.length; i < s; i += 1)
        ((l = t[i]),
          a || (o = n(l, i, t)),
          !1 !== o && "function" === l.type && Array.isArray(l.nodes) && e(l.nodes, n, a),
          a && n(l, i, t))
    }
  },
  hCxS(e, t, n) {
    var a = n("alUj")
    ;(n("AApV"),
      (t.A = (e) =>
        (0, a.jsxs)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: 20,
          height: 20,
          fill: "currentColor",
          viewBox: "0 0 20 20",
          ...e,
          children: [
            (0, a.jsx)("path", {
              d: "M9.995 12.315c.489 0 .875.37.875.842 0 .473-.386.843-.875.843-.488 0-.875-.37-.875-.843 0-.472.387-.842.875-.842ZM10.001 6c.478 0 .778.295.778.79 0 .042 0 .107-.006.16l-.08 3.716c-.016.456-.252.725-.698.725-.445 0-.681-.269-.692-.725L9.217 6.95c0-.053-.006-.118-.006-.16 0-.495.307-.79.79-.79Z",
            }),
            (0, a.jsx)("path", {
              fillRule: "evenodd",
              d: "M10 2.085a7.915 7.915 0 1 1 0 15.83 7.915 7.915 0 0 1 0-15.83Zm0 1.33a6.585 6.585 0 1 0 0 13.17 6.585 6.585 0 0 0 0-13.17Z",
              clipRule: "evenodd",
            }),
          ],
        })))
  },
  JKSp(e, t, n) {
    n.d(t, {}, { Q: { $type: "protobuf_analytics_events.v1.ChatgptWidgetEvent" } })
  },
  e1m7(e, t, n) {
    var a,
      i,
      s,
      l,
      o,
      r,
      c,
      d,
      u,
      p,
      h,
      m =
        (((a = {}).VIRTUAL_TRY_ON_ENTRY_SURFACE_UNSPECIFIED = "VIRTUAL_TRY_ON_ENTRY_SURFACE_UNSPECIFIED"),
        (a.VIRTUAL_TRY_ON_ENTRY_SURFACE_PRODUCT_DETAIL = "VIRTUAL_TRY_ON_ENTRY_SURFACE_PRODUCT_DETAIL"),
        (a.VIRTUAL_TRY_ON_ENTRY_SURFACE_SETTINGS_PERSONALIZATION =
          "VIRTUAL_TRY_ON_ENTRY_SURFACE_SETTINGS_PERSONALIZATION"),
        (a.UNRECOGNIZED = "UNRECOGNIZED"),
        a),
      g =
        (((i = {}).VIRTUAL_TRY_ON_LIKENESS_TYPE_UNSPECIFIED = "VIRTUAL_TRY_ON_LIKENESS_TYPE_UNSPECIFIED"),
        (i.VIRTUAL_TRY_ON_LIKENESS_TYPE_FACE = "VIRTUAL_TRY_ON_LIKENESS_TYPE_FACE"),
        (i.VIRTUAL_TRY_ON_LIKENESS_TYPE_BODY = "VIRTUAL_TRY_ON_LIKENESS_TYPE_BODY"),
        (i.UNRECOGNIZED = "UNRECOGNIZED"),
        i),
      _ =
        (((s = {}).VIRTUAL_TRY_ON_LIKENESS_SOURCE_METHOD_UNSPECIFIED =
          "VIRTUAL_TRY_ON_LIKENESS_SOURCE_METHOD_UNSPECIFIED"),
        (s.VIRTUAL_TRY_ON_LIKENESS_SOURCE_METHOD_CAMERA = "VIRTUAL_TRY_ON_LIKENESS_SOURCE_METHOD_CAMERA"),
        (s.VIRTUAL_TRY_ON_LIKENESS_SOURCE_METHOD_PHOTO_LIBRARY = "VIRTUAL_TRY_ON_LIKENESS_SOURCE_METHOD_PHOTO_LIBRARY"),
        (s.UNRECOGNIZED = "UNRECOGNIZED"),
        s),
      f =
        (((l = {}).VIRTUAL_TRY_ON_UPLOAD_OUTCOME_UNSPECIFIED = "VIRTUAL_TRY_ON_UPLOAD_OUTCOME_UNSPECIFIED"),
        (l.VIRTUAL_TRY_ON_UPLOAD_OUTCOME_SUCCESS = "VIRTUAL_TRY_ON_UPLOAD_OUTCOME_SUCCESS"),
        (l.VIRTUAL_TRY_ON_UPLOAD_OUTCOME_FAILURE = "VIRTUAL_TRY_ON_UPLOAD_OUTCOME_FAILURE"),
        (l.VIRTUAL_TRY_ON_UPLOAD_OUTCOME_CANCELLED = "VIRTUAL_TRY_ON_UPLOAD_OUTCOME_CANCELLED"),
        (l.UNRECOGNIZED = "UNRECOGNIZED"),
        l),
      y =
        (((o = {}).VIRTUAL_TRY_ON_FAILURE_CATEGORY_UNSPECIFIED = "VIRTUAL_TRY_ON_FAILURE_CATEGORY_UNSPECIFIED"),
        (o.VIRTUAL_TRY_ON_FAILURE_CATEGORY_NETWORK = "VIRTUAL_TRY_ON_FAILURE_CATEGORY_NETWORK"),
        (o.VIRTUAL_TRY_ON_FAILURE_CATEGORY_SERVER = "VIRTUAL_TRY_ON_FAILURE_CATEGORY_SERVER"),
        (o.VIRTUAL_TRY_ON_FAILURE_CATEGORY_CLIENT = "VIRTUAL_TRY_ON_FAILURE_CATEGORY_CLIENT"),
        (o.VIRTUAL_TRY_ON_FAILURE_CATEGORY_PERMISSION_DENIED = "VIRTUAL_TRY_ON_FAILURE_CATEGORY_PERMISSION_DENIED"),
        (o.VIRTUAL_TRY_ON_FAILURE_CATEGORY_ASSET_LOADING = "VIRTUAL_TRY_ON_FAILURE_CATEGORY_ASSET_LOADING"),
        (o.VIRTUAL_TRY_ON_FAILURE_CATEGORY_UNKNOWN = "VIRTUAL_TRY_ON_FAILURE_CATEGORY_UNKNOWN"),
        (o.UNRECOGNIZED = "UNRECOGNIZED"),
        o),
      b =
        (((r = {}).VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_UNSPECIFIED =
          "VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_UNSPECIFIED"),
        (r.VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_GENERATION_STARTED =
          "VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_GENERATION_STARTED"),
        (r.VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_DISMISSED = "VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_DISMISSED"),
        (r.VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_AVAILABILITY_LOST =
          "VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_AVAILABILITY_LOST"),
        (r.VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_SETUP_COMPLETED =
          "VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_SETUP_COMPLETED"),
        (r.VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_ERROR = "VIRTUAL_TRY_ON_ONBOARDING_CLOSE_REASON_ERROR"),
        (r.UNRECOGNIZED = "UNRECOGNIZED"),
        r),
      v =
        (((c = {}).VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_UNSPECIFIED = "VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_UNSPECIFIED"),
        (c.VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_WELCOME = "VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_WELCOME"),
        (c.VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_FACE_SELECTION = "VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_FACE_SELECTION"),
        (c.VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_BODY_SELECTION = "VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_BODY_SELECTION"),
        (c.VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_UPLOAD = "VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_UPLOAD"),
        (c.VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_READY = "VIRTUAL_TRY_ON_ONBOARDING_LAST_STEP_READY"),
        (c.UNRECOGNIZED = "UNRECOGNIZED"),
        c),
      x =
        (((d = {}).VIRTUAL_TRY_ON_LIKENESS_SETTINGS_ACTION_UNSPECIFIED =
          "VIRTUAL_TRY_ON_LIKENESS_SETTINGS_ACTION_UNSPECIFIED"),
        (d.VIRTUAL_TRY_ON_LIKENESS_SETTINGS_ACTION_ADD = "VIRTUAL_TRY_ON_LIKENESS_SETTINGS_ACTION_ADD"),
        (d.VIRTUAL_TRY_ON_LIKENESS_SETTINGS_ACTION_UPDATE = "VIRTUAL_TRY_ON_LIKENESS_SETTINGS_ACTION_UPDATE"),
        (d.VIRTUAL_TRY_ON_LIKENESS_SETTINGS_ACTION_REMOVE = "VIRTUAL_TRY_ON_LIKENESS_SETTINGS_ACTION_REMOVE"),
        (d.UNRECOGNIZED = "UNRECOGNIZED"),
        d),
      E =
        (((u = {}).VIRTUAL_TRY_ON_REMOVAL_OUTCOME_UNSPECIFIED = "VIRTUAL_TRY_ON_REMOVAL_OUTCOME_UNSPECIFIED"),
        (u.VIRTUAL_TRY_ON_REMOVAL_OUTCOME_SUCCESS = "VIRTUAL_TRY_ON_REMOVAL_OUTCOME_SUCCESS"),
        (u.VIRTUAL_TRY_ON_REMOVAL_OUTCOME_FAILURE = "VIRTUAL_TRY_ON_REMOVAL_OUTCOME_FAILURE"),
        (u.VIRTUAL_TRY_ON_REMOVAL_OUTCOME_CANCELLED = "VIRTUAL_TRY_ON_REMOVAL_OUTCOME_CANCELLED"),
        (u.UNRECOGNIZED = "UNRECOGNIZED"),
        u),
      S =
        (((p = {}).VIRTUAL_TRY_ON_GENERATION_OUTCOME_UNSPECIFIED = "VIRTUAL_TRY_ON_GENERATION_OUTCOME_UNSPECIFIED"),
        (p.VIRTUAL_TRY_ON_GENERATION_OUTCOME_SUCCESS = "VIRTUAL_TRY_ON_GENERATION_OUTCOME_SUCCESS"),
        (p.VIRTUAL_TRY_ON_GENERATION_OUTCOME_FAILURE = "VIRTUAL_TRY_ON_GENERATION_OUTCOME_FAILURE"),
        (p.VIRTUAL_TRY_ON_GENERATION_OUTCOME_CANCELLED = "VIRTUAL_TRY_ON_GENERATION_OUTCOME_CANCELLED"),
        (p.UNRECOGNIZED = "UNRECOGNIZED"),
        p),
      A =
        (((h = {}).VIRTUAL_TRY_ON_RESULT_SURFACE_UNSPECIFIED = "VIRTUAL_TRY_ON_RESULT_SURFACE_UNSPECIFIED"),
        (h.VIRTUAL_TRY_ON_RESULT_SURFACE_PRODUCT_DETAIL = "VIRTUAL_TRY_ON_RESULT_SURFACE_PRODUCT_DETAIL"),
        (h.VIRTUAL_TRY_ON_RESULT_SURFACE_ROOT_CONVERSATION = "VIRTUAL_TRY_ON_RESULT_SURFACE_ROOT_CONVERSATION"),
        (h.UNRECOGNIZED = "UNRECOGNIZED"),
        h)
    n.d(
      t,
      {},
      {
        DA: { $type: "protobuf_analytics_events.v1.VirtualTryOnEntryPointShown" },
        GO: { $type: "protobuf_analytics_events.v1.VirtualTryOnLikenessSourceSelected" },
        GP: S,
        HL: { $type: "protobuf_analytics_events.v1.VirtualTryOnResultViewed" },
        H_: f,
        K: g,
        LF: { $type: "protobuf_analytics_events.v1.VirtualTryOnLikenessSettingsActionTapped" },
        M4: { $type: "protobuf_analytics_events.v1.VirtualTryOnOnboardingStarted" },
        Mh: { $type: "protobuf_analytics_events.v1.VirtualTryOnEntryPointTapped" },
        Pk: { $type: "protobuf_analytics_events.v1.VirtualTryOnGenerationStarted" },
        U7: A,
        _O: { $type: "protobuf_analytics_events.v1.VirtualTryOnResultOpened" },
        _i: E,
        bA: m,
        h0: { $type: "protobuf_analytics_events.v1.VirtualTryOnLikenessSettingsViewed" },
        kj: { $type: "protobuf_analytics_events.v1.VirtualTryOnLikenessRemoved" },
        ks: { $type: "protobuf_analytics_events.v1.VirtualTryOnLikenessUploadCompleted" },
        lJ: v,
        le: { $type: "protobuf_analytics_events.v1.VirtualTryOnOnboardingClosed" },
        ng: x,
        qL: y,
        qk: _,
        qq: { $type: "protobuf_analytics_events.v1.VirtualTryOnSetupGenerateTapped" },
        rO: b,
        xp: { $type: "protobuf_analytics_events.v1.VirtualTryOnGenerationCompleted" },
      },
    )
  },
  PYah(e, t, n) {
    var a = n("Dgwo")
    n.d(
      t,
      {},
      {
        k: async function (e, t, n, i) {
          let { apps: s } = await (0, a.V)(e, t).sendRequest(
            "app/installed",
            { forceRefresh: !0, threadId: n },
            null == i ? void 0 : { threadAccess: i, coalesce: !1 },
          )
          return new Set(s.filter(({ callable: e, enabled: t }) => e && t).map(({ id: e }) => e))
        },
      },
    )
  },
  vSCF(e, t, n) {
    var a = n("alUj"),
      i = n("Bbed"),
      s = n("N55g")
    let l = (0, i._)(
      async () =>
        (
          await Promise.all([
            n.e(321957),
            n.e(985828),
            n.e(868961),
            n.e(442291),
            n.e(753841),
            n.e(281477),
            n.e(348103),
            n.e(358012),
            n.e(374757),
            n.e(901368),
            n.e(461556),
            n.e(376195),
            n.e(661727),
            n.e(133510),
            n.e(621070),
            n.e(658881),
            n.e(72271),
            n.e(301030),
            n.e(991488),
            n.e(807336),
            n.e(119966),
            n.e(587936),
            n.e(452048),
            n.e(848904),
            n.e(664734),
            n.e(612928),
            n.e(841255),
            n.e(440915),
            n.e(571962),
            n.e(5636),
            n.e(348316),
            n.e(366127),
            n.e(337997),
            n.e(98869),
            n.e(527386),
            n.e(608094),
            n.e(167649),
            n.e(752723),
            n.e(228569),
            n.e(722053),
            n.e(209606),
            n.e(405094),
            n.e(635571),
            n.e(179814),
            n.e(332178),
          ]).then(() => n("DSWE"))
        ).ChatGptDilDirectiveRenderer,
      { errorFallback: (0, a.jsx)(s.D, {}) },
    )
    n.d(t, {}, { ChatGptDilDirectiveRenderer: l })
  },
  vnRb(e, t, n) {
    var a = n("kjzf"),
      i = n("fo2r"),
      s = n("SGsN"),
      l = n("svjy"),
      o = n("OWtl"),
      r = n("rvFo"),
      c = n("kK7d"),
      d = n("VDGE"),
      u = n("AOHi"),
      p = n("jkwX"),
      h = n("Kwur"),
      m = n("g2p6")
    let g = (0, i.vU)(o.u, (e) => ({
        enabled: null != e,
        queryFn:
          null == e
            ? a.hT
            : () =>
                c.CodexRequest.safeGet("/memories", {
                  additionalHeaders: { "ChatGPT-Account-ID": e },
                  parameters: { query: { include_memory_entries: !0 } },
                }),
        queryKey: ["chatgpt-saved-memories", e],
        staleTime: r.D.THIRTY_SECONDS,
        refetchOnMount: !0,
      })),
      _ = (0, i.bD)(o.u, (e) => []),
      f = (0, i.i1)(o.u, ({ accountId: e, memoryId: t }, { get: n }) => {
        if (null == t) return !1
        let { data: a, isSuccess: i } = n(g, e)
        return n(_, e).includes(t) || (i && !a.memories.some((e) => e.id.trim() === t))
      })
    function y(e) {
      return e instanceof d.fk && (404 === e.status || (0, u.vr)(e)?.toLowerCase() === "memory_not_found")
    }
    n.d(
      t,
      {},
      {
        CQ: g,
        Oj: y,
        YA: async function (e, { accountId: t, conversationId: n, messageId: a, source: i, onDeleteFailed: o }) {
          let r = i.memoryId
          if (!(null == r || e.get(m.Sk) !== t || e.get(_, t).includes(r))) {
            e.set(_, t, (e) => [...e, r])
            try {
              let o = await (async function (e, t) {
                try {
                  if (
                    !(
                      await h.Request.safeDelete("/memories/{memory_id}", {
                        additionalHeaders: { "ChatGPT-Account-ID": t },
                        parameters: { path: { memory_id: e.trim() } },
                      })
                    ).success
                  )
                    throw Error("Memory deletion failed")
                  return "deleted"
                } catch (e) {
                  if (!y(e)) throw e
                  return "already_deleted"
                }
              })(r, t)
              ;(await e.query.cancel(g, t),
                e.query.setData(g, t, (e) =>
                  null == e ? e : { ...e, memories: e.memories.filter((e) => e.id.trim() !== r) },
                ))
              let c = [
                e.query.invalidate(g, t),
                e.queryClient.invalidateQueries({ queryKey: ["chatgpt-saved-memory-history", t] }),
              ]
              if (
                null != n &&
                (c.push(e.queryClient.invalidateQueries({ queryKey: ["chatgpt-conversation-context-sources", n, a] })),
                null != i.citationUuid)
              ) {
                let s = e.get(p.f, { accountId: t, conversationId: n, messageId: a, citationUuid: i.citationUuid })
                c.push(
                  h.Request.safePost("/sidebar/conversation_context_citation_feedback", {
                    additionalHeaders: { "ChatGPT-Account-ID": t },
                    requestBody: {
                      citation_uuid: i.citationUuid,
                      conversation_id: n,
                      deleted: !0,
                      feedback: null == s ? (i.feedback ?? null) : s.feedback,
                      message_id: a,
                    },
                  }),
                )
              }
              ;(Promise.all(c).catch(() => void 0),
                e.get(m.Sk) === t &&
                  e
                    .get(s.Id)
                    .success(
                      "already_deleted" === o
                        ? e
                            .get(l.g)
                            .formatMessage({
                              id: "chatgptConversations.summaryPanel.sources.memory.delete.alreadyDeleted",
                              defaultMessage: "Memory already deleted",
                              description:
                                "Success toast when a memory deleted from Sources was already absent on the server.",
                            })
                        : e
                            .get(l.g)
                            .formatMessage({
                              id: "chatgptConversations.summaryPanel.sources.memory.delete.success",
                              defaultMessage: "Memory deleted",
                              description:
                                "Success toast after an end user permanently deletes a cited saved account memory from the ChatGPT Sources side panel.",
                            }),
                    ))
            } catch {
              e.get(m.Sk) === t &&
                (e
                  .get(s.Id)
                  .danger(
                    e
                      .get(l.g)
                      .formatMessage({
                        id: "chatgptConversations.summaryPanel.sources.memory.delete.failed",
                        defaultMessage: "Failed to forget memory",
                        description:
                          "Error toast when deleting a memory from Sources fails; the saved memories manager opens to let the user manage it there.",
                      }),
                    { errorAnalytics: { toastId: "memory_delete_failed" } },
                  ),
                o())
            } finally {
              e.set(_, t, (e) => e.filter((e) => e !== r))
            }
          }
        },
        xL: f,
      },
    )
  },
  GTpx(e, t, n) {
    var a = n("fo2r"),
      i = n("SPnB"),
      s = n("Kwur"),
      l = n("OWtl"),
      o = n("rvFo"),
      r = n("g2p6")
    let c = (0, a.RD)(l.u, ({ scope: e }) => {
      let t = e.get(r.Sk),
        n = e.get(i.chatGptAuthenticatedUserId$)
      return {
        enabled: e.get(i.f4) && null != t,
        queryKey: d({ accountId: t, userId: n }),
        queryFn: async ({ signal: a }) => {
          if (e.get(r.Sk) !== t || e.get(i.chatGptAuthenticatedUserId$) !== n)
            throw Error("Account changed before loading personalization")
          return s.Request.safeGet("/user_system_messages", { signal: a })
        },
        staleTime: o.D.ONE_MINUTE,
      }
    })
    function d({ accountId: e, userId: t }) {
      return ["chatgpt-user-context", e, t]
    }
    ;((0, a.aP)(l.u, ({ scope: e }) => ({
      mutationKey: ["update-chatgpt-user-context"],
      mutationFn: async (t) => {
        let n = e.get(r.Sk),
          a = e.get(i.chatGptAuthenticatedUserId$),
          l = e.query.snapshot(c)
        if ((await l.cancel(), e.get(r.Sk) !== n || e.get(i.chatGptAuthenticatedUserId$) !== a))
          throw Error("Account changed before saving personalization")
        let o = await s.Request.safePatch("/user_system_messages", { requestBody: t })
        l.setData(o)
      },
    })),
      n.d(t, {}, { Pm: d, gM: c }))
  },
  jXqC(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      s = n("on57")
    n.d(
      t,
      {},
      {
        p: function (e) {
          let t,
            n,
            l,
            o,
            r = (0, i.c)(8)
          return (
            r[0] !== e ? (({ className: t, ...n } = e), (r[0] = e), (r[1] = t), (r[2] = n)) : ((t = r[1]), (n = r[2])),
            r[3] !== t
              ? ((l = (0, s.A)(
                  "flex items-center gap-6 self-start rounded-2xl border border-default px-3 py-2.5 text-sm text-default md:p-4",
                  t,
                )),
                (r[3] = t),
                (r[4] = l))
              : (l = r[4]),
            r[5] !== n || r[6] !== l
              ? ((o = (0, a.jsx)("div", { ...n, className: l })), (r[5] = n), (r[6] = l), (r[7] = o))
              : (o = r[7]),
            o
          )
        },
      },
    )
  },
  KKId(e, t, n) {
    var a = n("zoXj"),
      i = n("Kwur"),
      s = n("g2p6"),
      l = n("MOLT"),
      o = n("rvFo")
    function r(e) {
      return (0, a.j)({
        queryKey: ["chatgpt-reference-photos", e],
        queryFn: async ({ signal: t }) => {
          let { items: n } = await i.Request.safeGet("/images/image-tags", {
            additionalHeaders: { "ChatGPT-Account-ID": e },
            signal: t,
          })
          return n
        },
        staleTime: o.D.ONE_MINUTE,
      })
    }
    n.d(
      t,
      {},
      {
        H3: r,
        vK: async function (
          e,
          { accountId: t, imageFile: n, kind: a, imageTagId: o, signal: c = new AbortController().signal },
        ) {
          let d = await (0, l.pk)(e, n, c)
          c.throwIfAborted()
          let u = new FormData()
          u.append("file", d, d.name)
          let { asset_pointer: p } = await i.Request.safePost("/calpico/chatgpt/profile_files", {
            additionalHeaders: { "ChatGPT-Account-ID": t },
            requestBody: u,
            signal: c,
          })
          if ((c.throwIfAborted(), e.get(s.Sk) !== t))
            throw new DOMException("Reference photo account changed", "AbortError")
          let h = /^sediment:\/\/(?:[^#]+#)?(file_[^#]+)#thumbnail$/.exec(p)?.[1],
            m = null == h ? p : `sediment://${h}`,
            g =
              null == o
                ? await i.Request.safePost("/images/image-tags", {
                    additionalHeaders: { "ChatGPT-Account-ID": t },
                    requestBody: { kind: a, asset_pointer: m },
                    signal: c,
                  })
                : await i.Request.safePatch("/images/image-tags/{image_tag_id}", {
                    additionalHeaders: { "ChatGPT-Account-ID": t },
                    parameters: { path: { image_tag_id: o } },
                    requestBody: { asset_pointer: m },
                    signal: c,
                  }),
            _ = r(t)
          return (
            await e.queryClient.cancelQueries(_),
            e.queryClient.setQueryData(_.queryKey, (e) => [g, ...(e?.filter((e) => e.id !== g.id) ?? [])]),
            e.queryClient.invalidateQueries(_),
            g
          )
        },
        wK: function e(t, n) {
          return null == n
            ? (e(t, "full_body_likeness") ?? e(t, "self"))
            : (t
                ?.filter((e) => e.kind === n)
                .sort((e, t) => t.created_at.localeCompare(e.created_at) || t.id.localeCompare(e.id))[0] ?? null)
        },
      },
    )
  },
  NMgE(e, t, n) {
    var a = n("fo2r"),
      i = n("SPnB"),
      s = n("pio6"),
      l = n("Kktf"),
      o = n("g2p6"),
      r = n("OWtl"),
      c = n("KKId")
    let d = (0, a.vU)(r.u, (e) => (0, c.H3)(e)),
      u = (0, a.i1)(r.u, (e, { get: t }) => {
        if (null == t(o.Sk)) return !1
        if (null == e) return !0
        if (null != t(l.N4, e)) return !1
        let n = t(l.jS, e),
          a = t(s.chatGptConversationQueryById$, n).data?.owner?.user_id
        if (null == a) return !0
        let r = t(i.Kw),
          c = t(i.kf)
        return a === ("loaded" === c.status && "workspace" === c.structure ? r : r?.split("__")[0])
      })
    n.d(t, {}, { T: d, o: u })
  },
  PxnS(e, t, n) {
    var a = n("EA6X"),
      i = n("lSdY"),
      s = n("fo2r"),
      l = n("aiHW"),
      o = n("yGJW"),
      r = n("OWtl"),
      c = n("xsLm"),
      d = n("HgLj"),
      u = n("XW2n")
    let p = (0, s.vP)(r.u, () => new WeakMap()),
      h = (0, s.i1)(r.u, ({ widgetType: e, turnMessageId: t, sourceMessageId: n }, { get: a }) => {
        let s = a(u.vj)
        if (s?.productExperience !== i.b.CHATGPT_PRODUCT_EXPERIENCE_DOTS) return
        let l = n ?? t,
          o = null != t && s.messageIds.has(t) ? t : void 0
        if (null != l && (s.messageIds.has(l) || null != o))
          return { widgetType: e, messageId: l, assistantMessageId: o }
      })
    function m(e, t, n, i) {
      ;(0, o.yy)(e, a.wk, {
        ...t,
        actionType: n,
        widgetActionTarget: i,
        surfaceLocation: a.Rc.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_RESPONSE,
        isGenui: "model_written_dil" === t.widgetType || void 0,
      })
    }
    n.d(
      t,
      {},
      {
        Sl: h,
        bh: function (e, t, n, a) {
          return (0, d.P)(a, (n) => {
            if (!t || !n) return
            let a = e.get(p)
            if (a.get(n) !== t.messageId)
              return (0, c.q)(
                n,
                () => {
                  for (let e = (0, l.lh)(n); e; e = (0, l.lh)(e))
                    if (e.hasAttribute("data-shared-answer-widget-shell")) return !0
                  return (
                    a.set(n, t.messageId),
                    m(e, t, "CHATGPT_ENGAGEMENT_ACTION_TYPE_VIEWPORT_IMPRESSION", "widget_container"),
                    !0
                  )
                },
                { threshold: 0.01 },
              )
          })(n)
        },
        oT: function (e, t, n) {
          t && m(e, t, "CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED", n)
        },
      },
    )
  },
  uoRg(e, t, n) {
    var a = n("niyd"),
      i = n("fo2r"),
      s = n("AApV"),
      l = n("Sd8U"),
      o = n("lICN")
    let r = (0, i.vP)(l.PR, () => null)
    n.d(
      t,
      {},
      {
        O: r,
        o: function (e, t) {
          let n,
            i,
            l = (0, a.c)(4)
          ;(l[0] !== t || l[1] !== e
            ? ((n = () => (
                (0, o.Q)(e),
                e.set(r, t),
                () => {
                  e.get(r) === t && e.set(r, null)
                }
              )),
              (i = [e, t]),
              (l[0] = t),
              (l[1] = e),
              (l[2] = n),
              (l[3] = i))
            : ((n = l[2]), (i = l[3])),
            (0, s.useLayoutEffect)(n, i))
        },
      },
    )
  },
  Y3OQ(e, t, n) {
    var a = n("ho10"),
      i = n("OiCI"),
      s = n("YWcr"),
      l = n("qXzS"),
      o = n("Q8aV"),
      r = n("Epxj"),
      c = n("dN0a"),
      d = n("qbxq"),
      u = n("I1cu"),
      p = n("uoRg"),
      h = n("WBiY")
    function m(e) {
      if (e.attachment?.content?.some((e) => !(0, d.Fn)(e)))
        throw Error("App draft attachments must be visible to the user")
    }
    function g(e, t, n) {
      if ((m(t), e.get(u.$F) || null != e.get(l.B) || !(0, h.q6)(e, t.text, n)))
        throw Error("The composer is unavailable")
      ;("replace" === n && ((0, h.iJ)(e), (0, u.U0)(e, { keepMcpAppAttachments: !0 })),
        (0, u.Kk)(e, (e) => {
          ;("replace" === n &&
            (e.mcpAppModelContextAttachments = e.mcpAppModelContextAttachments.filter((e) => "context" === e.kind)),
            null != t.attachment && e.mcpAppModelContextAttachments.push(t.attachment))
        }),
        (0, c.gm)(e, { prefersReducedMotion: !0 }))
    }
    n.d(
      t,
      {},
      {
        LW: "openai/composer/start-source-plugin-draft",
        cL: function (e, t, n) {
          if (t.view.isDestroyed || !t.view.editable) throw Error("The composer is unavailable")
          let i = (0, s.GL)(n)
          ;((0, a.flushSync)(() => {
            ;(g(e, { text: "", attachment: void 0 }, "replace"), t.insertMentionAtSelection(i))
          }),
            t.focus())
        },
        gN: function (e, t) {
          ;(m(t),
            (0, o.startNewConversation)(e, {
              freshDraft: !0,
              selectChat: !0,
              prefillPrompt: t.text,
              prefillMcpAppAttachments: null == t.attachment ? [] : [t.attachment],
            }))
        },
        hm: function (e, t, n) {
          let a = e.get(r.qF, { accountId: e.get(i.Sk), hostId: r.h4, roots: void 0 }).data,
            s = a?.filter(
              (e) =>
                e.plugin.id === t &&
                e.plugin.installed &&
                e.plugin.enabled &&
                "DISABLED_BY_ADMIN" !== e.plugin.availability &&
                e.appIds?.includes(n),
            ),
            l = e.get(p.O)?.mentionPlugin
          if (s?.length !== 1 || null == l) throw Error("The plugin is unavailable in this composer")
          l(s[0])
        },
        n9: g,
      },
    )
  },
  WBiY(e, t, n) {
    var a = n("HVBu"),
      i = n.n(a),
      s = n("fo2r"),
      l = n("meUz"),
      o = n("Biv6"),
      r = n("SPnB"),
      c = n("dsow"),
      d = n("g7mF"),
      u = n("Sd8U"),
      p = n("WFY2"),
      h = n("f4ql"),
      m = n("uoRg")
    let g = (0, s.vP)(u.PR, () => [])
    function _(e, t) {
      return t.visuallyHidden ? { ...e, isVisuallyHidden: !0 } : e
    }
    n.d(
      t,
      {},
      {
        getMcpAppSubmit: function (e, t) {
          if (null == e) return null
          let n = e.get(m.O)?.submit
          if (null != n) {
            var a, s
            let i,
              o,
              d =
                ((a = e),
                (s = n),
                (i = a.get(r.chatGptAuthenticatedAccountId$)),
                (o = a.get(r.o8)),
                (e) => e(m.O)?.submit === s && e(r.chatGptAuthenticatedAccountId$) === i && e(r.o8) === o)
            return async (a, i, s, o, r) => {
              s?.throwIfAborted()
              let u = a.untrustedAppMessage?.sourceId,
                h = e.get(m.O)?.isBusy == null ? void 0 : Symbol()
              null != h &&
                (e.set(g, (e) => [...e, h]), p.v.info("Queued app message for composer", { safe: { mcpAppId: u } }))
              try {
                let f = await (0, c.VR)({
                  context: _(a, i),
                  signal: s,
                  requestConfirmation: o,
                  send: async (a) => {
                    if (e.get(m.O)?.submit !== n) throw new DOMException("Composer was closed", "AbortError")
                    return (
                      null != h &&
                        (await (async function (e, t, n, a) {
                          let i = (e) => e(g)[0] === a && e(m.O)?.isBusy !== !0
                          do {
                            let a = (0, l.udX)(),
                              s = e.watch(({ get: e }) => {
                                ;(!t(e) || i(e)) && a.resolve(void 0)
                              })
                            try {
                              await (null == n ? a.promise : (0, l._qC)(a.promise, n))
                            } finally {
                              ;(s(), a.resolve(void 0))
                            }
                            if ((n?.throwIfAborted(), !t(e.get)))
                              throw new DOMException("Composer was closed", "AbortError")
                          } while (!i(e.get))
                        })(e, d, s, h)),
                      t?.(),
                      p.v.info("Submitting app message", { safe: { mcpAppId: u } }),
                      n(a, i, s, void 0, r)
                    )
                  },
                })
                return (
                  null != f &&
                    p.v.info("sent" === f.status ? "Sent app message" : "Queued app message", {
                      safe: {
                        mcpAppId: u,
                        messageId: f.messageId,
                        serverAccepted: "queued" === f.status ? f.serverAccepted : void 0,
                      },
                    }),
                  f
                )
              } catch (t) {
                let e = s?.aborted === !0 || (t instanceof DOMException && "AbortError" === t.name)
                throw (
                  p.v[e ? "info" : "warning"](e ? "Cancelled app message submission" : "Failed to submit app message", {
                    safe: { mcpAppId: u },
                    sensitive: { error: t },
                  }),
                  t
                )
              } finally {
                null != h && e.set(g, (e) => e.filter((e) => e !== h))
              }
            }
          }
          if ("local" !== e.value.kind || null == e.value.conversationId) return null
          let u = e.value.conversationId,
            f = e.get(o.JN, u)
          return null == f
            ? null
            : async (n, a, s, l) => {
                let r = n.untrustedAppMessage?.sourceId,
                  m = e.get(o.qX, u),
                  g = _(n, a),
                  y = g.isVisuallyHidden ? void 0 : i()((0, d.I)(e, m, u, s))
                try {
                  let n = await (0, c.VR)({
                    context: g,
                    signal: s,
                    requestConfirmation: l,
                    send: (n) => (
                      t?.(),
                      p.v.info("Submitting app message", { safe: { mcpAppId: r } }),
                      (0, h.at)(e, m, u, { context: n, cwd: f, text: n.prompt }, { queueModeOverride: "queue" }, y)
                    ),
                  })
                  return (
                    null != n &&
                      (y?.(),
                      p.v.info("sent" === n.status ? "Sent app message" : "Queued app message", {
                        safe: {
                          mcpAppId: r,
                          messageId: n.messageId,
                          serverAccepted: "queued" === n.status ? n.serverAccepted : void 0,
                        },
                      })),
                    n
                  )
                } catch (t) {
                  let e = s?.aborted === !0 || (t instanceof DOMException && "AbortError" === t.name)
                  throw (
                    p.v[e ? "info" : "warning"](
                      e ? "Cancelled app message submission" : "Failed to submit app message",
                      { safe: { mcpAppId: r }, sensitive: { error: t } },
                    ),
                    t
                  )
                }
              }
        },
        iJ: function (e) {
          e.get(m.O)?.clearDraftAttachments()
        },
        q6: function (e, t, n) {
          return e.get(m.O)?.updatePrompt?.(t, n) ?? !1
        },
        qX: function (e) {
          return e?.get(m.O)?.newThreadDestination
        },
      },
    )
  },
  mVYi(e, t, n) {
    var a = n("fo2r"),
      i = n("GaA7"),
      s = n("OWtl")
    let l = ["chronicle-history"],
      o = [...l, "suggestions"],
      r = [...l, "summary-intervals"],
      c = (0, a.RD)(s.u, () => ({
        enabled: i.appServices?.chronicle != null,
        queryKey: l,
        queryFn: () => {
          let e = i.appServices?.chronicle
          if (null == e) throw Error("Computer history is unavailable")
          return e.listHistory()
        },
        refetchOnMount: !0,
        refetchOnWindowFocus: !0,
        retry: !1,
        staleTime: 0,
      })),
      d = (0, a.RD)(s.u, () => ({
        enabled: i.appServices?.chronicle != null,
        queryKey: o,
        queryFn: () => {
          let e = i.appServices?.chronicle
          if (null == e) throw Error("Computer history is unavailable")
          return e.listHistorySuggestions()
        },
        refetchOnWindowFocus: !0,
        retry: !1,
        staleTime: 0,
      })),
      u = (0, a.RD)(s.u, () => ({
        enabled: i.appServices?.chronicle != null,
        queryKey: r,
        queryFn: () => {
          let e = i.appServices?.chronicle
          if (null == e) throw Error("Computer history is unavailable")
          return e.listHistorySummaryIntervals({ sinceMs: Date.now() - 6048e5 })
        },
        refetchOnWindowFocus: !0,
        retry: !1,
        staleTime: 0,
      }))
    n.d(t, {}, { II: l, aF: c, qC: u, rO: d })
  },
  dMTK(e, t, n) {
    function a(e, t) {
      return (
        (Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) - Date.UTC(t.getFullYear(), t.getMonth(), t.getDate())) /
        864e5
      )
    }
    function i(e, t) {
      let n = e.formatRelativeTime(t, "day", { numeric: "auto" })
      return e.locale.startsWith("en") ? n.charAt(0).toUpperCase() + n.slice(1) : n
    }
    n.d(
      t,
      {},
      {
        AR: function (e, t = Date.now()) {
          let n = null,
            a = !1
          return e.map((e) => {
            if (null == e) return ((n = null), (a = !0), null)
            let i = null
            for (let s of e)
              (s.breaksPreviousAdjacency && (n = null),
                null == i &&
                  (function ({ current: e, previous: t, isFirstUserTurn: n, nowMs: a }) {
                    return (
                      !1 !== e.opensExchange &&
                      null != e.sentAtMs &&
                      !!Number.isFinite(e.sentAtMs) &&
                      ((!!n && a - e.sentAtMs > 36e5) ||
                        (t?.role === "assistant" &&
                          null != t.sentAtMs &&
                          Number.isFinite(t.sentAtMs) &&
                          e.sentAtMs - t.sentAtMs > ("user" === e.role ? 36e5 : 6e5)))
                    )
                  })({ current: s, previous: n, isFirstUserTurn: "user" === s.role && !a, nowMs: t }) &&
                  (i = s.sentAtMs),
                (a = a || "user" === s.role),
                (n = s))
            return i
          })
        },
        a7: function (e, t, n) {
          let s = Math.max(a(n, t), 0),
            l = s >= 7
          return {
            date:
              s <= 1
                ? i(e, -s)
                : l
                  ? s <= 365
                    ? e.formatDate(t, { weekday: "short", month: "short", day: "numeric" })
                    : e.formatDate(t, { month: "short", day: "numeric", year: "numeric" })
                  : e.formatDate(t, { weekday: "long" }),
            time: e.formatTime(t, { hour: "numeric", minute: "2-digit" }),
            includeAt: l,
          }
        },
        f$: a,
        gE: i,
        mF: function (e) {
          return new Date(e.getFullYear(), e.getMonth(), e.getDate()).getTime()
        },
      },
    )
  },
  psL3(e, t, n) {
    n.d(t, { e: () => l })
    var a = n("alUj"),
      i = n("niyd"),
      s = n("on57")
    function l(e) {
      let t,
        n,
        l,
        o,
        r,
        c,
        d = (0, i.c)(12)
      d[0] !== e
        ? (({ className: t, joined: l, variant: o, ...n } = e),
          (d[0] = e),
          (d[1] = t),
          (d[2] = n),
          (d[3] = l),
          (d[4] = o))
        : ((t = d[1]), (n = d[2]), (l = d[3]), (o = d[4]))
      let u = (void 0 === l || l) && "joined-PsQ4vh",
        p =
          "composer" === (void 0 === o ? "default" : o) &&
          "min-w-0 rounded-full has-[button[data-state=open]]:bg-secondary-ghost-hover has-[button[aria-haspopup=menu]:hover]:bg-secondary-ghost-hover [&>button:not(:first-child)]:ps-0 [&>:not(:first-child)_button]:ps-0"
      return (
        d[5] !== t || d[6] !== u || d[7] !== p
          ? ((r = (0, s.A)("flex items-center", u, p, t)), (d[5] = t), (d[6] = u), (d[7] = p), (d[8] = r))
          : (r = d[8]),
        d[9] !== n || d[10] !== r
          ? ((c = (0, a.jsx)("div", { className: r, ...n })), (d[9] = n), (d[10] = r), (d[11] = c))
          : (c = d[11]),
        c
      )
    }
  },
  g7mF(e, t, n) {
    var a = n("fo2r"),
      i = n("E8Sp"),
      s = n("Biv6"),
      l = n("SPnB"),
      o = n("nlNF"),
      r = n("OWtl")
    let c = (0, a.T1)(r.u, () => [])
    n.d(
      t,
      {},
      {
        I: function (e, t, n, a) {
          let r = e.get(l.chatGptAuthenticatedAccountId$),
            d = e.get(l.o8),
            { shellRootId: u } = e.value
          return () => {
            if (
              a?.aborted ||
              e.get(l.chatGptAuthenticatedAccountId$) !== r ||
              e.get(l.o8) !== d ||
              e.get(i.mV) !== u ||
              e.get(s.qX, n) !== t
            )
              return
            let p = e
              .get(c, void 0)
              .findLast(
                (t) =>
                  t.threadId === n &&
                  t.scope.value.shellRootId === u &&
                  (t.isCurrent?.() ?? ((0, o.Hj)(t.scope) || (null == e.get(o.x2) && t.scope.node === e.node))),
              )
            p?.expand()
          }
        },
        N: function (e, t, n, a) {
          if (null != t && null != n)
            return (i) => {
              if (null == i) return
              let s = e.get(c, void 0),
                l = { scope: e, threadId: t, expand: n, isCurrent: a }
              return (
                s.push(l),
                () => {
                  let e = s.indexOf(l)
                  ;-1 !== e && s.splice(e, 1)
                }
              )
            }
        },
      },
    )
  },
  qE8B(e, t, n) {
    function a(e) {
      return "Enter" === e.key && (e.metaKey || e.ctrlKey)
    }
    n.d(
      t,
      {},
      {
        I: a,
        V: function (e) {
          a(e) && (e.preventDefault(), e.currentTarget.form?.requestSubmit())
        },
      },
    )
  },
  DIdv(e, t, n) {
    var a = n("w7Qu"),
      i = n("bWX0"),
      s = n("v2mk"),
      l = n("PABA")
    let o = /^external-gdrive:file:([A-Za-z0-9_-]+)$/u,
      r = new Set([
        "c",
        "conf",
        "cpp",
        "css",
        "go",
        "h",
        "hpp",
        "java",
        "js",
        "json",
        "jsonl",
        "jsx",
        "log",
        "py",
        "rb",
        "rs",
        "sh",
        "ts",
        "tsx",
        "txt",
        "xml",
        "yaml",
        "yml",
      ]),
      c = new Set([
        "application/javascript",
        "application/json",
        "application/ld+json",
        "application/x-javascript",
        "application/x-ndjson",
        "application/xml",
        "application/yaml",
        "application/yml",
        "text/javascript",
      ]),
      d = new Map([
        ["application/x-ipynb+json", "ipynb"],
        ["application/vnd.ms-excel.sheet.macroenabled.12", "xlsx"],
        ...l.f.map(({ officeMimeType: e, importKind: t }) => [e, t]),
        ["text/csv", "csv"],
        ["text/tab-separated-values", "tsv"],
      ])
    function u(e) {
      let t = p(e)
      if (null != t) {
        let e = d.get(t)
        if (null != e) return e
      }
      let n = (null == e.file_extension ? null : (0, a.Yg)(`file.${e.file_extension}`)) ?? (0, a.Yg)(e.file_name)
      return (0, s.E)(n, "pdf", "tex") ? null : n
    }
    function p(e) {
      return e.mime_type?.split(";")[0]?.trim().toLowerCase() || null
    }
    n.d(
      t,
      {},
      {
        CR: function (e, { canStreamVideo: t = !1 } = {}) {
          var n, a, l, o
          let d, h, m
          if ("deep_research_report" === e.library_artifact_type) return "deep-research"
          let g = e.file_extension ? `${e.file_name}.${e.file_extension}` : e.file_name
          if (t && ("video" === e.library_file_category || p(e)?.startsWith("video/") || /\.(?:mp4|webm)$/iu.test(g)))
            return "video"
          if (((d = p((n = e))), "image" === n.library_file_category || d?.startsWith("image/") === !0)) return "image"
          if (
            ((h = p((a = e))), "pdf" === a.library_file_category || "application/pdf" === h || (0, i.ZH)(a.file_name))
          )
            return "pdf"
          if (null != u(e)) return "artifact"
          if ((0, i.e$)(g) || "text/markdown" === p(e)) return "markdown"
          let _ = (0, i.Zo)(g)
          return (0, s.E)(_, "html", "htm") || "text/html" === p(e)
            ? "html"
            : ((l = e),
                (o = _),
                (m = p(l)),
                "text" === l.library_file_category ||
                  m?.startsWith("text/") === !0 ||
                  (null != m && c.has(m)) ||
                  (null != o && r.has(o)))
              ? "text"
              : "unsupported"
        },
        FE: u,
        ZB: function (e, t) {
          let n = (0, i.Zo)(e),
            a = (0, s.E)(n, "json", "py") ? n : t.file_extension?.replace(/^\./u, "").toLowerCase(),
            l = p(t)
          return "json" === a || (0, s.E)(l, "application/json", "application/ld+json")
            ? "json"
            : "py" === a || (0, s.E)(l, "text/x-python", "text/x-script.python")
              ? "python"
              : null
        },
        gv: function ({ fileId: e, mimeType: t, sourceUrl: n }) {
          let a = o.exec(e)?.[1],
            i = (0, l.C)(t)?.path
          if (null == a || null == i) return null
          let s = `https://docs.google.com/${i}/d/${a}/preview`
          if (null == n) return s
          if (!URL.canParse(n)) return null
          let r = new URL(n),
            c = r.searchParams.get("resourcekey")
          return null == c
            ? s
            : "https://docs.google.com" !== r.origin && "https://drive.google.com" !== r.origin
              ? null
              : `${s}?${new URLSearchParams({ resourcekey: c })}`
        },
      },
    )
  },
  KMWy(e, t, n) {
    var a = n("meUz")
    let i = (0, n("Nwp9").m3)(a.xis, {}, { coerceStoredValue: (e) => a.kke.parse(e) })
    n.d(
      t,
      {},
      {
        Mb: function (e, t, n) {
          let i,
            s = e.map((e) => a.A47[e].feature),
            l = [
              ...new Set(["fullscreen", "encrypted-media", ...(t ?? []), ...s, ...(n ? ["local-network-access"] : [])]),
            ]
          return (
            (i =
              null != t || s.length > 0
                ? l.map((e) => `${e} *`).join("; ")
                : n
                  ? "encrypted-media *; local-network-access"
                  : "encrypted-media *"),
            { frameFeatures: l, iframeAllow: i }
          )
        },
        gy: function (e, t) {
          return (t ? a.qfz.options : a.rRf).filter((t) => e.permissions?.[t] != null)
        },
        p9: i,
      },
    )
  },
  RaIQ(e, t, n) {
    n.d(t, { a: () => g })
    var a = n("niyd"),
      i = n("V6y6"),
      s = n("wBBm"),
      l = n("fo2r"),
      o = n("Dgwo"),
      r = n("B81s"),
      c = n("sLlu"),
      d = n("OWtl"),
      u = n("WFY2"),
      p = n("ASxG")
    let h = {
        "memories.generate_memories": "generate_memories",
        "memories.use_memories": "use_memories",
        "memories.disable_on_external_context": "disable_on_external_context",
        "memories.no_memories_if_mcp_or_web_search": "no_memories_if_mcp_or_web_search",
        "memories.max_raw_memories_for_consolidation": "max_raw_memories_for_consolidation",
        "memories.max_unused_days": "max_unused_days",
        "memories.max_rollout_age_days": "max_rollout_age_days",
        "memories.max_rollouts_per_startup": "max_rollouts_per_startup",
        "memories.min_rollout_idle_hours": "min_rollout_idle_hours",
        "memories.extract_model": "extract_model",
        "memories.consolidation_model": "consolidation_model",
      },
      m = p.g1P(p.YjP(), p.Pq9())
    function g(e) {
      let t,
        n,
        p,
        g,
        f,
        y,
        b = (0, a.c)(17),
        v = (0, l.gh)(d.u),
        x = (0, i.jE)(),
        { data: E } = (0, l._U)(r.I2, e),
        S = (0, c.B)()
      b[0] !== e ? ((t = [...r.Kj, e]), (b[0] = e), (b[1] = t)) : (t = b[1])
      let A = t
      return (
        b[2] !== e || b[3] !== v || b[4] !== E?.configWriteTarget?.filePath
          ? ((n = (t) =>
              (0, o.V)(v, e).sendRequest("config/batchWrite", {
                edits: t.edits.map(_),
                filePath: E?.configWriteTarget?.filePath ?? null,
                expectedVersion: null,
                reloadUserConfig: !0,
              })),
            (b[2] = e),
            (b[3] = v),
            (b[4] = E?.configWriteTarget?.filePath),
            (b[5] = n))
          : (n = b[5]),
        b[6] !== x || b[7] !== A
          ? ((p = async (e) => {
              await x.cancelQueries({ queryKey: A })
              let t = x.getQueryData(A)
              return (
                x.setQueryData(A, (t) => {
                  var n
                  let a
                  return null == t
                    ? t
                    : {
                        ...t,
                        response: {
                          ...t.response,
                          config:
                            ((n = t.response.config),
                            (a = Object.fromEntries(e.edits.map(({ keyPath: e, value: t }) => [h[e], t]))),
                            Object.assign(structuredClone(n), {
                              memories: (function (e, t) {
                                let n = m.safeParse(e),
                                  a = n.success ? { ...n.data } : {}
                                for (let [e, n] of Object.entries(t)) null == n ? delete a[e] : (a[e] = n)
                                return a
                              })(n.memories, a),
                            })),
                        },
                      }
                }),
                { previousUserConfig: t }
              )
            }),
            (g = (e, t, n) => {
              ;(u.v.error("Failed to update memory config", { safe: {}, sensitive: { error: e } }),
                x.setQueryData(A, n?.previousUserConfig))
            }),
            (b[6] = x),
            (b[7] = A),
            (b[8] = p),
            (b[9] = g))
          : ((p = b[8]), (g = b[9])),
        b[10] !== S
          ? ((f = async () => {
              await Promise.all([S(r.Kj), S(["user-saved-config"])])
            }),
            (b[10] = S),
            (b[11] = f))
          : (f = b[11]),
        b[12] !== n || b[13] !== p || b[14] !== g || b[15] !== f
          ? ((y = { mutationFn: n, onMutate: p, onError: g, onSettled: f }),
            (b[12] = n),
            (b[13] = p),
            (b[14] = g),
            (b[15] = f),
            (b[16] = y))
          : (y = b[16]),
        (0, s.n)(y)
      )
    }
    function _(e) {
      let { keyPath: t, value: n } = e
      return { keyPath: t, value: n, mergeStrategy: "upsert" }
    }
  },
  yCue(e, t, n) {
    n.d(
      t,
      {},
      {
        $D: async function () {
          return (await n.e(320972).then(() => n("D5ty"))).WritingStyleSettings
        },
        DP: async function () {
          return (await n.e(229600).then(() => n("sUty"))).WritingBlockSetupOffer
        },
        cT: async function () {
          return (await n.e(679758).then(() => n("QGLS"))).openWritingStyleDialog
        },
      },
    )
  },
  bMLJ(e, t, n) {
    var a = n("H5Qk"),
      i = n("jE6S")
    let s = Object.entries(
        (0, a.YK)({
          internal_medicine: {
            id: "onboarding.health_department.internal_medicine",
            defaultMessage: "Internal Medicine",
          },
          family_medicine_primary_care: {
            id: "onboarding.health_department.family_medicine_primary_care",
            defaultMessage: "Family Medicine / Primary Care",
          },
          emergency_medicine: {
            id: "onboarding.health_department.emergency_medicine",
            defaultMessage: "Emergency Medicine",
          },
          pediatrics: { id: "onboarding.health_department.pediatrics", defaultMessage: "Pediatrics" },
          obstetrics_gynecology: {
            id: "onboarding.health_department.obstetrics_gynecology",
            defaultMessage: "Obstetrics & Gynecology",
          },
          general_surgery: { id: "onboarding.health_department.general_surgery", defaultMessage: "General Surgery" },
          orthopedic_surgery: {
            id: "onboarding.health_department.orthopedic_surgery",
            defaultMessage: "Orthopedic Surgery",
          },
          cardiology: { id: "onboarding.health_department.cardiology", defaultMessage: "Cardiology" },
          neurology: { id: "onboarding.health_department.neurology", defaultMessage: "Neurology" },
          psychiatry_behavioral_health: {
            id: "onboarding.health_department.psychiatry_behavioral_health",
            defaultMessage: "Psychiatry / Behavioral Health",
          },
          oncology_hematology: {
            id: "onboarding.health_department.oncology_hematology",
            defaultMessage: "Oncology / Hematology",
          },
          anesthesiology: { id: "onboarding.health_department.anesthesiology", defaultMessage: "Anesthesiology" },
          radiology_imaging: {
            id: "onboarding.health_department.radiology_imaging",
            defaultMessage: "Radiology / Imaging",
          },
          pathology_laboratory_medicine: {
            id: "onboarding.health_department.pathology_laboratory_medicine",
            defaultMessage: "Pathology / Laboratory Medicine",
          },
          critical_care: { id: "onboarding.health_department.critical_care", defaultMessage: "Critical Care" },
          emergency_department: {
            id: "onboarding.health_department.emergency_department",
            defaultMessage: "Emergency Department",
          },
          intensive_care_unit: {
            id: "onboarding.health_department.intensive_care_unit",
            defaultMessage: "Intensive Care Unit",
          },
          medical_surgical_unit: {
            id: "onboarding.health_department.medical_surgical_unit",
            defaultMessage: "Medical/Surgical Unit",
          },
          telemetry_step_down: {
            id: "onboarding.health_department.telemetry_step_down",
            defaultMessage: "Telemetry / Step-Down Unit",
          },
          operating_room: { id: "onboarding.health_department.operating_room", defaultMessage: "Operating Room" },
          post_anesthesia_care_unit: {
            id: "onboarding.health_department.post_anesthesia_care_unit",
            defaultMessage: "Post-Anesthesia Care Unit",
          },
          labor_delivery: { id: "onboarding.health_department.labor_delivery", defaultMessage: "Labor & Delivery" },
          neonatal_icu: { id: "onboarding.health_department.neonatal_icu", defaultMessage: "Neonatal ICU" },
          pediatric_unit: { id: "onboarding.health_department.pediatric_unit", defaultMessage: "Pediatric Unit" },
          oncology_unit: { id: "onboarding.health_department.oncology_unit", defaultMessage: "Oncology Unit" },
          psychiatric_unit: { id: "onboarding.health_department.psychiatric_unit", defaultMessage: "Psychiatric Unit" },
          ambulatory_outpatient_clinic: {
            id: "onboarding.health_department.ambulatory_outpatient_clinic",
            defaultMessage: "Ambulatory / Outpatient Clinic",
          },
          rehabilitation_unit: {
            id: "onboarding.health_department.rehabilitation_unit",
            defaultMessage: "Rehabilitation Unit",
          },
          primary_care_clinic: {
            id: "onboarding.health_department.primary_care_clinic",
            defaultMessage: "Primary Care Clinic",
          },
          hospitalist_service: {
            id: "onboarding.health_department.hospitalist_service",
            defaultMessage: "Internal Medicine / Hospitalist Service",
          },
          dermatology: { id: "onboarding.health_department.dermatology", defaultMessage: "Dermatology" },
          inpatient_pharmacy: {
            id: "onboarding.health_department.inpatient_pharmacy",
            defaultMessage: "Inpatient Pharmacy",
          },
          outpatient_pharmacy: {
            id: "onboarding.health_department.outpatient_pharmacy",
            defaultMessage: "Outpatient Pharmacy",
          },
          clinical_pharmacy: {
            id: "onboarding.health_department.clinical_pharmacy",
            defaultMessage: "Clinical Pharmacy",
          },
          emergency_department_pharmacy: {
            id: "onboarding.health_department.emergency_department_pharmacy",
            defaultMessage: "Emergency Department Pharmacy",
          },
          oncology_pharmacy: {
            id: "onboarding.health_department.oncology_pharmacy",
            defaultMessage: "Oncology Pharmacy",
          },
          pediatric_pharmacy: {
            id: "onboarding.health_department.pediatric_pharmacy",
            defaultMessage: "Pediatric Pharmacy",
          },
          critical_care_pharmacy: {
            id: "onboarding.health_department.critical_care_pharmacy",
            defaultMessage: "Critical Care Pharmacy",
          },
          pharmacy_informatics: {
            id: "onboarding.health_department.pharmacy_informatics",
            defaultMessage: "Pharmacy Informatics / Medication Safety",
          },
          research_pharmacy: {
            id: "onboarding.health_department.research_pharmacy",
            defaultMessage: "Research Pharmacy",
          },
          compounding_pharmacy: {
            id: "onboarding.health_department.compounding_pharmacy",
            defaultMessage: "Compounding Pharmacy",
          },
          laboratory_pathology: {
            id: "onboarding.health_department.laboratory_pathology",
            defaultMessage: "Laboratory / Pathology",
          },
          physical_therapy_rehabilitation: {
            id: "onboarding.health_department.physical_therapy_rehabilitation",
            defaultMessage: "Physical Therapy / Rehabilitation",
          },
          occupational_therapy: {
            id: "onboarding.health_department.occupational_therapy",
            defaultMessage: "Occupational Therapy",
          },
          speech_therapy: { id: "onboarding.health_department.speech_therapy", defaultMessage: "Speech Therapy" },
          respiratory_therapy: {
            id: "onboarding.health_department.respiratory_therapy",
            defaultMessage: "Respiratory Therapy",
          },
          nutrition_services: {
            id: "onboarding.health_department.nutrition_services",
            defaultMessage: "Dietary / Nutrition Services",
          },
          social_services_case_management: {
            id: "onboarding.health_department.social_services_case_management",
            defaultMessage: "Social Services / Case Management",
          },
          phlebotomy_unit: { id: "onboarding.health_department.phlebotomy_unit", defaultMessage: "Phlebotomy Unit" },
          cardiac_cath_endoscopy: {
            id: "onboarding.health_department.cardiac_cath_endoscopy",
            defaultMessage: "Cardiac Cath Lab / Endoscopy",
          },
          clinical_engineering: {
            id: "onboarding.health_department.clinical_engineering",
            defaultMessage: "Clinical Engineering",
          },
          executive_leadership: {
            id: "onboarding.health_department.executive_leadership",
            defaultMessage: "Executive Leadership / Administration",
          },
          operations_management: {
            id: "onboarding.health_department.operations_management",
            defaultMessage: "Operations Management",
          },
          finance_billing: { id: "onboarding.health_department.finance_billing", defaultMessage: "Finance / Billing" },
          human_resources: { id: "onboarding.health_department.human_resources", defaultMessage: "Human Resources" },
          quality_patient_safety: {
            id: "onboarding.health_department.quality_patient_safety",
            defaultMessage: "Quality Improvement / Patient Safety",
          },
          compliance_regulatory: {
            id: "onboarding.health_department.compliance_regulatory",
            defaultMessage: "Compliance / Regulatory Affairs",
          },
          health_information_management: {
            id: "onboarding.health_department.health_information_management",
            defaultMessage: "Health Information Management",
          },
          it_department: { id: "onboarding.health_department.it_department", defaultMessage: "IT Department" },
          facilities_support_services: {
            id: "onboarding.health_department.facilities_support_services",
            defaultMessage: "Facilities / Support Services",
          },
          supply_chain_procurement: {
            id: "onboarding.health_department.supply_chain_procurement",
            defaultMessage: "Supply Chain / Procurement",
          },
          patient_experience: {
            id: "onboarding.health_department.patient_experience",
            defaultMessage: "Patient Experience / Guest Services",
          },
          clinical_informatics: {
            id: "onboarding.health_department.clinical_informatics",
            defaultMessage: "Clinical Informatics",
          },
          data_analytics: {
            id: "onboarding.health_department.data_analytics",
            defaultMessage: "Data Analytics / Business Intelligence",
          },
          telehealth: { id: "onboarding.health_department.telehealth", defaultMessage: "Telehealth / Telemedicine" },
          cybersecurity: {
            id: "onboarding.health_department.cybersecurity",
            defaultMessage: "Cybersecurity / IT Security",
          },
          ehr_support: { id: "onboarding.health_department.ehr_support", defaultMessage: "EHR Support" },
          integration_team: {
            id: "onboarding.health_department.integration_team",
            defaultMessage: "Interface & Integration Team",
          },
          all_clinical_departments_support: {
            id: "onboarding.health_department.all_clinical_departments_support",
            defaultMessage: "All Clinical Departments Support",
          },
          clinical_research: {
            id: "onboarding.health_department.clinical_research",
            defaultMessage: "Clinical Research",
          },
          translational_research: {
            id: "onboarding.health_department.translational_research",
            defaultMessage: "Translational Research / Lab Research",
          },
          epidemiology_public_health: {
            id: "onboarding.health_department.epidemiology_public_health",
            defaultMessage: "Epidemiology / Public Health",
          },
          academic_department: {
            id: "onboarding.health_department.academic_department",
            defaultMessage: "Academic Department",
          },
          data_science_bioinformatics: {
            id: "onboarding.health_department.data_science_bioinformatics",
            defaultMessage: "Data Science / Bioinformatics",
          },
          pharmaceutical_research: {
            id: "onboarding.health_department.pharmaceutical_research",
            defaultMessage: "Pharmaceutical Research",
          },
          quality_outcomes_research: {
            id: "onboarding.health_department.quality_outcomes_research",
            defaultMessage: "Quality & Outcomes Research",
          },
          medical_education: {
            id: "onboarding.health_department.medical_education",
            defaultMessage: "Medical Education",
          },
          research_institute: {
            id: "onboarding.health_department.research_institute",
            defaultMessage: "Institute or Research Center",
          },
          subspecialty_fellowship: {
            id: "onboarding.health_department.subspecialty_fellowship",
            defaultMessage: "Subspecialty Fellowship",
          },
          allergy_immunology: {
            id: "onboarding.health_department.allergy_immunology",
            defaultMessage: "Allergy & Immunology",
          },
          endocrinology: { id: "onboarding.health_department.endocrinology", defaultMessage: "Endocrinology" },
          geriatric_medicine: {
            id: "onboarding.health_department.geriatric_medicine",
            defaultMessage: "Geriatric Medicine",
          },
          gastroenterology: { id: "onboarding.health_department.gastroenterology", defaultMessage: "Gastroenterology" },
          hematology: { id: "onboarding.health_department.hematology", defaultMessage: "Hematology" },
          infectious_disease: {
            id: "onboarding.health_department.infectious_disease",
            defaultMessage: "Infectious Disease",
          },
          interventional_radiology: {
            id: "onboarding.health_department.interventional_radiology",
            defaultMessage: "Interventional Radiology",
          },
          oral_maxillofacial_surgery: {
            id: "onboarding.health_department.oral_maxillofacial_surgery",
            defaultMessage: "Oral & Maxillofacial Surgery",
          },
          medical_genetics_genomics: {
            id: "onboarding.health_department.medical_genetics_genomics",
            defaultMessage: "Medical Genetics & Genomics",
          },
          nuclear_medicine: { id: "onboarding.health_department.nuclear_medicine", defaultMessage: "Nuclear Medicine" },
          nephrology: { id: "onboarding.health_department.nephrology", defaultMessage: "Nephrology" },
          neurosurgery: { id: "onboarding.health_department.neurosurgery", defaultMessage: "Neurosurgery" },
          occupational_environmental_medicine: {
            id: "onboarding.health_department.occupational_environmental_medicine",
            defaultMessage: "Occupational & Environmental Medicine",
          },
          osteopathic_neuromusculoskeletal_medicine: {
            id: "onboarding.health_department.osteopathic_neuromusculoskeletal_medicine",
            defaultMessage: "Osteopathic Neuromusculoskeletal Medicine",
          },
          ophthalmology: { id: "onboarding.health_department.ophthalmology", defaultMessage: "Ophthalmology" },
          otolaryngology: { id: "onboarding.health_department.otolaryngology", defaultMessage: "Otolaryngology (ENT)" },
          physical_medicine_rehabilitation: {
            id: "onboarding.health_department.physical_medicine_rehabilitation",
            defaultMessage: "Physical Medicine & Rehabilitation",
          },
          plastic_surgery: { id: "onboarding.health_department.plastic_surgery", defaultMessage: "Plastic Surgery" },
          pulmonology: { id: "onboarding.health_department.pulmonology", defaultMessage: "Pulmonology" },
          preventive_medicine: {
            id: "onboarding.health_department.preventive_medicine",
            defaultMessage: "Preventive Medicine",
          },
          rheumatology: { id: "onboarding.health_department.rheumatology", defaultMessage: "Rheumatology" },
          radiation_oncology: {
            id: "onboarding.health_department.radiation_oncology",
            defaultMessage: "Radiation Oncology",
          },
          thoracic_surgery: { id: "onboarding.health_department.thoracic_surgery", defaultMessage: "Thoracic Surgery" },
          urology: { id: "onboarding.health_department.urology", defaultMessage: "Urology" },
          vascular_surgery: { id: "onboarding.health_department.vascular_surgery", defaultMessage: "Vascular Surgery" },
          bedside_rn: {
            id: "onboarding.health_department.bedside_rn",
            defaultMessage: "Bedside RN (Med-Surg/ED/Peri-op)",
          },
          icu_rn: { id: "onboarding.health_department.icu_rn", defaultMessage: "ICU RN" },
          outpatient_clinic_rn: {
            id: "onboarding.health_department.outpatient_clinic_rn",
            defaultMessage: "Outpatient / Clinic RN",
          },
          nurse_manager_charge_nurse: {
            id: "onboarding.health_department.nurse_manager_charge_nurse",
            defaultMessage: "Nurse Manager / Charge Nurse",
          },
          clinical_nurse_specialist: {
            id: "onboarding.health_department.clinical_nurse_specialist",
            defaultMessage: "Clinical Nurse Specialist (CNS / APN)",
          },
          case_management_care_coordination: {
            id: "onboarding.health_department.case_management_care_coordination",
            defaultMessage: "Case Management / Care Coordination",
          },
          physical_therapist: {
            id: "onboarding.health_department.physical_therapist",
            defaultMessage: "Physical Therapist (PT)",
          },
          occupational_therapist: {
            id: "onboarding.health_department.occupational_therapist",
            defaultMessage: "Occupational Therapist (OT)",
          },
          speech_language_pathologist: {
            id: "onboarding.health_department.speech_language_pathologist",
            defaultMessage: "Speech-Language Pathologist (SLP)",
          },
          respiratory_therapist_role: {
            id: "onboarding.health_department.respiratory_therapist_role",
            defaultMessage: "Respiratory Therapist",
          },
          pharmacist_role: { id: "onboarding.health_department.pharmacist_role", defaultMessage: "Pharmacist" },
          psychologist: { id: "onboarding.health_department.psychologist", defaultMessage: "Psychologist" },
          dietitian: { id: "onboarding.health_department.dietitian", defaultMessage: "Dietitian" },
          social_worker: { id: "onboarding.health_department.social_worker", defaultMessage: "Social Worker" },
          medical_assistant: {
            id: "onboarding.health_department.medical_assistant",
            defaultMessage: "Medical Assistant",
          },
          imaging_radiology_tech: {
            id: "onboarding.health_department.imaging_radiology_tech",
            defaultMessage: "Imaging / Radiology Tech",
          },
          lab_path_tech: { id: "onboarding.health_department.lab_path_tech", defaultMessage: "Lab / Path Tech" },
          cardiac_neuro_tech: {
            id: "onboarding.health_department.cardiac_neuro_tech",
            defaultMessage: "Cardiac / Neuro Tech (EKG/EEG)",
          },
          undergraduate_student: {
            id: "onboarding.health_department.undergraduate_student",
            defaultMessage: "Undergraduate Student",
          },
          medical_student: { id: "onboarding.health_department.medical_student", defaultMessage: "Medical Student" },
          np_pa_student: { id: "onboarding.health_department.np_pa_student", defaultMessage: "NP / PA Student" },
          nursing_student: { id: "onboarding.health_department.nursing_student", defaultMessage: "Nursing Student" },
          allied_health_student: {
            id: "onboarding.health_department.allied_health_student",
            defaultMessage: "Allied Health Student (PT/OT/SLP)",
          },
          graduate_student: {
            id: "onboarding.health_department.graduate_student",
            defaultMessage: "Graduate Student (MPH/MS/PhD)",
          },
          unit_manager_department_admin: {
            id: "onboarding.health_department.unit_manager_department_admin",
            defaultMessage: "Unit Manager / Department Admin",
          },
          scheduling_front_desk: {
            id: "onboarding.health_department.scheduling_front_desk",
            defaultMessage: "Scheduling / Front Desk",
          },
          billing_finance_revenue_cycle: {
            id: "onboarding.health_department.billing_finance_revenue_cycle",
            defaultMessage: "Billing / Finance / Revenue Cycle",
          },
          it_informatics: { id: "onboarding.health_department.it_informatics", defaultMessage: "IT / Informatics" },
          hr: { id: "onboarding.health_department.hr", defaultMessage: "Human Resources (HR)" },
          support_guest_services: {
            id: "onboarding.health_department.support_guest_services",
            defaultMessage: "Support & Guest Services",
          },
          facilities_safety: {
            id: "onboarding.health_department.facilities_safety",
            defaultMessage: "Facilities & Safety",
          },
          leadership_executive: {
            id: "onboarding.health_department.leadership_executive",
            defaultMessage: "Leadership / Executive",
          },
          other_non_clinical_role: {
            id: "onboarding.health_department.other_non_clinical_role",
            defaultMessage: "Other Non-clinical Role",
          },
          principal_investigator_pi: {
            id: "onboarding.health_department.principal_investigator_pi",
            defaultMessage: "Principal Investigator (PI)",
          },
          study_coordinator: {
            id: "onboarding.health_department.study_coordinator",
            defaultMessage: "Study Coordinator",
          },
          clinical_research_nurse_crn: {
            id: "onboarding.health_department.clinical_research_nurse_crn",
            defaultMessage: "Clinical Research Nurse (CRN)",
          },
          data_manager: { id: "onboarding.health_department.data_manager", defaultMessage: "Data Manager" },
          regulatory_specialist: {
            id: "onboarding.health_department.regulatory_specialist",
            defaultMessage: "Regulatory Specialist",
          },
          biostatistician_data_scientist_analyst: {
            id: "onboarding.health_department.biostatistician_data_scientist_analyst",
            defaultMessage: "Biostatistician / Data Scientist / Analyst",
          },
          research_assistant_associate: {
            id: "onboarding.health_department.research_assistant_associate",
            defaultMessage: "Research Assistant / Associate",
          },
          other: { id: "onboarding.health_department.other", defaultMessage: "Other" },
        }),
      ).map(([e, t]) => ({ id: e, displayValue: t })),
      l = (0, a.YK)({
        physician: { id: "onboarding.health_role.physician", defaultMessage: "Physician" },
        np_pa: { id: "onboarding.health_role.np_pa", defaultMessage: "NP / PA" },
        registered_nurse: { id: "onboarding.health_role.registered_nurse", defaultMessage: "Registered Nurse" },
        allied_health_professional: {
          id: "onboarding.health_role.allied_health_professional",
          defaultMessage: "Allied Health Professional",
        },
        student: { id: "onboarding.health_role.student", defaultMessage: "Student" },
        admin_ops_non_clinical: {
          id: "onboarding.health_role.admin_ops_non_clinical",
          defaultMessage: "Administration / Operations / Non-clinical",
        },
        research: { id: "onboarding.health_role.research", defaultMessage: "Research" },
        other_clinical: { id: "onboarding.health_role.other_clinical", defaultMessage: "Other / Not Sure" },
      }),
      o = [
        { id: "physician", displayValue: l.physician },
        { id: "np_pa", displayValue: l.np_pa },
        { id: "registered_nurse", displayValue: l.registered_nurse },
        { id: "allied_health_professional", displayValue: l.allied_health_professional },
        { id: "student", displayValue: l.student },
        { id: "admin_ops_non_clinical", displayValue: l.admin_ops_non_clinical },
        { id: "research", displayValue: l.research },
        { id: "other_clinical", displayValue: l.other_clinical },
      ],
      r = {
        ...i.O,
        admin_ops_non_clinical: [
          "unit_manager_department_admin",
          "scheduling_front_desk",
          "billing_finance_revenue_cycle",
          "it_informatics",
          "quality_patient_safety",
          "hr",
          "support_guest_services",
          "facilities_safety",
          "leadership_executive",
          "other_non_clinical_role",
        ],
        research: [
          "principal_investigator_pi",
          "study_coordinator",
          "clinical_research_nurse_crn",
          "data_manager",
          "regulatory_specialist",
          "biostatistician_data_scientist_analyst",
          "research_assistant_associate",
        ],
      },
      c = (0, a.YK)({
        marketing: { id: "onboarding.departments.marketing", defaultMessage: "Marketing" },
        analytics: { id: "onboarding.departments.analytics", defaultMessage: "Data or Analytics" },
        product: { id: "onboarding.departments.product", defaultMessage: "Product Management" },
        comms: { id: "onboarding.departments.comms", defaultMessage: "Communications" },
        finance: { id: "onboarding.departments.finance", defaultMessage: "Finance or Accounting" },
        customer_experience: {
          id: "onboarding.departments.customer_experience",
          defaultMessage: "Customer Experience",
        },
        project_management: {
          id: "onboarding.departments.project_management",
          defaultMessage: "Project or Program Management",
        },
        engineering: { id: "onboarding.departments.engineering", defaultMessage: "Engineering" },
        education_professional: {
          id: "onboarding.departments.education_professional",
          defaultMessage: "Education Professional",
        },
        design: { id: "onboarding.departments.design", defaultMessage: "Design" },
        administrative: { id: "onboarding.departments.administrative", defaultMessage: "Administrative Assistant" },
        partnerships: { id: "onboarding.departments.partnerships", defaultMessage: "Partnerships" },
        it: { id: "onboarding.departments.it", defaultMessage: "Information Technology (IT)" },
        ops: { id: "onboarding.departments.ops", defaultMessage: "Operations" },
        human_resources: { id: "onboarding.departments.human_resources", defaultMessage: "Human Resources" },
        research: { id: "onboarding.departments.research", defaultMessage: "Research & Development" },
        sales: { id: "onboarding.departments.sales", defaultMessage: "Sales" },
        legal: { id: "onboarding.departments.legal", defaultMessage: "Legal" },
        healthcare: { id: "onboarding.departments.healthcare", defaultMessage: "Healthcare Professional" },
        other: { id: "onboarding.departments.other", defaultMessage: "Other" },
      }),
      d = [
        { id: "marketing", displayValue: c.marketing },
        { id: "analytics", displayValue: c.analytics },
        { id: "product", displayValue: c.product },
        { id: "comms", displayValue: c.comms },
        { id: "engineering", displayValue: c.engineering },
        { id: "education_professional", displayValue: c.education_professional },
        { id: "finance", displayValue: c.finance },
        { id: "customer_experience", displayValue: c.customer_experience },
        { id: "project_management", displayValue: c.project_management },
        { id: "design", displayValue: c.design },
        { id: "administrative", displayValue: c.administrative },
        { id: "it", displayValue: c.it },
        { id: "ops", displayValue: c.ops },
        { id: "human_resources", displayValue: c.human_resources },
        { id: "research", displayValue: c.research },
        { id: "sales", displayValue: c.sales },
        { id: "partnerships", displayValue: c.partnerships },
        { id: "legal", displayValue: c.legal },
        { id: "healthcare", displayValue: c.healthcare },
        { id: "other", displayValue: c.other },
      ],
      u = [
        {
          id: "pharmacy",
          displayValue: (0, a.zR)({ id: "onboarding.health_role.choice_pharmacy", defaultMessage: "Pharmacy" }),
        },
        {
          id: "behavioral_health",
          displayValue: (0, a.zR)({
            id: "onboarding.health_role.choice_behavioral_health",
            defaultMessage: "Behavioral health",
          }),
        },
        {
          id: "care_management_utilization_review",
          displayValue: (0, a.zR)({
            id: "onboarding.health_role.choice_care_management_utilization_review",
            defaultMessage: "Care management & utilization review",
          }),
        },
        {
          id: "revenue_cycle_billing_claims",
          displayValue: (0, a.zR)({
            id: "onboarding.health_role.choice_revenue_cycle_billing_claims",
            defaultMessage: "Revenue cycle, billing & claims",
          }),
        },
        {
          id: "quality_safety_regulatory",
          displayValue: (0, a.zR)({
            id: "onboarding.health_role.choice_quality_safety_regulatory",
            defaultMessage: "Quality, safety & regulatory",
          }),
        },
        {
          id: "technology_business_corporate",
          displayValue: (0, a.zR)({
            id: "onboarding.health_role.choice_technology_business_corporate",
            defaultMessage: "Technology, business & corporate functions",
          }),
        },
      ],
      p = [...o.slice(0, -1), ...u, ...o.slice(-1)]
    n.d(
      t,
      {},
      {
        $d: o,
        $f: p,
        Jj: l,
        P9: function (e) {
          let t = e?.trim()
          return t ? (p.find((e) => e.id === t)?.id ?? "other_clinical") : "physician"
        },
        _s: r,
        e1: d,
        jw: s,
      },
    )
  },
  Xy9z(e, t, n) {
    let a = (0, n("H5Qk").YK)({
      customer_support: {
        id: "workspaceOwnerOnboarding.role.customerSupport",
        defaultMessage: "Customer support & success",
      },
      it_security: { id: "workspaceOwnerOnboarding.role.itSecurity", defaultMessage: "IT & security" },
    })
    n.d(t, {}, { j: a })
  },
  nhJp(e, t, n) {
    var a = n("fo2r"),
      i = n("Kwur"),
      s = n("OWtl"),
      l = n("OMIV")
    let o = new TextEncoder(),
      r = (0, a.un)(s.u, ({ get: e }) => e(l.JW, "3742526475") && e(l.JW, "534586353"))
    function c(e, t) {
      if (e.dotId !== t) throw Error("Custom instructions response does not match the selected dot")
      return e
    }
    function d(e) {
      return {
        additionalHeaders: { "ChatGPT-Account-ID": e.accountId, "x-openai-use-sheep": "1" },
        expectedIdentity: e,
        expectedErrorStatuses: [403, 404, 409, 422, 503],
        retry: !1,
      }
    }
    n.d(
      t,
      {},
      {
        AK: function (e, t, n) {
          return i.Request.safeRequest("get", "/wham/user-rules", {
            ...d(e),
            parameters: { query: { kind: "custom_instructions", dotId: t } },
            signal: n,
          }).then((e) => c(e, t))
        },
        A_: async function (e, t) {
          let n = await i.Request.safeRequest("get", "/wham/user-rules", {
            ...d(e),
            parameters: { query: { kind: "custom_instructions", workspacePresenceOnly: !0 } },
            signal: t,
          })
          return "hasWorkspaceInstructions" in n && !0 === n.hasWorkspaceInstructions
        },
        Lx: function (e, t, n, a) {
          return i.Request.safeRequest("put", "/wham/user-rules", {
            ...d(e),
            assertRequestCurrent: a,
            requestBody: { kind: "custom_instructions", dotId: t, instructions: n.text, expectedRevision: n.revision },
          }).then((e) => c(e, t))
        },
        Up: function (e) {
          return o.encode(e).byteLength
        },
        tQ: r,
      },
    )
  },
  uzkw(e, t, n) {
    var a = n("Kwur")
    n.d(
      t,
      {},
      {
        d: function ({
          connectorId: e,
          conversationId: t,
          eventType: n,
          expectedIdentity: i,
          messageId: s,
          pluginId: l,
          productSurface: o,
          suggestionMessageId: r,
        }) {
          a.Request.safePost("/unified_user_signals", {
            expectedIdentity: i,
            requestBody: {
              signal_type: "ecosystem_suggestion_interaction",
              product_surface: o,
              signal_metadata: {},
              user_metadata: {},
              signal_detail: {
                common_metadata: { conversation_id: t, message_id: s },
                ecosystem_suggestion_interaction: {
                  connector_id: e ?? "",
                  plugin_id: l,
                  suggestion_message_id: r,
                  event_type: n,
                },
              },
            },
          }).catch(() => void 0)
        },
      },
    )
  },
  jE6S(e, t, n) {
    let a = [
      "allergy_immunology",
      "anesthesiology",
      "cardiology",
      "critical_care",
      "dermatology",
      "emergency_medicine",
      "endocrinology",
      "family_medicine_primary_care",
      "geriatric_medicine",
      "gastroenterology",
      "general_surgery",
      "hematology",
      "infectious_disease",
      "internal_medicine",
      "interventional_radiology",
      "oral_maxillofacial_surgery",
      "medical_genetics_genomics",
      "oncology_hematology",
      "nuclear_medicine",
      "nephrology",
      "neurology",
      "neurosurgery",
      "obstetrics_gynecology",
      "occupational_environmental_medicine",
      "osteopathic_neuromusculoskeletal_medicine",
      "ophthalmology",
      "orthopedic_surgery",
      "otolaryngology",
      "pathology_laboratory_medicine",
      "pediatrics",
      "physical_medicine_rehabilitation",
      "plastic_surgery",
      "pulmonology",
      "preventive_medicine",
      "psychiatry_behavioral_health",
      "radiology_imaging",
      "rheumatology",
      "radiation_oncology",
      "thoracic_surgery",
      "urology",
      "vascular_surgery",
    ]
    n.d(
      t,
      {},
      {
        O: {
          physician: a,
          np_pa: a,
          registered_nurse: [
            "bedside_rn",
            "icu_rn",
            "outpatient_clinic_rn",
            "nurse_manager_charge_nurse",
            "clinical_nurse_specialist",
            "case_management_care_coordination",
          ],
          allied_health_professional: [
            "physical_therapist",
            "occupational_therapist",
            "speech_language_pathologist",
            "respiratory_therapist_role",
            "pharmacist_role",
            "psychologist",
            "dietitian",
            "social_worker",
            "medical_assistant",
            "imaging_radiology_tech",
            "lab_path_tech",
            "cardiac_neuro_tech",
          ],
          student: [
            "undergraduate_student",
            "medical_student",
            "np_pa_student",
            "nursing_student",
            "allied_health_student",
            "graduate_student",
          ],
        },
      },
    )
  },
  uodG(e, t, n) {
    var a = n("niyd"),
      i = n("fo2r"),
      s = n("xS4d"),
      l = n("PIwo")
    function o({ remoteControlConnectionsState: e, slingshotEnabled: t }) {
      return t && (e?.available ?? !0) && e?.accessRequired !== !0
    }
    n.d(
      t,
      {},
      {
        Z: o,
        w: function () {
          let e,
            t = (0, a.c)(3),
            n = (0, i.Ul)(s.h9),
            r = (0, l.mC)()
          return (
            t[0] !== n || t[1] !== r
              ? ((e = o({ remoteControlConnectionsState: n, slingshotEnabled: r })), (t[0] = n), (t[1] = r), (t[2] = e))
              : (e = t[2]),
            e
          )
        },
      },
    )
  },
  rBVE(e, t, n) {
    let a = (0, n("AApV").createContext)(null)
    n.d(t, {}, { I: a })
  },
  Wxn8(e, t, n) {
    n.d(t, { ChatGptPersonalizationSettings: () => tj })
    var a = n("alUj"),
      i = n("niyd"),
      s = n("yCue"),
      l = n("V6y6"),
      o = n("wBBm")
    n("y3LV")
    var r = n("zMIV"),
      c = n.n(r),
      d = n("fo2r"),
      u = n("AApV"),
      p = n("VsZQ"),
      h = n("Uokk"),
      m = n("To5n"),
      g = n("ASxG"),
      _ = n("SPnB"),
      f = n("YJm0"),
      y = n("RHat"),
      b = n("Kwur"),
      v = n("PP3M"),
      x = n("GTpx"),
      E = n("g2p6"),
      S = n("OAko"),
      A = n("ygO2"),
      M = n("MrQ5"),
      C = n("bVeK"),
      T = n("Bbed"),
      I = n("SGsN"),
      R = n("F0xz"),
      O = n("qE8B"),
      N = n("OWtl"),
      w = n("jxU8")
    n("uodG")
    var j = n("fnPc"),
      P = n("IXY8"),
      L = n("hZax"),
      U = n("EYQD"),
      k = n("li35"),
      D = n("meUz"),
      G = n("Dgwo"),
      z = n("fUne"),
      V = n("mUDD"),
      F = n("qDnF"),
      Y = n("BVdX"),
      q = n("RaIQ"),
      B = n("TjCl"),
      H = n("yGJW"),
      K = n("B81s"),
      $ = n("Gg2s"),
      W = n("GaA7"),
      Z = n("pjIx"),
      Q = n("pO0d"),
      X = n("BSnr"),
      J = n("odCE"),
      ee = n("ZEx5"),
      et = n("kfGJ"),
      en = n("TNdK"),
      ea = n("tdod"),
      ei = n("b6Vw"),
      es = n("g2LP")
    function el(e) {
      let t,
        n,
        s,
        l,
        r,
        c,
        m,
        g,
        _,
        f,
        y,
        b,
        v,
        x,
        E,
        S,
        M,
        C,
        T,
        O,
        w,
        P,
        L,
        J,
        el,
        ec,
        ed,
        eu,
        ep,
        eh,
        em,
        eg,
        e_,
        ef,
        ey,
        eb,
        ev,
        ex,
        eE,
        eS,
        eA,
        eM,
        eC,
        eT,
        eI = (0, i.c)(123)
      eI[0] !== e ? ((t = void 0 === e ? {} : e), (eI[0] = e), (eI[1] = t)) : (t = eI[1])
      let { hostId: eR, headerActions: eO } = t,
        eN = (0, d.gh)(N.u),
        ew = (0, p.A)(),
        ej = (0, d.Ul)(H.YV),
        { selectedHostId: eP } = (0, j.D8)(),
        eL = eR ?? eP,
        eU = (0, et.Qz)(eL),
        [ek, eD] = (0, u.useState)(!1),
        eG = (0, F.a)(),
        { data: ez, refetch: eV, isFetching: eF } = (0, d._U)(K.I2, eL),
        { data: eY, error: eq, isLoading: eB, isFetching: eH, refetch: eK } = (0, d._U)($.u9, eL),
        e$ = (0, q.a)(eL)
      eI[2] !== eL ? ((n = { hostId: eL }), (eI[2] = eL), (eI[3] = n)) : (n = eI[3])
      let eW = (0, $.jv)(n),
        eZ = (0, en.C)(),
        eQ = (0, d.Ul)(ea.C9)
      ;(eI[4] !== eQ || eI[5] !== eL || eI[6] !== eN || eI[7] !== eU || eI[8] !== eG
        ? ((s = async () => (
            "local" === eU.kind &&
              eG.available &&
              null != W.appServices.chronicle &&
              (await eQ.mutateAsync({ scope: "all", interval: null, showSuccessToast: !1 })),
            (0, G.V)(eN, eL).sendRequest("memory/reset", void 0)
          )),
          (eI[4] = eQ),
          (eI[5] = eL),
          (eI[6] = eN),
          (eI[7] = eU),
          (eI[8] = eG),
          (eI[9] = s))
        : (s = eI[9]),
        eI[10] !== eN
          ? ((l = () => {
              ;(eD(!1),
                eN
                  .get(I.Id)
                  .success(
                    (0, a.jsx)(h.A, {
                      id: "settings.memory.resetSuccess.host",
                      defaultMessage: "Codex memories deleted",
                    }),
                  ))
            }),
            (r = () => {
              eN.get(I.Id).danger(
                (0, a.jsx)(h.A, {
                  id: "settings.memory.resetError.host",
                  defaultMessage: "Unable to delete Codex memories",
                }),
                { errorAnalytics: { toastId: "settings.memory.resetError" } },
              )
            }),
            (eI[10] = eN),
            (eI[11] = l),
            (eI[12] = r))
          : ((l = eI[11]), (r = eI[12])),
        eI[13] !== s || eI[14] !== l || eI[15] !== r
          ? ((c = { mutationFn: s, onSuccess: l, onError: r }), (eI[13] = s), (eI[14] = l), (eI[15] = r), (eI[16] = c))
          : (c = eI[16]))
      let eX = (0, o.n)(c)
      eI[17] !== eY ? ((m = null == eY ? void 0 : (0, B.N)(eY)), (eI[17] = eY), (eI[18] = m)) : (m = eI[18])
      let eJ = m
      if (null != eY && null == eJ && null == eO) return null
      let e0 = null == eY && null != eq,
        e1 = null != eJ
      eI[19] !== ez || eI[20] !== eB || eI[21] !== e0 || eI[22] !== e1
        ? ((g = (0, U.q1)({ featuresFailed: e0, featuresLoading: eB, config: ez, featureAvailable: e1 })),
          (eI[19] = ez),
          (eI[20] = eB),
          (eI[21] = e0),
          (eI[22] = e1),
          (eI[23] = g))
        : (g = eI[23])
      let e2 = g,
        e5 = eJ?.enabled === !0,
        e3 = ez?.config
      eI[24] !== e3 ? ((_ = (0, Y.v)(e3)), (eI[24] = e3), (eI[25] = _)) : (_ = eI[25])
      let e6 = _,
        e7 = ez?.config
      eI[26] !== e7 ? ((f = (0, D.bzs)(e7, ei.c)), (eI[26] = e7), (eI[27] = f)) : (f = eI[27])
      let e4 = !0 === f,
        e8 = "ready" !== e2 || e$.isPending || eW.isPending || eZ.isPending || eX.isPending,
        e9 = "local" === eU.kind,
        te = e8 || (e9 && eG.isLoading),
        tt = e5 && e6.generateMemories && e6.useMemories
      eI[28] !== e4 || eI[29] !== e5 || eI[30] !== e6
        ? ((y = {
            chronicleResearchPreviewEnabled: e4,
            chronicleResearchPreviewVisible: !1,
            isMemoryFeatureEnabled: e5,
            memoryConfig: e6,
          }),
          (eI[28] = e4),
          (eI[29] = e5),
          (eI[30] = e6),
          (eI[31] = y))
        : (y = eI[31])
      let tn = y
      eI[32] !== tn
        ? ((b = (e) => {
            let {
              chronicleResearchPreviewEnabled: t,
              isMemoryFeatureEnabled: n,
              memoryConfigPatch: a,
            } = void 0 === e ? {} : e
            return (0, es.OJ)(tn, {
              chronicleResearchPreviewEnabled: t,
              isMemoryFeatureEnabled: n,
              memoryConfigPatch: a,
            })
          }),
          (eI[32] = tn),
          (eI[33] = b))
        : (b = eI[33])
      let ta = b
      eI[34] !== e$ ||
      eI[35] !== eZ ||
      eI[36] !== ta ||
      eI[37] !== e9 ||
      eI[38] !== ej ||
      eI[39] !== eW ||
      eI[40] !== eG
        ? ((v = (e) => {
            ;(0, es.nx)({
              productLogger: ej,
              previousState: ta(),
              selectedEnabled: e,
              featureWrite: () => eW.mutateAsync({ featureName: B.j, enabled: e }),
              configWrite: () =>
                e$.mutateAsync({
                  edits: [
                    { keyPath: "memories.generate_memories", value: e },
                    { keyPath: "memories.use_memories", value: e },
                  ],
                }),
              ...(!e && e9
                ? {
                    chronicleDisable: () =>
                      eG.available && null != W.appServices.chronicle
                        ? W.appServices.chronicle.setEnabled(!1)
                        : eZ.mutateAsync({ enabled: !1 }),
                  }
                : {}),
            })
          }),
          (eI[34] = e$),
          (eI[35] = eZ),
          (eI[36] = ta),
          (eI[37] = e9),
          (eI[38] = ej),
          (eI[39] = eW),
          (eI[40] = eG),
          (eI[41] = v))
        : (v = eI[41])
      let ti = v
      ;(eI[42] === Symbol.for("react.memo_cache_sentinel")
        ? ((x = (0, a.jsx)(h.A, { ...Z.i.memory })), (eI[42] = x))
        : (x = eI[42]),
        eI[43] !== eU.display_name
          ? ((E = (0, a.jsx)(h.A, {
              id: "settings.personalization.memory.subtitle.host",
              defaultMessage: "Configure how Codex manages memory for {hostName}. <a>Learn more</a>",
              values: { hostName: eU.display_name, a: eo },
            })),
            (eI[43] = eU.display_name),
            (eI[44] = E))
          : (E = eI[44]),
        eI[45] !== eO || eI[46] !== E
          ? ((S = (0, a.jsx)(X.X.Header, { actions: eO, size: "base", title: x, subtitle: E })),
            (eI[45] = eO),
            (eI[46] = E),
            (eI[47] = S))
          : (S = eI[47]))
      let ts = eF || eH
      ;(eI[48] !== eV || eI[49] !== eK
        ? ((M = () => {
            Promise.all([eK(), eV()])
          }),
          (eI[48] = eV),
          (eI[49] = eK),
          (eI[50] = M))
        : (M = eI[50]),
        eI[51] !== eU.display_name
          ? ((C = (0, a.jsx)(h.A, { ...U.$d.enable.description, values: { hostName: eU.display_name } })),
            (eI[51] = eU.display_name),
            (eI[52] = C))
          : (C = eI[52]),
        eI[53] !== ew
          ? ((T = ew.formatMessage({
              id: "settings.memory.enableMemoriesAriaLabel.host",
              defaultMessage: "Enable Codex memories",
            })),
            (eI[53] = ew),
            (eI[54] = T))
          : (T = eI[54]),
        eI[55] !== tt || eI[56] !== te || eI[57] !== ti || eI[58] !== T
          ? ((O = (0, a.jsx)(R.l, { checked: tt, disabled: te, ariaLabel: T, onChange: ti })),
            (eI[55] = tt),
            (eI[56] = te),
            (eI[57] = ti),
            (eI[58] = T),
            (eI[59] = O))
          : (O = eI[59]),
        eI[60] !== C || eI[61] !== O
          ? ((w = (0, a.jsx)(Q.GC, { entry: U.$d.enable, description: C, control: O })),
            (eI[60] = C),
            (eI[61] = O),
            (eI[62] = w))
          : (w = eI[62]))
      let tl = !e6.disableOnExternalContext,
        to = e8 || !e5
      return (
        eI[63] !== ew
          ? ((P = ew.formatMessage({
              id: "settings.memory.allowMemoryGenerationFromToolAssistedTasksAriaLabel.host",
              defaultMessage: "Allow memories from tool-assisted chats",
            })),
            (eI[63] = ew),
            (eI[64] = P))
          : (P = eI[64]),
        eI[65] !== e$ || eI[66] !== ta || eI[67] !== e6.disableOnExternalContext || eI[68] !== ej || eI[69] !== eN
          ? ((L = (e) => {
              let t = !e
              ;(0, es.Pz)({
                productLogger: ej,
                previousEnabled: e6.disableOnExternalContext,
                selectedEnabled: t,
                settingName: "skip_tool_assisted_chats",
                state: ta({ memoryConfigPatch: { disableOnExternalContext: t } }),
                write: () =>
                  e$.mutateAsync(
                    {
                      edits: [
                        { keyPath: "memories.disable_on_external_context", value: t },
                        { keyPath: "memories.no_memories_if_mcp_or_web_search", value: null },
                      ],
                    },
                    {
                      onError: () => {
                        eN.get(I.Id).danger(
                          (0, a.jsx)(h.A, {
                            id: "settings.memory.toolAssistedSaveError",
                            defaultMessage: "Could not save tool-assisted memory preference",
                          }),
                          { errorAnalytics: { toastId: "settings.memory.toolAssistedSaveError" } },
                        )
                      },
                    },
                  ),
              })
            }),
            (eI[65] = e$),
            (eI[66] = ta),
            (eI[67] = e6.disableOnExternalContext),
            (eI[68] = ej),
            (eI[69] = eN),
            (eI[70] = L))
          : (L = eI[70]),
        eI[71] !== tl || eI[72] !== to || eI[73] !== P || eI[74] !== L
          ? ((J = (0, a.jsx)(Q.GC, {
              entry: U.$d.toolAssisted,
              control: (0, a.jsx)(R.l, { checked: tl, disabled: to, ariaLabel: P, onChange: L }),
            })),
            (eI[71] = tl),
            (eI[72] = to),
            (eI[73] = P),
            (eI[74] = L),
            (eI[75] = J))
          : (J = eI[75]),
        eI[76] !== eU.display_name
          ? ((el = (0, a.jsx)(h.A, { ...U.$d.reset.description, values: { hostName: eU.display_name } })),
            (eI[76] = eU.display_name),
            (eI[77] = el))
          : (el = eI[77]),
        eI[78] === Symbol.for("react.memo_cache_sentinel")
          ? ((ec = () => {
              eD(!0)
            }),
            (ed = (0, a.jsx)(h.A, { id: "settings.memory.resetMemoriesButton", defaultMessage: "Delete" })),
            (eI[78] = ec),
            (eI[79] = ed))
          : ((ec = eI[78]), (ed = eI[79])),
        eI[80] !== eX.isPending
          ? ((eu = (0, a.jsx)(A.$, {
              color: "danger",
              size: "toolbar",
              disabled: eX.isPending,
              loading: eX.isPending,
              onClick: ec,
              children: ed,
            })),
            (eI[80] = eX.isPending),
            (eI[81] = eu))
          : (eu = eI[81]),
        eI[82] !== el || eI[83] !== eu
          ? ((ep = (0, a.jsx)(Q.GC, { entry: U.$d.reset, description: el, control: eu })),
            (eI[82] = el),
            (eI[83] = eu),
            (eI[84] = ep))
          : (ep = eI[84]),
        eI[85] !== w || eI[86] !== J || eI[87] !== ep
          ? ((eh = (0, a.jsxs)(ee.t, { children: [w, J, ep] })),
            (eI[85] = w),
            (eI[86] = J),
            (eI[87] = ep),
            (eI[88] = eh))
          : (eh = eI[88]),
        eI[89] !== e2 || eI[90] !== ts || eI[91] !== M || eI[92] !== eh
          ? ((em = (0, a.jsx)(er, { status: e2, retrying: ts, onRetry: M, children: eh })),
            (eI[89] = e2),
            (eI[90] = ts),
            (eI[91] = M),
            (eI[92] = eh),
            (eI[93] = em))
          : (em = eI[93]),
        eI[94] !== S || eI[95] !== em
          ? ((eg = (0, a.jsxs)(X.X, { children: [S, em] })), (eI[94] = S), (eI[95] = em), (eI[96] = eg))
          : (eg = eI[96]),
        eI[97] === Symbol.for("react.memo_cache_sentinel")
          ? ((e_ = (0, a.jsx)(z.L3, {
              children: (0, a.jsx)(h.A, {
                id: "settings.memory.resetDialogTitle.host",
                defaultMessage: "Delete all Codex memories?",
              }),
            })),
            (eI[97] = e_))
          : (e_ = eI[97]),
        eI[98] !== eU.display_name
          ? ((ef = (0, a.jsx)(V.OO, {
              children: (0, a.jsx)(V.c7, {
                title: e_,
                subtitle: (0, a.jsx)(z.rr, {
                  children: (0, a.jsx)(h.A, {
                    id: "settings.memory.resetDialogSubtitle.host",
                    defaultMessage: "This deletes all Codex memories for {hostName}",
                    values: { hostName: eU.display_name },
                  }),
                }),
              }),
            })),
            (eI[98] = eU.display_name),
            (eI[99] = ef))
          : (ef = eI[99]),
        eI[100] === Symbol.for("react.memo_cache_sentinel")
          ? ((ey = () => {
              eD(!1)
            }),
            (eb = (0, a.jsx)(h.A, { id: "settings.memory.resetDialogCancel", defaultMessage: "Cancel" })),
            (eI[100] = ey),
            (eI[101] = eb))
          : ((ey = eI[100]), (eb = eI[101])),
        eI[102] !== eX.isPending
          ? ((ev = (0, a.jsx)(A.$, { color: "ghost", disabled: eX.isPending, onClick: ey, children: eb })),
            (eI[102] = eX.isPending),
            (eI[103] = ev))
          : (ev = eI[103]),
        eI[104] !== ej || eI[105] !== eX
          ? ((ex = () => {
              ;(ej.logProductEvent(k.CodexMemoryResetClicked, { resetScope: "all_memories" }), eX.mutate())
            }),
            (eI[104] = ej),
            (eI[105] = eX),
            (eI[106] = ex))
          : (ex = eI[106]),
        eI[107] === Symbol.for("react.memo_cache_sentinel")
          ? ((eE = (0, a.jsx)(h.A, { id: "settings.memory.resetDialogConfirm", defaultMessage: "Delete" })),
            (eI[107] = eE))
          : (eE = eI[107]),
        eI[108] !== eX.isPending || eI[109] !== ex
          ? ((eS = (0, a.jsx)(A.$, { color: "danger", loading: eX.isPending, onClick: ex, children: eE })),
            (eI[108] = eX.isPending),
            (eI[109] = ex),
            (eI[110] = eS))
          : (eS = eI[110]),
        eI[111] !== ev || eI[112] !== eS
          ? ((eA = (0, a.jsx)(V.OO, { children: (0, a.jsxs)(V.Es, { children: [ev, eS] }) })),
            (eI[111] = ev),
            (eI[112] = eS),
            (eI[113] = eA))
          : (eA = eI[113]),
        eI[114] !== ef || eI[115] !== eA
          ? ((eM = (0, a.jsxs)(V.R4, { children: [ef, eA] })), (eI[114] = ef), (eI[115] = eA), (eI[116] = eM))
          : (eM = eI[116]),
        eI[117] !== ek || eI[118] !== eM
          ? ((eC = (0, a.jsx)(z.lG, { open: ek, onOpenChange: eD, size: "compact", children: eM })),
            (eI[117] = ek),
            (eI[118] = eM),
            (eI[119] = eC))
          : (eC = eI[119]),
        eI[120] !== eg || eI[121] !== eC
          ? ((eT = (0, a.jsxs)(a.Fragment, { children: [eg, eC] })), (eI[120] = eg), (eI[121] = eC), (eI[122] = eT))
          : (eT = eI[122]),
        eT
      )
    }
    function eo(e) {
      return (0, a.jsx)("a", {
        className: "inline-flex text-link-primary!",
        href: "https://developers.openai.com/codex/memories",
        target: "_blank",
        rel: "noreferrer",
        children: e,
      })
    }
    function er(e) {
      let t,
        n,
        s = (0, i.c)(9),
        { status: l, retrying: o, onRetry: r, children: c } = e
      if ("failed" === l) {
        let e, n, i
        ;(s[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)("div", {
              className: "text-sm text-secondary",
              children: (0, a.jsx)(h.A, {
                id: "settings.memory.loadError",
                defaultMessage: "Unable to load Codex memory settings",
              }),
            })),
            (s[0] = e))
          : (e = s[0]),
          s[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, a.jsx)(h.A, { id: "settings.memory.retry", defaultMessage: "Retry" })), (s[1] = n))
            : (n = s[1]),
          s[2] !== r || s[3] !== o
            ? ((i = (0, a.jsxs)("div", {
                className: "flex items-center justify-between gap-3",
                role: "alert",
                children: [
                  e,
                  (0, a.jsx)(A.$, {
                    className: "shrink-0",
                    color: "secondary",
                    disabled: o,
                    onClick: r,
                    size: "toolbar",
                    children: n,
                  }),
                ],
              })),
              (s[2] = r),
              (s[3] = o),
              (s[4] = i))
            : (i = s[4]),
          (t = i))
      } else if ("loading" === l) {
        let e
        ;(s[5] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(J.j, {})), (s[5] = e)) : (e = s[5]),
          (t = e))
      } else if ("unavailable" === l) {
        let e
        ;(s[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)("div", {
              className: "text-sm text-secondary",
              children: (0, a.jsx)(h.A, {
                id: "settings.memory.unavailable",
                defaultMessage: "Codex memory isn't available on this computer",
              }),
            })),
            (s[6] = e))
          : (e = s[6]),
          (t = e))
      } else t = c
      return (s[7] !== t ? ((n = (0, a.jsx)(X.X.Content, { children: t })), (s[7] = t), (s[8] = n)) : (n = s[8]), n)
    }
    var ec = n("ZMsU"),
      ed = n("QyE3"),
      eu = n("r8sD")
    function ep(e) {
      let t,
        n = (0, i.c)(4),
        { anchored: s } = e,
        l = (0, d.Ul)(E.Sk),
        o = (0, d.Ul)(_.chatGptAuthenticatedUserId$)
      return (
        n[0] !== l || n[1] !== s || n[2] !== o
          ? ((t = null == l ? null : (0, a.jsx)(eh, { accountId: l, anchored: s, userId: o }, JSON.stringify([l, o]))),
            (n[0] = l),
            (n[1] = s),
            (n[2] = o),
            (n[3] = t))
          : (t = n[3]),
        t
      )
    }
    function eh(e) {
      let t,
        n,
        s,
        l,
        r,
        c,
        u = (0, i.c)(24),
        { accountId: m, anchored: g, userId: f } = e,
        y = (0, d.gh)(N.u),
        v = (0, p.A)(),
        { data: x, isLoadingError: S } = (0, d.Ul)(E.s6)
      u[0] !== m || u[1] !== y || u[2] !== f
        ? ((t = () => y.get(E.Sk) === m && y.get(_.chatGptAuthenticatedUserId$) === f),
          (u[0] = m),
          (u[1] = y),
          (u[2] = f),
          (u[3] = t))
        : (t = u[3])
      let A = t
      ;(u[4] !== m || u[5] !== A || u[6] !== y
        ? ((n = async (e) => {
            let t = y.query.snapshot(E.s6)
            if ((await t.cancel(), !A())) return
            let n = await b.Request.safePatch("/settings/account_user_setting", {
              additionalHeaders: { "ChatGPT-Account-ID": m },
              parameters: { query: { feature: "response_presentation", value: JSON.stringify({ mode: e }) } },
            })
            ;(await t.cancel(),
              A() && t.setData((e) => (null == e ? e : { ...e, responsePresentation: (0, ec.A)({ settings: n }) })))
          }),
          (u[4] = m),
          (u[5] = A),
          (u[6] = y),
          (u[7] = n))
        : (n = u[7]),
        u[8] !== v || u[9] !== A || u[10] !== y
          ? ((s = () => {
              A() &&
                y
                  .get(I.Id)
                  .danger(
                    v.formatMessage({
                      id: "settings.chatGpt.personalization.visualAnswers.error",
                      defaultMessage: "Couldn't update visual answers. Please try again.",
                    }),
                    { errorAnalytics: { toastId: "settings.chatGpt.personalization.richResponses.error" } },
                  )
            }),
            (u[8] = v),
            (u[9] = A),
            (u[10] = y),
            (u[11] = s))
          : (s = u[11]),
        u[12] !== n || u[13] !== s
          ? ((l = { mutationFn: n, onError: s }), (u[12] = n), (u[13] = s), (u[14] = l))
          : (l = u[14]))
      let { mutate: T, isPending: R, variables: O } = (0, o.n)(l),
        w = R ? O : (x?.responsePresentation ?? "rich")
      return (
        u[15] !== x || u[16] !== S || u[17] !== R || u[18] !== T || u[19] !== w
          ? ((r = (e) =>
              (0, a.jsxs)(M.Ab, {
                align: "end",
                triggerButton: (0, a.jsx)(ed.vg, {
                  ...e,
                  disabled: null == x || S || R,
                  children: (0, a.jsx)(h.A, { ...eu.s4[w] }),
                }),
                children: [
                  (0, a.jsx)(M.ms.Item, {
                    RightIcon: "rich" === w ? C.ALZ : void 0,
                    onSelect: () => T("rich"),
                    children: (0, a.jsx)(h.A, { ...eu.s4.rich }),
                  }),
                  (0, a.jsx)(M.ms.Item, {
                    RightIcon: "standard" === w ? C.ALZ : void 0,
                    onSelect: () => T("standard"),
                    children: (0, a.jsx)(h.A, { ...eu.s4.standard }),
                  }),
                ],
              })),
            (u[15] = x),
            (u[16] = S),
            (u[17] = R),
            (u[18] = T),
            (u[19] = w),
            (u[20] = r))
          : (r = u[20]),
        u[21] !== g || u[22] !== r
          ? ((c = (0, a.jsx)(Q.GC, { entry: eu.W_, anchored: g, control: r })), (u[21] = g), (u[22] = r), (u[23] = c))
          : (c = u[23]),
        c
      )
    }
    var em = n("FMyD"),
      eg = n("aPIw"),
      e_ = n("WSqI"),
      ef = n("Qj3r"),
      ey = n("on57"),
      eb = n("OFP1"),
      ev = n("h6fL"),
      ex = n("aTcy"),
      eE = n("MM0V"),
      eS = n("ZtSy"),
      eA = n("RNul"),
      eM = n("zLIa"),
      eC = n("hCxS"),
      eT = n("tO3J"),
      eI = n("vLsY"),
      eR = n("XkFA"),
      eO = n("SOLA"),
      eN = n("rvFo"),
      ew = n("MZ1a")
    ;(n("bNMl"),
      n("VDGE"),
      n("NE1W"),
      (0, d.vU)(N.u, ({ accountId: e, userId: t }) => ({
        queryKey: ["settings-workspace-role", e, t],
        queryFn: ({ signal: n }) =>
          b.Request.safeGet("/accounts/{account_id}/users/{user_id}/onboarding_information", {
            parameters: { path: { account_id: e, user_id: t } },
            additionalHeaders: { "ChatGPT-Account-ID": e },
            signal: n,
          }),
        retry: !1,
        staleTime: eN.D.ONE_MINUTE,
      })),
      g.Ikc({
        detail: g.Ikc({
          reason: g.euz("content_policy"),
          field: g.k5n(["name_user_message", "role_user_message", "other_user_message"]),
        }),
      }))
    var ej = n("uMwG"),
      eP = n("DwdX")
    let eL = g.aig().int().min(1).max(4e4).catch(35e3),
      eU = {
        "agents-md": Z.i.agentsMd,
        "local-custom-instructions": Z.i.localCustomInstructions,
        "custom-instructions": Z.i.customInstructions,
        "cloud-custom-instructions": Z.i.customInstructions,
      },
      ek = (0, T._)(
        () =>
          Promise.all([n.e(652500), n.e(877652), n.e(490915), n.e(473403), n.e(801119), n.e(367422), n.e(113119)])
            .then(() => n("T4t9"))
            .then((e) => e.AgentsMdEditor),
        {
          suspendToParent: !0,
          errorFallback: (e) =>
            (0, a.jsx)(eM.TM, {
              id: e.id,
              "aria-label": e.ariaLabel,
              autoFocus: e.autoFocus,
              disabled: e.disabled,
              rows: 13,
              placeholder: e.placeholder,
              value: e.value,
              onChange: (t) => e.onChange(t.target.value),
            }),
        },
      )
    function eD(e) {
      let t,
        n = (0, i.c)(7),
        { cloudInstructionsEnabled: s, onClose: l } = e,
        { userId: o, accountId: r } = (0, ev.As)(),
        c = (0, ej.If)(o),
        d = s ? c : o
      if (null == d || void 0 === s) return null
      if (s) {
        let e
        return (
          n[0] !== r || n[1] !== l || n[2] !== d
            ? ((e = null == r ? null : (0, a.jsx)(ez, { userId: d, accountId: r, onClose: l }, `${d}:${r}`)),
              (n[0] = r),
              (n[1] = l),
              (n[2] = d),
              (n[3] = e))
            : (e = n[3]),
          e
        )
      }
      return (
        n[4] !== l || n[5] !== d
          ? ((t = (0, a.jsx)(eG, { onClose: l }, d)), (n[4] = l), (n[5] = d), (n[6] = t))
          : (t = n[6]),
        t
      )
    }
    function eG(e) {
      let t,
        n,
        s = (0, i.c)(10),
        { onClose: l } = e,
        { data: o, error: r, isFetching: c, refetch: d } = (0, ej.wJ)(),
        { mutate: u, isPending: p } = (0, ej.sN)(),
        h = null == o ? void 0 : (o.custom_instructions ?? ""),
        m = null != r
      return (
        s[0] !== u ? ((t = (e, t) => u({ custom_instructions: e }, t)), (s[0] = u), (s[1] = t)) : (t = s[1]),
        s[2] !== c || s[3] !== p || s[4] !== l || s[5] !== d || s[6] !== h || s[7] !== m || s[8] !== t
          ? ((n = (0, a.jsx)(eF, {
              kind: "custom-instructions",
              contents: h,
              hasError: m,
              isFetching: c,
              isSaving: p,
              refetch: d,
              onSave: t,
              onClose: l,
            })),
            (s[2] = c),
            (s[3] = p),
            (s[4] = l),
            (s[5] = d),
            (s[6] = h),
            (s[7] = m),
            (s[8] = t),
            (s[9] = n))
          : (n = s[9]),
        n
      )
    }
    function ez(e) {
      let t,
        n,
        s,
        r,
        c,
        u,
        p,
        h,
        m,
        g = (0, i.c)(33),
        { userId: _, accountId: f, onClose: y } = e,
        b = (0, l.jE)()
      g[0] !== f || g[1] !== _
        ? ((t = ["cloud-custom-instructions", _, f]), (g[0] = f), (g[1] = _), (g[2] = t))
        : (t = g[2])
      let v = t,
        x = (0, L.Zj)("3758720244"),
        E = !x
      g[3] !== E ? ((n = { disableExposureLog: E }), (g[3] = E), (g[4] = n)) : (n = g[4])
      let { value: S } = (0, L.Fj)("2207480758", n)
      g[5] !== x || g[6] !== S
        ? ((s = x ? eL.parse(S.max_bytes) : 65536), (g[5] = x), (g[6] = S), (g[7] = s))
        : (s = g[7])
      let A = s,
        M = (0, d.Ul)(eb.L5),
        C = (0, d._U)(null == M ? eb.Jk : null, f)
      g[8] !== f || g[9] !== _
        ? ((r = () => e$({ method: "getCloudAgentSettings", userId: _, accountId: f })),
          (g[8] = f),
          (g[9] = _),
          (g[10] = r))
        : (r = g[10])
      let T = M?.cloudAccess === !0
      g[11] !== v || g[12] !== r || g[13] !== T
        ? ((c = { queryKey: v, queryFn: r, enabled: T, retry: !1, staleTime: eN.D.FIVE_MINUTES }),
          (g[11] = v),
          (g[12] = r),
          (g[13] = T),
          (g[14] = c))
        : (c = g[14])
      let { data: I, error: R, isFetching: O, refetch: N } = (0, ef.I)(c)
      ;(g[15] !== f || g[16] !== _
        ? ((u = (e) => e$({ method: "updateCloudAgentSettings", userId: _, accountId: f, customInstructions: e })),
          (g[15] = f),
          (g[16] = _),
          (g[17] = u))
        : (u = g[17]),
        g[18] !== b || g[19] !== v
          ? ((p = (e) => {
              ;(b.setQueryData(v, e), (0, eI.G)(v))
            }),
            (g[18] = b),
            (g[19] = v),
            (g[20] = p))
          : (p = g[20]),
        g[21] !== u || g[22] !== p
          ? ((h = { mutationFn: u, onSuccess: p }), (g[21] = u), (g[22] = p), (g[23] = h))
          : (h = g[23]))
      let w = (0, o.n)(h),
        j = M?.cloudAccess && null != I ? (I.customInstructions ?? "") : void 0,
        P = null != R || null == M,
        U = C?.refetch ?? N
      return (
        g[24] !== O ||
        g[25] !== A ||
        g[26] !== y ||
        g[27] !== w.isPending ||
        g[28] !== w.mutate ||
        g[29] !== j ||
        g[30] !== P ||
        g[31] !== U
          ? ((m = (0, a.jsx)(eF, {
              kind: "cloud-custom-instructions",
              maxBytes: A,
              contents: j,
              hasError: P,
              isFetching: O,
              isSaving: w.isPending,
              refetch: U,
              onSave: w.mutate,
              onClose: y,
            })),
            (g[24] = O),
            (g[25] = A),
            (g[26] = y),
            (g[27] = w.isPending),
            (g[28] = w.mutate),
            (g[29] = j),
            (g[30] = P),
            (g[31] = U),
            (g[32] = m))
          : (m = g[32]),
        m
      )
    }
    function eV(e) {
      let t,
        n,
        s,
        l,
        r = (0, i.c)(18),
        { hostId: c, onClose: u, unifiedInstructions: p } = e,
        h = (0, d.gh)(N.u)
      r[0] !== c ? ((t = { hostId: c }), (r[0] = c), (r[1] = t)) : (t = r[1])
      let { data: m, error: g, isFetching: _, refetch: f } = (0, d._U)(eR.j_, t)
      r[2] !== h
        ? ((n = {
            mutationFn: eR.k9,
            networkMode: "always",
            onSuccess: async (e, t) => {
              let n = { hostId: t.hostId }
              ;(await h.query.cancel(eR.j_, n),
                h.query.setData(eR.j_, n, (n) => ({
                  path: e.path,
                  contents: t.contents,
                  hasOverride: n?.hasOverride ?? !1,
                })))
            },
          }),
          (r[2] = h),
          (r[3] = n))
        : (n = r[3])
      let { mutate: y, isPending: b } = (0, o.n)(n),
        v = p ? "agents-md" : "local-custom-instructions",
        x = m?.contents,
        E = m?.hasOverride,
        S = null != g
      return (
        r[4] !== c || r[5] !== y
          ? ((s = (e, t) => y({ hostId: c, contents: e }, t)), (r[4] = c), (r[5] = y), (r[6] = s))
          : (s = r[6]),
        r[7] !== c ||
        r[8] !== _ ||
        r[9] !== b ||
        r[10] !== u ||
        r[11] !== f ||
        r[12] !== v ||
        r[13] !== x ||
        r[14] !== E ||
        r[15] !== S ||
        r[16] !== s
          ? ((l = (0, a.jsx)(
              eF,
              {
                kind: v,
                hostId: c,
                contents: x,
                hasOverride: E,
                hasError: S,
                isFetching: _,
                isSaving: b,
                refetch: f,
                onSave: s,
                onClose: u,
              },
              c,
            )),
            (r[7] = c),
            (r[8] = _),
            (r[9] = b),
            (r[10] = u),
            (r[11] = f),
            (r[12] = v),
            (r[13] = x),
            (r[14] = E),
            (r[15] = S),
            (r[16] = s),
            (r[17] = l))
          : (l = r[17]),
        l
      )
    }
    function eF(e) {
      let t,
        n,
        s,
        l,
        o,
        r,
        c,
        m,
        g,
        _,
        f,
        y,
        b,
        v,
        x,
        E,
        S,
        M,
        C = (0, i.c)(87),
        {
          kind: T,
          hostId: R,
          contents: O,
          hasOverride: w,
          hasError: j,
          isFetching: P,
          isSaving: L,
          maxBytes: U,
          refetch: k,
          onSave: D,
          onClose: G,
        } = e,
        z = (0, d.gh)(N.u),
        V = (0, p.A)(),
        [F, Y] = (0, u.useState)(null),
        [q, B] = (0, u.useState)(!1),
        H = "agents-md" === T && null != G,
        K = eU[T],
        $ = F ?? O ?? "",
        W = null != F && F !== O,
        Q = null != O
      C[0] !== $ || C[1] !== U
        ? ((t = null != U && new TextEncoder().encode($).byteLength > U), (C[0] = $), (C[1] = U), (C[2] = t))
        : (t = C[2])
      let J = t,
        et = Q && W && !L && !J,
        en = !Q && P,
        ea = j && !Q
      ;((0, eO.iv)(`personalization.${T}`, W),
        C[3] !== et || C[4] !== $ || C[5] !== V || C[6] !== G || C[7] !== D || C[8] !== z
          ? ((n = () => {
              et &&
                D($, {
                  onSuccess: () => {
                    ;(Y(null),
                      z
                        .get(I.Id)
                        .success(
                          V.formatMessage({
                            id: "settings.personalization.instructions.save.success",
                            defaultMessage: "Instructions updated",
                          }),
                        ),
                      G?.())
                  },
                  onError: () => {
                    z.get(I.Id).danger(
                      V.formatMessage({
                        id: "settings.personalization.instructions.save.error",
                        defaultMessage: "Unable to save instructions",
                      }),
                      { errorAnalytics: { toastId: "settings.personalization.instructions.save.error" } },
                    )
                  },
                })
            }),
            (C[3] = et),
            (C[4] = $),
            (C[5] = V),
            (C[6] = G),
            (C[7] = D),
            (C[8] = z),
            (C[9] = n))
          : (n = C[9]))
      let ei = n
      ;(C[10] !== ei
        ? ((s = (e) => {
            ;(e.preventDefault(), ei())
          }),
          (C[10] = ei),
          (C[11] = s))
        : (s = C[11]),
        C[12] !== et || C[13] !== s
          ? ((l = { accelerator: "CmdOrCtrl+S", enabled: et, onKeyDown: s }), (C[12] = et), (C[13] = s), (C[14] = l))
          : (l = C[14]),
        (0, eT.EE)(l),
        C[15] !== V ? ((o = V.formatMessage(Z.i.instructionsPlaceholder)), (C[15] = V), (C[16] = o)) : (o = C[16]))
      let es = o
      C[17] !== T ? ((r = (0, a.jsx)(eH, { kind: T })), (C[17] = T), (C[18] = r)) : (r = C[18])
      let el = r
      C[19] !== T || C[20] !== q
        ? ((c =
            "agents-md" === T
              ? (0, a.jsx)(ew.DW, {
                  onClick: () => B(!q),
                  children: q
                    ? (0, a.jsx)(h.A, { id: "markdownFileEditor.mode.viewPreview", defaultMessage: "View preview" })
                    : (0, a.jsx)(h.A, { id: "markdownFileEditor.mode.viewSource", defaultMessage: "View source" }),
                })
              : null),
          (C[19] = T),
          (C[20] = q),
          (C[21] = c))
        : (c = C[21])
      let eo = c
      C[22] !== O ||
      C[23] !== $ ||
      C[24] !== ei ||
      C[25] !== R ||
      C[26] !== V ||
      C[27] !== Q ||
      C[28] !== L ||
      C[29] !== T ||
      C[30] !== G ||
      C[31] !== es ||
      C[32] !== q ||
      C[33] !== K ||
      C[34] !== J
        ? ((m =
            "agents-md" === T
              ? (0, a.jsx)(eY, {
                  id: T,
                  ariaLabel: V.formatMessage(K),
                  autoFocus: null != G,
                  disabled: !Q || L,
                  hostId: R,
                  onChange: (e) => {
                    Y(e === O ? null : e)
                  },
                  onSave: ei,
                  placeholder: es,
                  showSource: q,
                  value: $,
                })
              : (0, a.jsx)(eM.TM, {
                  id: T,
                  autoFocus: null != G,
                  "aria-label": V.formatMessage(K),
                  "aria-invalid": J || void 0,
                  "aria-describedby": J ? "cloud-instructions-size-error" : void 0,
                  rows: null == G ? 7 : 13,
                  disabled: !Q || L,
                  placeholder: es,
                  value: $,
                  onChange: (e) => {
                    let t = e.target.value
                    Y(t === O ? null : t)
                  },
                })),
          (C[22] = O),
          (C[23] = $),
          (C[24] = ei),
          (C[25] = R),
          (C[26] = V),
          (C[27] = Q),
          (C[28] = L),
          (C[29] = T),
          (C[30] = G),
          (C[31] = es),
          (C[32] = q),
          (C[33] = K),
          (C[34] = J),
          (C[35] = m))
        : (m = C[35])
      let er = m,
        ec = er
      if ("agents-md" === T) {
        let e
        ;(C[36] !== H || C[37] !== er
          ? ((e = H
              ? (0, a.jsx)("div", { className: "min-h-0 flex-1 pt-10", children: er })
              : (0, a.jsx)(ee.t, { className: "h-80", children: er })),
            (C[36] = H),
            (C[37] = er),
            (C[38] = e))
          : (e = C[38]),
          (ec = e))
      }
      let ed = H ? "min-h-0 flex-1" : void 0
      ;(C[39] !== w
        ? ((g = w
            ? (0, a.jsx)(eE.l, {
                content: (0, a.jsx)(h.A, {
                  id: "settings.personalization.agents.overrideNotice",
                  defaultMessage: "These instructions are overridden by AGENTS.override.md",
                }),
                Icon: eC.A,
                type: "warning",
              })
            : null),
          (C[39] = w),
          (C[40] = g))
        : (g = C[40]),
        C[41] !== H || C[42] !== ec || C[43] !== en || C[44] !== U || C[45] !== k || C[46] !== ea || C[47] !== J
          ? ((_ = ea
              ? (0, a.jsxs)("div", {
                  className: "flex items-center justify-between gap-3",
                  children: [
                    (0, a.jsx)("div", {
                      className: "text-sm text-secondary",
                      children: (0, a.jsx)(h.A, {
                        id: "settings.personalization.instructions.loadError",
                        defaultMessage: "Unable to load instructions",
                      }),
                    }),
                    (0, a.jsx)(A.$, {
                      className: "shrink-0",
                      color: "secondary",
                      onClick: () => {
                        k()
                      },
                      size: "toolbar",
                      children: (0, a.jsx)(h.A, {
                        id: "settings.personalization.agents.retry",
                        defaultMessage: "Retry",
                      }),
                    }),
                  ],
                })
              : (0, a.jsxs)("div", {
                  className: (0, ey.A)("flex flex-col gap-3", H && "min-h-0 flex-1"),
                  children: [
                    en
                      ? (0, a.jsxs)("div", {
                          className: "flex items-center gap-2 text-sm text-secondary",
                          children: [
                            (0, a.jsx)(eA.y, { className: "icon-xs" }),
                            (0, a.jsx)(h.A, {
                              id: "settings.personalization.instructions.loading",
                              defaultMessage: "Loading instructions\u2026",
                            }),
                          ],
                        })
                      : ec,
                    J
                      ? (0, a.jsx)("div", {
                          id: "cloud-instructions-size-error",
                          role: "alert",
                          className: "text-sm text-danger",
                          children:
                            65536 === U
                              ? (0, a.jsx)(h.A, {
                                  id: "settings.personalization.instructions.cloudSizeError",
                                  defaultMessage:
                                    "Instructions are limited to {maxKiB} KiB of text. Shorten them to save.",
                                  values: { maxKiB: U / 1024 },
                                })
                              : (0, a.jsx)(h.A, {
                                  id: "settings.personalization.instructions.cloudSizeLimit",
                                  defaultMessage:
                                    "Instructions are limited to {maxBytes, number} bytes of text. Shorten them to save.",
                                  values: { maxBytes: U },
                                }),
                        })
                      : null,
                  ],
                })),
            (C[41] = H),
            (C[42] = ec),
            (C[43] = en),
            (C[44] = U),
            (C[45] = k),
            (C[46] = ea),
            (C[47] = J),
            (C[48] = _))
          : (_ = C[48]),
        C[49] !== g || C[50] !== _ || C[51] !== ed
          ? ((f = (0, a.jsxs)(X.X.Content, { className: ed, children: [g, _] })),
            (C[49] = g),
            (C[50] = _),
            (C[51] = ed),
            (C[52] = f))
          : (f = C[52]))
      let eu = f
      if (null != G) {
        let e,
          t,
          n = H ? "document" : "settings"
        C[53] !== K ? ((e = (0, a.jsx)(h.A, { ...K })), (C[53] = K), (C[54] = e)) : (e = C[54])
        let i = !et
        return (
          C[55] !== eu ||
          C[56] !== eo ||
          C[57] !== ei ||
          C[58] !== W ||
          C[59] !== L ||
          C[60] !== G ||
          C[61] !== el ||
          C[62] !== n ||
          C[63] !== e ||
          C[64] !== i
            ? ((t = (0, a.jsx)(eP.L, {
                layout: n,
                toolbarActions: eo,
                title: e,
                subtitle: el,
                dirty: W,
                saving: L,
                saveDisabled: i,
                onSave: ei,
                onClose: G,
                children: eu,
              })),
              (C[55] = eu),
              (C[56] = eo),
              (C[57] = ei),
              (C[58] = W),
              (C[59] = L),
              (C[60] = G),
              (C[61] = el),
              (C[62] = n),
              (C[63] = e),
              (C[64] = i),
              (C[65] = t))
            : (t = C[65]),
          t
        )
      }
      ;(C[66] !== K ? ((y = (0, a.jsx)(h.A, { ...K })), (C[66] = K), (C[67] = y)) : (y = C[67]),
        C[68] !== T || C[69] !== y
          ? ((b = (0, a.jsx)("label", { className: "select-none", htmlFor: T, children: y })),
            (C[68] = T),
            (C[69] = y),
            (C[70] = b))
          : (b = C[70]))
      let ep = W ? "primary" : "secondary",
        eh = !et
      return (
        C[71] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, a.jsx)(h.A, { id: "settings.personalization.agents.save", defaultMessage: "Save" })), (C[71] = v))
          : (v = C[71]),
        C[72] !== ei || C[73] !== L || C[74] !== ep || C[75] !== eh
          ? ((x = (0, a.jsx)(A.$, { color: ep, disabled: eh, loading: L, onClick: ei, size: "toolbar", children: v })),
            (C[72] = ei),
            (C[73] = L),
            (C[74] = ep),
            (C[75] = eh),
            (C[76] = x))
          : (x = C[76]),
        C[77] !== eo || C[78] !== x
          ? ((E = (0, a.jsxs)("div", { className: "flex items-center gap-2", children: [eo, x] })),
            (C[77] = eo),
            (C[78] = x),
            (C[79] = E))
          : (E = C[79]),
        C[80] !== el || C[81] !== b || C[82] !== E
          ? ((S = (0, a.jsx)(X.X.Header, { size: "base", title: b, subtitle: el, actions: E })),
            (C[80] = el),
            (C[81] = b),
            (C[82] = E),
            (C[83] = S))
          : (S = C[83]),
        C[84] !== eu || C[85] !== S
          ? ((M = (0, a.jsxs)(X.X, { children: [S, eu] })), (C[84] = eu), (C[85] = S), (C[86] = M))
          : (M = C[86]),
        M
      )
    }
    function eY(e) {
      let t,
        n,
        s = (0, i.c)(4),
        l = (0, u.useDeferredValue)(!0, !!ek.isLoaded() && void 0)
      s[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, a.jsx)(eA.y, { className: "icon-xs" })), (s[0] = t))
        : (t = s[0])
      let o = t
      return (
        s[1] !== e || s[2] !== l
          ? ((n = (0, a.jsx)(u.Suspense, { fallback: o, children: l ? (0, a.jsx)(ek, { ...e }) : o })),
            (s[1] = e),
            (s[2] = l),
            (s[3] = n))
          : (n = s[3]),
        n
      )
    }
    function eq(e) {
      let t,
        n,
        s,
        l = (0, i.c)(10),
        { onClick: o, kind: r } = e,
        c = void 0 === r ? "custom-instructions" : r,
        d = (0, p.A)(),
        u = em.eu[c]
      return (
        l[0] !== c ? ((t = (0, a.jsx)(eH, { kind: c })), (l[0] = c), (l[1] = t)) : (t = l[1]),
        l[2] !== d || l[3] !== c
          ? ((n =
              "agents-md" === c
                ? d.formatMessage({
                    id: "settings.personalization.instructions.openAgentsMd",
                    defaultMessage: "Edit AGENTS.md",
                  })
                : d.formatMessage({
                    id: "settings.personalization.instructions.openCodex",
                    defaultMessage: "Edit Codex custom instructions",
                  })),
            (l[2] = d),
            (l[3] = c),
            (l[4] = n))
          : (n = l[4]),
        l[5] !== o || l[6] !== u || l[7] !== t || l[8] !== n
          ? ((s = (0, a.jsx)(eB, { entry: u, anchored: !0, description: t, ariaLabel: n, onClick: o })),
            (l[5] = o),
            (l[6] = u),
            (l[7] = t),
            (l[8] = n),
            (l[9] = s))
          : (s = l[9]),
        s
      )
    }
    function eB(e) {
      let t,
        n,
        s,
        l,
        o = (0, i.c)(12),
        { label: r, entry: c, anchored: d, description: u, ariaLabel: p, onClick: m } = e
      return (
        o[0] !== r ? ((t = null == r ? void 0 : () => r), (o[0] = r), (o[1] = t)) : (t = o[1]),
        o[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, a.jsx)(h.A, { id: "settings.personalization.instructions.edit", defaultMessage: "Edit" })),
            (o[2] = n))
          : (n = o[2]),
        o[3] !== p || o[4] !== m
          ? ((s = (0, a.jsx)(A.$, {
              "aria-label": p,
              color: "secondary",
              onClick: m,
              size: "toolbar",
              type: "button",
              children: n,
            })),
            (o[3] = p),
            (o[4] = m),
            (o[5] = s))
          : (s = o[5]),
        o[6] !== d || o[7] !== u || o[8] !== c || o[9] !== t || o[10] !== s
          ? ((l = (0, a.jsx)(Q.GC, {
              entry: c,
              anchored: d,
              renderLabel: t,
              description: u,
              controlSizing: "content",
              control: s,
            })),
            (o[6] = d),
            (o[7] = u),
            (o[8] = c),
            (o[9] = t),
            (o[10] = s),
            (o[11] = l))
          : (l = o[11]),
        l
      )
    }
    function eH(e) {
      let t,
        n = (0, i.c)(3),
        { kind: s } = e
      if ("cloud-custom-instructions" === s) {
        let e
        return (
          n[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(h.A, {
                id: "settings.personalization.instructions.cloudDescription",
                defaultMessage: "Applies to Codex Cloud chats on desktop and web",
              })),
              (n[0] = e))
            : (e = n[0]),
          e
        )
      }
      if ("custom-instructions" === s) {
        let e
        return (
          n[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(h.A, {
                id: "settings.personalization.instructions.syncedDescription",
                defaultMessage: "Applies across desktop and web",
              })),
              (n[1] = e))
            : (e = n[1]),
          e
        )
      }
      return (
        n[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(h.A, {
              id: "settings.personalization.agents.fileDescription",
              defaultMessage:
                "Applies on the selected computer. Edit its AGENTS.md file to set instructions for Codex. Repository instructions may also apply. <a>Learn more</a>",
              values: { a: eK },
            })),
            (n[2] = t))
          : (t = n[2]),
        t
      )
    }
    function eK(e) {
      return (0, a.jsx)(eS.G, {
        appearance: "accent",
        className: "relative z-10 inline-flex",
        initiator: "external_link",
        href: ex.T4,
        children: e,
      })
    }
    async function e$(e) {
      let t = { stack: [], error: void 0, hasError: !1 }
      try {
        let n = (0, eg._)(t, await W.appServices.environmentConfigs?.cloudAgentSettings?.(e), !1)
        if (n?.ok !== !0) throw Error("Unable to load or save cloud custom instructions")
        return { customInstructions: n.data.customInstructions }
      } catch (e) {
        ;((t.error = e), (t.hasError = !0))
      } finally {
        ;(0, e_._)(t)
      }
    }
    var eW = n("rZ3C")
    function eZ(e) {
      let t,
        n = (0, i.c)(3),
        s = null != (0, u.useContext)(eW.x) ? "external-browser" : void 0
      return (
        n[0] !== e || n[1] !== s
          ? ((t = (0, a.jsx)(eS.G, { ...e, openTarget: s })), (n[0] = e), (n[1] = s), (n[2] = t))
          : (t = n[2]),
        t
      )
    }
    var eQ = n("ueRx"),
      eX = n("qUPv"),
      eJ = n("UgZO"),
      e0 = n("WFY2"),
      e1 = n("CEbB"),
      e2 = n("U7TT"),
      e5 = n("O8Pw"),
      e3 = n("DDOY")
    let e6 = (0, d.i1)(N.u, ({ accountId: e, permission: t }, { get: n }) => {
      let { data: a, isError: i } = n(eb.Jk, e)
      if (null == a || i) return "unavailable"
      if (
        "chatgpt.workspace.feature.file-library-auto-reference.access" === t &&
        !0 === a.file_library_auto_reference_admin_control_retired &&
        null == a.permissions
      ) {
        let e = a.beta_settings.file_library_auto_reference
        return null == e ? "unavailable" : e ? "allowed" : "restricted"
      }
      return a.permissions?.includes(t) === !1 ? "restricted" : "allowed"
    })
    function e7(e) {
      let t,
        n,
        s,
        l,
        o,
        r,
        c,
        u,
        h,
        m,
        g,
        _,
        y,
        b,
        v,
        x,
        A = (0, i.c)(57),
        { accountId: M, anchored: C, context: T, disabled: I, onChange: O, onAccountSettingChange: N } = e,
        w = void 0 !== C && C,
        j = (0, e5.Tq)(),
        P = (0, p.A)(),
        { data: U } = (0, d.Ul)(E.s6),
        { data: k } = (0, S.YL)(),
        { data: D } = (0, d._U)(f.t, M),
        G = (0, L.Zj)(eu.Ny),
        z = (0, L.Ou)(eu.dF),
        V = (0, L.Zj)(eu.hH),
        F = k?.structure === "workspace"
      A[0] !== M
        ? ((t = { accountId: M, permission: "chatgpt.workspace.feature.voice.access" }), (A[0] = M), (A[1] = t))
        : (t = A[1])
      let Y = F && k.id === M
      A[2] !== Y ? ((n = { enabled: Y }), (A[2] = Y), (A[3] = n)) : (n = A[3])
      let q = (0, d._U)(e6, t, n)
      A[4] !== M
        ? ((s = { accountId: M, permission: "chatgpt.workspace.feature.file-library-auto-reference.access" }),
          (A[4] = M),
          (A[5] = s))
        : (s = A[5])
      let B = F && k.id === M
      A[6] !== B ? ((l = { enabled: B }), (A[6] = B), (A[7] = l)) : (l = A[7])
      let H = (0, d._U)(e6, s, l),
        K = k?.id !== M || (F && ("unavailable" === q || "unavailable" === H)),
        $ = F && "restricted" === q,
        W = F && "restricted" === H
      A[8] !== F || A[9] !== D?.features
        ? ((o = F && !D?.features?.includes("browsing_available")), (A[8] = F), (A[9] = D?.features), (A[10] = o))
        : (o = A[10])
      let Z = o,
        X = I || null == T || null == U || null == D
      if (
        A[11] !== w ||
        A[12] !== V ||
        A[13] !== P ||
        A[14] !== j ||
        A[15] !== W ||
        A[16] !== X ||
        A[17] !== N ||
        A[18] !== D ||
        A[19] !== G ||
        A[20] !== z ||
        A[21] !== U ||
        A[22] !== $ ||
        A[23] !== K
      ) {
        let e, t
        A[30] !== G || A[31] !== z
          ? ((e = G || z.get("web_file_library_enabled", !1)), (A[30] = G), (A[31] = z), (A[32] = e))
          : (e = A[32])
        let n = (0, eu.FK)({
            isFedramp: D?.account.is_fedramp_compliant_workspace ?? (null == D && void 0),
            libraryAllowed: null == U ? void 0 : !1 !== U.fileLibraryEnabledForRegistrationCountry,
            libraryGate: e,
            connectorGate: V,
            spaceEnabled: j,
            waitForEligibility: w,
          }),
          i =
            null != n.voice &&
            (0, a.jsx)(Q.GC, {
              entry: n.voice,
              anchored: w,
              control: (0, a.jsx)(R.l, {
                ariaLabel: P.formatMessage({
                  id: "settings.chatGpt.personalization.advanced.voice.aria",
                  defaultMessage: "ChatGPT Voice",
                }),
                checked: !$ && U?.voiceEnabled === !0,
                disabled: X || K || $,
                onChange: (e) => N("voice_enabled", e),
              }),
            }),
          s =
            null != n.library &&
            (0, a.jsx)(Q.GC, {
              entry: n.library,
              anchored: w,
              control: (0, a.jsx)(R.l, {
                ariaLabel: j
                  ? P.formatMessage({
                      id: "settings.chatGpt.personalization.advanced.library.ariaLabel.space",
                      defaultMessage: "Space search",
                    })
                  : P.formatMessage({
                      id: "settings.chatGpt.personalization.advanced.library.ariaLabel",
                      defaultMessage: "Library search",
                    }),
                checked: !W && (U?.fileLibraryAutoReferenceEnabled ?? U?.m3mEnabled ?? U?.sunshineEnabled ?? !1),
                disabled: X || K || W,
                onChange: (e) => N("file_library_auto_reference", e),
              }),
            }),
          l =
            null != n.connectors &&
            (0, a.jsx)(Q.GC, {
              entry: n.connectors,
              anchored: w,
              control: (0, a.jsx)(R.l, {
                ariaLabel: P.formatMessage({
                  id: "settings.chatGpt.personalization.advanced.connectors.ariaLabel",
                  defaultMessage: "Connector search",
                }),
                checked: U?.connectorSearchEnabled === !0,
                disabled: X,
                onChange: (e) => N("connector_search_enabled", e),
              }),
            })
        ;(A[33] !== i || A[34] !== s || A[35] !== l
          ? ((t = (0, a.jsxs)(a.Fragment, { children: [i, s, l] })), (A[33] = i), (A[34] = s), (A[35] = l), (A[36] = t))
          : (t = A[36]),
          (u = t),
          (c = Q.GC),
          (h = n.webSearch),
          (m = w),
          (r = R.l),
          (g = (0, e3.hz)(P, n.webSearch.title)),
          (A[11] = w),
          (A[12] = V),
          (A[13] = P),
          (A[14] = j),
          (A[15] = W),
          (A[16] = X),
          (A[17] = N),
          (A[18] = D),
          (A[19] = G),
          (A[20] = z),
          (A[21] = U),
          (A[22] = $),
          (A[23] = K),
          (A[24] = r),
          (A[25] = c),
          (A[26] = u),
          (A[27] = h),
          (A[28] = m),
          (A[29] = g))
      } else ((r = A[24]), (c = A[25]), (u = A[26]), (h = A[27]), (m = A[28]), (g = A[29]))
      A[37] !== Z || A[38] !== T?.disabled_tools
        ? ((_ = !Z && !T?.disabled_tools?.includes("browser")), (A[37] = Z), (A[38] = T?.disabled_tools), (A[39] = _))
        : (_ = A[39])
      let J = X || Z
      return (
        A[40] !== T?.disabled_tools || A[41] !== O
          ? ((y = (e) =>
              O({ disabled_tools: e ? T?.disabled_tools?.filter(e4) : [...(T?.disabled_tools ?? []), "browser"] })),
            (A[40] = T?.disabled_tools),
            (A[41] = O),
            (A[42] = y))
          : (y = A[42]),
        A[43] !== r || A[44] !== _ || A[45] !== J || A[46] !== y || A[47] !== g
          ? ((b = (0, a.jsx)(r, { ariaLabel: g, checked: _, disabled: J, onChange: y })),
            (A[43] = r),
            (A[44] = _),
            (A[45] = J),
            (A[46] = y),
            (A[47] = g),
            (A[48] = b))
          : (b = A[48]),
        A[49] !== c || A[50] !== h || A[51] !== m || A[52] !== b
          ? ((v = (0, a.jsx)(c, { entry: h, anchored: m, control: b })),
            (A[49] = c),
            (A[50] = h),
            (A[51] = m),
            (A[52] = b),
            (A[53] = v))
          : (v = A[53]),
        A[54] !== u || A[55] !== v
          ? ((x = (0, a.jsxs)(a.Fragment, { children: [v, u] })), (A[54] = u), (A[55] = v), (A[56] = x))
          : (x = A[56]),
        x
      )
    }
    function e4(e) {
      return "browser" !== e
    }
    function e8() {
      let e,
        t = (0, i.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(h.A, {
              id: "settings.chatGpt.personalization.instructions.description",
              defaultMessage: "Give ChatGPT extra instructions and context for all chats. <learn>Learn more</learn>",
              values: { learn: e9 },
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function e9(e) {
      return (0, a.jsx)(eZ, {
        appearance: "accent",
        className: "relative z-10 inline-flex",
        initiator: "external_link",
        href: "https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions-faq",
        children: e,
      })
    }
    function te(e) {
      let t,
        n,
        s,
        l,
        o,
        r,
        c,
        d,
        u,
        m,
        g,
        _,
        f,
        y,
        b,
        v,
        x,
        E,
        S,
        M,
        C,
        T,
        I,
        R = (0, i.c)(66),
        {
          current: O,
          busy: N,
          hasChanges: w,
          moderationField: j,
          exceededField: P,
          instructionsLimit: L,
          focusNickname: U,
          updateDraft: k,
          save: D,
          onEnable: G,
          onClose: z,
        } = e,
        V = (0, p.A)()
      R[0] !== N || R[1] !== O || R[2] !== P || R[3] !== j || R[4] !== k
        ? ((t = function (e) {
            let t = j === e || P === e
            return {
              name: e,
              disabled: null == O || N,
              "aria-invalid": t || void 0,
              "aria-describedby": t ? "personalization-field-error" : void 0,
              value: O?.[e] ?? "",
              onChange: (t) => {
                k({ [e]: t.currentTarget.value })
              },
            }
          }),
          (R[0] = N),
          (R[1] = O),
          (R[2] = P),
          (R[3] = j),
          (R[4] = k),
          (R[5] = t))
        : (t = R[5])
      let F = t
      R[6] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = (0, a.jsx)(h.A, {
            id: "settings.chatGpt.personalization.editorTitle",
            defaultMessage: "ChatGPT custom instructions",
          })),
          (s = (0, a.jsx)(e8, {})),
          (R[6] = n),
          (R[7] = s))
        : ((n = R[6]), (s = R[7]))
      let Y = !w || null == O || null != P
      R[8] !== N || R[9] !== O?.enabled || R[10] !== G
        ? ((l =
            O?.enabled === !1
              ? (0, a.jsx)(ee.t, {
                  children: (0, a.jsx)(Q.GC, {
                    entry: eu.AR,
                    control: (0, a.jsx)(A.$, {
                      color: "secondary",
                      size: "toolbar",
                      disabled: N,
                      onClick: G,
                      children: (0, a.jsx)(h.A, { ...eu.Xo }),
                    }),
                  }),
                })
              : null),
          (R[8] = N),
          (R[9] = O?.enabled),
          (R[10] = G),
          (R[11] = l))
        : (l = R[11])
      let q = !U
      return (
        R[12] !== V ? ((o = V.formatMessage(eu.Hv.instructionsText.title)), (R[12] = V), (R[13] = o)) : (o = R[13]),
        R[14] !== F ? ((r = F("traits_model_message")), (R[14] = F), (R[15] = r)) : (r = R[15]),
        R[16] !== V
          ? ((c = V.formatMessage({
              id: "settings.chatGpt.personalization.customInstructions.example",
              defaultMessage: "e.g., Keep answers brief",
            })),
            (R[16] = V),
            (R[17] = c))
          : (c = R[17]),
        R[18] !== q || R[19] !== o || R[20] !== r || R[21] !== c
          ? ((d = (0, a.jsx)(Q.ek, {
              entry: eu.Hv.instructionsText,
              children: (0, a.jsx)(eM.TM, {
                id: "chatgpt-custom-instructions",
                autoFocus: q,
                "aria-label": o,
                ...r,
                rows: 13,
                placeholder: c,
              }),
            })),
            (R[18] = q),
            (R[19] = o),
            (R[20] = r),
            (R[21] = c),
            (R[22] = d))
          : (d = R[22]),
        R[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, a.jsx)("label", {
              className: "text-sm font-medium text-default select-none",
              htmlFor: "chatgpt-personalization-nickname",
              children: (0, a.jsx)(Q.Ct, { title: eu.Hv.nickname.title }),
            })),
            (R[23] = u))
          : (u = R[23]),
        R[24] !== F ? ((m = F("name_user_message")), (R[24] = F), (R[25] = m)) : (m = R[25]),
        R[26] !== V
          ? ((g = V.formatMessage({
              id: "settings.chatGpt.personalization.nickname.placeholder",
              defaultMessage: "What should ChatGPT call you?",
            })),
            (R[26] = V),
            (R[27] = g))
          : (g = R[27]),
        R[28] !== U || R[29] !== m || R[30] !== g
          ? ((_ = (0, a.jsxs)(Q.ek, {
              entry: eu.Hv.nickname,
              className: "flex flex-col gap-2",
              children: [
                u,
                (0, a.jsx)(eM.TM, {
                  id: "chatgpt-personalization-nickname",
                  autoFocus: U,
                  ...m,
                  rows: 1,
                  variant: "settings",
                  placeholder: g,
                }),
              ],
            })),
            (R[28] = U),
            (R[29] = m),
            (R[30] = g),
            (R[31] = _))
          : (_ = R[31]),
        R[32] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, a.jsx)("label", {
              className: "text-sm font-medium text-default select-none",
              htmlFor: "chatgpt-personalization-occupation",
              children: (0, a.jsx)(Q.Ct, { title: eu.Hv.occupation.title }),
            })),
            (R[32] = f))
          : (f = R[32]),
        R[33] !== F ? ((y = F("role_user_message")), (R[33] = F), (R[34] = y)) : (y = R[34]),
        R[35] !== V
          ? ((b = V.formatMessage({
              id: "settings.chatGpt.personalization.occupation.placeholder",
              defaultMessage: "What do you do?",
            })),
            (R[35] = V),
            (R[36] = b))
          : (b = R[36]),
        R[37] !== y || R[38] !== b
          ? ((v = (0, a.jsxs)(Q.ek, {
              entry: eu.Hv.occupation,
              className: "flex flex-col gap-2",
              children: [
                f,
                (0, a.jsx)(eM.TM, {
                  id: "chatgpt-personalization-occupation",
                  ...y,
                  rows: 1,
                  variant: "settings",
                  placeholder: b,
                }),
              ],
            })),
            (R[37] = y),
            (R[38] = b),
            (R[39] = v))
          : (v = R[39]),
        R[40] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, a.jsx)("label", {
              className: "text-sm font-medium text-default select-none",
              htmlFor: "chatgpt-personalization-more-about-you",
              children: (0, a.jsx)(Q.Ct, { title: eu.Hv.moreAboutYou.title }),
            })),
            (R[40] = x))
          : (x = R[40]),
        R[41] !== F ? ((E = F("other_user_message")), (R[41] = F), (R[42] = E)) : (E = R[42]),
        R[43] !== V
          ? ((S = V.formatMessage({
              id: "settings.chatGpt.personalization.moreAboutYou.placeholder",
              defaultMessage: "Interests, values, or preferences to keep in mind",
            })),
            (R[43] = V),
            (R[44] = S))
          : (S = R[44]),
        R[45] !== E || R[46] !== S
          ? ((M = (0, a.jsxs)(Q.ek, {
              entry: eu.Hv.moreAboutYou,
              className: "flex flex-col gap-2",
              children: [
                x,
                (0, a.jsx)(eM.TM, {
                  autoResize: !0,
                  id: "chatgpt-personalization-more-about-you",
                  ...E,
                  rows: 1,
                  variant: "settings",
                  placeholder: S,
                }),
              ],
            })),
            (R[45] = E),
            (R[46] = S),
            (R[47] = M))
          : (M = R[47]),
        R[48] !== _ || R[49] !== v || R[50] !== M
          ? ((C = (0, a.jsxs)(X.X.Content, { className: "gap-5", children: [_, v, M] })),
            (R[48] = _),
            (R[49] = v),
            (R[50] = M),
            (R[51] = C))
          : (C = R[51]),
        R[52] !== P || R[53] !== L || R[54] !== j
          ? ((T =
              (null != P || null != j) &&
              (0, a.jsx)("p", {
                id: "personalization-field-error",
                className: "text-sm text-danger",
                role: "alert",
                children:
                  null != j
                    ? (0, a.jsx)(h.A, {
                        id: "settings.chatGpt.personalization.moderationError",
                        defaultMessage:
                          "These instructions may violate our content policies. Please revise them and try again",
                      })
                    : (0, a.jsx)(h.A, {
                        id: "settings.chatGpt.personalization.lengthError",
                        defaultMessage: "Keep this field under {limit, number} characters",
                        values: { limit: "traits_model_message" === P ? L : 1500 },
                      }),
              })),
            (R[52] = P),
            (R[53] = L),
            (R[54] = j),
            (R[55] = T))
          : (T = R[55]),
        R[56] !== N ||
        R[57] !== w ||
        R[58] !== z ||
        R[59] !== D ||
        R[60] !== d ||
        R[61] !== C ||
        R[62] !== T ||
        R[63] !== Y ||
        R[64] !== l
          ? ((I = (0, a.jsxs)(eP.L, {
              title: n,
              subtitle: s,
              dirty: w,
              saving: N,
              saveDisabled: Y,
              onSave: D,
              onClose: z,
              children: [l, d, C, T, null],
            })),
            (R[56] = N),
            (R[57] = w),
            (R[58] = z),
            (R[59] = D),
            (R[60] = d),
            (R[61] = C),
            (R[62] = T),
            (R[63] = Y),
            (R[64] = l),
            (R[65] = I))
          : (I = R[65]),
        I
      )
    }
    var tt = n("SZCv"),
      tn = n.n(tt)
    let ta = ["name_user_message", "role_user_message", "traits_model_message", "other_user_message"],
      ti = g.Ikc({ reason: g.euz("content_policy"), field: g.k5n(ta) })
    function ts(e) {
      let t,
        n,
        s,
        l,
        r,
        c,
        g = (0, i.c)(20),
        { accountId: _ } = e,
        f = (0, d.gh)(N.u),
        b = (0, p.A)(),
        { data: v } = (0, d.Ul)(E.s6),
        x = (0, d.Ul)(y._P),
        [S, M] = (0, u.useState)(!1),
        C = (0, m.zy)(),
        T = (0, m.Zp)(),
        I = C.hash === `#${eu.Ml.id}`,
        O = S || I
      g[0] !== _ || g[1] !== f
        ? ((t = { mutationFn: (e) => (0, e2.H)(f, _, "image_gen_enabled", e) }), (g[0] = _), (g[1] = f), (g[2] = t))
        : (t = g[2])
      let w = (0, o.n)(t)
      return x
        ? (g[3] !== C || g[4] !== T || g[5] !== I || g[6] !== O
            ? ((n = () => {
                ;(M(!O), I && T({ ...C, hash: "" }, { replace: !0, state: C.state, preventScrollReset: !0 }))
              }),
              (g[3] = C),
              (g[4] = T),
              (g[5] = I),
              (g[6] = O),
              (g[7] = n))
            : (n = g[7]),
          g[8] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, a.jsx)(h.A, {
                id: "settings.chatGpt.personalization.imageGeneration.advanced",
                defaultMessage: "Advanced",
              })),
              (g[8] = s))
            : (s = g[8]),
          g[9] !== O || g[10] !== n
            ? ((l = (0, a.jsx)(Q.iu, {
                label: null,
                action: (0, a.jsx)(A.$, { color: "secondary", "aria-expanded": O, onClick: n, children: s }),
              })),
              (g[9] = O),
              (g[10] = n),
              (g[11] = l))
            : (l = g[11]),
          g[12] !== b || g[13] !== w || g[14] !== v?.imageGenEnabled || g[15] !== O
            ? ((r = O
                ? (0, a.jsx)(Q.GC, {
                    className: "select-none",
                    entry: eu.Ml,
                    description: w.isError
                      ? (0, a.jsx)("span", {
                          role: "alert",
                          children: (0, a.jsx)(h.A, {
                            id: "settings.chatGpt.personalization.imageGeneration.error",
                            defaultMessage: "Couldn\u2019t save this setting. Try again",
                          }),
                        })
                      : void 0,
                    control: (0, a.jsx)(R.l, {
                      ariaLabel: b.formatMessage({
                        id: "settings.chatGpt.personalization.imageGeneration.aria",
                        defaultMessage: "Image generation",
                      }),
                      checked: v?.imageGenEnabled === !0,
                      disabled: w.isPending,
                      onChange: (e) => w.mutate(e),
                    }),
                  })
                : null),
              (g[12] = b),
              (g[13] = w),
              (g[14] = v?.imageGenEnabled),
              (g[15] = O),
              (g[16] = r))
            : (r = g[16]),
          g[17] !== l || g[18] !== r
            ? ((c = (0, a.jsxs)(a.Fragment, { children: [l, r] })), (g[17] = l), (g[18] = r), (g[19] = c))
            : (c = g[19]),
          c)
        : null
    }
    var tl = n("I7Ou")
    let to = { $type: "protobuf_analytics_events.v1.ChatgptMemorySettingsChanged" }
    var tr = n("fVOX")
    function tc(e) {
      let t,
        n,
        s,
        l,
        o,
        r,
        c,
        m,
        g,
        y,
        b,
        v,
        x,
        M = (0, i.c)(73),
        { accountId: C, anchored: T } = e,
        O = void 0 !== T && T,
        w = (0, d.gh)(N.u),
        j = (0, p.A)(),
        { data: P, isError: U, isLoading: k } = (0, S.YL)(),
        D = P?.id === C,
        G = D && "workspace" === P.structure
      M[0] !== G ? ((t = { enabled: G }), (M[0] = G), (M[1] = t)) : (t = M[1])
      let { data: z, isError: V, isLoading: F, refetch: Y } = (0, d._U)(eb.Jk, C, t),
        { data: q, isError: B, refetch: K } = (0, d.Ul)(E.s6),
        [$, W] = (0, u.useState)(!1),
        X = q?.m3mEnabled != null,
        J = !X
      M[2] !== J ? ((n = { enabled: J }), (M[2] = J), (M[3] = n)) : (n = M[3])
      let { data: ee, isError: et, refetch: en } = (0, d._U)(f.t, C, n),
        ea = D && (!G || (!V && z?.beta_settings.sunshine === !0)),
        ei = (0, L.Zj)(!!X && !!ea && "1627635449"),
        es = k || (G && F),
        el = G && !es && z?.beta_settings.sunshine !== !0
      M[4] !== j || M[5] !== w
        ? ((s = function () {
            w.get(I.Id).danger(
              j.formatMessage({ id: "settings.chatGpt.updateError", defaultMessage: "Could not update this setting" }),
              { errorAnalytics: { toastId: "settings.chatGpt.updateError" } },
            )
          }),
          (M[4] = j),
          (M[5] = w),
          (M[6] = s))
        : (s = M[6])
      let eo = s
      M[7] !== C || M[8] !== w || M[9] !== eo || M[10] !== $
        ? ((l = async function (e) {
            if (!$) {
              W(!0)
              try {
                await (0, e2.H)(w, C, "moonshine", e)
              } catch {
                eo()
              }
              W(!1)
            }
          }),
          (M[7] = C),
          (M[8] = w),
          (M[9] = eo),
          (M[10] = $),
          (M[11] = l))
        : (l = M[11])
      let er = l
      M[12] !== C || M[13] !== P?.plan_type || M[14] !== w || M[15] !== eo || M[16] !== $
        ? ((o = async function (e, t, n) {
            if ($) return
            let a = w.get(_.chatGptAuthenticatedUserId$),
              i = w.query.snapshot(E.s6)
            W(!0)
            try {
              await (0, e2.H)(w, C, e, t, {
                onSuccess: () => {
                  var n
                  ;((n = P?.plan_type ?? "unknown"),
                    "m3m" === e &&
                      w
                        .get(tr.u)
                        .count("moonshine", "chatgpt_m3m_memory_setting_changed", {
                          enabled: String(t),
                          plan_type: n,
                          source: "personalization_settings_toggle",
                        }),
                    (0, H.yy)(w, to, {
                      setting:
                        "m3m" === e
                          ? "CHATGPT_MEMORY_SETTINGS_SETTING_MEMORY"
                          : "CHATGPT_MEMORY_SETTINGS_SETTING_SAVED_MEMORIES",
                      enabled: t,
                    }))
                },
                refetchType: "none",
              })
            } catch {
              ;(eo(), W(!1))
              return
            }
            ;((
              await Promise.allSettled(
                n.map((e) => {
                  let [t, n] = e
                  return (0, e2.H)(w, C, t, n, { refetchType: "none" })
                }),
              )
            ).some(td) && eo(),
              await Promise.all([
                i.invalidate({
                  refetchType: w.get(E.Sk) === C && w.get(_.chatGptAuthenticatedUserId$) === a ? "active" : "none",
                }),
                w.queryClient.invalidateQueries({ queryKey: ["chatgpt-about-you-summary", C] }),
                w.queryClient.invalidateQueries({ queryKey: ["chatgpt-about-you-summary-checksum", C] }),
                w.queryClient.invalidateQueries({ queryKey: ["chatgpt-saved-memories", C] }),
              ]),
              W(!1))
          }),
          (M[12] = C),
          (M[13] = P?.plan_type),
          (M[14] = w),
          (M[15] = eo),
          (M[16] = $),
          (M[17] = o))
        : (o = M[17])
      let ec = o
      if (U) {
        let e
        return (
          M[18] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(Q.iu, {
                label: (0, a.jsx)(h.A, {
                  id: "settings.chatGpt.personalization.memory.unavailable",
                  defaultMessage: "Memory controls unavailable",
                }),
                description: (0, a.jsx)(h.A, {
                  id: "settings.chatGpt.personalization.memory.accountUnavailable.description",
                  defaultMessage: "Couldn\u2019t verify memory availability for this account",
                }),
                action: null,
              })),
              (M[18] = e))
            : (e = M[18]),
          e
        )
      }
      if (B || V || (!X && et)) {
        let e, t, n, i, s
        return (
          M[19] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(h.A, {
                id: "settings.chatGpt.personalization.memory.unavailable",
                defaultMessage: "Memory controls unavailable",
              })),
              (t = (0, a.jsx)(h.A, {
                id: "settings.chatGpt.personalization.memory.unavailable.description",
                defaultMessage: "Couldn\u2019t load your memory settings. Try again",
              })),
              (M[19] = e),
              (M[20] = t))
            : ((e = M[19]), (t = M[20])),
          M[21] !== et || M[22] !== B || M[23] !== V || M[24] !== en || M[25] !== K || M[26] !== Y
            ? ((n = () => {
                ;(B && K(), V && Y(), et && en())
              }),
              (M[21] = et),
              (M[22] = B),
              (M[23] = V),
              (M[24] = en),
              (M[25] = K),
              (M[26] = Y),
              (M[27] = n))
            : (n = M[27]),
          M[28] === Symbol.for("react.memo_cache_sentinel")
            ? ((i = (0, a.jsx)(h.A, {
                id: "settings.chatGpt.personalization.memory.unavailable.retry",
                defaultMessage: "Retry",
              })),
              (M[28] = i))
            : (i = M[28]),
          M[29] !== n
            ? ((s = (0, a.jsx)(Q.iu, {
                label: e,
                description: t,
                action: (0, a.jsx)(A.$, { color: "secondary", size: "toolbar", onClick: n, children: i }),
              })),
              (M[29] = n),
              (M[30] = s))
            : (s = M[30]),
          s
        )
      }
      if (null == q || (!X && null == ee)) {
        let e
        return (
          M[31] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(tl.u, { children: (0, a.jsx)(h.A, { ...Z.i.loading }) })), (M[31] = e))
            : (e = M[31]),
          e
        )
      }
      if (!X && !ee?.features?.includes("sunshine_available")) {
        let e
        return (
          M[32] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(a.Fragment, {})), (M[32] = e))
            : (e = M[32]),
          e
        )
      }
      let ed = !0 === q.sunshineEnabled && null != q.moonshineEnabled
      M[33] !== X || M[34] !== ed
        ? ((r = (0, eu.Jj)({ hasUnifiedMemorySetting: X, referenceHistoryAvailable: ed })),
          (M[33] = X),
          (M[34] = ed),
          (M[35] = r))
        : (r = M[35])
      let ep = r,
        eh = $ || es || !ea
      M[36] !== X || M[37] !== j || M[38] !== ei || M[39] !== q.m3mEnabled || M[40] !== q.sunshineEnabled
        ? ((c = X
            ? {
                feature: "m3m",
                enabled: q.m3mEnabled,
                label: j.formatMessage({
                  id: "settings.chatGpt.personalization.memory.enabled.ariaLabel",
                  defaultMessage: "Enable ChatGPT memory",
                }),
                description: (0, a.jsx)(tu, { useEuCopy: ei }),
              }
            : {
                feature: "sunshine",
                enabled: q.sunshineEnabled,
                label: j.formatMessage({
                  id: "settings.chatGpt.personalization.memory.saved.enabled.ariaLabel",
                  defaultMessage: "Reference saved memories",
                }),
                description: void 0,
              }),
          (M[36] = X),
          (M[37] = j),
          (M[38] = ei),
          (M[39] = q.m3mEnabled),
          (M[40] = q.sunshineEnabled),
          (M[41] = c))
        : (c = M[41])
      let em = c
      M[42] !== em.description || M[43] !== el
        ? ((m = el ? (0, a.jsx)(tm, {}) : em.description), (M[42] = em.description), (M[43] = el), (M[44] = m))
        : (m = M[44])
      let eg = !0 === em.enabled,
        e_ = eh || q.amphoraLocks?.[em.feature] === !0
      return (
        M[45] !== em.feature || M[46] !== ec || M[47] !== q.memoryInSearchEnabled || M[48] !== q.moonshineEnabled
          ? ((g = (e) => {
              let t = []
              ;("sunshine" === em.feature &&
                null != q.moonshineEnabled &&
                q.moonshineEnabled !== e &&
                t.push(["moonshine", e]),
                e || !0 !== q.memoryInSearchEnabled || t.push(["memory_in_search", !1]),
                ec(em.feature, e, t))
            }),
            (M[45] = em.feature),
            (M[46] = ec),
            (M[47] = q.memoryInSearchEnabled),
            (M[48] = q.moonshineEnabled),
            (M[49] = g))
          : (g = M[49]),
        M[50] !== em.label || M[51] !== eg || M[52] !== e_ || M[53] !== g
          ? ((y = (0, a.jsx)(R.l, { checked: eg, disabled: e_, onChange: g, ariaLabel: em.label })),
            (M[50] = em.label),
            (M[51] = eg),
            (M[52] = e_),
            (M[53] = g),
            (M[54] = y))
          : (y = M[54]),
        M[55] !== O || M[56] !== em.feature || M[57] !== ep.memory || M[58] !== m || M[59] !== y
          ? ((b = (0, a.jsx)(Q.GC, { entry: ep.memory, anchored: O, description: m, control: y }, em.feature)),
            (M[55] = O),
            (M[56] = em.feature),
            (M[57] = ep.memory),
            (M[58] = m),
            (M[59] = y),
            (M[60] = b))
          : (b = M[60]),
        M[61] !== O ||
        M[62] !== P ||
        M[63] !== eh ||
        M[64] !== j ||
        M[65] !== ep.chatHistory ||
        M[66] !== er ||
        M[67] !== q.amphoraLocks?.moonshine ||
        M[68] !== q.moonshineEnabled
          ? ((v =
              null != ep.chatHistory
                ? (0, a.jsx)(Q.GC, {
                    entry: ep.chatHistory,
                    anchored: O,
                    description: null != P && "free" !== P.plan_type ? void 0 : (0, a.jsx)(h.A, { ...eu.kk }),
                    control: (0, a.jsx)(R.l, {
                      checked: !0 === q.moonshineEnabled,
                      disabled: eh || q.amphoraLocks?.moonshine === !0,
                      onChange: (e) => {
                        er(e)
                      },
                      ariaLabel: j.formatMessage({
                        id: "settings.chatGpt.personalization.memory.history.enabled.ariaLabel",
                        defaultMessage: "Reference chat history",
                      }),
                    }),
                  })
                : null),
            (M[61] = O),
            (M[62] = P),
            (M[63] = eh),
            (M[64] = j),
            (M[65] = ep.chatHistory),
            (M[66] = er),
            (M[67] = q.amphoraLocks?.moonshine),
            (M[68] = q.moonshineEnabled),
            (M[69] = v))
          : (v = M[69]),
        M[70] !== b || M[71] !== v
          ? ((x = (0, a.jsxs)(a.Fragment, { children: [b, v] })), (M[70] = b), (M[71] = v), (M[72] = x))
          : (x = M[72]),
        x
      )
    }
    function td(e) {
      let { status: t } = e
      return "rejected" === t
    }
    function tu(e) {
      let t,
        n = (0, i.c)(2),
        { useEuCopy: s } = e
      if (s) {
        let e
        return (
          n[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(h.A, {
                id: "settings.chatGpt.personalization.memory.enabled.description.eu.learnMore",
                defaultMessage:
                  "Let ChatGPT personalize your experience based on your chats, files, and connected apps. Memory may include sensitive info you provide. <learn>Learn more</learn>",
                values: { learn: th },
              })),
              (n[0] = e))
            : (e = n[0]),
          e
        )
      }
      return (
        n[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(h.A, {
              id: "settings.chatGpt.personalization.memory.enabled.description.learnMore",
              defaultMessage:
                "Let ChatGPT personalize your experience based on your chats, files, and connected apps. <learn>Learn more</learn>",
              values: { learn: tp },
            })),
            (n[1] = t))
          : (t = n[1]),
        t
      )
    }
    function tp(e) {
      return (0, a.jsx)(
        eZ,
        {
          appearance: "accent",
          className: "inline-flex",
          initiator: "external_link",
          href: "https://help.openai.com/en/articles/8590148-memory-faq",
          children: e,
        },
        "learn",
      )
    }
    function th(e) {
      return (0, a.jsx)(
        eZ,
        {
          appearance: "accent",
          className: "inline-flex",
          initiator: "external_link",
          href: "https://help.openai.com/en/articles/8590148-memory-faq",
          children: e,
        },
        "learn",
      )
    }
    function tm() {
      let e,
        t = (0, i.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(h.A, {
              id: "settings.chatGpt.personalization.memory.workspaceDisabled",
              defaultMessage: "Memory is disabled for this workspace",
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    var tg = n("YMEO"),
      t_ = n("MWSJ")
    let tf = { $type: "protobuf_analytics_events.v1.ChatgptImagegenLikenessAction" }
    var ty = n("e1m7"),
      tb = n("H5Qk"),
      tv = n("taWv"),
      tx = n("KKId"),
      tE = n("NMgE"),
      tS = n("zHp1")
    let tA = (0, tb.YK)({
      addFace: { id: "settings.chatGpt.referencePhotos.addFaceAriaLabel", defaultMessage: "Add reference photo" },
      editFace: { id: "settings.chatGpt.referencePhotos.editFaceAriaLabel", defaultMessage: "Edit reference photo" },
      addBody: {
        id: "settings.chatGpt.referencePhotos.addBodyAriaLabel",
        defaultMessage: "Add full-body reference photo",
      },
      editBody: {
        id: "settings.chatGpt.referencePhotos.editBodyAriaLabel",
        defaultMessage: "Edit full-body reference photo",
      },
    })
    function tM() {
      let e,
        t,
        n,
        s,
        l,
        o = (0, i.c)(14),
        r = (0, d.Ul)(E.Sk),
        c = (0, d._U)(tE.o, null),
        u = (0, L.Zj)(eu.fH),
        p = (0, L.AS)()
      if (o[0] !== u || o[1] !== p) {
        let t = p.getLayer(eu.K1, { disableExposureLog: !0 }).get("vto_enabled", !1),
          n = p.getFeatureGate(eu.Mq, { disableExposureLog: !0 }).value
        ;((e = (0, eu.kn)(u, n, t)), (o[0] = u), (o[1] = p), (o[2] = e))
      } else e = o[2]
      let m = e
      if (null == r || !c || null == m.face) return null
      o[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, a.jsx)(X.X.Header, {
            title: (0, a.jsx)(h.A, {
              id: "chatgpt.settings.personalization.virtual_try_on.reference_photos.section.title",
              defaultMessage: "Reference photos",
            }),
          })),
          (o[3] = t))
        : (t = o[3])
      let g = `${r}:self`
      return (
        o[4] !== r || o[5] !== m.face || o[6] !== g
          ? ((n = (0, a.jsx)(tC, { accountId: r, anchored: !0, entry: m.face, kind: "self" }, g)),
            (o[4] = r),
            (o[5] = m.face),
            (o[6] = g),
            (o[7] = n))
          : (n = o[7]),
        o[8] !== r || o[9] !== m.body
          ? ((s =
              null != m.body &&
              (0, a.jsx)(tC, { accountId: r, anchored: !0, entry: m.body, kind: "full_body_likeness" }, `${r}:body`)),
            (o[8] = r),
            (o[9] = m.body),
            (o[10] = s))
          : (s = o[10]),
        o[11] !== n || o[12] !== s
          ? ((l = (0, a.jsxs)(X.X, {
              id: "chatgpt-reference-photos",
              children: [t, (0, a.jsx)(X.X.Content, { children: (0, a.jsxs)(ee.t, { children: [n, s] }) })],
            })),
            (o[11] = n),
            (o[12] = s),
            (o[13] = l))
          : (l = o[13]),
        l
      )
    }
    function tC(e) {
      let t,
        n,
        s,
        l,
        r,
        c,
        m,
        g,
        _,
        f,
        y,
        v,
        x,
        S,
        M,
        C,
        T,
        R,
        O,
        w,
        j,
        P,
        L,
        U = (0, i.c)(96),
        { accountId: k, anchored: D, entry: G, kind: F } = e,
        Y = (0, d.gh)(N.u),
        q = (0, p.A)(),
        B = (0, u.useRef)(null),
        [K, $] = (0, u.useState)(null),
        { data: W, isPending: Z, isError: X, refetch: J } = (0, d._U)(tE.T, k)
      U[0] !== F || U[1] !== W ? ((t = (0, tx.wK)(W, F)), (U[0] = F), (U[1] = W), (U[2] = t)) : (t = U[2])
      let ee = t,
        et = "full_body_likeness" === F,
        { addFace: en, editFace: ea, addBody: ei, editBody: es } = tA,
        el = et ? ei : en,
        eo = et ? es : ea
      ;(U[3] !== et || U[4] !== Y
        ? ((n = () => {
            et && (0, H.yy)(Y, ty.h0, { likenessType: "VIRTUAL_TRY_ON_LIKENESS_TYPE_BODY" })
          }),
          (s = [et, Y]),
          (U[3] = et),
          (U[4] = Y),
          (U[5] = n),
          (U[6] = s))
        : ((n = U[5]), (s = U[6])),
        (0, u.useEffect)(n, s),
        U[7] !== ee || U[8] !== Y
          ? ((l = (e) => {
              ;(0, H.yy)(Y, tf, {
                action: e,
                surface: "CHATGPT_IMAGEGEN_LIKENESS_SURFACE_TYPE_SETTINGS",
                hasExistingReferencePhoto: null != ee,
              })
            }),
            (U[7] = ee),
            (U[8] = Y),
            (U[9] = l))
          : (l = U[9]))
      let er = l
      U[10] !== Y
        ? ((r = (e) => {
            ;(0, H.yy)(Y, ty.LF, { action: e, likenessType: "VIRTUAL_TRY_ON_LIKENESS_TYPE_BODY" })
          }),
          (U[10] = Y),
          (U[11] = r))
        : (r = U[11])
      let ec = r
      U[12] !== et || U[13] !== Y
        ? ((c = (e) => {
            et &&
              (0, H.yy)(Y, ty.kj, {
                outcome: e,
                likenessType: "VIRTUAL_TRY_ON_LIKENESS_TYPE_BODY",
                failureCategory:
                  "VIRTUAL_TRY_ON_REMOVAL_OUTCOME_FAILURE" === e ? "VIRTUAL_TRY_ON_FAILURE_CATEGORY_UNKNOWN" : void 0,
              })
          }),
          (U[12] = et),
          (U[13] = Y),
          (U[14] = c))
        : (c = U[14])
      let ed = c
      ;(U[15] !== k || U[16] !== F || U[17] !== ee?.id || U[18] !== Y
        ? ((m = (e) => (0, tx.vK)(Y, { accountId: k, imageFile: e, kind: F, imageTagId: ee?.id })),
          (U[15] = k),
          (U[16] = F),
          (U[17] = ee?.id),
          (U[18] = Y),
          (U[19] = m))
        : (m = U[19]),
        U[20] === Symbol.for("react.memo_cache_sentinel") ? ((g = () => $(null)), (U[20] = g)) : (g = U[20]),
        U[21] !== k || U[22] !== q || U[23] !== et || U[24] !== Y
          ? ((_ = () => {
              Y.get(E.Sk) === k &&
                Y.get(I.Id).danger(
                  q.formatMessage({
                    id: "settings.chatGpt.referencePhotos.uploadError",
                    defaultMessage: "Couldn't upload your reference photo. Please try again",
                  }),
                  {
                    errorAnalytics: {
                      toastId: et
                        ? "settings-virtual-try-on-full-body-photo-upload"
                        : "settings-reference-photo-upload",
                    },
                  },
                )
            }),
            (U[21] = k),
            (U[22] = q),
            (U[23] = et),
            (U[24] = Y),
            (U[25] = _))
          : (_ = U[25]),
        U[26] !== m || U[27] !== _
          ? ((f = { mutationFn: m, onSuccess: g, onError: _ }), (U[26] = m), (U[27] = _), (U[28] = f))
          : (f = U[28]))
      let { mutate: eu, isPending: ep } = (0, o.n)(f)
      ;(U[29] !== k || U[30] !== et || U[31] !== F || U[32] !== ee || U[33] !== W || U[34] !== Y
        ? ((y = async () => {
            let e = null == ee ? void 0 : [ee]
            if ((et && (e = W?.filter((e) => e.kind === F)), null == e)) return
            let t = (0, tx.H3)(k)
            ;(await Promise.all(
              e.map((e) =>
                b.Request.safeDelete("/images/image-tags/{image_tag_id}", {
                  additionalHeaders: { "ChatGPT-Account-ID": k },
                  parameters: { path: { image_tag_id: e.id } },
                }),
              ),
            ),
              await Y.queryClient.cancelQueries(t),
              Y.queryClient.setQueryData(t.queryKey, (t) => t?.filter((t) => !e.some((e) => e.id === t.id))))
          }),
          (U[29] = k),
          (U[30] = et),
          (U[31] = F),
          (U[32] = ee),
          (U[33] = W),
          (U[34] = Y),
          (U[35] = y))
        : (y = U[35]),
        U[36] !== k || U[37] !== Y
          ? ((v = () => {
              Y.queryClient.invalidateQueries((0, tx.H3)(k))
            }),
            (U[36] = k),
            (U[37] = Y),
            (U[38] = v))
          : (v = U[38]),
        U[39] !== ed
          ? ((x = () => {
              ;(ed("VIRTUAL_TRY_ON_REMOVAL_OUTCOME_SUCCESS"), $(null))
            }),
            (U[39] = ed),
            (U[40] = x))
          : (x = U[40]),
        U[41] !== k || U[42] !== q || U[43] !== et || U[44] !== ed || U[45] !== Y
          ? ((S = () => {
              ;(ed("VIRTUAL_TRY_ON_REMOVAL_OUTCOME_FAILURE"),
                Y.get(E.Sk) === k &&
                  Y.get(I.Id).danger(
                    q.formatMessage({
                      id: "settings.chatGpt.referencePhotos.removeError",
                      defaultMessage: "Couldn't remove your reference photo. Please try again",
                    }),
                    {
                      errorAnalytics: {
                        toastId: et
                          ? "settings-virtual-try-on-full-body-photo-delete"
                          : "settings-reference-photo-delete",
                      },
                    },
                  ))
            }),
            (U[41] = k),
            (U[42] = q),
            (U[43] = et),
            (U[44] = ed),
            (U[45] = Y),
            (U[46] = S))
          : (S = U[46]),
        U[47] !== y || U[48] !== v || U[49] !== x || U[50] !== S
          ? ((M = { mutationFn: y, onSettled: v, onSuccess: x, onError: S }),
            (U[47] = y),
            (U[48] = v),
            (U[49] = x),
            (U[50] = S),
            (U[51] = M))
          : (M = U[51]))
      let { mutate: eh, isPending: em } = (0, o.n)(M),
        eg = ep || em
      U[52] !== et || U[53] !== ec || U[54] !== er || U[55] !== ee
        ? ((C = () => {
            ;(et
              ? ec(
                  null == ee
                    ? "VIRTUAL_TRY_ON_LIKENESS_SETTINGS_ACTION_ADD"
                    : "VIRTUAL_TRY_ON_LIKENESS_SETTINGS_ACTION_UPDATE",
                )
              : er(
                  null == ee
                    ? "CHATGPT_IMAGEGEN_LIKENESS_ACTION_TYPE_SETTINGS_ADD_REFERENCE_PHOTO_CLICKED"
                    : "CHATGPT_IMAGEGEN_LIKENESS_ACTION_TYPE_SETTINGS_CHANGE_REFERENCE_PHOTO_CLICKED",
                ),
              B.current?.click())
          }),
          (U[52] = et),
          (U[53] = ec),
          (U[54] = er),
          (U[55] = ee),
          (U[56] = C))
        : (C = U[56])
      let e_ = C
      U[57] !== G.title ? ((T = (0, a.jsx)(Q.Ct, { title: G.title })), (U[57] = G.title), (U[58] = T)) : (T = U[58])
      let ef = T
      U[59] !== et
        ? ((R = et
            ? (0, a.jsx)(h.A, {
                id: "chatgpt.settings.personalization.virtual_try_on.full_body_photo.modal.description",
                defaultMessage:
                  "Choose a clear, full-body photo of yourself. ChatGPT will use it when you virtually try on clothing and accessories",
              })
            : (0, a.jsx)(h.A, {
                id: "settings.chatGpt.referencePhotos.face.guidance",
                defaultMessage:
                  "Choose a clear, front-facing photo of yourself. We'll use it to create images of you when you ask for them",
              })),
          (U[59] = et),
          (U[60] = R))
        : (R = U[60])
      let ey = R
      return (
        U[61] !== el ||
        U[62] !== eg ||
        U[63] !== e_ ||
        U[64] !== eo ||
        U[65] !== q ||
        U[66] !== et ||
        U[67] !== X ||
        U[68] !== Z ||
        U[69] !== F ||
        U[70] !== er ||
        U[71] !== ee ||
        U[72] !== eu
          ? ((O = (e) =>
              (0, a.jsxs)(a.Fragment, {
                children: [
                  null != ee && (0, a.jsx)(tT, { photo: ee, thumbnail: !0 }),
                  (0, a.jsx)(A.$, {
                    "aria-label": q.formatMessage(null == ee ? el : eo),
                    "aria-describedby": e["aria-describedby"],
                    color: "secondary",
                    size: "toolbar",
                    disabled: X,
                    loading: Z || eg,
                    onClick: () => (null == ee ? e_() : $("edit")),
                    children:
                      null == ee
                        ? (0, a.jsx)(h.A, { id: "settings.chatGpt.referencePhotos.add", defaultMessage: "Add" })
                        : (0, a.jsx)(h.A, { id: "settings.chatGpt.referencePhotos.edit", defaultMessage: "Edit" }),
                  }),
                  (0, a.jsx)("input", {
                    ref: B,
                    type: "file",
                    className: "hidden",
                    name: `reference-photo-${F}`,
                    accept: "image/png,image/jpeg,image/webp,image/heic,image/heif,image/avif,.heic,.heif,.avif",
                    disabled: eg,
                    onChange: (e) => {
                      let t = e.currentTarget.files?.[0]
                      ;((e.currentTarget.value = ""),
                        null != t &&
                          (et ||
                            er(
                              null == ee
                                ? "CHATGPT_IMAGEGEN_LIKENESS_ACTION_TYPE_SETTINGS_REFERENCE_PHOTO_ADD_SELECTED"
                                : "CHATGPT_IMAGEGEN_LIKENESS_ACTION_TYPE_SETTINGS_REFERENCE_PHOTO_UPDATE_SELECTED",
                            ),
                          eu(t)))
                    },
                  }),
                ],
              })),
            (U[61] = el),
            (U[62] = eg),
            (U[63] = e_),
            (U[64] = eo),
            (U[65] = q),
            (U[66] = et),
            (U[67] = X),
            (U[68] = Z),
            (U[69] = F),
            (U[70] = er),
            (U[71] = ee),
            (U[72] = eu),
            (U[73] = O))
          : (O = U[73]),
        U[74] !== D || U[75] !== G || U[76] !== O
          ? ((w = (0, a.jsx)(Q.GC, { entry: G, anchored: D, control: O })),
            (U[74] = D),
            (U[75] = G),
            (U[76] = O),
            (U[77] = w))
          : (w = U[77]),
        U[78] !== X || U[79] !== J
          ? ((j =
              X &&
              (0, a.jsxs)("div", {
                className: "flex items-center gap-2 px-4 py-3 text-sm text-secondary",
                role: "alert",
                children: [
                  (0, a.jsx)(h.A, {
                    id: "settings.chatGpt.referencePhotos.loadError",
                    defaultMessage: "Couldn't load your reference photos",
                  }),
                  (0, a.jsx)(A.$, {
                    color: "ghost",
                    size: "compact",
                    onClick: () => void J(),
                    children: (0, a.jsx)(h.A, {
                      id: "settings.chatGpt.referencePhotos.retry",
                      defaultMessage: "Retry",
                    }),
                  }),
                ],
              })),
            (U[78] = X),
            (U[79] = J),
            (U[80] = j))
          : (j = U[80]),
        U[81] !== eg ||
        U[82] !== e_ ||
        U[83] !== K ||
        U[84] !== ey ||
        U[85] !== et ||
        U[86] !== ef ||
        U[87] !== ec ||
        U[88] !== ed ||
        U[89] !== ee ||
        U[90] !== eh
          ? ((P =
              null != K &&
              (0, a.jsx)(z.lG, {
                open: !0,
                size: "compact",
                variant: "chatgpt",
                showDialogClose: !eg,
                shouldIgnoreClickOutside: eg,
                onOpenChange: (e) => {
                  e || eg || ("remove" === K && ed("VIRTUAL_TRY_ON_REMOVAL_OUTCOME_CANCELLED"), $(null))
                },
                children: (0, a.jsxs)(V.R4, {
                  className: "gap-4",
                  as: "form",
                  size: "viewport",
                  onSubmit: (e) => {
                    ;(e.preventDefault(), eg || ("remove" === K ? eh() : e_()))
                  },
                  children: [
                    (0, a.jsx)(V.c7, {
                      title: (0, a.jsxs)(z.L3, {
                        children: [
                          "remove" === K &&
                            (0, a.jsx)(h.A, {
                              id: "settings.chatGpt.referencePhotos.removeTitle",
                              defaultMessage: "Remove reference photo?",
                            }),
                          "edit" === K && et && ef,
                          "edit" === K &&
                            !et &&
                            (0, a.jsx)(h.A, {
                              id: "settings.chatGpt.referencePhotos.face.title",
                              defaultMessage: "Your reference photo",
                            }),
                        ],
                      }),
                      subtitle:
                        "remove" === K
                          ? (0, a.jsx)(h.A, {
                              id: "settings.chatGpt.referencePhotos.removeDescription",
                              defaultMessage:
                                "ChatGPT won't use this photo to create images of you unless you add a new one",
                            })
                          : ey,
                    }),
                    "edit" === K &&
                      null != ee &&
                      (0, a.jsx)("div", {
                        className: "flex justify-center py-6",
                        children: (0, a.jsx)(tT, { photo: ee }),
                      }),
                    (0, a.jsxs)(V.Es, {
                      className: "flex-wrap",
                      children: [
                        (0, a.jsx)(A.$, {
                          color: "remove" === K ? "secondary" : "danger",
                          size: "dialogAction",
                          radius: "full",
                          disabled: eg,
                          onClick: () => {
                            "remove" === K
                              ? (ed("VIRTUAL_TRY_ON_REMOVAL_OUTCOME_CANCELLED"), $("edit"))
                              : (et && ec("VIRTUAL_TRY_ON_LIKENESS_SETTINGS_ACTION_REMOVE"), $("remove"))
                          },
                          children:
                            "remove" === K
                              ? (0, a.jsx)(h.A, {
                                  id: "settings.chatGpt.referencePhotos.cancel",
                                  defaultMessage: "Cancel",
                                })
                              : (0, a.jsx)(h.A, {
                                  id: "settings.chatGpt.referencePhotos.remove",
                                  defaultMessage: "Remove photo",
                                }),
                        }),
                        (0, a.jsx)(A.$, {
                          type: "submit",
                          color: "remove" === K ? "danger" : "primary",
                          size: "dialogAction",
                          radius: "full",
                          disabled: eg,
                          loading: eg,
                          children:
                            "remove" === K
                              ? (0, a.jsx)(h.A, {
                                  id: "settings.chatGpt.referencePhotos.remove",
                                  defaultMessage: "Remove photo",
                                })
                              : (0, a.jsx)(h.A, {
                                  id: "settings.chatGpt.referencePhotos.change",
                                  defaultMessage: "Change photo",
                                }),
                        }),
                      ],
                    }),
                  ],
                }),
              })),
            (U[81] = eg),
            (U[82] = e_),
            (U[83] = K),
            (U[84] = ey),
            (U[85] = et),
            (U[86] = ef),
            (U[87] = ec),
            (U[88] = ed),
            (U[89] = ee),
            (U[90] = eh),
            (U[91] = P))
          : (P = U[91]),
        U[92] !== w || U[93] !== j || U[94] !== P
          ? ((L = (0, a.jsxs)(a.Fragment, { children: [w, j, P] })), (U[92] = w), (U[93] = j), (U[94] = P), (U[95] = L))
          : (L = U[95]),
        L
      )
    }
    function tT(e) {
      let t,
        n,
        s,
        l,
        o,
        r = (0, i.c)(20),
        { photo: c, thumbnail: d } = e,
        u = void 0 !== d && d,
        m = (0, p.A)(),
        g = c.image_asset_pointer.asset_pointer
      r[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, tv.Qt)()), (r[0] = t)) : (t = r[0])
      let { src: _, isLoading: f, isError: y, refetch: b } = (0, tS.vM)(g, t),
        v = u
          ? "flex size-8 items-center justify-center overflow-hidden rounded-md bg-surface-secondary"
          : "flex min-h-48 items-center justify-center"
      return (
        r[1] !== f ? ((n = f && (0, a.jsx)(eA.y, { className: "size-4" })), (r[1] = f), (r[2] = n)) : (n = r[2]),
        r[3] !== m || r[4] !== f || r[5] !== c.kind || r[6] !== _ || r[7] !== u
          ? ((s =
              !f &&
              null != _ &&
              (0, a.jsx)("img", {
                src: _,
                alt: m.formatMessage({
                  id: "settings.chatGpt.referencePhotos.preview",
                  defaultMessage: "Your reference photo",
                }),
                className: (0, ey.A)({
                  "size-full object-cover": u,
                  "size-48 rounded-full object-cover sm:size-56": !u && "self" === c.kind,
                  "max-h-64 max-w-full rounded-md object-contain": !u && "self" !== c.kind,
                }),
              })),
            (r[3] = m),
            (r[4] = f),
            (r[5] = c.kind),
            (r[6] = _),
            (r[7] = u),
            (r[8] = s))
          : (s = r[8]),
        r[9] !== y || r[10] !== f || r[11] !== b || r[12] !== _ || r[13] !== u
          ? ((l =
              !f &&
              null == _ &&
              y &&
              !u &&
              (0, a.jsx)(A.$, {
                color: "secondary",
                onClick: b,
                children: (0, a.jsx)(h.A, {
                  id: "settings.chatGpt.referencePhotos.retryPreview",
                  defaultMessage: "Retry preview",
                }),
              })),
            (r[9] = y),
            (r[10] = f),
            (r[11] = b),
            (r[12] = _),
            (r[13] = u),
            (r[14] = l))
          : (l = r[14]),
        r[15] !== v || r[16] !== n || r[17] !== s || r[18] !== l
          ? ((o = (0, a.jsxs)("div", { className: v, children: [n, s, l] })),
            (r[15] = v),
            (r[16] = n),
            (r[17] = s),
            (r[18] = l),
            (r[19] = o))
          : (o = r[19]),
        o
      )
    }
    var tI = n("EJ7R"),
      tR = n("CywN")
    let tO = (0, T._)(async () => (await n.e(389728).then(() => n("D7SR"))).DotCustomInstructions),
      tN = (0, T._)(s.$D),
      tw = g.Ikc({ source: g.euz("conversation-context-memory-actions"), contextualHints: g.YOg(g.YjP()).optional() })
    function tj() {
      let e,
        t,
        n,
        s,
        l,
        o,
        r,
        c,
        g,
        f,
        b,
        v,
        x = (0, i.c)(86),
        S = (0, d.gh)(N.u),
        A = (0, p.A)(),
        M = (0, u.useRef)(0),
        C = null != (0, u.useContext)(eW.x),
        T = (0, d.Ul)(E.Sk),
        I = (0, d.Ul)(y._P),
        R = (0, d.Ul)(_.f4),
        O = (0, L.Zj)(eu.zy),
        {
          browserCodexAvailable: U,
          cloudInstructionsEnabled: k,
          codexInstructionsAllowed: D,
          dot: G,
          localInstructionsOnly: z,
          nativeInstructionsAllowed: V,
          unifiedInstructions: F,
        } = (0, d._U)(em.FO, T),
        { selectedHostId: Y, connectedRemoteConnections: q, setSelectedHostId: B } = (0, j.D8)(),
        H = (0, m.zy)(),
        K = (0, m.Zp)()
      x[0] !== H.hash
        ? ((e = (0, m.Rr)(H.hash.slice(1))),
          (t = e.pathname?.startsWith("settings/")),
          (x[0] = H.hash),
          (x[1] = e),
          (x[2] = t))
        : ((e = x[1]), (t = x[2]))
      let $ = !0 === t
      x[3] !== e.search || x[4] !== $ || x[5] !== H.search
        ? ((n = new URLSearchParams($ ? e.search : H.search).get("instructions")),
          (x[3] = e.search),
          (x[4] = $),
          (x[5] = H.search),
          (x[6] = n))
        : (n = x[6])
      let W = n,
        Q = "chatgpt" === W || "nickname" === W || "#chatgpt-custom-instructions" === H.hash,
        J = (0, d.Ul)(eO.g_),
        [et, en] = (0, u.useState)(null)
      x[7] !== e || x[8] !== C || x[9] !== $ || x[10] !== H || x[11] !== K || x[12] !== S || x[13] !== J
        ? ((s = (t) => {
            let n = new URLSearchParams($ ? e.search : H.search)
            null == t ? n.delete("instructions") : n.set("instructions", t)
            let a = () => {
              K(
                $
                  ? { ...H, hash: `#${(0, m.AO)({ ...e, search: n.toString() })}` }
                  : { ...H, search: n.toString(), hash: "" },
                { replace: null == t, state: H.state },
              )
            }
            null == t && C ? (0, eO.qm)(S, a) : null != t && J.size > 0 ? en(() => a) : a()
          }),
          (x[7] = e),
          (x[8] = C),
          (x[9] = $),
          (x[10] = H),
          (x[11] = K),
          (x[12] = S),
          (x[13] = J),
          (x[14] = s))
        : (s = x[14])
      let ea = s,
        ei = null
      {
        let e, t
        ;(x[15] !== q ? ((e = q ?? []), (x[15] = q), (x[16] = e)) : (e = x[16]),
          x[17] !== Y || x[18] !== B || x[19] !== e
            ? ((t = (0, a.jsx)(el, {
                headerActions: (0, a.jsx)(P.r, { connectedRemoteConnections: e, selectedHostId: Y, onSelectHost: B }),
              })),
              (x[17] = Y),
              (x[18] = B),
              (x[19] = e),
              (x[20] = t))
            : (t = x[20]),
          (ei = t))
      }
      let es = k ? "cloud-custom-instructions" : "custom-instructions"
      x[22] !== es ||
      x[23] !== D ||
      x[24] !== G ||
      x[25] !== A ||
      x[26] !== z ||
      x[27] !== V ||
      x[28] !== ea ||
      x[29] !== F
        ? ((l =
            D || V || null != G
              ? (0, a.jsxs)(a.Fragment, {
                  children: [
                    D
                      ? (0, a.jsx)(eq, { kind: z ? "local-custom-instructions" : es, onClick: () => ea("codex") })
                      : null,
                    V && F ? (0, a.jsx)(eq, { kind: "agents-md", onClick: () => ea("agents-md") }) : null,
                    null != G &&
                      (0, a.jsx)(eB, {
                        entry: em.Bx,
                        anchored: !0,
                        label: G.name,
                        description: (0, a.jsx)(h.A, { ...Z.i.dotDescription, values: { dot: "dot" } }),
                        ariaLabel: A.formatMessage(
                          {
                            id: "settings.personalization.instructions.openDot",
                            defaultMessage: "Edit {dot} custom instructions",
                          },
                          { dot: "dot" },
                        ),
                        onClick: () => ea("dot"),
                      }),
                  ],
                })
              : null),
          (x[22] = es),
          (x[23] = D),
          (x[24] = G),
          (x[25] = A),
          (x[26] = z),
          (x[27] = V),
          (x[28] = ea),
          (x[29] = F),
          (x[30] = l))
        : (l = x[30])
      let eo = l
      if ("dot" === W && null != G) {
        let e, t, n
        return (
          x[31] !== G.accountId || x[32] !== G.dotId || x[33] !== G.userId
            ? ((e = JSON.stringify([G.accountId, G.userId, G.dotId])),
              (x[31] = G.accountId),
              (x[32] = G.dotId),
              (x[33] = G.userId),
              (x[34] = e))
            : (e = x[34]),
          x[35] !== ea ? ((t = () => ea(null)), (x[35] = ea), (x[36] = t)) : (t = x[36]),
          x[37] !== G.accountId || x[38] !== G.dotId || x[39] !== G.userId || x[40] !== e || x[41] !== t
            ? ((n = (0, a.jsx)(
                tO,
                { settings: !0, accountId: G.accountId, userId: G.userId, dotId: G.dotId, onClose: t },
                e,
              )),
              (x[37] = G.accountId),
              (x[38] = G.dotId),
              (x[39] = G.userId),
              (x[40] = e),
              (x[41] = t),
              (x[42] = n))
            : (n = x[42]),
          n
        )
      }
      if ("codex" === W && D) {
        let e, t
        if (z) {
          let e, t
          return (
            x[43] !== ea ? ((e = () => ea(null)), (x[43] = ea), (x[44] = e)) : (e = x[44]),
            x[45] !== Y || x[46] !== e
              ? ((t = (0, a.jsx)(eV, { hostId: Y, unifiedInstructions: !1, onClose: e }, Y)),
                (x[45] = Y),
                (x[46] = e),
                (x[47] = t))
              : (t = x[47]),
            t
          )
        }
        return (
          x[48] !== ea ? ((e = () => ea(null)), (x[48] = ea), (x[49] = e)) : (e = x[49]),
          x[50] !== k || x[51] !== e
            ? ((t = (0, a.jsx)(eD, { cloudInstructionsEnabled: k, onClose: e })), (x[50] = k), (x[51] = e), (x[52] = t))
            : (t = x[52]),
          t
        )
      }
      if ("agents-md" === W && V && F) {
        let e, t
        return (
          x[53] !== ea ? ((e = () => ea(null)), (x[53] = ea), (x[54] = e)) : (e = x[54]),
          x[55] !== Y || x[56] !== e || x[57] !== F
            ? ((t = (0, a.jsx)(eV, { hostId: Y, unifiedInstructions: F, onClose: e }, Y)),
              (x[55] = Y),
              (x[56] = e),
              (x[57] = F),
              (x[58] = t))
            : (t = x[58]),
          t
        )
      }
      let er = (0, eu.se)(R, O)
      ;(x[59] !== W || x[60] !== ea ? ((o = null), (x[59] = W), (x[60] = ea), (x[61] = o)) : (o = x[61]),
        x[62] !== o ? ((r = (0, a.jsx)(a.Fragment, { children: o })), (x[62] = o), (x[63] = r)) : (r = x[63]))
      let ec = r
      if (!er || null == T) {
        let e
        return (
          x[64] !== T || x[65] !== eo || x[66] !== ei || x[67] !== ec || x[68] !== I
            ? ((e =
                null == ei && null == eo
                  ? (0, a.jsx)(eQ.M, { section: "personalization", showTitle: !0 })
                  : (0, a.jsxs)(w.P, {
                      scrollPositionRef: M,
                      title: (0, a.jsx)(ed.s, { slug: "personalization" }),
                      children: [
                        ei,
                        ec,
                        null == eo
                          ? null
                          : (0, a.jsxs)(X.X, {
                              children: [
                                (0, a.jsx)(X.X.Header, { size: "base", title: (0, a.jsx)(tL, {}) }),
                                (0, a.jsx)(X.X.Content, { children: (0, a.jsx)(ee.t, { children: eo }) }),
                              ],
                            }),
                        (0, a.jsx)(tP, {}),
                        null != T && I ? (0, a.jsx)(ee.t, { children: (0, a.jsx)(ts, { accountId: T }, T) }) : null,
                      ],
                    })),
              (x[64] = T),
              (x[65] = eo),
              (x[66] = ei),
              (x[67] = ec),
              (x[68] = I),
              (x[69] = e))
            : (e = x[69]),
          e
        )
      }
      let ep = `${T}:${Q ? W : "overview"}`
      x[70] === Symbol.for("react.memo_cache_sentinel") ? ((c = (0, a.jsx)(tP, {})), (x[70] = c)) : (c = x[70])
      let eh = "nickname" === W
      return (
        x[71] !== T ||
        x[72] !== eo ||
        x[73] !== ei ||
        x[74] !== ec ||
        x[75] !== Q ||
        x[76] !== ea ||
        x[77] !== ep ||
        x[78] !== eh
          ? ((g = (0, a.jsx)(
              tU,
              {
                accountId: T,
                writingStyleContent: c,
                overviewScrollPosition: M,
                codexMemory: ei,
                additionalInstructions: eo,
                communicationCalibration: ec,
                editingInstructions: Q,
                focusNickname: eh,
                onInstructionsChange: ea,
              },
              ep,
            )),
            (x[71] = T),
            (x[72] = eo),
            (x[73] = ei),
            (x[74] = ec),
            (x[75] = Q),
            (x[76] = ea),
            (x[77] = ep),
            (x[78] = eh),
            (x[79] = g))
          : (g = x[79]),
        x[80] === Symbol.for("react.memo_cache_sentinel") ? ((f = () => en(null)), (x[80] = f)) : (f = x[80]),
        x[81] !== et
          ? ((b = (0, a.jsx)(eX.W, { pendingNavigation: et, onClearPendingNavigation: f })), (x[81] = et), (x[82] = b))
          : (b = x[82]),
        x[83] !== b || x[84] !== g
          ? ((v = (0, a.jsxs)(a.Fragment, { children: [g, b] })), (x[83] = b), (x[84] = g), (x[85] = v))
          : (v = x[85]),
        v
      )
    }
    function tP() {
      let e,
        t = (0, i.c)(3),
        { selectedHostId: n } = (0, j.D8)(),
        s = (0, d._U)(tR.d, n)
      return (
        t[0] !== n || t[1] !== s
          ? ((e = s ? (0, a.jsx)(u.Suspense, { fallback: null, children: (0, a.jsx)(tN, { hostId: n }) }) : null),
            (t[0] = n),
            (t[1] = s),
            (t[2] = e))
          : (e = t[2]),
        e
      )
    }
    function tL() {
      let e,
        t = (0, i.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(h.A, { ...eu.dB })), (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function tU(e) {
      let t,
        n,
        s,
        r,
        T,
        j,
        P,
        U,
        k,
        D,
        G,
        z,
        V,
        F,
        Y,
        q,
        B,
        H,
        K,
        $,
        W,
        et,
        en,
        ea,
        ei,
        es,
        el,
        eo,
        er,
        ec,
        eh,
        em,
        eg,
        e_,
        ef,
        ey,
        eb,
        ev,
        ex,
        eE,
        eS,
        eA,
        eM,
        eC,
        eT,
        eI,
        eR,
        eN,
        ew,
        ej,
        eP,
        eL,
        eU,
        ek,
        eD,
        eG,
        ez,
        eV,
        eF,
        eY,
        eq,
        eH,
        eK,
        e$,
        eW,
        eZ,
        eX,
        e0,
        e5,
        e3,
        e4,
        e9,
        tt,
        tl,
        to,
        tr = (0, i.c)(282),
        {
          accountId: td,
          overviewScrollPosition: tu,
          writingStyleContent: tp,
          codexMemory: th,
          additionalInstructions: tm,
          communicationCalibration: tf,
          editingInstructions: ty,
          focusNickname: tb,
          onInstructionsChange: tv,
        } = e,
        tx = (0, d.gh)(N.u),
        tE = (0, p.A)(),
        tS = (0, l.jE)(),
        tA = (0, m.Zp)(),
        tC = (0, u.useContext)(m.hf)?.router,
        tT = (0, m.zy)()
      tr[0] !== tT.state ? ((t = tw.safeParse(tT.state)), (tr[0] = tT.state), (tr[1] = t)) : (t = tr[1])
      let tR = t.data
      tr[2] === Symbol.for("react.memo_cache_sentinel") ? ((n = (0, tg.C)()), (tr[2] = n)) : (n = tr[2])
      let tO = (0, L.Zj)(n)
      tr[3] !== tO ? ((s = (0, eJ.I)() ? v._Z : tO), (tr[3] = tO), (tr[4] = s)) : (s = tr[4])
      let tN = (0, d.Ul)(s),
        tj = (0, L.Zj)(eu.Z),
        tP = (0, L.Ou)("868657095")
      if (tr[5] !== tP) {
        let e = tP.get("custom_instructions_length", 1500)
        ;((r = Number.isInteger(e) ? Math.min(5e3, Math.max(1500, e)) : 1500), (tr[5] = tP), (tr[6] = r))
      } else r = tr[6]
      let tU = r,
        tY = (0, d.Ul)(_.chatGptAuthenticatedUserId$)
      tr[7] !== td || tr[8] !== tY
        ? ((T = (0, x.Pm)({ accountId: td, userId: tY })), (tr[7] = td), (tr[8] = tY), (tr[9] = T))
        : (T = tr[9])
      let tq = T,
        { data: tB } = (0, d.Ul)(E.s6),
        tH = (0, d.Ul)(y._P),
        { data: tK } = (0, S.YL)(),
        t$ = tK?.structure === "workspace"
      tr[10] !== td
        ? ((j = { accountId: td, permission: "chatgpt.workspace.feature.hive-knowledge-retrieval.access" }),
          (tr[10] = td),
          (tr[11] = j))
        : (j = tr[11])
      let tW = t$ && tK.id === td
      tr[12] !== tW ? ((P = { enabled: tW }), (tr[12] = tW), (tr[13] = P)) : (P = tr[13])
      let tZ = (0, d._U)(e6, j, P),
        tQ = t$ && "restricted" === tZ,
        tX = tB?.m3mEnabled != null,
        tJ = tO && tX && tB?.m3mOptedOut !== !0,
        t0 = !tX
      tr[14] !== t0 ? ((U = { enabled: t0 }), (tr[14] = t0), (tr[15] = U)) : (U = tr[15])
      let { data: t1, isError: t2 } = (0, d._U)(f.t, td, U)
      tr[16] !== tX || tr[17] !== t2 || tr[18] !== t1?.features || tr[19] !== tB
        ? ((k = null != tB && !tX && !t2 && t1?.features?.includes("sunshine_available") === !0),
          (tr[16] = tX),
          (tr[17] = t2),
          (tr[18] = t1?.features),
          (tr[19] = tB),
          (tr[20] = k))
        : (k = tr[20])
      let t5 = k
      tr[21] !== tN || tr[22] !== t5 || tr[23] !== tX || tr[24] !== tJ
        ? ((D = (0, eu.$p)({
            canManageMemories: tN,
            hasUnifiedMemorySetting: tX,
            hasLegacyMemorySetting: t5,
            usesMemorySummary: tJ,
          })),
          (tr[21] = tN),
          (tr[22] = t5),
          (tr[23] = tX),
          (tr[24] = tJ),
          (tr[25] = D))
        : (D = tr[25])
      let t3 = D,
        t6 = null == tB || tX || null == t1 || t2 || t5,
        { data: t7, isLoading: t4, isError: t8, refetch: t9 } = (0, d.Ul)(x.gM),
        { data: ne } = (0, d._U)(t_.VA, tE.locale),
        { data: nt } = (0, d._U)(t_.XA, tE.locale),
        [nn, na] = (0, u.useState)(null),
        [ni, ns] = (0, u.useState)(null)
      tr[26] !== t5 || tr[27] !== tX || tr[28] !== tT.hash || tr[29] !== tT.search || tr[30] !== tO || tr[31] !== tJ
        ? ((F = new URLSearchParams(tT.search)),
          (z = new URLSearchParams((G = (0, m.Rr)(tT.hash.slice(1))).search)),
          (V = tO && ("summary" === F.get("about_you") || "summary" === z.get("about_you"))),
          (Y = (tX || t5) && ("memories" === F.get("modal") || "memories" === z.get("modal") || (V && !tJ))),
          (tr[26] = t5),
          (tr[27] = tX),
          (tr[28] = tT.hash),
          (tr[29] = tT.search),
          (tr[30] = tO),
          (tr[31] = tJ),
          (tr[32] = G),
          (tr[33] = z),
          (tr[34] = V),
          (tr[35] = F),
          (tr[36] = Y))
        : ((G = tr[32]), (z = tr[33]), (V = tr[34]), (F = tr[35]), (Y = tr[36]))
      let nl = Y,
        no = !nl && V && tJ
      tr[37] !== tC || tr[38] !== G || tr[39] !== z || tr[40] !== tT || tr[41] !== tA || tr[42] !== tR || tr[43] !== F
        ? ((q = async (e) => {
            ;(F.delete("modal"), F.delete("about_you"), null != e && F.set("memories" === e ? "modal" : "about_you", e))
            let t = tT.hash
            ;("memories" === z.get("modal") || "summary" === z.get("about_you")) &&
              (z.delete("modal"), z.delete("about_you"), (t = `#${(0, m.AO)({ ...G, search: z.toString() })}`))
            let n = {
                ...tT,
                search: 0 === F.size ? "" : `?${F}`,
                hash: t,
                state: null == tR ? tT.state : c()(tT.state, ["source", "contextualHints"]),
              },
              a = { replace: !0, state: n.state }
            if (null != tC) {
              if (
                (await tC.navigate(n, a),
                "idle" !== tC.state.navigation.state ||
                  (0, m.AO)(tC.state.location) !== `${(tC.basename ?? "/").replace(/\/$/, "")}${(0, m.AO)(n)}`)
              )
                return null
            } else await tA(n, a)
            return n
          }),
          (tr[37] = tC),
          (tr[38] = G),
          (tr[39] = z),
          (tr[40] = tT),
          (tr[41] = tA),
          (tr[42] = tR),
          (tr[43] = F),
          (tr[44] = q))
        : (q = tr[44])
      let nr = q,
        [nc, nd] = (0, u.useState)(!1)
      ;(tr[45] === Symbol.for("react.memo_cache_sentinel") ? ((B = []), (tr[45] = B)) : (B = tr[45]),
        (0, u.useEffect)(tF, B),
        tr[46] !== nn || tr[47] !== t7
          ? ((H = null == t7 ? void 0 : { ...t7, ...nn }), (tr[46] = nn), (tr[47] = t7), (tr[48] = H))
          : (H = tr[48]))
      let nu = H
      if (tr[49] !== nn || tr[50] !== t7)
        ((K = null != nn && Object.entries(nn).some(([e, t]) => !tn()(t, t7?.[e]))),
          (tr[49] = nn),
          (tr[50] = t7),
          (tr[51] = K))
      else K = tr[51]
      let np = K
      ;((0, eO.iv)("personalization.chatgpt-instructions", np),
        tr[52] !== nu || tr[53] !== tU
          ? (($ = ta.find((e) => (nu?.[e]?.length ?? 0) > ("traits_model_message" === e ? tU : 1500))),
            (tr[52] = nu),
            (tr[53] = tU),
            (tr[54] = $))
          : ($ = tr[54]))
      let nh = $
      tr[55] !== td
        ? ((W = (e) =>
            b.Request.safePatch("/user_system_messages", {
              additionalHeaders: null == td ? void 0 : { "ChatGPT-Account-ID": td },
              requestBody: e,
            })),
          (tr[55] = td),
          (tr[56] = W))
        : (W = tr[56])
      let nm = `chatgpt-personalization:${td}`
      ;(tr[57] !== nm ? ((et = { id: nm }), (tr[57] = nm), (tr[58] = et)) : (et = tr[58]),
        tr[59] !== ty || tr[60] !== tE || tr[61] !== tS || tr[62] !== tx || tr[63] !== tq
          ? ((en = (e) => {
              ;(tS.setQueryData(tq, e),
                na(null),
                tx
                  .get(I.Id)
                  .success(
                    ty
                      ? tE.formatMessage({
                          id: "settings.chatGpt.personalization.instructionsSaved",
                          defaultMessage: "ChatGPT custom instructions updated",
                        })
                      : tE.formatMessage({
                          id: "settings.chatGpt.personalization.saved",
                          defaultMessage: "Personalization updated",
                        }),
                  ))
            }),
            (tr[59] = ty),
            (tr[60] = tE),
            (tr[61] = tS),
            (tr[62] = tx),
            (tr[63] = tq),
            (tr[64] = en))
          : (en = tr[64]),
        tr[65] !== tE || tr[66] !== tx
          ? ((ea = (e) => {
              let t = (function (e) {
                let t = g.Ikc({ response: ti }).safeParse(e)
                if (t.success) return t.data.response.field
                try {
                  let t = ti.safeParse(JSON.parse(e.message))
                  return t.success ? t.data.field : null
                } catch {
                  return null
                }
              })(e)
              null != t
                ? ns(t)
                : tx
                    .get(I.Id)
                    .danger(
                      tE.formatMessage({
                        id: "settings.chatGpt.personalization.saveError",
                        defaultMessage: "Could not update personalization",
                      }),
                      { errorAnalytics: { toastId: "user_context_modal" } },
                    )
            }),
            (tr[65] = tE),
            (tr[66] = tx),
            (tr[67] = ea))
          : (ea = tr[67]),
        tr[68] !== W || tr[69] !== et || tr[70] !== en || tr[71] !== ea
          ? ((ei = { mutationFn: W, scope: et, onSuccess: en, onError: ea }),
            (tr[68] = W),
            (tr[69] = et),
            (tr[70] = en),
            (tr[71] = ea),
            (tr[72] = ei))
          : (ei = tr[72]))
      let ng = (0, o.n)(ei)
      tr[73] !== nu || tr[74] !== nn
        ? ((es = function (e) {
            null != nu && (ns(null), na({ ...nn, ...e }))
          }),
          (tr[73] = nu),
          (tr[74] = nn),
          (tr[75] = es))
        : (es = tr[75])
      let n_ = es
      tr[76] !== td || tr[77] !== tE || tr[78] !== tx || tr[79] !== nc
        ? ((el = async function (e, t) {
            if (!nc) {
              nd(!0)
              try {
                await (0, e2.H)(tx, td, e, t)
              } catch {
                tx.get(I.Id).danger(
                  tE.formatMessage({
                    id: "settings.chatGpt.updateError",
                    defaultMessage: "Could not update this setting",
                  }),
                  { errorAnalytics: { toastId: "settings.chatGpt.updateError" } },
                )
              }
              nd(!1)
            }
          }),
          (tr[76] = td),
          (tr[77] = tE),
          (tr[78] = tx),
          (tr[79] = nc),
          (tr[80] = el))
        : (el = tr[80])
      let nf = el,
        ny = `chatgpt-personalization:${td}`
      ;(tr[81] !== ny ? ((eo = { id: ny }), (tr[81] = ny), (tr[82] = eo)) : (eo = tr[82]),
        tr[83] !== td
          ? ((er = (e) =>
              b.Request.safePatch("/user_system_messages", {
                additionalHeaders: null == td ? void 0 : { "ChatGPT-Account-ID": td },
                requestBody: e,
              })),
            (tr[83] = td),
            (tr[84] = er))
          : (er = tr[84]),
        tr[85] !== tS || tr[86] !== tq
          ? ((ec = async (e) => {
              await tS.cancelQueries({ queryKey: tq })
              let t = tS.getQueryData(tq)
              return (tS.setQueryData(tq, { ...t, ...e }), t)
            }),
            (eh = (e) => {
              tS.setQueryData(tq, e)
            }),
            (tr[85] = tS),
            (tr[86] = tq),
            (tr[87] = ec),
            (tr[88] = eh))
          : ((ec = tr[87]), (eh = tr[88])),
        tr[89] !== tE || tr[90] !== tS || tr[91] !== tx || tr[92] !== tq
          ? ((em = (e, t, n) => {
              ;(tS.setQueryData(tq, n),
                tx
                  .get(I.Id)
                  .danger(
                    tE.formatMessage({
                      id: "settings.chatGpt.personalization.preference.error",
                      defaultMessage: "Couldn\u2019t update this preference. Please try again",
                    }),
                    { errorAnalytics: { toastId: "settings.chatGpt.personalization.preference.error" } },
                  ))
            }),
            (tr[89] = tE),
            (tr[90] = tS),
            (tr[91] = tx),
            (tr[92] = tq),
            (tr[93] = em))
          : (em = tr[93]),
        tr[94] !== eo || tr[95] !== er || tr[96] !== ec || tr[97] !== eh || tr[98] !== em
          ? ((eg = { scope: eo, mutationFn: er, onMutate: ec, onSuccess: eh, onError: em }),
            (tr[94] = eo),
            (tr[95] = er),
            (tr[96] = ec),
            (tr[97] = eh),
            (tr[98] = em),
            (tr[99] = eg))
          : (eg = tr[99]))
      let nb = (0, o.n)(eg),
        nv = ng.isPending || nb.isPending
      tr[100] !== nv ||
      tr[101] !== nn ||
      tr[102] !== ty ||
      tr[103] !== nh ||
      tr[104] !== np ||
      tr[105] !== tv ||
      tr[106] !== ng
        ? ((e_ = () => {
            !nv &&
              np &&
              null != nn &&
              null == nh &&
              (ns(null),
              ng.mutate(nn, {
                onSuccess: () => {
                  ty && tv(null)
                },
              }))
          }),
          (tr[100] = nv),
          (tr[101] = nn),
          (tr[102] = ty),
          (tr[103] = nh),
          (tr[104] = np),
          (tr[105] = tv),
          (tr[106] = ng),
          (tr[107] = e_))
        : (e_ = tr[107])
      let nx = e_
      tr[108] !== ne || tr[109] !== t7?.personality_type_selection
        ? ((ef = ne?.find((e) => {
            let { key: t } = e
            return t === t7?.personality_type_selection
          })),
          (tr[108] = ne),
          (tr[109] = t7?.personality_type_selection),
          (tr[110] = ef))
        : (ef = tr[110])
      let nE = ef
      tr[111] !== td || tr[112] !== tH
        ? ((ey = tH
            ? (0, a.jsx)(
                X.X,
                {
                  children: (0, a.jsx)(
                    X.X.Content,
                    { children: (0, a.jsx)(ee.t, { children: (0, a.jsx)(ts, { accountId: td }, td) }) },
                    "content",
                  ),
                },
                "additional-settings",
              )
            : null),
          (tr[111] = td),
          (tr[112] = tH),
          (tr[113] = ey))
        : (ey = tr[113])
      let nS = ey
      if (t4) {
        let e
        return (
          tr[114] !== tm || tr[115] !== th || tr[116] !== tf || tr[117] !== nS || tr[118] !== tp
            ? ((e =
                null == th && null == tp && null == nS
                  ? (0, a.jsx)(eQ.M, { section: "personalization", showTitle: !0 })
                  : (0, a.jsxs)(w.P, {
                      title: (0, a.jsx)(ed.s, { slug: "personalization" }),
                      children: [
                        th,
                        tf,
                        null == tm ? null : (0, a.jsx)(ee.t, { children: tm }),
                        tp,
                        (0, a.jsx)(J.j, { children: (0, a.jsx)(h.A, { ...Z.i.loading }) }),
                        nS,
                      ],
                    })),
              (tr[114] = tm),
              (tr[115] = th),
              (tr[116] = tf),
              (tr[117] = nS),
              (tr[118] = tp),
              (tr[119] = e))
            : (e = tr[119]),
          e
        )
      }
      if (t8) {
        let e, t, n, i, s, l
        return (
          tr[120] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(ed.s, { slug: "personalization" })), (tr[120] = e))
            : (e = tr[120]),
          tr[121] !== tm
            ? ((t = null == tm ? null : (0, a.jsx)(ee.t, { children: tm })), (tr[121] = tm), (tr[122] = t))
            : (t = tr[122]),
          tr[123] !== t9 ? ((n = () => void t9()), (tr[123] = t9), (tr[124] = n)) : (n = tr[124]),
          tr[125] === Symbol.for("react.memo_cache_sentinel")
            ? ((i = (0, a.jsx)(h.A, {
                id: "settings.chatGpt.personalization.load.retry",
                defaultMessage: "Couldn\u2019t load personalization. Retry",
              })),
              (tr[125] = i))
            : (i = tr[125]),
          tr[126] !== n
            ? ((s = (0, a.jsx)(A.$, { onClick: n, children: i })), (tr[126] = n), (tr[127] = s))
            : (s = tr[127]),
          tr[128] !== th || tr[129] !== tf || tr[130] !== nS || tr[131] !== t || tr[132] !== s || tr[133] !== tp
            ? ((l = (0, a.jsxs)(w.P, { title: e, children: [th, tf, t, tp, s, nS] })),
              (tr[128] = th),
              (tr[129] = tf),
              (tr[130] = nS),
              (tr[131] = t),
              (tr[132] = s),
              (tr[133] = tp),
              (tr[134] = l))
            : (l = tr[134]),
          l
        )
      }
      if (ty) {
        let e, t, n
        return (
          tr[135] !== nb ? ((e = () => nb.mutate({ enabled: !0 })), (tr[135] = nb), (tr[136] = e)) : (e = tr[136]),
          tr[137] !== tv
            ? ((t = () => {
                ;(na(null), ns(null), tv(null))
              }),
              (tr[137] = tv),
              (tr[138] = t))
            : (t = tr[138]),
          tr[139] !== nv ||
          tr[140] !== nu ||
          tr[141] !== nh ||
          tr[142] !== tb ||
          tr[143] !== np ||
          tr[144] !== tU ||
          tr[145] !== ni ||
          tr[146] !== nx ||
          tr[147] !== e ||
          tr[148] !== t ||
          tr[149] !== n_
            ? ((n = (0, a.jsx)(te, {
                focusNickname: tb,
                current: nu,
                busy: nv,
                hasChanges: np,
                moderationField: ni,
                exceededField: nh,
                instructionsLimit: tU,
                updateDraft: n_,
                save: nx,
                onEnable: e,
                onClose: t,
              })),
              (tr[139] = nv),
              (tr[140] = nu),
              (tr[141] = nh),
              (tr[142] = tb),
              (tr[143] = np),
              (tr[144] = tU),
              (tr[145] = ni),
              (tr[146] = nx),
              (tr[147] = e),
              (tr[148] = t),
              (tr[149] = n_),
              (tr[150] = n))
            : (n = tr[150]),
          n
        )
      }
      tr[151] !== nv || tr[152] !== nu || tr[153] !== nb || tr[154] !== nt || tr[155] !== t7?.personality_traits
        ? ((eb = (e) =>
            nt?.filter(e).map((e) => {
              let t = t7?.personality_traits?.[e.key] ?? "default"
              return (0, a.jsx)(
                Q.GC,
                {
                  entry: (0, t_.j$)(e),
                  control: (0, a.jsx)(M.Ab, {
                    align: "end",
                    triggerButton: (0, a.jsx)(ed.vg, {
                      "aria-label": e.label,
                      disabled: null == nu || nv,
                      children:
                        e.levels?.find((e) => {
                          let { key: n } = e
                          return n === t
                        })?.option_label ?? t,
                    }),
                    children: e.levels?.map((n) =>
                      (0, a.jsx)(
                        M.ms.Item,
                        {
                          RightIcon: t === n.key ? C.ALZ : void 0,
                          onSelect: () => {
                            nb.mutate({
                              enabled: !0,
                              personality_traits: {
                                ...t7?.personality_traits,
                                [e.key]: "less" === n.key || "more" === n.key ? n.key : "default",
                              },
                            })
                          },
                          children: (0, a.jsxs)("span", {
                            className: "flex flex-col items-start gap-0.5",
                            children: [
                              (0, a.jsx)("span", { children: n.option_label }),
                              (0, a.jsx)("span", { className: "text-xs text-secondary", children: n.description }),
                            ],
                          }),
                        },
                        n.key,
                      ),
                    ),
                  }),
                },
                e.key,
              )
            })),
          (tr[151] = nv),
          (tr[152] = nu),
          (tr[153] = nb),
          (tr[154] = nt),
          (tr[155] = t7?.personality_traits),
          (tr[156] = eb))
        : (eb = tr[156])
      let nA = eb
      ;(tr[157] === Symbol.for("react.memo_cache_sentinel")
        ? ((ev = (0, a.jsx)(h.A, {
            id: "settings.overview.personalization",
            defaultMessage: "Choose what the assistant remembers and how it responds",
          })),
          (ex = (0, a.jsx)(ed.s, { slug: "personalization" })),
          (tr[157] = ev),
          (tr[158] = ex))
        : ((ev = tr[157]), (ex = tr[158])),
        tr[159] !== nx
          ? ((eE = (e) => {
              ;(0, O.I)(e) &&
                !e.nativeEvent.isComposing &&
                e.target instanceof HTMLTextAreaElement &&
                "personal-agents-editor" !== e.target.id &&
                (e.preventDefault(), nx())
            }),
            (tr[159] = nx),
            (tr[160] = eE))
          : (eE = tr[160]),
        tr[161] !== nv || tr[162] !== nh || tr[163] !== np || tr[164] !== nx || tr[165] !== ng.isPending
          ? ((eS = null),
            (tr[161] = nv),
            (tr[162] = nh),
            (tr[163] = np),
            (tr[164] = nx),
            (tr[165] = ng.isPending),
            (tr[166] = eS))
          : (eS = tr[166]),
        tr[167] !== td || tr[168] !== tE || tr[169] !== t3 || tr[170] !== nr || tr[171] !== tv || tr[172] !== t6
          ? ((eA = t6
              ? (0, a.jsxs)(X.X, {
                  id: "chatgpt-memory",
                  children: [
                    (0, a.jsx)(X.X.Header, {
                      size: "base",
                      title: (0, a.jsx)(h.A, {
                        id: "settings.chatGpt.personalization.memory.desktop",
                        defaultMessage: "ChatGPT memory",
                      }),
                      subtitle: (0, a.jsxs)(a.Fragment, {
                        children: [
                          (0, a.jsx)(h.A, {
                            id: "settings.chatGpt.personalization.memory.description",
                            defaultMessage: "Configure how ChatGPT manages memory. <learn>Learn more</learn>",
                            values: { learn: tV },
                          }),
                          null,
                        ],
                      }),
                    }),
                    (0, a.jsx)(X.X.Content, {
                      children: (0, a.jsxs)(ee.t, {
                        children: [
                          (0, a.jsx)(tc, { accountId: td, anchored: !0 }),
                          null != t3.memorySummary
                            ? (0, a.jsx)(Q.GC, {
                                entry: t3.memorySummary,
                                description: (0, a.jsx)(h.A, {
                                  ...t3.memorySummary.description,
                                  values: {
                                    customInstructions: (e) =>
                                      (0, a.jsx)("span", {
                                        className: "inline-flex",
                                        children: (0, a.jsx)(
                                          A.$,
                                          {
                                            color: "ghostAccent",
                                            size: "inline",
                                            onClick: () => tv("chatgpt"),
                                            children: e,
                                          },
                                          "customInstructions",
                                        ),
                                      }),
                                    memories: (e) =>
                                      (0, a.jsx)("span", {
                                        className: "inline-flex",
                                        children: (0, a.jsx)(
                                          A.$,
                                          {
                                            color: "ghostAccent",
                                            size: "inline",
                                            onClick: () => void nr("memories"),
                                            children: e,
                                          },
                                          "memories",
                                        ),
                                      }),
                                  },
                                }),
                                control: (0, a.jsx)(A.$, {
                                  color: "secondary",
                                  size: "toolbar",
                                  onClick: () => void nr("summary"),
                                  children: (0, a.jsx)(h.A, {
                                    id: "settings.chatGpt.personalization.memory.manage",
                                    defaultMessage: "Manage",
                                  }),
                                }),
                              })
                            : null,
                          null != t3.manageSavedMemories
                            ? (0, a.jsx)(Q.GC, {
                                entry: t3.manageSavedMemories,
                                control: (0, a.jsx)(A.$, {
                                  "aria-label": tE.formatMessage({
                                    id: "settings.chatGpt.personalization.memory.saved.manageButton",
                                    defaultMessage: "Manage saved memories",
                                  }),
                                  color: "secondary",
                                  size: "toolbar",
                                  onClick: () => void nr("memories"),
                                  children: (0, a.jsx)(h.A, {
                                    id: "settings.chatGpt.personalization.memory.manage",
                                    defaultMessage: "Manage",
                                  }),
                                }),
                              })
                            : null,
                          null,
                          (0, a.jsx)(Q.iu, {
                            label: null,
                            description: (0, a.jsx)(h.A, {
                              id: "settings.chatGpt.personalization.memory.search.explanation",
                              defaultMessage:
                                "ChatGPT may use Memory to personalize queries to search providers, such as Bing. <learn>Learn more</learn>",
                              values: { learn: tz },
                            }),
                            action: null,
                          }),
                        ],
                      }),
                    }),
                  ],
                })
              : null),
            (tr[167] = td),
            (tr[168] = tE),
            (tr[169] = t3),
            (tr[170] = nr),
            (tr[171] = tv),
            (tr[172] = t6),
            (tr[173] = eA))
          : (eA = tr[173]),
        tr[174] === Symbol.for("react.memo_cache_sentinel")
          ? ((eM = (0, a.jsx)(tM, {})), (tr[174] = eM))
          : (eM = tr[174]),
        tr[175] !== tE ? ((eC = tE.formatMessage(eu.x$.title)), (tr[175] = tE), (tr[176] = eC)) : (eC = tr[176]))
      let nM = null == ne || null == nu || nv
      ;(tr[177] !== tE || tr[178] !== nE?.label
        ? ((eT =
            nE?.label ??
            tE.formatMessage({ id: "settings.chatGpt.personalization.defaultStyle", defaultMessage: "Default" })),
          (tr[177] = tE),
          (tr[178] = nE?.label),
          (tr[179] = eT))
        : (eT = tr[179]),
        tr[180] !== eC || tr[181] !== nM || tr[182] !== eT
          ? ((eI = (0, a.jsx)(ed.vg, { "aria-label": eC, disabled: nM, children: eT })),
            (tr[180] = eC),
            (tr[181] = nM),
            (tr[182] = eT),
            (tr[183] = eI))
          : (eI = tr[183]),
        tr[184] !== nb || tr[185] !== ne || tr[186] !== t7?.personality_type_selection
          ? ((eR = ne?.map((e) =>
              (0, a.jsx)(
                M.ms.Item,
                {
                  RightIcon: t7?.personality_type_selection === e.key ? C.ALZ : void 0,
                  onSelect: () => {
                    nb.mutate({ enabled: !0, personality_type_selection: e.key })
                  },
                  children: (0, a.jsxs)("span", {
                    className: "flex flex-col items-start gap-0.5",
                    children: [
                      (0, a.jsx)("span", { children: e.label }),
                      (0, a.jsx)("span", { className: "text-xs text-secondary", children: e.description }),
                    ],
                  }),
                },
                e.key,
              ),
            )),
            (tr[184] = nb),
            (tr[185] = ne),
            (tr[186] = t7?.personality_type_selection),
            (tr[187] = eR))
          : (eR = tr[187]),
        tr[188] !== eI || tr[189] !== eR
          ? ((eN = (0, a.jsx)(Q.GC, {
              entry: eu.x$,
              control: (0, a.jsx)(M.Ab, { align: "end", triggerButton: eI, children: eR }),
            })),
            (tr[188] = eI),
            (tr[189] = eR),
            (tr[190] = eN))
          : (eN = tr[190]),
        tr[191] !== nA ? ((ew = nA(tG)), (tr[191] = nA), (tr[192] = ew)) : (ew = tr[192]),
        tr[193] !== tj
          ? ((ej = tj && (0, a.jsx)(ep, { anchored: !0 })), (tr[193] = tj), (tr[194] = ej))
          : (ej = tr[194]),
        tr[195] !== nA ? ((eP = nA(tD)), (tr[195] = nA), (tr[196] = eP)) : (eP = tr[196]),
        tr[197] !== eN || tr[198] !== ew || tr[199] !== ej || tr[200] !== eP
          ? ((eL = (0, a.jsx)(X.X, {
              children: (0, a.jsx)(X.X.Content, { children: (0, a.jsxs)(ee.t, { children: [eN, ew, ej, eP] }) }),
            })),
            (tr[197] = eN),
            (tr[198] = ew),
            (tr[199] = ej),
            (tr[200] = eP),
            (tr[201] = eL))
          : (eL = tr[201]),
        tr[202] === Symbol.for("react.memo_cache_sentinel")
          ? ((eU = (0, a.jsx)(X.X.Header, { size: "base", title: (0, a.jsx)(tL, {}) })), (tr[202] = eU))
          : (eU = tr[202]),
        tr[203] === Symbol.for("react.memo_cache_sentinel")
          ? ((ek = (0, a.jsx)(e8, {})), (tr[203] = ek))
          : (ek = tr[203]),
        tr[204] !== tE
          ? ((eD = tE.formatMessage({
              id: "settings.personalization.instructions.openChatgpt",
              defaultMessage: "Edit ChatGPT custom instructions",
            })),
            (tr[204] = tE),
            (tr[205] = eD))
          : (eD = tr[205]),
        tr[206] !== tv ? ((eG = () => tv("chatgpt")), (tr[206] = tv), (tr[207] = eG)) : (eG = tr[207]),
        tr[208] !== eD || tr[209] !== eG
          ? ((ez = (0, a.jsx)(eB, { entry: eu.D, anchored: !0, description: ek, ariaLabel: eD, onClick: eG })),
            (tr[208] = eD),
            (tr[209] = eG),
            (tr[210] = ez))
          : (ez = tr[210]),
        tr[211] !== tm || tr[212] !== ez
          ? ((eV = (0, a.jsxs)(X.X, {
              children: [eU, (0, a.jsx)(X.X.Content, { children: (0, a.jsxs)(ee.t, { children: [ez, tm] }) })],
            })),
            (tr[211] = tm),
            (tr[212] = ez),
            (tr[213] = eV))
          : (eV = tr[213]),
        tr[214] === Symbol.for("react.memo_cache_sentinel")
          ? ((eF = (0, a.jsx)(X.X.Header, {
              size: "base",
              title: (0, a.jsx)(h.A, {
                id: "settings.chatGpt.personalization.additionalSettings",
                defaultMessage: "Additional ChatGPT settings",
              }),
            })),
            (tr[214] = eF))
          : (eF = tr[214]))
      let nC = tB?.instantAnswersEnabled === !0,
        nT = null == tB || nc
      ;(tr[215] !== nf
        ? ((eY = (e) => {
            nf("instant_answers_enabled", e)
          }),
          (tr[215] = nf),
          (tr[216] = eY))
        : (eY = tr[216]),
        tr[217] !== tE
          ? ((eq = tE.formatMessage({
              id: "settings.chatGpt.personalization.fastAnswers.ariaLabel",
              defaultMessage: "Enable fast answers",
            })),
            (tr[217] = tE),
            (tr[218] = eq))
          : (eq = tr[218]),
        tr[219] !== nC || tr[220] !== nT || tr[221] !== eY || tr[222] !== eq
          ? ((eH = (0, a.jsx)(Q.GC, {
              entry: eu.Y4,
              control: (0, a.jsx)(R.l, { checked: nC, disabled: nT, onChange: eY, ariaLabel: eq }),
            })),
            (tr[219] = nC),
            (tr[220] = nT),
            (tr[221] = eY),
            (tr[222] = eq),
            (tr[223] = eH))
          : (eH = tr[223]),
        tr[224] !== nf || tr[225] !== nc || tr[226] !== tB
          ? ((eK = (0, a.jsx)(Q.GC, {
              entry: eu.fx,
              control: (e) =>
                (0, a.jsx)(R.l, {
                  ...e,
                  checked: tB?.taskSuggestionsEnabled === !0,
                  disabled: null == tB || nc,
                  onChange: (e) => {
                    nf("task_suggestions_enabled", e)
                  },
                }),
            })),
            (tr[224] = nf),
            (tr[225] = nc),
            (tr[226] = tB),
            (tr[227] = eK))
          : (eK = tr[227]),
        tr[228] === Symbol.for("react.memo_cache_sentinel")
          ? ((e$ = (0, a.jsx)(h.A, { ...eu.wp.description, values: { learn: tk } })), (tr[228] = e$))
          : (e$ = tr[228]))
      let nI = !tQ && tB?.hiveReferencedInInternalKnowledge === !0,
        nR = null == tB || nc || tK?.id !== td || tQ || (t$ && "unavailable" === tZ)
      ;(tr[229] !== nf
        ? ((eW = (e) => {
            nf("hive_referenced_in_internal_knowledge", e)
          }),
          (tr[229] = nf),
          (tr[230] = eW))
        : (eW = tr[230]),
        tr[231] !== tE
          ? ((eZ = tE.formatMessage({
              id: "settings.chatGpt.personalization.recordMode.reference.ariaLabel",
              defaultMessage: "Reference record history",
            })),
            (tr[231] = tE),
            (tr[232] = eZ))
          : (eZ = tr[232]),
        tr[233] !== nI || tr[234] !== nR || tr[235] !== eW || tr[236] !== eZ
          ? ((eX = (0, a.jsx)(Q.GC, {
              entry: eu.wp,
              description: e$,
              control: (0, a.jsx)(R.l, { checked: nI, disabled: nR, onChange: eW, ariaLabel: eZ }),
            })),
            (tr[233] = nI),
            (tr[234] = nR),
            (tr[235] = eW),
            (tr[236] = eZ),
            (tr[237] = eX))
          : (eX = tr[237]),
        tr[238] !== td
          ? ((e0 = (0, a.jsx)(ts, { accountId: td }, td)), (tr[238] = td), (tr[239] = e0))
          : (e0 = tr[239]))
      let nO = nv || nc
      return (
        tr[240] !== nb || tr[241] !== n_
          ? ((e5 = (e) => {
              nb.mutate(e)
            }),
            (tr[240] = nb),
            (tr[241] = n_),
            (tr[242] = e5))
          : (e5 = tr[242]),
        tr[243] !== nf
          ? ((e3 = (e, t) => {
              nf(e, t)
            }),
            (tr[243] = nf),
            (tr[244] = e3))
          : (e3 = tr[244]),
        tr[245] !== td || tr[246] !== nu || tr[247] !== nO || tr[248] !== e5 || tr[249] !== e3
          ? ((e4 = (0, a.jsx)(e7, {
              accountId: td,
              anchored: !0,
              context: nu,
              disabled: nO,
              onChange: e5,
              onAccountSettingChange: e3,
            })),
            (tr[245] = td),
            (tr[246] = nu),
            (tr[247] = nO),
            (tr[248] = e5),
            (tr[249] = e3),
            (tr[250] = e4))
          : (e4 = tr[250]),
        tr[251] !== eH || tr[252] !== eK || tr[253] !== eX || tr[254] !== e0 || tr[255] !== e4
          ? ((e9 = (0, a.jsxs)(
              X.X,
              {
                children: [
                  eF,
                  (0, a.jsx)(
                    X.X.Content,
                    { children: (0, a.jsxs)(ee.t, { children: [eH, eK, eX, e0, e4] }) },
                    "content",
                  ),
                ],
              },
              "additional-settings",
            )),
            (tr[251] = eH),
            (tr[252] = eK),
            (tr[253] = eX),
            (tr[254] = e0),
            (tr[255] = e4),
            (tr[256] = e9))
          : (e9 = tr[256]),
        tr[257] !== td || tr[258] !== tN || tr[259] !== nl || tr[260] !== nr || tr[261] !== tO
          ? ((tt =
              tN &&
              nl &&
              (0, a.jsx)(tI.SavedMemoriesDialog, {
                accountId: td,
                onClose: () => nr(null),
                onOptBackIn: tO ? () => void nr("summary") : null,
              })),
            (tr[257] = td),
            (tr[258] = tN),
            (tr[259] = nl),
            (tr[260] = nr),
            (tr[261] = tO),
            (tr[262] = tt))
          : (tt = tr[262]),
        tr[263] !== td || tr[264] !== tN || tr[265] !== no || tr[266] !== nr || tr[267] !== tR
          ? ((tl =
              tN && no
                ? (0, a.jsx)(e1.MemorySummaryDialog, {
                    accountId: td,
                    contextualHint:
                      tR?.contextualHints != null ? { hints: tR.contextualHints, source: "dream_citation" } : void 0,
                    source: tR?.source,
                    onClose: () => void nr(null),
                  })
                : null),
            (tr[263] = td),
            (tr[264] = tN),
            (tr[265] = no),
            (tr[266] = nr),
            (tr[267] = tR),
            (tr[268] = tl))
          : (tl = tr[268]),
        tr[269] !== th ||
        tr[270] !== tf ||
        tr[271] !== tu ||
        tr[272] !== eE ||
        tr[273] !== eS ||
        tr[274] !== eA ||
        tr[275] !== eL ||
        tr[276] !== eV ||
        tr[277] !== e9 ||
        tr[278] !== tt ||
        tr[279] !== tl ||
        tr[280] !== tp
          ? ((to = (0, a.jsxs)(w.P, {
              scrollPositionRef: tu,
              overview: ev,
              title: ex,
              onKeyDown: eE,
              footer: eS,
              children: [eA, th, tf, tp, eM, eL, eV, e9, tt, tl],
            })),
            (tr[269] = th),
            (tr[270] = tf),
            (tr[271] = tu),
            (tr[272] = eE),
            (tr[273] = eS),
            (tr[274] = eA),
            (tr[275] = eL),
            (tr[276] = eV),
            (tr[277] = e9),
            (tr[278] = tt),
            (tr[279] = tl),
            (tr[280] = tp),
            (tr[281] = to))
          : (to = tr[281]),
        to
      )
    }
    function tk(e) {
      return (0, a.jsx)(
        eZ,
        {
          appearance: "accent",
          className: "inline-flex",
          initiator: "external_link",
          href: "https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions-faq",
          children: e,
        },
        "learn",
      )
    }
    function tD(e) {
      let { key: t } = e
      return "scannable" === t
    }
    function tG(e) {
      let { key: t } = e
      return "scannable" !== t
    }
    function tz(e) {
      return (0, a.jsx)(
        eZ,
        {
          appearance: "accent",
          className: "inline-flex",
          initiator: "external_link",
          href: "https://help.openai.com/en/articles/9237897-chatgpt-search",
          children: e,
        },
        "learn",
      )
    }
    function tV(e) {
      return (0, a.jsx)(
        eZ,
        {
          appearance: "accent",
          className: "inline-flex",
          initiator: "external_link",
          href: "https://help.openai.com/en/articles/8590148-memory-faq",
          children: e,
        },
        "learn",
      )
    }
    function tF() {
      b.Request.safePost("/personality_settings_impression").catch(tY)
    }
    function tY(e) {
      e0.v.warning("chatgpt_personality_settings_impression_failed", { safe: {}, sensitive: { error: e } })
    }
  },
  YMEO(e, t, n) {
    n.d(
      t,
      {},
      {
        C: function () {
          return "3466753652"
        },
      },
    )
  },
  MWSJ(e, t, n) {
    var a = n("fo2r"),
      i = n("Kwur"),
      s = n("OWtl"),
      l = n("rvFo"),
      o = n("PLHV"),
      r = n("r8sD")
    let c = (0, a.vU)(s.u, (e) => ({
        staleTime: l.D.SIX_HOURS,
        queryKey: ["chatgpt-personality-types", e],
        queryFn: ({ signal: t }) =>
          i.Request.safeGet("/personality_types", { signal: t, additionalHeaders: { [o.xU]: e } }),
      })),
      d = (0, a.vU)(s.u, (e) => ({
        staleTime: l.D.SIX_HOURS,
        queryKey: ["chatgpt-personality-traits", e],
        queryFn: async ({ signal: t }) =>
          (
            await i.Request.safeGet("/personality_trait_types", { signal: t, additionalHeaders: { [o.xU]: e } })
          ).trait_types.filter(({ deprecated: e }) => !e),
      }))
    n.d(
      t,
      {},
      {
        NU: function (e) {
          return { ...r.x$, options: e?.map(({ label: e }) => ({ localizedText: e })) }
        },
        VA: c,
        XA: d,
        j$: function (e) {
          return {
            section: "personalization",
            id: `personalization-trait-${encodeURIComponent(e.key)}`,
            title: { localizedText: e.label },
            description: r.sx.get(e.key),
            options: e.levels?.map(({ option_label: e }) => ({ localizedText: e })),
          }
        },
      },
    )
  },
  r8sD(e, t, n) {
    var a = n("H5Qk"),
      i = n("DDOY")
    let s = (0, a.YK)({
        bodyPhoto: {
          id: "chatgpt.settings.personalization.virtual_try_on.full_body_photo.row.label",
          defaultMessage: "Full-body reference photo",
        },
        bodyPhotoDescription: {
          id: "chatgpt.settings.personalization.virtual_try_on.full_body_photo.row.description",
          defaultMessage: "Used to show how clothing and accessories look on you",
        },
        facePhoto: { id: "settings.chatGpt.referencePhotos.face", defaultMessage: "Reference photo" },
        facePhotoDescription: {
          id: "settings.chatGpt.referencePhotos.face.description",
          defaultMessage: "This is the photo that ChatGPT refers to when you create an image of yourself",
        },
        customInstructionsHeading: {
          id: "settings.personalization.instructions.title",
          defaultMessage: "Custom instructions",
        },
        chatGptInstructions: { id: "settings.personalization.instructions.chatgpt", defaultMessage: "ChatGPT" },
        moreAboutYou: { id: "settings.chatGpt.personalization.moreAboutYou.label", defaultMessage: "More about you" },
        occupation: { id: "settings.chatGpt.personalization.occupation", defaultMessage: "Occupation" },
        nickname: { id: "settings.chatGpt.personalization.nickname", defaultMessage: "Nickname" },
        instructionsDisabled: {
          id: "settings.chatGpt.personalization.instructions.disabled",
          defaultMessage: "Custom instructions are off",
        },
        instructionsDisabledDescription: {
          id: "settings.chatGpt.personalization.instructions.disabled.description",
          defaultMessage: "Enable your saved instructions and personal details to use them in chats",
        },
        enableInstructions: {
          id: "settings.chatGpt.personalization.instructions.enable",
          defaultMessage: "Enable custom instructions",
        },
        instructionsText: {
          id: "settings.chatGpt.personalization.customInstructions",
          defaultMessage: "ChatGPT instructions",
        },
        writingStyle: { id: "writingStyle.settings.label", defaultMessage: "Reference my writing style" },
        writingStyleDescription: {
          id: "writingStyle.settings.description",
          defaultMessage: "Let ChatGPT use your chats, Library files, and connected apps to write in your style",
        },
        manageSavedMemories: {
          id: "settings.chatGpt.personalization.memory.saved.manage",
          defaultMessage: "Saved memories",
        },
        memorySummary: { id: "settings.chatGpt.personalization.memory.summary", defaultMessage: "Memory summary" },
        chatHistory: {
          id: "settings.chatGpt.personalization.memory.history.enabled",
          defaultMessage: "Reference chat history",
        },
        savedMemory: {
          id: "settings.chatGpt.personalization.memory.saved.enabled",
          defaultMessage: "Reference saved memories",
        },
        unifiedMemory: { id: "settings.chatGpt.personalization.memory.enabled", defaultMessage: "Enable memory" },
        visualAnswersHelp: {
          id: "settings.personalization.visualAnswers.help",
          defaultMessage: "Choose between standard replies and replies with more visual or interactive content",
        },
        visualAnswers: { id: "settings.chatGpt.personalization.visualAnswers.label", defaultMessage: "Visual answers" },
        imageGeneration: {
          id: "settings.chatGpt.personalization.imageGeneration.label",
          defaultMessage: "Image generation",
        },
        baseStyleHelp: {
          id: "settings.personalization.baseStyle.help",
          defaultMessage: "Choose the overall tone of replies",
        },
        baseStyle: { id: "settings.chatGpt.personalization.baseStyle", defaultMessage: "Base style and tone" },
        recordHistory: {
          id: "settings.chatGpt.personalization.recordMode.reference",
          defaultMessage: "Reference record history",
        },
        suggestedPrompts: {
          id: "settings.chatGpt.personalization.personalizedSuggestions",
          defaultMessage: "Personalized suggestions",
        },
        suggestedPromptsDescription: {
          id: "settings.chatGpt.personalization.suggestedPrompts.description",
          defaultMessage:
            "Let ChatGPT personalize suggestions across devices using chats, Pages, files, and connected apps you can access",
        },
        webSearch: { id: "settings.chatGpt.personalization.advanced.web", defaultMessage: "Web search" },
        webSearchDescription: {
          id: "settings.chatGpt.personalization.advanced.web.description",
          defaultMessage: "Let ChatGPT automatically search the web for answers",
        },
        voice: { id: "settings.chatGpt.personalization.advanced.voice", defaultMessage: "ChatGPT Voice" },
        voiceDescription: {
          id: "settings.chatGpt.personalization.advanced.voice.description",
          defaultMessage: "Enable Voice in ChatGPT",
        },
        space: { id: "settings.chatGpt.personalization.advanced.library.space", defaultMessage: "Space search" },
        spaceDescription: {
          id: "settings.chatGpt.personalization.advanced.library.description.space",
          defaultMessage: "Allow ChatGPT to automatically search Space files for answers",
        },
        library: { id: "settings.chatGpt.personalization.advanced.library", defaultMessage: "Library search" },
        libraryDescription: {
          id: "settings.chatGpt.personalization.advanced.library.description",
          defaultMessage: "Allow ChatGPT to automatically search Library files for answers",
        },
        connectors: { id: "settings.chatGpt.personalization.advanced.connectors", defaultMessage: "Connector search" },
        connectorsDescription: {
          id: "settings.chatGpt.personalization.advanced.connectors.description",
          defaultMessage: "Let ChatGPT automatically search connected sources for answers",
        },
        fastAnswers: { id: "settings.chatGpt.personalization.fastAnswers", defaultMessage: "Fast answers" },
        fastAnswersDescription: {
          id: "settings.chatGpt.personalization.fastAnswers.description",
          defaultMessage:
            "ChatGPT can sometimes use its general knowledge to give fast, in-depth answers. These aren\u2019t personalized and don\u2019t use your memory.",
        },
      }),
      l = new Map(
        Object.entries(
          (0, a.YK)({
            warm: {
              id: "settings.chatGpt.personalization.traits.warm.help",
              defaultMessage: "Choose how friendly replies sound",
            },
            enthusiastic: {
              id: "settings.chatGpt.personalization.traits.enthusiastic.help",
              defaultMessage: "Choose how upbeat replies sound",
            },
            emoji: {
              id: "settings.chatGpt.personalization.traits.emoji.help",
              defaultMessage: "Choose how often replies use emoji",
            },
            scannable: {
              id: "settings.chatGpt.personalization.traits.scannable.help",
              defaultMessage: "Choose how often replies use headings and lists",
            },
          }),
        ),
      ),
      o = (0, a.YK)({
        rich: { id: "settings.chatGpt.personalization.visualAnswers.option.default", defaultMessage: "Default" },
        standard: { id: "settings.chatGpt.personalization.visualAnswers.option.simple", defaultMessage: "Simple" },
      }),
      r = { section: "personalization", id: "personalization-unified-memory", title: s.unifiedMemory },
      c = {
        section: "personalization",
        id: "personalization-saved-memory",
        title: s.savedMemory,
        description: (0, a.zR)({
          id: "settings.chatGpt.personalization.memory.saved.enabled.description",
          defaultMessage: "Let ChatGPT save and use memories when responding",
        }),
      },
      d = (0, a.zR)({
        id: "settings.chatGpt.personalization.memory.history.enabled.recent.description",
        defaultMessage: "Let ChatGPT reference recent conversations when responding",
      }),
      u = {
        section: "personalization",
        id: "personalization-chat-history",
        title: s.chatHistory,
        description: (0, a.zR)({
          id: "settings.chatGpt.personalization.memory.history.enabled.all.description",
          defaultMessage: "Let ChatGPT reference all previous conversations when responding",
        }),
        keywords: [d],
      },
      p = {
        section: "personalization",
        id: "personalization-reference-photo",
        title: s.facePhoto,
        description: s.facePhotoDescription,
      },
      h = {
        section: "personalization",
        id: "personalization-full-body-reference-photo",
        title: s.bodyPhoto,
        description: s.bodyPhotoDescription,
      },
      m = {
        section: "personalization",
        id: "personalization-memory-summary",
        title: s.memorySummary,
        description: (0, a.zR)({
          id: "settings.chatGpt.personalization.memory.summary.description.instructionsAndMemories",
          defaultMessage:
            "View an overview of what ChatGPT has learned about you. Use <customInstructions>custom instructions</customInstructions> for information you\u2019d like it to always keep in mind. You can still manage your old <memories>saved memories</memories>.",
        }),
        descriptionSearchValues: { customInstructions: i.hr, memories: i.hr },
      },
      g = {
        section: "personalization",
        id: "personalization-manage-saved-memories",
        title: s.manageSavedMemories,
        description: (0, a.zR)({
          id: "settings.chatGpt.personalization.memory.saved.manage.description",
          defaultMessage: "View and manage details ChatGPT remembers about you",
        }),
      },
      _ = {
        section: "personalization",
        id: "personalization-visual-answers",
        title: s.visualAnswers,
        description: s.visualAnswersHelp,
        options: Object.values(o),
      },
      f = {
        section: "personalization",
        id: "personalization-image-generation",
        title: s.imageGeneration,
        description: (0, a.zR)({
          id: "settings.chatGpt.personalization.imageGeneration.description",
          defaultMessage: "Enable image generation on ChatGPT",
        }),
      },
      y = s.customInstructionsHeading,
      b = {
        section: "personalization",
        id: "personalization-chatgpt-instructions",
        title: s.chatGptInstructions,
        keywords: [y],
      },
      v = {
        section: "personalization",
        id: "personalization-enable-chatgpt-instructions",
        title: s.instructionsDisabled,
        description: s.instructionsDisabledDescription,
        keywords: [s.enableInstructions],
        searchParams: { instructions: "chatgpt" },
      },
      x = s.enableInstructions,
      E = {
        instructionsText: {
          section: "personalization",
          id: "personalization-instructions-text",
          title: s.instructionsText,
          searchParams: { instructions: "chatgpt" },
        },
        nickname: {
          section: "personalization",
          id: "personalization-nickname",
          title: s.nickname,
          searchParams: { instructions: "nickname" },
        },
        occupation: {
          section: "personalization",
          id: "personalization-occupation",
          title: s.occupation,
          searchParams: { instructions: "chatgpt" },
        },
        moreAboutYou: {
          section: "personalization",
          id: "personalization-more-about-you",
          title: s.moreAboutYou,
          searchParams: { instructions: "chatgpt" },
        },
      },
      S = {
        section: "personalization",
        id: "personalization-writing-style",
        title: s.writingStyle,
        description: s.writingStyleDescription,
      },
      A = {
        section: "personalization",
        id: "personalization-base-style",
        title: s.baseStyle,
        description: s.baseStyleHelp,
      },
      M = {
        section: "personalization",
        id: "personalization-suggested-prompts",
        title: s.suggestedPrompts,
        description: s.suggestedPromptsDescription,
      },
      C = {
        section: "personalization",
        id: "personalization-record-history",
        title: s.recordHistory,
        description: (0, a.zR)({
          id: "settings.chatGpt.personalization.recordMode.reference.description",
          defaultMessage:
            "Let ChatGPT reference all previous recording transcripts and notes when responding. <learn>Learn more</learn>",
        }),
        descriptionSearchValues: { learn: i.hr },
      },
      T = {
        section: "personalization",
        id: "personalization-fast-answers",
        title: s.fastAnswers,
        description: s.fastAnswersDescription,
      },
      I = {
        section: "personalization",
        id: "personalization-web-search",
        title: s.webSearch,
        description: s.webSearchDescription,
      },
      R = { section: "personalization", id: "personalization-voice", title: s.voice, description: s.voiceDescription },
      O = {
        section: "personalization",
        id: "personalization-library-search",
        title: s.library,
        description: s.libraryDescription,
      },
      N = { ...O, title: s.space, description: s.spaceDescription },
      w = {
        section: "personalization",
        id: "personalization-connectors",
        title: s.connectors,
        description: s.connectorsDescription,
      }
    n.d(
      t,
      {},
      {
        $p: function ({
          canManageMemories: e,
          hasUnifiedMemorySetting: t,
          hasLegacyMemorySetting: n,
          usesMemorySummary: a,
        }) {
          return { memorySummary: e && a ? m : null, manageSavedMemories: e && (n || (t && !a)) ? g : null }
        },
        AR: v,
        D: b,
        FK: function ({
          isFedramp: e,
          libraryAllowed: t,
          libraryGate: n,
          connectorGate: a,
          spaceEnabled: i,
          waitForEligibility: s,
        }) {
          return {
            webSearch: I,
            voice: !1 !== e && (s || null != e) ? null : R,
            library: n && (!0 === t || (!s && !1 !== t)) ? (i ? N : O) : null,
            connectors: a ? w : null,
          }
        },
        Hv: E,
        Jj: function ({ hasUnifiedMemorySetting: e, referenceHistoryAvailable: t }) {
          return { memory: e ? r : c, chatHistory: !e && t ? u : null }
        },
        K1: "2128165686",
        Ml: f,
        Mq: "573202630",
        Ny: "224248639",
        W_: _,
        Xo: x,
        Y4: T,
        Z: "890187595",
        dB: y,
        dF: "3017902351",
        fH: "2151067420",
        fx: M,
        hH: "798638120",
        kk: d,
        kn: function (e, t, n) {
          let a = t && n
          return { face: e || a ? p : null, body: a ? h : null }
        },
        s4: o,
        se: function (e, t) {
          return e && t
        },
        sx: l,
        wp: C,
        x$: A,
        yM: S,
        zy: "3466753652",
      },
    )
  },
  NE1W(e, t, n) {
    var a = n("fo2r"),
      i = n("H5Qk"),
      s = n("SPnB"),
      l = n("g2p6"),
      o = n("OWtl"),
      r = n("bMLJ"),
      c = n("pdFc"),
      d = n("Xy9z"),
      u = n("LjYy"),
      p = n("UR81")
    let h = c.RH.filter((e) => "student" !== e).map((e) => ({ id: e, displayValue: c.h6[e] })),
      m = h.flatMap((e) =>
        "something_else" === e.id ? [...Object.entries(d.j).map(([e, t]) => ({ id: e, displayValue: t })), e] : [e],
      ),
      g = (0, i.YK)({
        student: { id: "settings.chatGpt.personalization.role.education.student", defaultMessage: "Student" },
        faculty_professor: {
          id: "settings.chatGpt.personalization.role.education.faculty",
          defaultMessage: "Faculty / Educator",
        },
        researcher: { id: "settings.chatGpt.personalization.role.education.researcher", defaultMessage: "Researcher" },
        academic_administrator: {
          id: "settings.chatGpt.personalization.role.education.administrator",
          defaultMessage: "Academic Administrator",
        },
        campus_staff: { id: "settings.chatGpt.personalization.role.education.staff", defaultMessage: "Campus Staff" },
        it_technology_leader: {
          id: "settings.chatGpt.personalization.role.education.technology",
          defaultMessage: "IT/Technology Leader",
        },
        other: { id: "settings.chatGpt.personalization.role.education.other", defaultMessage: "Other" },
      }),
      _ = (0, i.YK)({
        teacher: { id: "settings.chatGpt.personalization.role.k12.teacher", defaultMessage: "Teacher" },
        administrator_district_leader: {
          id: "settings.chatGpt.personalization.role.k12.administrator",
          defaultMessage: "Administrator / District Leader",
        },
        it_staff: {
          id: "settings.chatGpt.personalization.role.k12.technology",
          defaultMessage: "IT / Technical Staff",
        },
        others: { id: "settings.chatGpt.personalization.role.k12.others", defaultMessage: "Others" },
      }),
      f = Object.entries(g).map(([e, t]) => ({ id: e, displayValue: t })),
      y = Object.entries(_).map(([e, t]) => ({ id: e, displayValue: t })),
      b = (0, i.zR)({ id: "settings.chatGpt.personalization.role.label", defaultMessage: "Role" })
    ;(0, a.un)(o.u, ({ get: e }) => {
      var t
      let n = e(l.Sk),
        a = e(s.chatGptAuthenticatedAccountId$),
        i = e(s.chatGptAuthenticatedUserId$),
        o = e(s.kf),
        c = e(s.m0)
      if (null == n || n !== a || null == i || o?.status !== "loaded" || "workspace" !== o.structure) return null
      let d =
        (t = null != c && "plan" in c ? c.plan : null) === u.x.K12
          ? y
          : (0, p.V$)(t)
            ? f
            : (0, p.vg)(t)
              ? r.$d
              : (0, p.Hw)(t)
                ? m
                : h
      return {
        accountId: n,
        userId: i,
        roleOptions: d,
        entry: {
          section: "personalization",
          id: "personalization-workspace-role",
          title: b,
          searchParams: { instructions: "chatgpt" },
          options: d.map(({ displayValue: e }) => e),
        },
      }
    })
  },
  CywN(e, t, n) {
    var a = n("fo2r"),
      i = n("CWeU"),
      s = n("OFP1"),
      l = n("mq2k"),
      o = n("OWtl")
    let r = (0, a.i1)(o.u, (e, { get: t }) => {
      let { authenticatedAccountId: n, userId: a } = t(i.PO)
      return null != n && null != a && "allowed" === t(s.lN).status && !0 === t(l.Y, e)
    })
    n.d(t, {}, { d: r })
  },
  TNdK(e, t, n) {
    var a = n("niyd"),
      i = n("V6y6"),
      s = n("wBBm"),
      l = n("fo2r"),
      o = n("meUz"),
      r = n("ASxG"),
      c = n("Dgwo"),
      d = n("Biv6"),
      u = n("B81s"),
      p = n("sLlu"),
      h = n("OWtl"),
      m = n("WFY2"),
      g = n("b6Vw")
    let _ = (0, o.Bic)(g.c),
      f = r.g1P(r.YjP(), r.Pq9())
    function y(e, t) {
      var n, a, i
      let s
      return Object.assign(structuredClone(e), {
        features: {
          ...((n = e.features), (a = g.c), (i = t), { ...((s = f.safeParse(n)).success ? s.data : {}), [a]: i }),
        },
      })
    }
    n.d(
      t,
      {},
      {
        C: function () {
          let e,
            t,
            n,
            o,
            r,
            g,
            f = (0, a.c)(17),
            b = (0, l.gh)(h.u),
            v = (0, i.jE)(),
            x = (0, l.Ul)(d.Dc),
            { data: E } = (0, l._U)(u.I2, x),
            S = (0, p.B)()
          f[0] !== x ? ((e = [...u.Kj, x]), (f[0] = x), (f[1] = e)) : (e = f[1])
          let A = e
          return (
            f[2] !== x || f[3] !== b || f[4] !== E?.configWriteTarget?.filePath
              ? ((t = (e) => {
                  let { enabled: t } = e
                  return (0, c.V)(b, x).sendRequest("config/batchWrite", {
                    edits: [{ keyPath: _, value: t, mergeStrategy: "upsert" }],
                    filePath: E?.configWriteTarget?.filePath ?? null,
                    expectedVersion: null,
                    reloadUserConfig: !0,
                  })
                }),
                (f[2] = x),
                (f[3] = b),
                (f[4] = E?.configWriteTarget?.filePath),
                (f[5] = t))
              : (t = f[5]),
            f[6] !== v || f[7] !== A
              ? ((n = async (e) => {
                  let { enabled: t } = e
                  await v.cancelQueries({ queryKey: A })
                  let n = v.getQueryData(A)
                  return (
                    v.setQueryData(A, (e) =>
                      null == e ? e : { ...e, response: { ...e.response, config: y(e.response.config, t) } },
                    ),
                    { previousUserConfig: n }
                  )
                }),
                (o = (e, t, n) => {
                  ;(m.v.error("Failed to update Chronicle config", { safe: { error: String(e) }, sensitive: {} }),
                    v.setQueryData(A, n?.previousUserConfig))
                }),
                (f[6] = v),
                (f[7] = A),
                (f[8] = n),
                (f[9] = o))
              : ((n = f[8]), (o = f[9])),
            f[10] !== S
              ? ((r = async () => {
                  await Promise.all([S(u.Kj), S(["user-saved-config"])])
                }),
                (f[10] = S),
                (f[11] = r))
              : (r = f[11]),
            f[12] !== t || f[13] !== n || f[14] !== o || f[15] !== r
              ? ((g = { mutationFn: t, onMutate: n, onError: o, onSettled: r }),
                (f[12] = t),
                (f[13] = n),
                (f[14] = o),
                (f[15] = r),
                (f[16] = g))
              : (g = f[16]),
            (0, s.n)(g)
          )
        },
        n: y,
      },
    )
  },
  tdod(e, t, n) {
    n.d(t, {
      Pp: () => b,
      f6: () => y,
      DM: () => f,
      C9: () => M,
      Ep: () => S,
      Jy: () => v,
      L_: () => E,
      B0: () => C,
      Qq: () => x,
      q$: () => A,
    })
    var a = n("fo2r"),
      i = n("SGsN"),
      s = n("svjy"),
      l = n("B81s"),
      o = n("sLlu"),
      r = n("GaA7"),
      c = n("OWtl"),
      d = n("TNdK"),
      u = n("mVYi")
    let p = ["chronicle-state"],
      h = ["chronicle-settings"],
      m = ["chronicle-applications"]
    var g = n("Q1jt")
    let _ = { id: "chronicle-settings" },
      f = (0, a.RD)(c.u, () => ({
        enabled: null != r.appServices.chronicle,
        queryKey: p,
        queryFn: () => T().getState(),
        refetchOnMount: "always",
        refetchOnWindowFocus: !0,
        retry: !1,
        staleTime: 1e3,
      })),
      y = (0, a.RD)(c.u, () => ({
        enabled: null != r.appServices.chronicle,
        queryKey: h,
        queryFn: () => T().getSettings(),
        refetchOnMount: "always",
        retry: !1,
        staleTime: 0,
      })),
      b = (0, a.RD)(c.u, () => ({
        enabled: null != r.appServices.chronicle,
        queryKey: m,
        queryFn: () => T().listApplications(),
        retry: !1,
        staleTime: 1 / 0,
      })),
      v = (0, a.vU)(c.u, (e) => ({
        enabled: null != r.appServices.chronicle && e.length > 0,
        queryKey: [...m, "selected", e],
        queryFn: () => T().resolveApplications(e),
        retry: !1,
        staleTime: 1 / 0,
      })),
      x = (0, a.aP)(c.u, ({ scope: e }) => ({
        mutationKey: ["chronicle", "set-enabled"],
        mutationFn: ({ enabled: e }) => T().setEnabled(e),
        onSuccess: (t, { hostId: n }) => {
          ;(e.query.setData(f, t),
            e.query.setData(l.I2, n, (e) =>
              null == e ? e : { ...e, response: { ...e.response, config: (0, d.n)(e.response.config, t.enabled) } },
            ),
            Promise.all([
              (0, o.y)(e.queryClient, l.Kj),
              (0, o.y)(e.queryClient, ["user-saved-config"]),
              (0, o.y)(e.queryClient, p),
              e.queryClient.invalidateQueries({ queryKey: ["plugins"] }),
              e.queryClient.invalidateQueries({ queryKey: ["skills"] }),
              (0, o.y)(e.queryClient, h),
              (0, o.y)(e.queryClient, u.II),
            ]))
        },
      })),
      E = (0, a.aP)(c.u, ({ scope: e }) => ({
        mutationKey: ["chronicle", "retry-activation"],
        mutationFn: () => T().retryActivation(),
        onSuccess: async (t) => {
          ;(e.query.setData(f, t),
            await (0, o.y)(e.queryClient, p),
            t.enabled ||
              (await Promise.all([(0, o.y)(e.queryClient, l.Kj), (0, o.y)(e.queryClient, ["user-saved-config"])])))
        },
      })),
      S = (0, a.aP)(c.u, ({ scope: e }) => ({
        mutationKey: ["chronicle", "pause-resume"],
        mutationFn: (e) => ("paused" === e ? T().resume() : T().pause()),
        onSuccess: async (t) => {
          ;(e.query.setData(f, t), await (0, o.y)(e.queryClient, p))
        },
      })),
      A = (0, a.aP)(c.u, ({ scope: e }) => ({
        mutationKey: ["chronicle", "update-application"],
        scope: _,
        mutationFn: async ({ application: e, observed: t }) => {
          let n = T(),
            a = await n.getSettings()
          return n.updateSettings((0, g.l9)(a, e.bundleIdentifier, t))
        },
        onSuccess: async (t) => {
          ;(e.query.setData(y, t), await (0, o.y)(e.queryClient, h))
        },
      })),
      M = (0, a.aP)(c.u, ({ scope: e }) => ({
        mutationKey: ["chronicle", "clear-history"],
        mutationFn: ({ interval: e, scope: t }) => T().clearHistory(t, e),
        onSuccess: async (t, { showSuccessToast: n = !0 }) => {
          ;(await (0, o.y)(e.queryClient, u.II),
            n &&
              e
                .get(i.Id)
                .success(
                  e
                    .get(s.g)
                    .formatMessage({
                      id: "settings.chronicle.history.clearSuccessToast",
                      defaultMessage: "History cleared \u2014 ChatGPT memory may take up to 6 hours to update",
                      description:
                        "Toast shown after clearing Computer history, explaining that previously consolidated ChatGPT memories can take up to six hours to update",
                    }),
                ))
        },
      })),
      C = (0, a.aP)(c.u, ({ scope: e }) => ({
        mutationKey: ["chronicle", "save-settings"],
        scope: _,
        mutationFn: async (e) => {
          let t = T(),
            n = await t.getSettings()
          return t.updateSettings((0, g.I)(n, e))
        },
        onSuccess: async (t) => {
          ;(e.query.setData(y, t), await (0, o.y)(e.queryClient, h))
        },
      }))
    function T() {
      let e = r.appServices.chronicle
      if (null == e) throw Error("Computer history is unavailable")
      return e
    }
  },
  Q1jt(e, t, n) {
    var a = n("v2mk")
    function i(e, t, n) {
      return s(n, e.observation.allowlist, e.observation.blocklist).flatMap((e) => {
        if (e.scope !== t) return []
        let n = "app" === t ? e.bundleID : e.urlDomain
        return null == n ? [] : [n]
      })
    }
    function s(e, t, n) {
      return "observe" === e ? n : t
    }
    function l(e, t) {
      return e.filter((e) => "app" !== e.scope || e.bundleID !== t)
    }
    n.d(
      t,
      {},
      {
        I: function (e, t) {
          let n = e.observation.allowlist.filter((e) => !(0, a.E)(e.scope, "app", "url")),
            i = e.observation.blocklist.filter((e) => !(0, a.E)(e.scope, "app", "url")),
            l = t.applicationBundleIdentifiers.map((e) => ({ scope: "app", bundleID: e, urlDomain: null })),
            o = t.urlDomains.map((e) => ({ scope: "url", bundleID: null, urlDomain: e }))
          return (
            s(t.defaultApplicationBehavior, n, i).push(...l),
            s(t.defaultURLBehavior, n, i).push(...o),
            {
              ...e,
              observation: {
                ...e.observation,
                defaultApplicationBehavior: t.defaultApplicationBehavior,
                defaultURLBehavior: t.defaultURLBehavior,
                allowlist: n,
                blocklist: i,
              },
            }
          )
        },
        bR: function (e) {
          return {
            defaultApplicationBehavior: e.observation.defaultApplicationBehavior,
            applicationBundleIdentifiers: i(e, "app", e.observation.defaultApplicationBehavior),
            defaultURLBehavior: e.observation.defaultURLBehavior,
            urlDomains: i(e, "url", e.observation.defaultURLBehavior),
          }
        },
        l9: function (e, t, n) {
          let a = { scope: "app", bundleID: t, urlDomain: null },
            i = l(e.observation.allowlist, t),
            s = l(e.observation.blocklist, t)
          return (
            "observe" === e.observation.defaultApplicationBehavior ? n || s.push(a) : n && i.push(a),
            { ...e, observation: { ...e.observation, allowlist: i, blocklist: s } }
          )
        },
        p2: function (e, t) {
          let n = e.observation,
            a = n.allowlist.some((e) => "app" === e.scope && e.bundleID === t),
            i = n.blocklist.some((e) => "app" === e.scope && e.bundleID === t)
          return "observe" === n.defaultApplicationBehavior ? !i : a
        },
      },
    )
  },
  b6Vw(e, t, n) {
    n.d(t, {}, { c: "chronicle" })
  },
  uMwG(e, t, n) {
    var a = n("niyd"),
      i = n("V6y6"),
      s = n("wBBm"),
      l = n("fo2r"),
      o = n("jwbD"),
      r = n("SPnB"),
      c = n("CWeU"),
      d = n("OFP1"),
      u = n("h6fL"),
      p = n("GaA7"),
      h = n("OWtl"),
      m = n("OMIV"),
      g = n("rvFo"),
      _ = n("kK7d")
    let f = (0, l.un)(h.u, ({ get: e }) => {
      let { authMethod: t, authLoading: n } = e(c.PO),
        a = (0, o.TE)(t),
        i = e(m.JW, "2826489636"),
        s = (n || a) && e(m.JW, "1168186395") && e(m.JW, "3816307151"),
        l = s ? e(d.L5) : null,
        r = s && (void 0 === l ? void 0 : (l?.cloudAccess ?? !0))
      return { cloudInstructionsEnabled: r, unifiedInstructions: i || r }
    })
    function y(e) {
      return ["cloud-user-preferences", e]
    }
    function b(e) {
      return (0, l.Ul)(r.o8)
    }
    let v = (0, l.vU)(h.u, (e) => ({
        queryKey: y(e),
        queryFn: ({ signal: e }) => _.CodexRequest.safeGet("/wham/settings/user", { signal: e }),
        enabled: null != e,
        retry: !1,
        staleTime: g.D.FIVE_MINUTES,
      })),
      x = (0, l.vU)(h.u, ({ accountId: e, userId: t }) => ({
        queryKey: ["cloud-preferences-config", e, t],
        queryFn: () => _.CodexRequest.safeGet("/wham/settings/configs/user-preferences"),
        enabled: null != e && null != t,
        retry: !1,
        staleTime: g.D.FIVE_MINUTES,
      }))
    n.d(
      t,
      {},
      {
        $g: x,
        Gn: f,
        If: b,
        Zl: function () {
          let e,
            t = (0, a.c)(3),
            { accountId: n, userId: i } = (0, u.As)()
          return (
            t[0] !== n || t[1] !== i
              ? ((e = { accountId: n, userId: i }), (t[0] = n), (t[1] = i), (t[2] = e))
              : (e = t[2]),
            (0, l._U)(x, e)
          )
        },
        ky: v,
        sN: function () {
          let e,
            t,
            n,
            l,
            o,
            r = (0, a.c)(13),
            { accountId: c, userId: d } = (0, u.As)(),
            h = b(d),
            m = (0, i.jE)()
          return (
            r[0] !== c || r[1] !== h
              ? ((e = ["update-cloud-user-preferences", c, h]),
                (t = (e) => {
                  if (null == c || null == h) throw Error("Sign in to update preferences")
                  return _.CodexRequest.safePatch("/wham/settings/user", {
                    expectedIdentity: { accountId: c, userId: h },
                    requestBody: e,
                  })
                }),
                (r[0] = c),
                (r[1] = h),
                (r[2] = e),
                (r[3] = t))
              : ((e = r[2]), (t = r[3])),
            r[4] !== h ? ((n = () => ({ queryKey: y(h) })), (r[4] = h), (r[5] = n)) : (n = r[5]),
            r[6] !== m
              ? ((l = async (e, t, n) => {
                  null != n &&
                    ((void 0 !== t.custom_instructions ||
                      void 0 !== t.communication_guide ||
                      void 0 !== t.communication_guide_enabled) &&
                      (await (p.appServices?.queryCache ?? p.appServices?.clientCoordination)?.invalidateQueryCache({
                        queryKey: [...n.queryKey],
                      })),
                    m.setQueryData(n.queryKey, e))
                }),
                (r[6] = m),
                (r[7] = l))
              : (l = r[7]),
            r[8] !== e || r[9] !== t || r[10] !== n || r[11] !== l
              ? ((o = { mutationKey: e, mutationFn: t, onMutate: n, onSuccess: l }),
                (r[8] = e),
                (r[9] = t),
                (r[10] = n),
                (r[11] = l),
                (r[12] = o))
              : (o = r[12]),
            (0, s.n)(o)
          )
        },
        wJ: function () {
          let { userId: e } = (0, u.As)(),
            t = b(e)
          return (0, l._U)(v, t)
        },
      },
    )
  },
  FMyD(e, t, n) {
    n.d(t, { eu: () => b, FO: () => x, Bx: () => v })
    var a = n("fo2r"),
      i = n("H5Qk")
    n("ChYf")
    var s = n("SPnB"),
      l = n("OFP1"),
      o = n("svjy"),
      r = n("OWtl"),
      c = n("amW0"),
      d = n("q3j5"),
      u = n("TjnS"),
      p = n("imTH"),
      h = n("nhJp"),
      m = n("jiwy")
    let g = (0, a.un)(r.u, ({ get: e }) => {
      if (!e(h.tQ) || !e(m.VK)) return null
      let t = e(s.chatGptAuthenticatedAccountId$),
        n = e(s.chatGptAuthenticatedUserId$)
      if (null == t || null == n) return null
      let a = e(p.Tr)?.find((e) => e.is_primary)
      return a?.status === "active" && null != a.active_root_thread_id && (0, u.LZ)(a)
        ? {
            accountId: t,
            userId: n,
            dotId: a.id,
            name: (0, d.x)(a.display_name) ? e(o.g).formatMessage(c.z) : a.display_name,
          }
        : null
    })
    var _ = n("uMwG"),
      f = n("pjIx")
    let y = {
        section: "personalization",
        id: "personalization-codex-instructions",
        title: f.i.codexInstructionsNavTitle,
        keywords: [f.i.customInstructions],
      },
      b = {
        "custom-instructions": y,
        "cloud-custom-instructions": y,
        "local-custom-instructions": {
          section: "personalization",
          id: "personalization-codex-local-instructions",
          title: f.i.localCustomInstructions,
        },
        "agents-md": { section: "personalization", id: "personalization-agents-md", title: f.i.agentsMd },
      },
      v = {
        section: "personalization",
        id: "personalization-dot-instructions",
        title: (0, i.zR)({
          id: "settings.personalization.instructions.dotSearchTitle",
          defaultMessage: "Dot custom instructions",
        }),
      },
      x = (0, a.i1)(r.u, (e, { get: t }) => {
        let { cloudInstructionsEnabled: n, unifiedInstructions: a } = t(_.Gn),
          i = t(g),
          o = n ? t(s.chatGptAuthenticatedAccountId$) : e,
          r = !1 === a,
          c = t(l.TV),
          d = !0 === n || t(l.ph)
        return {
          browserCodexAvailable: !1,
          cloudInstructionsEnabled: n,
          codexInstructionsAllowed: r ? c : void 0 !== n && null != o && d,
          dot: i,
          localInstructionsOnly: r,
          nativeInstructionsAllowed: c,
          unifiedInstructions: a,
        }
      })
  },
  EYQD(e, t, n) {
    var a = n("fo2r"),
      i = n("H5Qk"),
      s = n("OWtl"),
      l = n("pjIx")
    ;(0, a.vP)(s.u, null)
    let o = {
      enable: {
        section: "personalization",
        id: "personalization-enable-codex-memories",
        title: l.i.enableMemories,
        keywords: [l.i.memory],
        description: (0, i.zR)({
          id: "settings.memory.enableMemoriesDescription.host",
          defaultMessage:
            "Create memories from chats on {hostName} and use them to personalize future chats on {hostName}",
        }),
        descriptionSearchValues: { hostName: "" },
      },
      toolAssisted: {
        section: "personalization",
        id: "personalization-tool-assisted-codex-memories",
        title: l.i.allowMemoryGenerationFromToolAssistedTasks,
        description: (0, i.zR)({
          id: "settings.memory.allowMemoryGenerationFromToolAssistedTasksDescription",
          defaultMessage: "Generate memories from chats that used MCP tools or web search",
        }),
      },
      reset: {
        section: "personalization",
        id: "personalization-reset-codex-memories",
        title: l.i.resetMemories,
        description: (0, i.zR)({
          id: "settings.memory.resetMemoriesDescription.host",
          defaultMessage: "Delete all Codex memories for {hostName}",
        }),
        descriptionSearchValues: { hostName: "" },
      },
    }
    n.d(
      t,
      {},
      {
        $d: o,
        q1: function ({ featuresFailed: e, featuresLoading: t, config: n, featureAvailable: a }) {
          return e || n?.configReadSucceeded === !1
            ? "failed"
            : t || null == n
              ? "loading"
              : a
                ? "ready"
                : "unavailable"
        },
      },
    )
  },
  DwdX(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      s = n("Y5dp"),
      l = n("on57"),
      o = n("AApV"),
      r = n("Uokk"),
      c = n("ygO2"),
      d = n("HOLv"),
      u = n("qE8B"),
      p = n("jxU8"),
      h = n("rZ3C"),
      m = n("qUPv"),
      g = n("MZ1a")
    n.d(
      t,
      {},
      {
        L: function (e) {
          let t,
            n,
            _,
            f,
            y,
            b,
            v,
            x,
            E,
            S,
            A,
            M,
            C,
            T,
            I,
            R = (0, i.c)(50),
            {
              title: O,
              subtitle: N,
              children: w,
              dirty: j,
              saving: P,
              saveDisabled: L,
              layout: U,
              toolbarActions: k,
              onSave: D,
              onClose: G,
            } = e,
            z = void 0 === U ? "settings" : U,
            V = null != (0, o.useContext)(h.x),
            [F, Y] = (0, o.useState)(!1),
            q = "document" === z ? g.DW : c.$
          ;(R[0] !== j || R[1] !== G
            ? ((t = () => {
                j ? Y(!0) : G()
              }),
              (R[0] = j),
              (R[1] = G),
              (R[2] = t))
            : (t = R[2]),
            R[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, a.jsx)(d.I, { asset: s.x, className: "rtl:rotate-180" })),
                (_ = (0, a.jsx)(r.A, { id: "settings.personalization.instructions.back", defaultMessage: "Back" })),
                (R[3] = n),
                (R[4] = _))
              : ((n = R[3]), (_ = R[4])),
            R[5] !== P || R[6] !== t
              ? ((f = (0, a.jsxs)(c.$, {
                  color: "ghostActive",
                  size: "toolbar",
                  disabled: P,
                  onClick: t,
                  children: [n, _],
                })),
                (R[5] = P),
                (R[6] = t),
                (R[7] = f))
              : (f = R[7]))
          let B = f,
            H = L || P
          R[8] !== z
            ? ((y = "settings" === z ? { cancelColor: "secondary", size: "toolbar", saveColor: "primary" } : {}),
              (R[8] = z),
              (R[9] = y))
            : (y = R[9])
          let K = y
          ;(R[10] === Symbol.for("react.memo_cache_sentinel")
            ? ((b = (0, a.jsx)(r.A, { id: "settings.personalization.instructions.cancel", defaultMessage: "Cancel" })),
              (R[10] = b))
            : (b = R[10]),
            R[11] !== q || R[12] !== K.cancelColor || R[13] !== K.size || R[14] !== G || R[15] !== P
              ? ((v = (0, a.jsx)(q, { color: K.cancelColor, size: K.size, disabled: P, onClick: G, children: b })),
                (R[11] = q),
                (R[12] = K.cancelColor),
                (R[13] = K.size),
                (R[14] = G),
                (R[15] = P),
                (R[16] = v))
              : (v = R[16]))
          let $ = "document" === z ? "submit" : "button",
            W = "document" === z ? void 0 : D
          ;(R[17] === Symbol.for("react.memo_cache_sentinel")
            ? ((x = (0, a.jsx)(r.A, { id: "settings.personalization.instructions.save", defaultMessage: "Save" })),
              (R[17] = x))
            : (x = R[17]),
            R[18] !== q ||
            R[19] !== K.saveColor ||
            R[20] !== K.size ||
            R[21] !== H ||
            R[22] !== P ||
            R[23] !== W ||
            R[24] !== $
              ? ((E = (0, a.jsx)(q, {
                  color: K.saveColor,
                  size: K.size,
                  type: $,
                  disabled: H,
                  loading: P,
                  onClick: W,
                  children: x,
                })),
                (R[18] = q),
                (R[19] = K.saveColor),
                (R[20] = K.size),
                (R[21] = H),
                (R[22] = P),
                (R[23] = W),
                (R[24] = $),
                (R[25] = E))
              : (E = R[25]),
            R[26] !== E || R[27] !== v || R[28] !== k
              ? ((S = (0, a.jsxs)(a.Fragment, { children: [k, v, E] })),
                (R[26] = E),
                (R[27] = v),
                (R[28] = k),
                (R[29] = S))
              : (S = R[29]))
          let Z = S
          R[30] !== D || R[31] !== H
            ? ((A = (e) => {
                !(0, u.I)(e) || e.nativeEvent.isComposing || H || (e.preventDefault(), D())
              }),
              (R[30] = D),
              (R[31] = H),
              (R[32] = A))
            : (A = R[32])
          let Q = A
          R[33] !== Z ||
          R[34] !== B ||
          R[35] !== w ||
          R[36] !== Q ||
          R[37] !== V ||
          R[38] !== z ||
          R[39] !== D ||
          R[40] !== H ||
          R[41] !== N ||
          R[42] !== O
            ? ((M =
                "document" === z
                  ? (0, a.jsxs)("form", {
                      className: "flex h-full min-h-0 flex-col bg-surface",
                      onKeyDown: Q,
                      onSubmit: (e) => {
                        ;(e.preventDefault(), H || D())
                      },
                      children: [
                        (0, a.jsx)("div", {
                          className: (0, l.A)(
                            "shrink-0 draggable",
                            V && "[--viewer-header-top-inset:var(--spacing)]",
                            V && "ltr:pe-10",
                          ),
                          children: (0, a.jsx)(g.Yi, {
                            density: "surface",
                            leading: [
                              { id: "back", content: B },
                              {
                                id: "title",
                                content: (0, a.jsx)("h1", {
                                  className: "min-w-0 truncate text-sm font-medium text-default",
                                  children: O,
                                }),
                                allowShrink: !0,
                              },
                            ],
                            trailing: [{ id: "actions", content: Z }],
                          }),
                        }),
                        w,
                      ],
                    })
                  : (0, a.jsx)(p.P, {
                      title: O,
                      subtitle: N,
                      subtitleClassName: "text-sm",
                      backSlot: B,
                      toolbarActions: Z,
                      onKeyDown: Q,
                      children: w,
                    })),
              (R[33] = Z),
              (R[34] = B),
              (R[35] = w),
              (R[36] = Q),
              (R[37] = V),
              (R[38] = z),
              (R[39] = D),
              (R[40] = H),
              (R[41] = N),
              (R[42] = O),
              (R[43] = M))
            : (M = R[43])
          let X = F ? G : null
          return (
            R[44] === Symbol.for("react.memo_cache_sentinel") ? ((C = () => Y(!1)), (R[44] = C)) : (C = R[44]),
            R[45] !== X
              ? ((T = (0, a.jsx)(m.W, { pendingNavigation: X, onClearPendingNavigation: C })), (R[45] = X), (R[46] = T))
              : (T = R[46]),
            R[47] !== M || R[48] !== T
              ? ((I = (0, a.jsxs)(a.Fragment, { children: [M, T] })), (R[47] = M), (R[48] = T), (R[49] = I))
              : (I = R[49]),
            I
          )
        },
      },
    )
  },
  g2LP(e, t, n) {
    var a = n("li35"),
      i = n("n42v")
    function s({ productLogger: e, previousEnabled: t, selectedEnabled: n, settingName: i, state: l }) {
      e.logProductEvent(a.CodexMemorySettingToggled, { settingName: i, previousEnabled: t, selectedEnabled: n, ...l })
    }
    n.d(
      t,
      {},
      {
        $_: s,
        OJ: function (e, { chronicleResearchPreviewEnabled: t, isMemoryFeatureEnabled: n, memoryConfigPatch: a } = {}) {
          return (function ({
            chronicleResearchPreviewEnabled: e,
            chronicleResearchPreviewVisible: t,
            isMemoryFeatureEnabled: n,
            memoryConfig: a,
          }) {
            return {
              chronicleResearchPreviewEnabled: e,
              chronicleResearchPreviewVisible: t,
              ...(0, i.h)({ isMemoryFeatureEnabled: n, memoryConfig: a }),
              skipToolAssistedChatsEnabled: a.disableOnExternalContext,
            }
          })({
            chronicleResearchPreviewEnabled: t ?? e.chronicleResearchPreviewEnabled,
            chronicleResearchPreviewVisible: e.chronicleResearchPreviewVisible,
            isMemoryFeatureEnabled: n ?? e.isMemoryFeatureEnabled,
            memoryConfig: { ...e.memoryConfig, ...a },
          })
        },
        Pz: async function ({ productLogger: e, write: t, ...n }) {
          try {
            await t()
          } catch {
            return
          }
          s({ productLogger: e, ...n })
        },
        nx: async function ({
          productLogger: e,
          previousState: t,
          selectedEnabled: n,
          featureWrite: a,
          configWrite: i,
          chronicleDisable: l,
        }) {
          let [o, r, c] = await Promise.allSettled([a(), i(), l?.() ?? Promise.resolve()]),
            d = "fulfilled" === o.status ? n : t.memoryFeatureEnabled,
            u = "fulfilled" === r.status ? n : t.generateMemoriesEnabled,
            p = "fulfilled" === r.status ? n : t.useMemoriesEnabled,
            h = {
              ...t,
              chronicleResearchPreviewEnabled:
                (null == l || "fulfilled" !== c.status) && t.chronicleResearchPreviewEnabled,
              memoryFeatureEnabled: d,
              generateMemoriesEnabled: u,
              useMemoriesEnabled: p,
              memoriesEnabled: d && u && p,
            }
          h.memoriesEnabled !== t.memoriesEnabled &&
            s({
              productLogger: e,
              previousEnabled: t.memoriesEnabled,
              selectedEnabled: n,
              settingName: "memories",
              state: h,
            })
        },
      },
    )
  },
  BSnr(e, t, n) {
    n.d(t, { X: () => l })
    var a = n("alUj"),
      i = n("niyd"),
      s = n("on57")
    let l = Object.assign(
      function (e) {
        let t,
          n,
          l = (0, i.c)(6),
          { children: o, id: r, className: c } = e
        return (
          l[0] !== c ? ((t = (0, s.A)("flex flex-col", c)), (l[0] = c), (l[1] = t)) : (t = l[1]),
          l[2] !== o || l[3] !== r || l[4] !== t
            ? ((n = (0, a.jsx)("section", { id: r, className: t, children: o })),
              (l[2] = o),
              (l[3] = r),
              (l[4] = t),
              (l[5] = n))
            : (n = l[5]),
          n
        )
      },
      {
        Header: function (e) {
          let t,
            n,
            l,
            o,
            r,
            c,
            d,
            u = (0, i.c)(36),
            {
              title: p,
              subtitle: h,
              actions: m,
              actionsAlignment: g,
              className: _,
              size: f,
              showDivider: y,
              titleGap: b,
              spacing: v,
              subtitlePlacement: x,
              subtitleWrap: E,
            } = e,
            S = void 0 === f ? "default" : f,
            A = void 0 === v ? "default" : v,
            M = void 0 === x ? "below-title" : x,
            C = void 0 === E ? "balance" : E,
            T = null != p,
            I = null != h,
            R = null != m,
            O = "compact" === S
          u[0] !== O || u[1] !== S || u[2] !== h || u[3] !== M || u[4] !== C
            ? ((t = h
                ? (0, a.jsx)("div", {
                    className: (0, s.A)(
                      "font-normal text-secondary group-data-[density=compact]/settings:text-wrap",
                      "balance" === C ? "text-balance" : "text-wrap",
                      O && "text-xs leading-4",
                      "overview" === S && "text-settings-overview-subtitle",
                      !O && "overview" !== S && "text-sm leading-[18px]",
                      "below-header" === M && "w-full",
                    ),
                    children: h,
                  })
                : null),
              (u[0] = O),
              (u[1] = S),
              (u[2] = h),
              (u[3] = M),
              (u[4] = C),
              (u[5] = t))
            : (t = u[5])
          let N = t
          if (!T && !I && !R) {
            let e
            return (
              u[6] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(a.Fragment, {})), (u[6] = e))
                : (e = u[6]),
              e
            )
          }
          let w =
              T &&
              (void 0 === y || y) &&
              "overview" !== S &&
              "[[data-settings-panel]_&]:border-b [[data-settings-panel]_&]:border-default",
            j = "below-header" === M ? "flex-wrap gap-x-4 gap-y-0.5" : "gap-4",
            P = I && "compact" === A && "pb-2",
            L = I && "compact" !== A && "pb-3",
            U = !I && "overview" === S && "items-center pb-3"
          u[7] !== _ ||
          u[8] !== I ||
          u[9] !== O ||
          u[10] !== S ||
          u[11] !== A ||
          u[12] !== P ||
          u[13] !== L ||
          u[14] !== U ||
          u[15] !== w ||
          u[16] !== j
            ? ((n = (0, s.A)(
                "flex justify-between group-data-[density=compact]/settings:min-h-0 group-data-[density=compact]/settings:pb-3",
                w,
                j,
                P,
                L,
                U,
                !I &&
                  "overview" !== S &&
                  (0, s.A)("items-center pb-1.5", "compact" === A ? "min-h-8" : "min-h-toolbar"),
                I && O && "items-center",
                I && !O && "items-start",
                _,
              )),
              (u[7] = _),
              (u[8] = I),
              (u[9] = O),
              (u[10] = S),
              (u[11] = A),
              (u[12] = P),
              (u[13] = L),
              (u[14] = U),
              (u[15] = w),
              (u[16] = j),
              (u[17] = n))
            : (n = u[17])
          let k =
            "none" === (void 0 === b ? "default" : b)
              ? "gap-0"
              : "gap-0.5 group-data-[density=compact]/settings:gap-0.75"
          ;(u[18] !== k ? ((l = (0, s.A)("flex min-w-0 flex-1 flex-col", k)), (u[18] = k), (u[19] = l)) : (l = u[19]),
            u[20] !== I || u[21] !== S || u[22] !== p
              ? ((o = p
                  ? (0, a.jsx)("div", {
                      className: (0, s.A)(
                        "text-default group-data-[density=compact]/settings:text-lg group-data-[density=compact]/settings:leading-5",
                        "overview" === S ? "text-settings-overview-title font-settings-overview" : "font-medium",
                        "compact" === S && "text-sm leading-[18px]",
                        ("large" === S || ("default" === S && I)) && "text-lg",
                        ("base" === S || ("default" === S && !I)) && "text-base",
                      ),
                      children: p,
                    })
                  : null),
                (u[20] = I),
                (u[21] = S),
                (u[22] = p),
                (u[23] = o))
              : (o = u[23]))
          let D = "below-title" === M ? N : null
          ;(u[24] !== l || u[25] !== o || u[26] !== D
            ? ((r = (0, a.jsxs)("div", { className: l, children: [o, D] })),
              (u[24] = l),
              (u[25] = o),
              (u[26] = D),
              (u[27] = r))
            : (r = u[27]),
            u[28] !== m || u[29] !== g
              ? ((c = m
                  ? (0, a.jsx)("div", {
                      className: (0, s.A)("flex items-center gap-2", "end" === g && "self-end"),
                      children: m,
                    })
                  : null),
                (u[28] = m),
                (u[29] = g),
                (u[30] = c))
              : (c = u[30]))
          let G = "below-header" === M ? N : null
          return (
            u[31] !== n || u[32] !== r || u[33] !== c || u[34] !== G
              ? ((d = (0, a.jsxs)("div", { className: n, children: [r, c, G] })),
                (u[31] = n),
                (u[32] = r),
                (u[33] = c),
                (u[34] = G),
                (u[35] = d))
              : (d = u[35]),
            d
          )
        },
        Content: function (e) {
          let t,
            n,
            l = (0, i.c)(5),
            { children: o, className: r } = e
          return (
            l[0] !== r ? ((t = (0, s.A)("flex flex-col gap-1.5", r)), (l[0] = r), (l[1] = t)) : (t = l[1]),
            l[2] !== o || l[3] !== t
              ? ((n = (0, a.jsx)("div", { className: t, children: o })), (l[2] = o), (l[3] = t), (l[4] = n))
              : (n = l[4]),
            n
          )
        },
        Footer: function (e) {
          let t,
            n,
            l = (0, i.c)(6),
            { children: o, className: r, variant: c } = e,
            d =
              "action" === (void 0 === c ? "description" : c)
                ? "pt-4 text-sm leading-5"
                : "px-4 pt-1.5 text-xs leading-4"
          return (
            l[0] !== r || l[1] !== d
              ? ((t = (0, s.A)("text-balance text-secondary", d, r)), (l[0] = r), (l[1] = d), (l[2] = t))
              : (t = l[2]),
            l[3] !== o || l[4] !== t
              ? ((n = (0, a.jsx)("div", { className: t, children: o })), (l[3] = o), (l[4] = t), (l[5] = n))
              : (n = l[5]),
            n
          )
        },
      },
    )
  },
  IXY8(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      s = n("JyQW"),
      l = n("TDVu"),
      o = n("AApV"),
      r = n("VsZQ"),
      c = n("Uokk"),
      d = n("ygO2"),
      u = n("MrQ5"),
      p = n("bVeK"),
      h = n("XLec"),
      m = n("KxVC"),
      g = n("kfGJ"),
      _ = n("QyE3")
    function f() {
      let e,
        t = (0, i.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)("span", {
              "aria-hidden": !0,
              className: "block size-2 shrink-0 rounded-full bg-green-500",
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    n.d(
      t,
      {},
      {
        r: function (e) {
          let t,
            n,
            y,
            b,
            v,
            x,
            E,
            S,
            A,
            M = (0, i.c)(36),
            {
              connectedRemoteConnections: C,
              disabled: T,
              includeLocalHost: I,
              onSelectHost: R,
              selectedHostId: O,
              align: N,
              contentWidth: w,
              localIcon: j,
              localLabel: P,
              showConnectedIndicator: L,
              triggerVariant: U,
            } = e,
            k = void 0 !== T && T,
            D = void 0 === I || I,
            G = void 0 === j ? h.A : j,
            z = void 0 !== L && L,
            V = void 0 === U ? "selected-host" : U,
            F = (0, r.A)(),
            [Y, q] = (0, o.useState)(!1)
          M[0] !== C || M[1] !== O
            ? ((t = C.find((e) => e.hostId === O) ?? null), (M[0] = C), (M[1] = O), (M[2] = t))
            : (t = M[2])
          let B = t
          M[3] !== F || M[4] !== P
            ? ((n = P ?? F.formatMessage({ id: "settings.hostDropdown.local", defaultMessage: "Local" })),
              (M[3] = F),
              (M[4] = P),
              (M[5] = n))
            : (n = M[5])
          let H = n,
            K = B?.displayName ?? H
          ;(M[6] !== D || M[7] !== H
            ? ((y = D ? [{ hostId: g.fI, displayName: H }] : []), (M[6] = D), (M[7] = H), (M[8] = y))
            : (y = M[8]),
            M[9] !== C || M[10] !== y ? ((b = [...y, ...C]), (M[9] = C), (M[10] = y), (M[11] = b)) : (b = M[11]))
          let $ = b
          M[12] !== F
            ? ((v = F.formatMessage({ id: "settings.hostDropdown.filter", defaultMessage: "Filter settings by host" })),
              (M[12] = F),
              (M[13] = v))
            : (v = M[13])
          let W = v
          M[14] !== G ||
          M[15] !== k ||
          M[16] !== W ||
          M[17] !== Y ||
          M[18] !== K ||
          M[19] !== B ||
          M[20] !== z ||
          M[21] !== V
            ? ((x =
                "filter" === V
                  ? (0, a.jsx)(s.m, {
                      content: W,
                      disabled: k || Y,
                      children: (0, a.jsx)(d.$, {
                        className: "sidebar-icon-button sidebar-hover-icon-button-tint",
                        "aria-label": W,
                        color: "ghostMuted",
                        disabled: k,
                        size: "compact",
                        uniform: !0,
                        children: (0, a.jsx)(p.uG0, {}),
                      }),
                    })
                  : (0, a.jsxs)(_.vg, {
                      disabled: k,
                      chevronClassName: k ? "hidden" : void 0,
                      children: [
                        null != B
                          ? (0, a.jsx)(m.z, { className: "icon-xs shrink-0", hostId: B.hostId })
                          : (0, a.jsx)(G, { className: "icon-xs shrink-0 text-default" }),
                        (0, a.jsx)("span", { className: "truncate text-start text-default", children: K }),
                        null != B && z ? (0, a.jsx)(f, {}) : null,
                      ],
                    })),
              (M[14] = G),
              (M[15] = k),
              (M[16] = W),
              (M[17] = Y),
              (M[18] = K),
              (M[19] = B),
              (M[20] = z),
              (M[21] = V),
              (M[22] = x))
            : (x = M[22])
          let Z = x
          if (k) return Z
          let Q = N ?? "end",
            X = w ?? "menuWide"
          return (
            M[23] === Symbol.for("react.memo_cache_sentinel")
              ? ((E = (0, a.jsx)(u.ms.Title, {
                  children: (0, a.jsx)(c.A, { id: "settings.hostDropdown.title", defaultMessage: "Host" }),
                })),
                (M[23] = E))
              : (E = M[23]),
            M[24] !== G || M[25] !== $ || M[26] !== R || M[27] !== O || M[28] !== z
              ? ((S = (0, a.jsx)(u.ms.Section, {
                  className: "max-h-40 overflow-y-auto",
                  children: $.map((e) =>
                    (0, a.jsx)(
                      u.ms.Item,
                      {
                        rightIconAsset: e.hostId === O ? l.G : void 0,
                        onSelect: () => {
                          R(e.hostId)
                        },
                        children: (0, a.jsxs)("span", {
                          className: "flex min-w-0 items-center gap-2",
                          children: [
                            e.hostId === g.fI
                              ? (0, a.jsx)(G, { className: "icon-xs shrink-0" })
                              : (0, a.jsx)(m.z, { className: "icon-xs shrink-0", hostId: e.hostId }),
                            (0, a.jsx)("span", { className: "truncate", children: e.displayName }),
                            e.hostId !== g.fI && z ? (0, a.jsx)(f, {}) : null,
                          ],
                        }),
                      },
                      e.hostId,
                    ),
                  ),
                })),
                (M[24] = G),
                (M[25] = $),
                (M[26] = R),
                (M[27] = O),
                (M[28] = z),
                (M[29] = S))
              : (S = M[29]),
            M[30] !== Y || M[31] !== Q || M[32] !== X || M[33] !== S || M[34] !== Z
              ? ((A = (0, a.jsxs)(u.Ab, {
                  open: Y,
                  onOpenChange: q,
                  align: Q,
                  contentWidth: X,
                  triggerButton: Z,
                  children: [E, S],
                })),
                (M[30] = Y),
                (M[31] = Q),
                (M[32] = X),
                (M[33] = S),
                (M[34] = Z),
                (M[35] = A))
              : (A = M[35]),
            A
          )
        },
      },
    )
  },
  I7Ou(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      s = n("RNul"),
      l = n("AWNZ")
    n.d(
      t,
      {},
      {
        u: function (e) {
          let t,
            n,
            o = (0, i.c)(3),
            { children: r } = e
          return (
            o[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, a.jsx)(s.y, { className: "icon-xs shrink-0 text-secondary" })), (o[0] = t))
              : (t = o[0]),
            o[1] !== r
              ? ((n = (0, a.jsx)("div", {
                  role: "status",
                  children: (0, a.jsx)(l.ic, {
                    label: (0, a.jsxs)("span", {
                      className: "flex items-center gap-2 font-normal text-secondary",
                      children: [t, (0, a.jsx)("span", { className: "text-balance", children: r })],
                    }),
                    control: null,
                  }),
                })),
                (o[1] = r),
                (o[2] = n))
              : (n = o[2]),
            n
          )
        },
      },
    )
  },
  qUPv(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      s = n("Uokk"),
      l = n("ygO2"),
      o = n("fUne"),
      r = n("mUDD")
    function c(e) {
      let t,
        n,
        c,
        d,
        u,
        p,
        h,
        m,
        g,
        _,
        f,
        y = (0, i.c)(22),
        { open: b, onKeepEditing: v, onDiscard: x, onCloseAutoFocus: E } = e
      return (
        y[0] !== E ? ((t = { onCloseAutoFocus: E }), (y[0] = E), (y[1] = t)) : (t = y[1]),
        y[2] !== v
          ? ((n = (e) => {
              e || v()
            }),
            (y[2] = v),
            (y[3] = n))
          : (n = y[3]),
        y[4] !== x
          ? ((c = (e) => {
              ;(e.preventDefault(), x())
            }),
            (y[4] = x),
            (y[5] = c))
          : (c = y[5]),
        y[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, a.jsx)(o.L3, {
              children: (0, a.jsx)(s.A, {
                id: "settings.unsavedChanges.discardTitle",
                defaultMessage: "Discard changes?",
              }),
            })),
            (y[6] = d))
          : (d = y[6]),
        y[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, a.jsx)(r.OO, {
              children: (0, a.jsx)(r.c7, {
                title: d,
                subtitle: (0, a.jsx)(o.rr, {
                  children: (0, a.jsx)(s.A, {
                    id: "settings.unsavedChanges.discardDescription",
                    defaultMessage: "You have unsaved changes. If you leave now, your changes will be lost.",
                  }),
                }),
              }),
            })),
            (y[7] = u))
          : (u = y[7]),
        y[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, a.jsx)(s.A, { id: "settings.unsavedChanges.keepEditing", defaultMessage: "Keep editing" })),
            (y[8] = p))
          : (p = y[8]),
        y[9] !== v
          ? ((h = (0, a.jsx)(l.$, { color: "secondary", type: "button", onClick: v, children: p })),
            (y[9] = v),
            (y[10] = h))
          : (h = y[10]),
        y[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, a.jsx)(l.$, {
              color: "danger",
              type: "submit",
              children: (0, a.jsx)(s.A, { id: "settings.unsavedChanges.discard", defaultMessage: "Discard changes" }),
            })),
            (y[11] = m))
          : (m = y[11]),
        y[12] !== h
          ? ((g = (0, a.jsx)(r.OO, { children: (0, a.jsxs)(r.Es, { children: [h, m] }) })), (y[12] = h), (y[13] = g))
          : (g = y[13]),
        y[14] !== c || y[15] !== g
          ? ((_ = (0, a.jsxs)(r.R4, { as: "form", onSubmit: c, children: [u, g] })),
            (y[14] = c),
            (y[15] = g),
            (y[16] = _))
          : (_ = y[16]),
        y[17] !== b || y[18] !== t || y[19] !== _ || y[20] !== n
          ? ((f = (0, a.jsx)(o.lG, {
              open: b,
              contentProps: t,
              showDialogClose: !1,
              size: "compact",
              onOpenChange: n,
              children: _,
            })),
            (y[17] = b),
            (y[18] = t),
            (y[19] = _),
            (y[20] = n),
            (y[21] = f))
          : (f = y[21]),
        f
      )
    }
    n.d(
      t,
      {},
      {
        W: function (e) {
          let t,
            n,
            s = (0, i.c)(7),
            { pendingNavigation: l, onClearPendingNavigation: o } = e,
            r = null != l
          return (
            s[0] !== o || s[1] !== l
              ? ((t = () => {
                  ;(o(), l?.())
                }),
                (s[0] = o),
                (s[1] = l),
                (s[2] = t))
              : (t = s[2]),
            s[3] !== o || s[4] !== r || s[5] !== t
              ? ((n = (0, a.jsx)(c, { open: r, onKeepEditing: o, onDiscard: t })),
                (s[3] = o),
                (s[4] = r),
                (s[5] = t),
                (s[6] = n))
              : (n = s[6]),
            n
          )
        },
        u: c,
      },
    )
  },
  RiLw(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      s = n("JyQW"),
      l = n("on57"),
      o = n("AApV"),
      r = n("VsZQ"),
      c = n("Uokk"),
      d = n("bVeK"),
      u = n("UxN3"),
      p = n("Y3Vu"),
      h = n("KzPV"),
      m = n("Pyoj")
    let g = (0, a.jsx)(u.b5, { className: m.A.shareIcon, icon: { 16: d.T7p, 20: d._Ui } })
    n.d(
      t,
      {},
      {
        c: function (e) {
          let t,
            n,
            d,
            u,
            _,
            f,
            y,
            b,
            v = (0, i.c)(28)
          v[0] !== e
            ? (({ children: t, className: n, facepile: d, iconOnly: _, leading: f, ...u } = e),
              (v[0] = e),
              (v[1] = t),
              (v[2] = n),
              (v[3] = d),
              (v[4] = u),
              (v[5] = _),
              (v[6] = f))
            : ((t = v[1]), (n = v[2]), (d = v[3]), (u = v[4]), (_ = v[5]), (f = v[6]))
          let x = void 0 !== _ && _,
            E = void 0 === f ? g : f,
            S = (0, r.A)(),
            A = (0, o.useContext)(h.BY)?.share === "icon"
          if (x || A) {
            let e,
              t,
              i,
              o,
              r = A ? null : d
            v[7] !== S
              ? ((e = S.formatMessage({ id: "artifactViewer.share", defaultMessage: "Share" })), (v[7] = S), (v[8] = e))
              : (e = v[8])
            let c = e,
              h = null != r && m.A.iconShareWithFacepile
            v[9] !== n || v[10] !== h ? ((t = (0, l.A)(n, h)), (v[9] = n), (v[10] = h), (v[11] = t)) : (t = v[11])
            let _ = null == r
            return (
              v[12] !== c || v[13] !== r || v[14] !== u || v[15] !== t || v[16] !== _
                ? ((i = (0, a.jsxs)(p.DW, {
                    focusRing: "inset",
                    ...u,
                    className: t,
                    uniform: _,
                    "aria-label": c,
                    children: [r, g],
                  })),
                  (v[12] = c),
                  (v[13] = r),
                  (v[14] = u),
                  (v[15] = t),
                  (v[16] = _),
                  (v[17] = i))
                : (i = v[17]),
              v[18] !== c || v[19] !== i
                ? ((o = (0, a.jsx)(s.m, { content: c, children: i })), (v[18] = c), (v[19] = i), (v[20] = o))
                : (o = v[20]),
              o
            )
          }
          return (
            v[21] === Symbol.for("react.memo_cache_sentinel")
              ? ((y = (0, a.jsx)("span", {
                  "data-page-share-label": !0,
                  "data-tooltip-visibility-target": !0,
                  "data-tooltip-enablement-target": !0,
                  "data-viewer-header-collapsible": !0,
                  className: "overflow-hidden whitespace-nowrap",
                  children: (0, a.jsx)(c.A, { id: "artifactViewer.share", defaultMessage: "Share" }),
                })),
                (v[21] = y))
              : (y = v[21]),
            v[22] !== t || v[23] !== n || v[24] !== d || v[25] !== E || v[26] !== u
              ? ((b = (0, a.jsxs)(p.DW, { focusRing: "inset", className: n, ...u, children: [E, d, y, t] })),
                (v[22] = t),
                (v[23] = n),
                (v[24] = d),
                (v[25] = E),
                (v[26] = u),
                (v[27] = b))
              : (b = v[27]),
            b
          )
        },
      },
    )
  },
  XChj(e, t, n) {
    let a = (0, n("xvF4").a)({
      name: "arrow-down-line-horizontal-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 2.307861, y: 2.141113, width: 11.383789, height: 11.717773 },
        visualBounds: { x: 2.307861, y: 2.141113, width: 11.383789, height: 11.717773 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.307861, y: 2.141113, width: 11.383789, height: 11.717773 },
        center: { x: 7.999756, y: 7.999999 },
        insets: { top: 2.141113, right: 2.30835, bottom: 2.141114, left: 2.307861 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999756, y: 7.999999 }, foreground: { x: 7.999756, y: 7.999999 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M13.1625 12.8125c0.2875 0 0.525 0.225 0.525 0.525 0 0.2875-0.2375 0.525-0.525 0.525h-10.325c-0.3 0-0.525-0.2375-0.525-0.525 0-0.3 0.225-0.525 0.525-0.525h10.325z" fill="currentColor"/> <path d="M8 2.1375c0.2875 0 0.525 0.2375 0.525 0.525v6.0625l2.4375-2.425c0.2-0.2125 0.5375-0.2125 0.7375 0 0.2125 0.2 0.2125 0.5375 0 0.7375l-2.975 2.975c-0.4 0.4-1.05 0.4-1.45 0l-2.975-2.975c-0.2125-0.2-0.2125-0.5375 0-0.7375 0.2-0.2125 0.5375-0.2125 0.7375 0l2.4375 2.4375v-6.075c0-0.2875 0.2375-0.525 0.525-0.525z" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { R: a })
  },
  Y5dp(e, t, n) {
    let a = (0, n("xvF4").a)({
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
    n.d(t, {}, { x: a })
  },
  H8WA(e, t, n) {
    let a = (0, n("xvF4").a)({
      name: "building-light-12",
      canvas: {
        width: 12,
        height: 12,
        viewBox: "0 0 12 12",
        frame: { x: 0, y: 0, width: 12, height: 12 },
        inkBounds: { x: 0.599609, y: 1.599609, width: 10.800781, height: 8.800781 },
        visualBounds: { x: 0.599609, y: 1.599609, width: 10.800781, height: 8.800781 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.599609, y: 1.599609, width: 10.800781, height: 8.800781 },
        center: { x: 6, y: 6 },
        insets: { top: 1.599609, right: 0.59961, bottom: 1.59961, left: 0.599609 },
        anchors: { frame: { x: 6, y: 6 }, ink: { x: 6, y: 6 }, foreground: { x: 6, y: 6 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M9.6 4.996875c0-0.328125-0.271875-0.6-0.6-0.6h-1.603125v5.203125h2.203125v-4.603125zM6.6 3c0-0.328125-0.271875-0.6-0.6-0.6h-3c-0.328125 0-0.6 0.271875-0.6 0.6v6.6h1.696875v-1.096875c0-0.225 0.178125-0.403125 0.403125-0.403125 0.225 0 0.403125 0.178125 0.403125 0.403125v1.096875h1.696875v-6.6zM7.396875 3.6h1.603125c0.76875 0 1.396875 0.628125 1.396875 1.396875v4.603125h0.6c0.225 0 0.403125 0.178125 0.403125 0.403125 0 0.215625-0.178125 0.39375-0.403125 0.39375h-9.99375c-0.225 0-0.403125-0.178125-0.403125-0.39375 0-0.225 0.178125-0.403125 0.403125-0.403125h0.6v-6.6c0-0.76875 0.628125-1.396875 1.396875-1.396875h3c0.76875 0 1.396875 0.628125 1.396875 1.396875v0.6z" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { i: a })
  },
  eVXa(e, t, n) {
    let a = (0, n("xvF4").a)({
      name: "document-badge-magnifyingglass-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 3.016602, y: 2.251465, width: 15.150635, height: 16.775635 },
        visualBounds: { x: 3.016602, y: 2.251465, width: 15.150635, height: 16.775635 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.016602, y: 2.251465, width: 15.150635, height: 16.775635 },
        center: { x: 10.59192, y: 10.639283 },
        insets: { top: 2.251465, right: 1.832763, bottom: 0.9729, left: 3.016602 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 10.59192, y: 10.639283 },
          foreground: { x: 10.59192, y: 10.639283 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M13.59375 11c1.89063 0 3.42188 1.53125 3.42188 3.4375 0 0.70313-0.20313 1.375-0.57813 1.92188l1.53125 1.53125c0.26563 0.26562 0.26563 0.6875 0 0.9375-0.25 0.26562-0.67187 0.26562-0.9375 0l-1.54687-1.53125c-0.53125 0.35937-1.1875 0.57812-1.89063 0.57812-1.90625 0-3.4375-1.54687-3.4375-3.4375 0-1.90625 1.53125-3.4375 3.4375-3.4375zM13.59375 12.32813c-1.17187 0-2.10937 0.9375-2.10937 2.10937 0 1.15625 0.9375 2.10938 2.10937 2.10938 1.15625 0 2.09375-0.95313 2.09375-2.10938 0-1.17187-0.9375-2.10937-2.09375-2.10937z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M11.8125 2.25c0.84375 0 1.64063 0.32813 2.23438 0.92188l1.875 1.875c0.59375 0.59375 0.92187 1.40625 0.92187 2.23437v1.79688c0 0.375-0.29687 0.67187-0.65625 0.67187-0.375 0-0.67187-0.29687-0.67187-0.67187v-0.5h-2.09375c-1.29688 0-2.34375-1.04688-2.34375-2.32813v-2.67187h-4.89063c-1.01562 0-1.84375 0.82812-1.84375 1.84375v9.15625c0 1.01562 0.82813 1.84375 1.84375 1.84375h2c0.35938 0 0.65625 0.29687 0.65625 0.65625 0 0.375-0.29687 0.67187-0.65625 0.67187h-2c-1.75 0-3.17187-1.42187-3.17187-3.17187v-9.15625c0-1.75 1.42187-3.17188 3.17187-3.17188h5.625zM12.42188 6.25c0 0.54688 0.4375 1 1 1h2.09375c-0.01563-0.46875-0.20313-0.92187-0.53125-1.26562l-1.875-1.85938c-0.20313-0.20312-0.4375-0.34375-0.6875-0.4375v2.5625z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { a: a })
  },
  LhfU(e, t, n) {
    let a = (0, n("xvF4").a)({
      name: "newspaper-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.834961, y: 2.668213, width: 16.330078, height: 14.663086 },
        visualBounds: { x: 1.834961, y: 2.668213, width: 16.330078, height: 14.663086 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.834961, y: 2.668213, width: 16.330078, height: 14.663086 },
        center: { x: 10, y: 9.999756 },
        insets: { top: 2.668213, right: 1.834961, bottom: 2.668701, left: 1.834961 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 9.999756 }, foreground: { x: 10, y: 9.999756 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M14.17188 12.67188c0.35937 0 0.65625 0.29687 0.65625 0.65625 0 0.375-0.29688 0.67187-0.65625 0.67187h-8.34375c-0.35938 0-0.65625-0.29687-0.65625-0.67187 0-0.35938 0.29687-0.65625 0.65625-0.65625h8.34375z" fill="currentColor"/> <path d="M8.75 6c0.59375 0 1.07813 0.48438 1.07813 1.07813v2.5c0 0.60937-0.48438 1.09375-1.07813 1.09375h-2.5c-0.59375 0-1.07812-0.48438-1.07812-1.09375v-2.5c0-0.59375 0.48437-1.07813 1.07812-1.07813h2.5zM6.5 9.32813h2v-2h-2v2z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M14.17188 9.32813c0.35937 0 0.65625 0.3125 0.65625 0.67187 0 0.375-0.29688 0.67188-0.65625 0.67188h-2.09375c-0.35938 0-0.65625-0.29688-0.65625-0.67188 0-0.35937 0.29687-0.67187 0.65625-0.67187h2.09375z" fill="currentColor"/> <path d="M14.17188 6c0.35937 0 0.65625 0.29688 0.65625 0.67188 0 0.35937-0.29688 0.65625-0.65625 0.65625h-2.09375c-0.35938 0-0.65625-0.29688-0.65625-0.65625 0-0.375 0.29687-0.67188 0.65625-0.67188h2.09375z" fill="currentColor"/> <path d="M15.17188 2.67188c1.65625 0 3 1.34375 3 3v8.65625c0 1.65625-1.34375 3-3 3h-10.34375c-1.65625 0-3-1.34375-3-3v-8.65625c0-1.65625 1.34375-3 3-3h10.34375zM4.82813 4c-0.92188 0-1.65625 0.75-1.65625 1.67188v8.65625c0 0.92187 0.73437 1.67187 1.65625 1.67187h10.34375c0.92187 0 1.65625-0.75 1.65625-1.67187v-8.65625c0-0.92188-0.73438-1.67188-1.65625-1.67188h-10.34375z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { _: a })
  },
  abZZ(e, t, n) {
    n.d(
      t,
      {},
      {
        A: function (e, t) {
          let n = t || {}
          return ("" === e[e.length - 1] ? [...e, ""] : e)
            .join((n.padRight ? " " : "") + "," + (!1 === n.padLeft ? "" : " "))
            .trim()
        },
        q: function (e) {
          let t = [],
            n = String(e || ""),
            a = n.indexOf(","),
            i = 0,
            s = !1
          for (; !s;) {
            ;-1 === a && ((a = n.length), (s = !0))
            let e = n.slice(i, a).trim()
            ;((e || !s) && t.push(e), (i = a + 1), (a = n.indexOf(",", i)))
          }
          return t
        },
      },
    )
  },
  N3yO(e, t, n) {
    let a = /[ \t\n\f\r]/g
    function i(e) {
      return "" === e.replace(a, "")
    }
    n.d(
      t,
      {},
      {
        m: function (e) {
          return "object" == typeof e ? "text" === e.type && i(e.value) : i(e)
        },
      },
    )
  },
  m9mV(e, t, n) {
    n.d(t, { qy: () => f, JW: () => y })
    class a {
      constructor(e, t, n) {
        ;((this.normal = t), (this.property = e), n && (this.space = n))
      }
    }
    function i(e, t) {
      let n = {},
        i = {}
      for (let t of e) (Object.assign(n, t.property), Object.assign(i, t.normal))
      return new a(n, i, t)
    }
    ;((a.prototype.normal = {}), (a.prototype.property = {}), (a.prototype.space = void 0))
    var s = n("Ob7y"),
      l = n("ZMYE")
    function o(e) {
      let t = {},
        n = {}
      for (let [a, i] of Object.entries(e.properties)) {
        let o = new l.E(a, e.transform(e.attributes || {}, a), i, e.space)
        ;(e.mustUseProperty && e.mustUseProperty.includes(a) && (o.mustUseProperty = !0),
          (t[a] = o),
          (n[(0, s.S)(a)] = a),
          (n[(0, s.S)(o.attribute)] = a))
      }
      return new a(t, n, e.space)
    }
    var r = n("MFgg")
    let c = o({
      properties: {
        ariaActiveDescendant: null,
        ariaAtomic: r.booleanish,
        ariaAutoComplete: null,
        ariaBusy: r.booleanish,
        ariaChecked: r.booleanish,
        ariaColCount: r.number,
        ariaColIndex: r.number,
        ariaColSpan: r.number,
        ariaControls: r.spaceSeparated,
        ariaCurrent: null,
        ariaDescribedBy: r.spaceSeparated,
        ariaDetails: null,
        ariaDisabled: r.booleanish,
        ariaDropEffect: r.spaceSeparated,
        ariaErrorMessage: null,
        ariaExpanded: r.booleanish,
        ariaFlowTo: r.spaceSeparated,
        ariaGrabbed: r.booleanish,
        ariaHasPopup: null,
        ariaHidden: r.booleanish,
        ariaInvalid: null,
        ariaKeyShortcuts: null,
        ariaLabel: null,
        ariaLabelledBy: r.spaceSeparated,
        ariaLevel: r.number,
        ariaLive: null,
        ariaModal: r.booleanish,
        ariaMultiLine: r.booleanish,
        ariaMultiSelectable: r.booleanish,
        ariaOrientation: null,
        ariaOwns: r.spaceSeparated,
        ariaPlaceholder: null,
        ariaPosInSet: r.number,
        ariaPressed: r.booleanish,
        ariaReadOnly: r.booleanish,
        ariaRelevant: null,
        ariaRequired: r.booleanish,
        ariaRoleDescription: r.spaceSeparated,
        ariaRowCount: r.number,
        ariaRowIndex: r.number,
        ariaRowSpan: r.number,
        ariaSelected: r.booleanish,
        ariaSetSize: r.number,
        ariaSort: null,
        ariaValueMax: r.number,
        ariaValueMin: r.number,
        ariaValueNow: r.number,
        ariaValueText: null,
        role: null,
      },
      transform: (e, t) => ("role" === t ? t : "aria-" + t.slice(4).toLowerCase()),
    })
    function d(e, t) {
      return t in e ? e[t] : t
    }
    function u(e, t) {
      return d(e, t.toLowerCase())
    }
    let p = o({
        attributes: { acceptcharset: "accept-charset", classname: "class", htmlfor: "for", httpequiv: "http-equiv" },
        mustUseProperty: ["checked", "multiple", "muted", "selected"],
        properties: {
          abbr: null,
          accept: r.commaSeparated,
          acceptCharset: r.spaceSeparated,
          accessKey: r.spaceSeparated,
          action: null,
          allow: null,
          allowFullScreen: r.boolean,
          allowPaymentRequest: r.boolean,
          allowUserMedia: r.boolean,
          alpha: r.boolean,
          alt: null,
          as: null,
          async: r.boolean,
          autoCapitalize: null,
          autoComplete: r.spaceSeparated,
          autoFocus: r.boolean,
          autoPlay: r.boolean,
          blocking: r.spaceSeparated,
          capture: null,
          charSet: null,
          checked: r.boolean,
          cite: null,
          className: r.spaceSeparated,
          closedBy: null,
          colorSpace: null,
          cols: r.number,
          colSpan: r.number,
          command: null,
          commandFor: null,
          content: null,
          contentEditable: r.booleanish,
          controls: r.boolean,
          controlsList: r.spaceSeparated,
          coords: r.number | r.commaSeparated,
          crossOrigin: null,
          data: null,
          dateTime: null,
          decoding: null,
          default: r.boolean,
          defer: r.boolean,
          dir: null,
          dirName: null,
          disabled: r.boolean,
          download: r.overloadedBoolean,
          draggable: r.booleanish,
          encType: null,
          enterKeyHint: null,
          fetchPriority: null,
          form: null,
          formAction: null,
          formEncType: null,
          formMethod: null,
          formNoValidate: r.boolean,
          formTarget: null,
          headers: r.spaceSeparated,
          height: r.number,
          hidden: r.overloadedBoolean,
          high: r.number,
          href: null,
          hrefLang: null,
          htmlFor: r.spaceSeparated,
          httpEquiv: r.spaceSeparated,
          id: null,
          imageSizes: null,
          imageSrcSet: null,
          inert: r.boolean,
          inputMode: null,
          integrity: null,
          is: null,
          isMap: r.boolean,
          itemId: null,
          itemProp: r.spaceSeparated,
          itemRef: r.spaceSeparated,
          itemScope: r.boolean,
          itemType: r.spaceSeparated,
          kind: null,
          label: null,
          lang: null,
          language: null,
          list: null,
          loading: null,
          loop: r.boolean,
          low: r.number,
          manifest: null,
          max: null,
          maxLength: r.number,
          media: null,
          method: null,
          min: null,
          minLength: r.number,
          multiple: r.boolean,
          muted: r.boolean,
          name: null,
          nonce: null,
          noModule: r.boolean,
          noValidate: r.boolean,
          onAbort: null,
          onAfterPrint: null,
          onAuxClick: null,
          onBeforeMatch: null,
          onBeforePrint: null,
          onBeforeToggle: null,
          onBeforeUnload: null,
          onBlur: null,
          onCancel: null,
          onCanPlay: null,
          onCanPlayThrough: null,
          onChange: null,
          onClick: null,
          onClose: null,
          onContextLost: null,
          onContextMenu: null,
          onContextRestored: null,
          onCopy: null,
          onCueChange: null,
          onCut: null,
          onDblClick: null,
          onDrag: null,
          onDragEnd: null,
          onDragEnter: null,
          onDragExit: null,
          onDragLeave: null,
          onDragOver: null,
          onDragStart: null,
          onDrop: null,
          onDurationChange: null,
          onEmptied: null,
          onEnded: null,
          onError: null,
          onFocus: null,
          onFormData: null,
          onHashChange: null,
          onInput: null,
          onInvalid: null,
          onKeyDown: null,
          onKeyPress: null,
          onKeyUp: null,
          onLanguageChange: null,
          onLoad: null,
          onLoadedData: null,
          onLoadedMetadata: null,
          onLoadEnd: null,
          onLoadStart: null,
          onMessage: null,
          onMessageError: null,
          onMouseDown: null,
          onMouseEnter: null,
          onMouseLeave: null,
          onMouseMove: null,
          onMouseOut: null,
          onMouseOver: null,
          onMouseUp: null,
          onOffline: null,
          onOnline: null,
          onPageHide: null,
          onPageShow: null,
          onPaste: null,
          onPause: null,
          onPlay: null,
          onPlaying: null,
          onPopState: null,
          onProgress: null,
          onRateChange: null,
          onRejectionHandled: null,
          onReset: null,
          onResize: null,
          onScroll: null,
          onScrollEnd: null,
          onSecurityPolicyViolation: null,
          onSeeked: null,
          onSeeking: null,
          onSelect: null,
          onSlotChange: null,
          onStalled: null,
          onStorage: null,
          onSubmit: null,
          onSuspend: null,
          onTimeUpdate: null,
          onToggle: null,
          onUnhandledRejection: null,
          onUnload: null,
          onVolumeChange: null,
          onWaiting: null,
          onWheel: null,
          open: r.boolean,
          optimum: r.number,
          pattern: null,
          ping: r.spaceSeparated,
          placeholder: null,
          playsInline: r.boolean,
          popover: null,
          popoverTarget: null,
          popoverTargetAction: null,
          poster: null,
          preload: null,
          readOnly: r.boolean,
          referrerPolicy: null,
          rel: r.spaceSeparated,
          required: r.boolean,
          reversed: r.boolean,
          rows: r.number,
          rowSpan: r.number,
          sandbox: r.spaceSeparated,
          scope: null,
          scoped: r.boolean,
          seamless: r.boolean,
          selected: r.boolean,
          shadowRootClonable: r.boolean,
          shadowRootCustomElementRegistry: r.boolean,
          shadowRootDelegatesFocus: r.boolean,
          shadowRootMode: null,
          shadowRootSerializable: r.boolean,
          shape: null,
          size: r.number,
          sizes: null,
          slot: null,
          span: r.number,
          spellCheck: r.booleanish,
          src: null,
          srcDoc: null,
          srcLang: null,
          srcSet: null,
          start: r.number,
          step: null,
          style: null,
          tabIndex: r.number,
          target: null,
          title: null,
          translate: null,
          type: null,
          typeMustMatch: r.boolean,
          useMap: null,
          value: r.booleanish,
          width: r.number,
          wrap: null,
          writingSuggestions: null,
          align: null,
          aLink: null,
          archive: r.spaceSeparated,
          axis: null,
          background: null,
          bgColor: null,
          border: r.number,
          borderColor: null,
          bottomMargin: r.number,
          cellPadding: null,
          cellSpacing: null,
          char: null,
          charOff: null,
          classId: null,
          clear: null,
          code: null,
          codeBase: null,
          codeType: null,
          color: null,
          compact: r.boolean,
          declare: r.boolean,
          event: null,
          face: null,
          frame: null,
          frameBorder: null,
          hSpace: r.number,
          leftMargin: r.number,
          link: null,
          longDesc: null,
          lowSrc: null,
          marginHeight: r.number,
          marginWidth: r.number,
          noResize: r.boolean,
          noHref: r.boolean,
          noShade: r.boolean,
          noWrap: r.boolean,
          object: null,
          profile: null,
          prompt: null,
          rev: null,
          rightMargin: r.number,
          rules: null,
          scheme: null,
          scrolling: r.booleanish,
          standby: null,
          summary: null,
          text: null,
          topMargin: r.number,
          valueType: null,
          version: null,
          vAlign: null,
          vLink: null,
          vSpace: r.number,
          allowTransparency: null,
          autoCorrect: null,
          autoSave: null,
          credentialless: r.boolean,
          disablePictureInPicture: r.boolean,
          disableRemotePlayback: r.boolean,
          exportParts: r.commaSeparated,
          part: r.spaceSeparated,
          prefix: null,
          property: null,
          results: r.number,
          security: null,
          unselectable: null,
        },
        space: "html",
        transform: u,
      }),
      h = o({
        attributes: {
          accentHeight: "accent-height",
          alignmentBaseline: "alignment-baseline",
          arabicForm: "arabic-form",
          baselineShift: "baseline-shift",
          capHeight: "cap-height",
          className: "class",
          clipPath: "clip-path",
          clipRule: "clip-rule",
          colorInterpolation: "color-interpolation",
          colorInterpolationFilters: "color-interpolation-filters",
          colorProfile: "color-profile",
          colorRendering: "color-rendering",
          crossOrigin: "crossorigin",
          dataType: "datatype",
          dominantBaseline: "dominant-baseline",
          enableBackground: "enable-background",
          fillOpacity: "fill-opacity",
          fillRule: "fill-rule",
          floodColor: "flood-color",
          floodOpacity: "flood-opacity",
          fontFamily: "font-family",
          fontSize: "font-size",
          fontSizeAdjust: "font-size-adjust",
          fontStretch: "font-stretch",
          fontStyle: "font-style",
          fontVariant: "font-variant",
          fontWeight: "font-weight",
          glyphName: "glyph-name",
          glyphOrientationHorizontal: "glyph-orientation-horizontal",
          glyphOrientationVertical: "glyph-orientation-vertical",
          hrefLang: "hreflang",
          horizAdvX: "horiz-adv-x",
          horizOriginX: "horiz-origin-x",
          horizOriginY: "horiz-origin-y",
          imageRendering: "image-rendering",
          letterSpacing: "letter-spacing",
          lightingColor: "lighting-color",
          markerEnd: "marker-end",
          markerMid: "marker-mid",
          markerStart: "marker-start",
          maskType: "mask-type",
          navDown: "nav-down",
          navDownLeft: "nav-down-left",
          navDownRight: "nav-down-right",
          navLeft: "nav-left",
          navNext: "nav-next",
          navPrev: "nav-prev",
          navRight: "nav-right",
          navUp: "nav-up",
          navUpLeft: "nav-up-left",
          navUpRight: "nav-up-right",
          onAbort: "onabort",
          onActivate: "onactivate",
          onAfterPrint: "onafterprint",
          onBeforePrint: "onbeforeprint",
          onBegin: "onbegin",
          onCancel: "oncancel",
          onCanPlay: "oncanplay",
          onCanPlayThrough: "oncanplaythrough",
          onChange: "onchange",
          onClick: "onclick",
          onClose: "onclose",
          onCopy: "oncopy",
          onCueChange: "oncuechange",
          onCut: "oncut",
          onDblClick: "ondblclick",
          onDrag: "ondrag",
          onDragEnd: "ondragend",
          onDragEnter: "ondragenter",
          onDragExit: "ondragexit",
          onDragLeave: "ondragleave",
          onDragOver: "ondragover",
          onDragStart: "ondragstart",
          onDrop: "ondrop",
          onDurationChange: "ondurationchange",
          onEmptied: "onemptied",
          onEnd: "onend",
          onEnded: "onended",
          onError: "onerror",
          onFocus: "onfocus",
          onFocusIn: "onfocusin",
          onFocusOut: "onfocusout",
          onHashChange: "onhashchange",
          onInput: "oninput",
          onInvalid: "oninvalid",
          onKeyDown: "onkeydown",
          onKeyPress: "onkeypress",
          onKeyUp: "onkeyup",
          onLoad: "onload",
          onLoadedData: "onloadeddata",
          onLoadedMetadata: "onloadedmetadata",
          onLoadStart: "onloadstart",
          onMessage: "onmessage",
          onMouseDown: "onmousedown",
          onMouseEnter: "onmouseenter",
          onMouseLeave: "onmouseleave",
          onMouseMove: "onmousemove",
          onMouseOut: "onmouseout",
          onMouseOver: "onmouseover",
          onMouseUp: "onmouseup",
          onMouseWheel: "onmousewheel",
          onOffline: "onoffline",
          onOnline: "ononline",
          onPageHide: "onpagehide",
          onPageShow: "onpageshow",
          onPaste: "onpaste",
          onPause: "onpause",
          onPlay: "onplay",
          onPlaying: "onplaying",
          onPopState: "onpopstate",
          onProgress: "onprogress",
          onRateChange: "onratechange",
          onRepeat: "onrepeat",
          onReset: "onreset",
          onResize: "onresize",
          onScroll: "onscroll",
          onSeeked: "onseeked",
          onSeeking: "onseeking",
          onSelect: "onselect",
          onShow: "onshow",
          onStalled: "onstalled",
          onStorage: "onstorage",
          onSubmit: "onsubmit",
          onSuspend: "onsuspend",
          onTimeUpdate: "ontimeupdate",
          onToggle: "ontoggle",
          onUnload: "onunload",
          onVolumeChange: "onvolumechange",
          onWaiting: "onwaiting",
          onZoom: "onzoom",
          overlinePosition: "overline-position",
          overlineThickness: "overline-thickness",
          paintOrder: "paint-order",
          panose1: "panose-1",
          pointerEvents: "pointer-events",
          referrerPolicy: "referrerpolicy",
          renderingIntent: "rendering-intent",
          shapeRendering: "shape-rendering",
          stopColor: "stop-color",
          stopOpacity: "stop-opacity",
          strikethroughPosition: "strikethrough-position",
          strikethroughThickness: "strikethrough-thickness",
          strokeDashArray: "stroke-dasharray",
          strokeDashOffset: "stroke-dashoffset",
          strokeLineCap: "stroke-linecap",
          strokeLineJoin: "stroke-linejoin",
          strokeMiterLimit: "stroke-miterlimit",
          strokeOpacity: "stroke-opacity",
          strokeWidth: "stroke-width",
          tabIndex: "tabindex",
          textAnchor: "text-anchor",
          textDecoration: "text-decoration",
          textRendering: "text-rendering",
          transformOrigin: "transform-origin",
          typeOf: "typeof",
          underlinePosition: "underline-position",
          underlineThickness: "underline-thickness",
          unicodeBidi: "unicode-bidi",
          unicodeRange: "unicode-range",
          unitsPerEm: "units-per-em",
          vAlphabetic: "v-alphabetic",
          vHanging: "v-hanging",
          vIdeographic: "v-ideographic",
          vMathematical: "v-mathematical",
          vectorEffect: "vector-effect",
          vertAdvY: "vert-adv-y",
          vertOriginX: "vert-origin-x",
          vertOriginY: "vert-origin-y",
          wordSpacing: "word-spacing",
          writingMode: "writing-mode",
          xHeight: "x-height",
          playbackOrder: "playbackorder",
          timelineBegin: "timelinebegin",
        },
        properties: {
          about: r.commaOrSpaceSeparated,
          accentHeight: r.number,
          accumulate: null,
          additive: null,
          alignmentBaseline: null,
          alphabetic: r.number,
          amplitude: r.number,
          arabicForm: null,
          ascent: r.number,
          attributeName: null,
          attributeType: null,
          azimuth: r.number,
          bandwidth: null,
          baselineShift: null,
          baseFrequency: null,
          baseProfile: null,
          bbox: null,
          begin: null,
          bias: r.number,
          by: null,
          calcMode: null,
          capHeight: r.number,
          className: r.spaceSeparated,
          clip: null,
          clipPath: null,
          clipPathUnits: null,
          clipRule: null,
          color: null,
          colorInterpolation: null,
          colorInterpolationFilters: null,
          colorProfile: null,
          colorRendering: null,
          content: null,
          contentScriptType: null,
          contentStyleType: null,
          crossOrigin: null,
          cursor: null,
          cx: null,
          cy: null,
          d: null,
          dataType: null,
          defaultAction: null,
          descent: r.number,
          diffuseConstant: r.number,
          direction: null,
          display: null,
          dur: null,
          divisor: r.number,
          dominantBaseline: null,
          download: r.boolean,
          dx: null,
          dy: null,
          edgeMode: null,
          editable: null,
          elevation: r.number,
          enableBackground: null,
          end: null,
          event: null,
          exponent: r.number,
          externalResourcesRequired: null,
          fill: null,
          fillOpacity: r.number,
          fillRule: null,
          filter: null,
          filterRes: null,
          filterUnits: null,
          floodColor: null,
          floodOpacity: null,
          focusable: null,
          focusHighlight: null,
          fontFamily: null,
          fontSize: null,
          fontSizeAdjust: null,
          fontStretch: null,
          fontStyle: null,
          fontVariant: null,
          fontWeight: null,
          format: null,
          fr: null,
          from: null,
          fx: null,
          fy: null,
          g1: r.commaSeparated,
          g2: r.commaSeparated,
          glyphName: r.commaSeparated,
          glyphOrientationHorizontal: null,
          glyphOrientationVertical: null,
          glyphRef: null,
          gradientTransform: null,
          gradientUnits: null,
          handler: null,
          hanging: r.number,
          hatchContentUnits: null,
          hatchUnits: null,
          height: null,
          href: null,
          hrefLang: null,
          horizAdvX: r.number,
          horizOriginX: r.number,
          horizOriginY: r.number,
          id: null,
          ideographic: r.number,
          imageRendering: null,
          initialVisibility: null,
          in: null,
          in2: null,
          intercept: r.number,
          k: r.number,
          k1: r.number,
          k2: r.number,
          k3: r.number,
          k4: r.number,
          kernelMatrix: r.commaOrSpaceSeparated,
          kernelUnitLength: null,
          keyPoints: null,
          keySplines: null,
          keyTimes: null,
          kerning: null,
          lang: null,
          lengthAdjust: null,
          letterSpacing: null,
          lightingColor: null,
          limitingConeAngle: r.number,
          local: null,
          markerEnd: null,
          markerMid: null,
          markerStart: null,
          markerHeight: null,
          markerUnits: null,
          markerWidth: null,
          mask: null,
          maskContentUnits: null,
          maskType: null,
          maskUnits: null,
          mathematical: null,
          max: null,
          media: null,
          mediaCharacterEncoding: null,
          mediaContentEncodings: null,
          mediaSize: r.number,
          mediaTime: null,
          method: null,
          min: null,
          mode: null,
          name: null,
          navDown: null,
          navDownLeft: null,
          navDownRight: null,
          navLeft: null,
          navNext: null,
          navPrev: null,
          navRight: null,
          navUp: null,
          navUpLeft: null,
          navUpRight: null,
          numOctaves: null,
          observer: null,
          offset: null,
          onAbort: null,
          onActivate: null,
          onAfterPrint: null,
          onBeforePrint: null,
          onBegin: null,
          onCancel: null,
          onCanPlay: null,
          onCanPlayThrough: null,
          onChange: null,
          onClick: null,
          onClose: null,
          onCopy: null,
          onCueChange: null,
          onCut: null,
          onDblClick: null,
          onDrag: null,
          onDragEnd: null,
          onDragEnter: null,
          onDragExit: null,
          onDragLeave: null,
          onDragOver: null,
          onDragStart: null,
          onDrop: null,
          onDurationChange: null,
          onEmptied: null,
          onEnd: null,
          onEnded: null,
          onError: null,
          onFocus: null,
          onFocusIn: null,
          onFocusOut: null,
          onHashChange: null,
          onInput: null,
          onInvalid: null,
          onKeyDown: null,
          onKeyPress: null,
          onKeyUp: null,
          onLoad: null,
          onLoadedData: null,
          onLoadedMetadata: null,
          onLoadStart: null,
          onMessage: null,
          onMouseDown: null,
          onMouseEnter: null,
          onMouseLeave: null,
          onMouseMove: null,
          onMouseOut: null,
          onMouseOver: null,
          onMouseUp: null,
          onMouseWheel: null,
          onOffline: null,
          onOnline: null,
          onPageHide: null,
          onPageShow: null,
          onPaste: null,
          onPause: null,
          onPlay: null,
          onPlaying: null,
          onPopState: null,
          onProgress: null,
          onRateChange: null,
          onRepeat: null,
          onReset: null,
          onResize: null,
          onScroll: null,
          onSeeked: null,
          onSeeking: null,
          onSelect: null,
          onShow: null,
          onStalled: null,
          onStorage: null,
          onSubmit: null,
          onSuspend: null,
          onTimeUpdate: null,
          onToggle: null,
          onUnload: null,
          onVolumeChange: null,
          onWaiting: null,
          onZoom: null,
          opacity: null,
          operator: null,
          order: null,
          orient: null,
          orientation: null,
          origin: null,
          overflow: null,
          overlay: null,
          overlinePosition: r.number,
          overlineThickness: r.number,
          paintOrder: null,
          panose1: null,
          path: null,
          pathLength: r.number,
          patternContentUnits: null,
          patternTransform: null,
          patternUnits: null,
          phase: null,
          ping: r.spaceSeparated,
          pitch: null,
          playbackOrder: null,
          pointerEvents: null,
          points: null,
          pointsAtX: r.number,
          pointsAtY: r.number,
          pointsAtZ: r.number,
          preserveAlpha: null,
          preserveAspectRatio: null,
          primitiveUnits: null,
          propagate: null,
          property: r.commaOrSpaceSeparated,
          r: null,
          radius: null,
          referrerPolicy: null,
          refX: null,
          refY: null,
          rel: r.commaOrSpaceSeparated,
          rev: r.commaOrSpaceSeparated,
          renderingIntent: null,
          repeatCount: null,
          repeatDur: null,
          requiredExtensions: r.commaOrSpaceSeparated,
          requiredFeatures: r.commaOrSpaceSeparated,
          requiredFonts: r.commaOrSpaceSeparated,
          requiredFormats: r.commaOrSpaceSeparated,
          resource: null,
          restart: null,
          result: null,
          rotate: null,
          rx: null,
          ry: null,
          scale: null,
          seed: null,
          shapeRendering: null,
          side: null,
          slope: null,
          snapshotTime: null,
          specularConstant: r.number,
          specularExponent: r.number,
          spreadMethod: null,
          spacing: null,
          startOffset: null,
          stdDeviation: null,
          stemh: null,
          stemv: null,
          stitchTiles: null,
          stopColor: null,
          stopOpacity: null,
          strikethroughPosition: r.number,
          strikethroughThickness: r.number,
          string: null,
          stroke: null,
          strokeDashArray: r.commaOrSpaceSeparated,
          strokeDashOffset: null,
          strokeLineCap: null,
          strokeLineJoin: null,
          strokeMiterLimit: r.number,
          strokeOpacity: r.number,
          strokeWidth: null,
          style: null,
          surfaceScale: r.number,
          syncBehavior: null,
          syncBehaviorDefault: null,
          syncMaster: null,
          syncTolerance: null,
          syncToleranceDefault: null,
          systemLanguage: r.commaOrSpaceSeparated,
          tabIndex: r.number,
          tableValues: null,
          target: null,
          targetX: r.number,
          targetY: r.number,
          textAnchor: null,
          textDecoration: null,
          textRendering: null,
          textLength: null,
          timelineBegin: null,
          title: null,
          transformBehavior: null,
          type: null,
          typeOf: r.commaOrSpaceSeparated,
          to: null,
          transform: null,
          transformOrigin: null,
          u1: null,
          u2: null,
          underlinePosition: r.number,
          underlineThickness: r.number,
          unicode: null,
          unicodeBidi: null,
          unicodeRange: null,
          unitsPerEm: r.number,
          values: null,
          vAlphabetic: r.number,
          vMathematical: r.number,
          vectorEffect: null,
          vHanging: r.number,
          vIdeographic: r.number,
          version: null,
          vertAdvY: r.number,
          vertOriginX: r.number,
          vertOriginY: r.number,
          viewBox: null,
          viewTarget: null,
          visibility: null,
          width: null,
          widths: null,
          wordSpacing: null,
          writingMode: null,
          x: null,
          x1: null,
          x2: null,
          xChannelSelector: null,
          xHeight: r.number,
          y: null,
          y1: null,
          y2: null,
          yChannelSelector: null,
          z: null,
          zoomAndPan: null,
        },
        space: "svg",
        transform: d,
      }),
      m = o({
        properties: {
          xLinkActuate: null,
          xLinkArcRole: null,
          xLinkHref: null,
          xLinkRole: null,
          xLinkShow: null,
          xLinkTitle: null,
          xLinkType: null,
        },
        space: "xlink",
        transform: (e, t) => "xlink:" + t.slice(5).toLowerCase(),
      }),
      g = o({
        attributes: { xmlnsxlink: "xmlns:xlink" },
        properties: { xmlnsXLink: null, xmlns: null },
        space: "xmlns",
        transform: u,
      }),
      _ = o({
        properties: { xmlBase: null, xmlLang: null, xmlSpace: null },
        space: "xml",
        transform: (e, t) => "xml:" + t.slice(3).toLowerCase(),
      }),
      f = i([c, p, m, g, _], "html"),
      y = i([c, h, m, g, _], "svg")
  },
  mAi8(e, t, n) {
    var a = n("ZMYE"),
      i = n("GPtD"),
      s = n("Ob7y")
    let l = /[A-Z]/g,
      o = /-[a-z]/g,
      r = /^data[-\w.:]+$/i
    function c(e) {
      return "-" + e.toLowerCase()
    }
    function d(e) {
      return e.charAt(1).toUpperCase()
    }
    n.d(
      t,
      {},
      {
        I: function (e, t) {
          let n = (0, s.S)(t),
            u = t,
            p = i.R
          if (n in e.normal) return e.property[e.normal[n]]
          if (n.length > 4 && "data" === n.slice(0, 4) && r.test(t)) {
            if ("-" === t.charAt(4)) {
              let e = t.slice(5).replace(o, d)
              u = "data" + e.charAt(0).toUpperCase() + e.slice(1)
            } else {
              let e = t.slice(4)
              if (!o.test(e)) {
                let n = e.replace(l, c)
                ;("-" !== n.charAt(0) && (n = "-" + n), (t = "data" + n))
              }
            }
            p = a.E
          }
          return new p(u, t)
        },
      },
    )
  },
  Ob7y(e, t, n) {
    n.d(
      t,
      {},
      {
        S: function (e) {
          return e.toLowerCase()
        },
      },
    )
  },
  ZMYE(e, t, n) {
    var a = n("GPtD"),
      i = n("MFgg")
    let s = Object.keys(i)
    class l extends a.R {
      constructor(e, t, n, a) {
        var l, o, r, c, d
        let u = -1
        if ((super(e, t), (l = this), (o = a) && (l.space = o), "number" == typeof n))
          for (; ++u < s.length;) {
            let e = s[u]
            ;((r = this), (c = s[u]), (d = (n & i[e]) === i[e]) && (r[c] = d))
          }
      }
    }
    ;((l.prototype.defined = !0), n.d(t, {}, { E: l }))
  },
  GPtD(e, t, n) {
    class a {
      constructor(e, t) {
        ;((this.attribute = t), (this.property = e))
      }
    }
    ;((a.prototype.attribute = ""),
      (a.prototype.booleanish = !1),
      (a.prototype.boolean = !1),
      (a.prototype.commaOrSpaceSeparated = !1),
      (a.prototype.commaSeparated = !1),
      (a.prototype.defined = !1),
      (a.prototype.mustUseProperty = !1),
      (a.prototype.number = !1),
      (a.prototype.overloadedBoolean = !1),
      (a.prototype.property = ""),
      (a.prototype.spaceSeparated = !1),
      (a.prototype.space = void 0),
      n.d(t, {}, { R: a }))
  },
  MFgg(e, t, n) {
    n.r(t)
    let a = 0,
      i = u(),
      s = u(),
      l = u(),
      o = u(),
      r = u(),
      c = u(),
      d = u()
    function u() {
      return 2 ** ++a
    }
    n.d(
      t,
      {},
      {
        boolean: i,
        booleanish: s,
        commaOrSpaceSeparated: d,
        commaSeparated: c,
        number: o,
        overloadedBoolean: l,
        spaceSeparated: r,
      },
    )
  },
  gMH0(e, t, n) {
    n.d(
      t,
      {},
      {
        A: function (e) {
          return e.join(" ").trim()
        },
        q: function (e) {
          let t = String(e || "").trim()
          return t ? t.split(/[ \t\n\r\f]+/g) : []
        },
      },
    )
  },
}
//# sourceMappingURL=348465.5406b0576c.js.map
