/**
 * @license React
 * react-compiler-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
export const __rspack_esm_ids = [421959]
export const __webpack_modules__ = {
  ljoG(e, t, r) {
    var n = r("AApV").__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
    t.c = function (e) {
      return n.H.useMemoCache(e)
    }
  },
  iUvu(e, t) {
    var r = Symbol.for("react.transitional.element"),
      n = Symbol.for("react.portal"),
      o = Symbol.for("react.fragment"),
      a = Symbol.for("react.strict_mode"),
      i = Symbol.for("react.profiler"),
      s = Symbol.for("react.consumer"),
      l = Symbol.for("react.context"),
      f = Symbol.for("react.forward_ref"),
      u = Symbol.for("react.suspense"),
      c = Symbol.for("react.memo"),
      d = Symbol.for("react.lazy"),
      p = Symbol.for("react.activity"),
      y = Symbol.iterator,
      h = {
        isMounted: function () {
          return !1
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      m = Object.assign,
      g = {}
    function _(e, t, r) {
      ;((this.props = e), (this.context = t), (this.refs = g), (this.updater = r || h))
    }
    function b() {}
    function v(e, t, r) {
      ;((this.props = e), (this.context = t), (this.refs = g), (this.updater = r || h))
    }
    ;((_.prototype.isReactComponent = {}),
      (_.prototype.setState = function (e, t) {
        if ("object" != typeof e && "function" != typeof e && null != e)
          throw Error(
            "takes an object of state variables to update or a function which returns an object of state variables.",
          )
        this.updater.enqueueSetState(this, e, t, "setState")
      }),
      (_.prototype.forceUpdate = function (e) {
        this.updater.enqueueForceUpdate(this, e, "forceUpdate")
      }),
      (b.prototype = _.prototype))
    var S = (v.prototype = new b())
    ;((S.constructor = v), m(S, _.prototype), (S.isPureReactComponent = !0))
    var E = Array.isArray
    function O() {}
    var w = { H: null, A: null, T: null, S: null },
      j = Object.prototype.hasOwnProperty
    function x(e, t, n) {
      var o = n.ref
      return { $$typeof: r, type: e, key: t, ref: void 0 !== o ? o : null, props: n }
    }
    function $(e) {
      return "object" == typeof e && null !== e && e.$$typeof === r
    }
    var P = /\/+/g
    function A(e, t) {
      var r, n
      return "object" == typeof e && null !== e && null != e.key
        ? ((r = "" + e.key),
          (n = { "=": "=0", ":": "=2" }),
          "$" +
            r.replace(/[=:]/g, function (e) {
              return n[e]
            }))
        : t.toString(36)
    }
    function k(e, t, o) {
      if (null == e) return e
      var a = [],
        i = 0
      return (
        !(function e(t, o, a, i, s) {
          var l,
            f,
            u,
            c = typeof t
          ;("undefined" === c || "boolean" === c) && (t = null)
          var p = !1
          if (null === t) p = !0
          else
            switch (c) {
              case "bigint":
              case "string":
              case "number":
                p = !0
                break
              case "object":
                switch (t.$$typeof) {
                  case r:
                  case n:
                    p = !0
                    break
                  case d:
                    return e((p = t._init)(t._payload), o, a, i, s)
                }
            }
          if (p)
            return (
              (s = s(t)),
              (p = "" === i ? "." + A(t, 0) : i),
              E(s)
                ? ((a = ""),
                  null != p && (a = p.replace(P, "$&/") + "/"),
                  e(s, o, a, "", function (e) {
                    return e
                  }))
                : null != s &&
                  ($(s) &&
                    ((l = s),
                    (f = a + (null == s.key || (t && t.key === s.key) ? "" : ("" + s.key).replace(P, "$&/") + "/") + p),
                    (s = x(l.type, f, l.props))),
                  o.push(s)),
              1
            )
          p = 0
          var h = "" === i ? "." : i + ":"
          if (E(t)) for (var m = 0; m < t.length; m++) ((c = h + A((i = t[m]), m)), (p += e(i, o, a, c, s)))
          else if (
            "function" ==
            typeof (m =
              null === (u = t) || "object" != typeof u
                ? null
                : "function" == typeof (u = (y && u[y]) || u["@@iterator"])
                  ? u
                  : null)
          )
            for (t = m.call(t), m = 0; !(i = t.next()).done;) ((c = h + A((i = i.value), m++)), (p += e(i, o, a, c, s)))
          else if ("object" === c) {
            if ("function" == typeof t.then)
              return e(
                (function (e) {
                  switch (e.status) {
                    case "fulfilled":
                      return e.value
                    case "rejected":
                      throw e.reason
                    default:
                      switch (
                        ("string" == typeof e.status
                          ? e.then(O, O)
                          : ((e.status = "pending"),
                            e.then(
                              function (t) {
                                "pending" === e.status && ((e.status = "fulfilled"), (e.value = t))
                              },
                              function (t) {
                                "pending" === e.status && ((e.status = "rejected"), (e.reason = t))
                              },
                            )),
                        e.status)
                      ) {
                        case "fulfilled":
                          return e.value
                        case "rejected":
                          throw e.reason
                      }
                  }
                  throw e
                })(t),
                o,
                a,
                i,
                s,
              )
            throw Error(
              "Objects are not valid as a React child (found: " +
                ("[object Object]" === (o = String(t)) ? "object with keys {" + Object.keys(t).join(", ") + "}" : o) +
                "). If you meant to render a collection of children, use an array instead.",
            )
          }
          return p
        })(e, a, "", "", function (e) {
          return t.call(o, e, i++)
        }),
        a
      )
    }
    function R(e) {
      if (-1 === e._status) {
        var t = e._result
        ;((t = t()).then(
          function (t) {
            ;(0 === e._status || -1 === e._status) && ((e._status = 1), (e._result = t))
          },
          function (t) {
            ;(0 === e._status || -1 === e._status) && ((e._status = 2), (e._result = t))
          },
        ),
          -1 === e._status && ((e._status = 0), (e._result = t)))
      }
      if (1 === e._status) return e._result.default
      throw e._result
    }
    var T =
      "function" == typeof reportError
        ? reportError
        : function (e) {
            if ("object" == typeof window && "function" == typeof window.ErrorEvent) {
              var t = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  "object" == typeof e && null !== e && "string" == typeof e.message ? String(e.message) : String(e),
                error: e,
              })
              if (!window.dispatchEvent(t)) return
            } else if ("object" == typeof process && "function" == typeof process.emit)
              return void process.emit("uncaughtException", e)
            console.error(e)
          }
    ;((t.Activity = p),
      (t.Children = {
        map: k,
        forEach: function (e, t, r) {
          k(
            e,
            function () {
              t.apply(this, arguments)
            },
            r,
          )
        },
        count: function (e) {
          var t = 0
          return (
            k(e, function () {
              t++
            }),
            t
          )
        },
        toArray: function (e) {
          return (
            k(e, function (e) {
              return e
            }) || []
          )
        },
        only: function (e) {
          if (!$(e)) throw Error("React.Children.only expected to receive a single React element child.")
          return e
        },
      }),
      (t.Component = _),
      (t.Fragment = o),
      (t.Profiler = i),
      (t.PureComponent = v),
      (t.StrictMode = a),
      (t.Suspense = u),
      (t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w),
      (t.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function (e) {
          return w.H.useMemoCache(e)
        },
      }),
      (t.cache = function (e) {
        return function () {
          return e.apply(null, arguments)
        }
      }),
      (t.cacheSignal = function () {
        return null
      }),
      (t.cloneElement = function (e, t, r) {
        if (null == e) throw Error("The argument must be a React element, but you passed " + e + ".")
        var n = m({}, e.props),
          o = e.key
        if (null != t)
          for (a in (void 0 !== t.key && (o = "" + t.key), t))
            j.call(t, a) &&
              "key" !== a &&
              "__self" !== a &&
              "__source" !== a &&
              ("ref" !== a || void 0 !== t.ref) &&
              (n[a] = t[a])
        var a = arguments.length - 2
        if (1 === a) n.children = r
        else if (1 < a) {
          for (var i = Array(a), s = 0; s < a; s++) i[s] = arguments[s + 2]
          n.children = i
        }
        return x(e.type, o, n)
      }),
      (t.createContext = function (e) {
        return (
          ((e = {
            $$typeof: l,
            _currentValue: e,
            _currentValue2: e,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
          }).Provider = e),
          (e.Consumer = { $$typeof: s, _context: e }),
          e
        )
      }),
      (t.createElement = function (e, t, r) {
        var n,
          o = {},
          a = null
        if (null != t)
          for (n in (void 0 !== t.key && (a = "" + t.key), t))
            j.call(t, n) && "key" !== n && "__self" !== n && "__source" !== n && (o[n] = t[n])
        var i = arguments.length - 2
        if (1 === i) o.children = r
        else if (1 < i) {
          for (var s = Array(i), l = 0; l < i; l++) s[l] = arguments[l + 2]
          o.children = s
        }
        if (e && e.defaultProps) for (n in (i = e.defaultProps)) void 0 === o[n] && (o[n] = i[n])
        return x(e, a, o)
      }),
      (t.createRef = function () {
        return { current: null }
      }),
      (t.forwardRef = function (e) {
        return { $$typeof: f, render: e }
      }),
      (t.isValidElement = $),
      (t.lazy = function (e) {
        return { $$typeof: d, _payload: { _status: -1, _result: e }, _init: R }
      }),
      (t.memo = function (e, t) {
        return { $$typeof: c, type: e, compare: void 0 === t ? null : t }
      }),
      (t.startTransition = function (e) {
        var t = w.T,
          r = {}
        w.T = r
        try {
          var n = e(),
            o = w.S
          ;(null !== o && o(r, n), "object" == typeof n && null !== n && "function" == typeof n.then && n.then(O, T))
        } catch (e) {
          T(e)
        } finally {
          ;(null !== t && null !== r.types && (t.types = r.types), (w.T = t))
        }
      }),
      (t.unstable_useCacheRefresh = function () {
        return w.H.useCacheRefresh()
      }),
      (t.use = function (e) {
        return w.H.use(e)
      }),
      (t.useActionState = function (e, t, r) {
        return w.H.useActionState(e, t, r)
      }),
      (t.useCallback = function (e, t) {
        return w.H.useCallback(e, t)
      }),
      (t.useContext = function (e) {
        return w.H.useContext(e)
      }),
      (t.useDebugValue = function () {}),
      (t.useDeferredValue = function (e, t) {
        return w.H.useDeferredValue(e, t)
      }),
      (t.useEffect = function (e, t) {
        return w.H.useEffect(e, t)
      }),
      (t.useEffectEvent = function (e) {
        return w.H.useEffectEvent(e)
      }),
      (t.useId = function () {
        return w.H.useId()
      }),
      (t.useImperativeHandle = function (e, t, r) {
        return w.H.useImperativeHandle(e, t, r)
      }),
      (t.useInsertionEffect = function (e, t) {
        return w.H.useInsertionEffect(e, t)
      }),
      (t.useLayoutEffect = function (e, t) {
        return w.H.useLayoutEffect(e, t)
      }),
      (t.useMemo = function (e, t) {
        return w.H.useMemo(e, t)
      }),
      (t.useOptimistic = function (e, t) {
        return w.H.useOptimistic(e, t)
      }),
      (t.useReducer = function (e, t, r) {
        return w.H.useReducer(e, t, r)
      }),
      (t.useRef = function (e) {
        return w.H.useRef(e)
      }),
      (t.useState = function (e) {
        return w.H.useState(e)
      }),
      (t.useSyncExternalStore = function (e, t, r) {
        return w.H.useSyncExternalStore(e, t, r)
      }),
      (t.useTransition = function () {
        return w.H.useTransition()
      }),
      (t.version = "19.2.8"))
  },
  niyd(e, t, r) {
    e.exports = r("ljoG")
  },
  AApV(e, t, r) {
    e.exports = r("iUvu")
  },
  IWEP(e, t, r) {
    r.d(t, { $W: () => d, GT: () => f, cV: () => u, cr: () => c, tm: () => a, xI: () => l })
    var n,
      o = r("pZ3S")
    let a = Object.freeze({ status: "aborted" }),
      i = { value: void 0, enumerable: !1 },
      s = "captureStackTrace" in Error ? Error : null
    function l(e, t, r, n) {
      function a(e) {
        ;((this.def = e), (this.constr = d), (this.traits = new Set()))
      }
      a.prototype = {}
      let l = r && new WeakSet()
      function f(n, s) {
        if (n._zod) {
          if (n._zod.traits.has(e)) return
        } else {
          i.value = new a(s)
          try {
            Object.defineProperty(n, "_zod", i)
          } finally {
            i.value = void 0
          }
        }
        if ((n._zod.traits.add(e), t(n, s), l)) {
          let e = Object.getPrototypeOf(n),
            t = n._zod.constr.prototype,
            a = e
          for (; a && a !== t;) a = Object.getPrototypeOf(a)
          let i = a ?? e
          l.has(i) || (l.add(i), (0, o.ol)(i, r))
        }
        let f = d.prototype
        for (let e in f) Object.prototype.hasOwnProperty.call(f, e) && (e in n || (n[e] = f[e].bind(n)))
      }
      let u = n?.Parent ?? Object
      class c extends u {}
      function d(e) {
        let t = n?.Parent
          ? (function (e) {
              let t = s
              if (t) {
                let r = t.stackTraceLimit
                if ("number" == typeof r) {
                  try {
                    t.stackTraceLimit = 0
                  } catch {
                    return ((s = null), new e())
                  }
                  try {
                    return new e()
                  } finally {
                    t.stackTraceLimit = r
                  }
                }
              }
              return new e()
            })(c)
          : this
        f(t, e)
        let r = t._zod.deferred
        if (r) {
          for (let e of r) e()
          t._zod.deferred = void 0
        }
        let o = globalThis.__zod_globalConfig?.postProcessor
        return (o && o(t), t)
      }
      return (
        Object.defineProperty(c, "name", { value: e }),
        Object.defineProperty(d, "init", { value: f }),
        Object.defineProperty(d, Symbol.hasInstance, {
          value: (t) => (!!n?.Parent && t instanceof n.Parent) || t?._zod?.traits?.has(e),
        }),
        Object.defineProperty(d, "name", { value: e }),
        d
      )
    }
    class f extends Error {
      constructor() {
        super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")
      }
    }
    class u extends Error {
      constructor(e) {
        ;(super(`Encountered unidirectional transform during encode: ${e}`), (this.name = "ZodEncodeError"))
      }
    }
    ;(n = globalThis).__zod_globalConfig ?? (n.__zod_globalConfig = {})
    let c = globalThis.__zod_globalConfig
    function d(e) {
      return (e && Object.assign(c, e), c)
    }
  },
  ygkR(e, t, r) {
    var n = r("oG25"),
      o = r("pZ3S")
    function a(e, ...t) {
      for (let r of t)
        for (let t of Reflect.ownKeys(r)) Object.prototype.propertyIsEnumerable.call(r, t) && (0, o.Vy)(e, t, r[t])
      return e
    }
    function i(e) {
      let t = e?.target ?? "draft-2020-12"
      return (
        "draft-4" === t && (t = "draft-04"),
        "draft-7" === t && (t = "draft-07"),
        {
          processors: e.processors ?? {},
          metadataRegistry: e?.metadata ?? n.fd,
          target: t,
          unrepresentable: e?.unrepresentable ?? "throw",
          override: e?.override ?? (() => {}),
          io: e?.io ?? "output",
          counter: 0,
          seen: new Map(),
          sharedDefsExtractedFor: void 0,
          sharedEmitDoneFor: void 0,
          cycles: e?.cycles ?? "ref",
          reused: e?.reused ?? "inline",
          intersections: [],
          deferred: [],
          external: e?.external ?? void 0,
        }
      )
    }
    function s(e, t, r = { path: [], schemaPath: [] }) {
      var n
      let o = e._zod.def,
        i = t.seen.get(e)
      if (i) return (i.count++, r.schemaPath.includes(e) && (i.cycle = r.path), i.schema)
      let l = { schema: {}, count: 1, cycle: void 0, path: r.path }
      ;(t.seen.set(e, l), (t.sharedDefsExtractedFor = void 0), (t.sharedEmitDoneFor = void 0))
      let f = e._zod.toJSONSchema?.()
      if (f) l.schema = f
      else {
        let n = { ...r, schemaPath: [...r.schemaPath, e], path: r.path }
        if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, l.schema, n)
        else {
          let r = l.schema,
            a = t.processors[o.type]
          if (!a) throw Error(`[toJSONSchema]: Non-representable type encountered: ${o.type}`)
          a(e, t, r, n)
        }
        let a = e._zod.parent
        a && (l.ref || (l.ref = a), s(a, t, n), (t.seen.get(a).isParent = !0))
      }
      let u = t.metadataRegistry.get(e)
      return (
        u && a(l.schema, u),
        "input" === t.io &&
          (function e(t, r) {
            let n = r ?? { seen: new Set() }
            if (n.seen.has(t)) return !1
            n.seen.add(t)
            let o = t._zod.def
            if ("transform" === o.type) return !0
            if ("array" === o.type) return e(o.element, n)
            if ("set" === o.type) return e(o.valueType, n)
            if ("lazy" === o.type) return e(o.getter(), n)
            if (
              "promise" === o.type ||
              "optional" === o.type ||
              "nonoptional" === o.type ||
              "nullable" === o.type ||
              "readonly" === o.type ||
              "default" === o.type ||
              "prefault" === o.type ||
              "catch" === o.type
            )
              return e(o.innerType, n)
            if ("intersection" === o.type) return e(o.left, n) || e(o.right, n)
            if ("record" === o.type || "map" === o.type) return e(o.keyType, n) || e(o.valueType, n)
            if ("pipe" === o.type) return !!t._zod.traits.has("$ZodCodec") || e(o.in, n) || e(o.out, n)
            if ("object" === o.type) {
              for (let t in o.shape) if (e(o.shape[t], n)) return !0
              return !1
            }
            if ("union" === o.type) {
              for (let t of o.options) if (e(t, n)) return !0
              return !1
            }
            if ("tuple" === o.type) {
              for (let t of o.items) if (e(t, n)) return !0
              if (o.rest && e(o.rest, n)) return !0
            }
            return !1
          })(e) &&
          (delete l.schema.examples, delete l.schema.default),
        "input" === t.io && "_prefault" in l.schema && ((n = l.schema).default ?? (n.default = l.schema._prefault)),
        delete l.schema._prefault,
        t.seen.get(e).schema
      )
    }
    function l(e) {
      return e.replace(/~/g, "~0").replace(/\//g, "~1")
    }
    function f(e, t) {
      let r = e.seen.get(t)
      if (!r) throw Error("Unprocessed schema. This is a bug in Zod.")
      if (e.external && e.sharedDefsExtractedFor === e.external) return
      let n = new Map()
      for (let t of e.seen.entries()) {
        let r = e.metadataRegistry.get(t[0])?.id
        if (r) {
          let e = n.get(r)
          if (e && e !== t[0])
            throw Error(
              `Duplicate schema id "${r}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`,
            )
          n.set(r, t[0])
        }
      }
      let o = (t) => {
        if (t[1].schema.$ref) return
        let n = t[1],
          { ref: o, defId: a } = ((t) => {
            let n = "draft-2020-12" === e.target ? "$defs" : "definitions"
            if (e.external) {
              let r = e.external.registry.get(t[0])?.id,
                o = e.external.uri ?? ((e) => e)
              if (r) return { ref: o(r) }
              let a = t[1].defId ?? t[1].schema.id ?? `schema${e.counter++}`
              return ((t[1].defId = a), { defId: a, ref: `${o("__shared")}#/${n}/${l(a)}` })
            }
            let o = `#/${n}/`
            if (t[1] === r && !t[1].schema.id) return { ref: "#" }
            let a = t[1].schema.id ?? `__schema${e.counter++}`
            return { defId: a, ref: o + l(a) }
          })(t)
        ;((n.def = { ...n.schema }), a && (n.defId = a))
        let i = n.schema
        for (let e in i) delete i[e]
        i.$ref = o
      }
      if ("throw" === e.cycles)
        for (let t of e.seen.entries()) {
          let e = t[1]
          if (e.cycle)
            throw Error(`Cycle detected: #/${e.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)
        }
      for (let r of e.seen.entries()) {
        let n = r[1]
        if (t === r[0]) {
          o(r)
          continue
        }
        if (e.external) {
          let n = e.external.registry.get(r[0])?.id
          if (t !== r[0] && n) {
            o(r)
            continue
          }
        }
        if (e.metadataRegistry.get(r[0])?.id || n.cycle) {
          o(r)
          continue
        }
        n.count > 1 && "ref" === e.reused && o(r)
      }
      e.external && (e.sharedDefsExtractedFor = e.external)
    }
    let u = new Set(["type", "properties", "required", "additionalProperties"]),
      c = ["oneOf", "anyOf"]
    function d(e) {
      let t = e.additionalProperties
      return void 0 === t || !1 === t || "object" != typeof t || null === t ? null : Object.keys(t).length ? t : null
    }
    function p(e) {
      let t = []
      for (let r of e) {
        if ("object" != typeof r || "object" !== r.type) return null
        for (let e in r) if (!u.has(e)) return null
        t.push(r)
      }
      let r = {},
        n = new Set()
      for (let e of t) {
        for (let n in e.properties) {
          if (Object.prototype.hasOwnProperty.call(r, n)) continue
          let e = []
          for (let r of t) {
            let t = r.properties?.[n] ?? d(r)
            null != t && (e.some((e) => JSON.stringify(e) === JSON.stringify(t)) || e.push(t))
          }
          let a = 1 === e.length ? e[0] : (p(e) ?? { allOf: e })
          ;(0, o.Vy)(r, n, a)
        }
        for (let t of e.required ?? []) n.add(t)
      }
      let a = { type: "object", properties: r }
      if ((n.size && (a.required = [...n]), t.every((e) => !1 === e.additionalProperties))) a.additionalProperties = !1
      else {
        let e = []
        for (let r of t) {
          let t = d(r)
          t && !e.some((e) => JSON.stringify(e) === JSON.stringify(t)) && e.push(t)
        }
        1 === e.length ? (a.additionalProperties = e[0]) : e.length > 1 && (a.additionalProperties = { allOf: e })
      }
      return a
    }
    function y(e, t) {
      let r = e.seen.get(t)
      if (!r) throw Error("Unprocessed schema. This is a bug in Zod.")
      let n = (t) => {
        let r = e.seen.get(t)
        if (null === r.ref) return
        let o = r.def ?? r.schema,
          i = { ...o },
          s = r.ref
        if (((r.ref = null), s)) {
          n(s)
          let r = e.seen.get(s),
            l = r.schema
          if (
            (l.$ref && ("draft-07" === e.target || "draft-04" === e.target || "openapi-3.0" === e.target)
              ? ((o.allOf = o.allOf ?? []), o.allOf.push(l))
              : a(o, l),
            a(o, i),
            t._zod.parent === s)
          )
            for (let e in o) "$ref" !== e && "allOf" !== e && (e in i || delete o[e])
          if (l.$ref && r.def)
            for (let e in o)
              "$ref" !== e &&
                "allOf" !== e &&
                e in r.def &&
                JSON.stringify(o[e]) === JSON.stringify(r.def[e]) &&
                delete o[e]
        }
        let l = t._zod.parent
        if (l && l !== s) {
          n(l)
          let t = e.seen.get(l)
          if (t?.schema.$ref && ((o.$ref = t.schema.$ref), t.def))
            for (let e in o)
              "$ref" !== e &&
                "allOf" !== e &&
                e in t.def &&
                JSON.stringify(o[e]) === JSON.stringify(t.def[e]) &&
                delete o[e]
        }
        e.override({ zodSchema: t, jsonSchema: o, path: r.path ?? [] })
      }
      if (!e.external || e.sharedEmitDoneFor !== e.external) {
        for (let t of [...e.seen.entries()].reverse()) n(t[0])
        if ("openapi-3.0" !== e.target)
          for (let t of e.seen.entries())
            !(function e(t) {
              let r = t.anyOf
              if (!Array.isArray(r) || 0 === r.length || void 0 !== t.type) return
              let n = []
              for (let t of r) {
                if (!t || "object" != typeof t) return
                e(t)
                let r = Object.keys(t)
                if (1 !== r.length || "type" !== r[0]) return
                let o = t.type
                for (let e of Array.isArray(o) ? o : [o]) {
                  if ("string" != typeof e) return
                  n.includes(e) || n.push(e)
                }
              }
              ;(delete t.anyOf, (t.type = 1 === n.length ? n[0] : n))
            })(t[1].def ?? t[1].schema)
        for (let t of e.deferred) t()
        if (e.intersections.length) {
          let t = new Map()
          for (let r of e.seen.values())
            for (let e of [r.schema, r.def]) {
              let r = e?.allOf
              if (!Array.isArray(r)) continue
              let n = t.get(r)
              n ? n.push(e) : t.set(r, [e])
            }
          for (let r of e.intersections)
            for (let e of t.get(r) ?? [])
              !(function (e) {
                let t = e.allOf
                if (!Array.isArray(t) || t.length < 2) return
                for (let t of u) if (t in e) return
                let r = t.filter((e) => c.some((t) => Array.isArray(e[t]))),
                  n = null
                if (r.length) {
                  let e = r[0],
                    o = c.find((t) => Array.isArray(e[t]))
                  if (1 !== Object.keys(e).length) return
                  let a = t.filter((t) => t !== e),
                    i = e[o].map((e) => p([...a, e]))
                  if (i.some((e) => !e)) return
                  n = { [o]: i }
                } else n = p(t)
                n && (delete e.allOf, a(e, n))
              })(e)
        }
      }
      let i = {}
      if (
        ("draft-2020-12" === e.target
          ? (i.$schema = "https://json-schema.org/draft/2020-12/schema")
          : "draft-07" === e.target
            ? (i.$schema = "http://json-schema.org/draft-07/schema#")
            : "draft-04" === e.target
              ? (i.$schema = "http://json-schema.org/draft-04/schema#")
              : e.target,
        e.external?.uri)
      ) {
        let r = e.external.registry.get(t)?.id
        if (!r) throw Error("Schema is missing an `id` property")
        i.$id = e.external.uri(r)
      }
      a(i, r.defId ? r.schema : (r.def ?? r.schema))
      let s = e.metadataRegistry.get(t)?.id
      void 0 !== s && i.id === s && delete i.id
      let l = e.external?.defs ?? {}
      if (!e.external || e.sharedEmitDoneFor !== e.external)
        for (let t of e.seen.entries()) {
          let e = t[1]
          e.def && e.defId && (e.def.id === e.defId && delete e.def.id, (0, o.Vy)(l, e.defId, e.def))
        }
      ;(e.external && (e.sharedEmitDoneFor = e.external),
        e.external ||
          (Object.keys(l).length > 0 && ("draft-2020-12" === e.target ? (i.$defs = l) : (i.definitions = l))))
      try {
        let r = JSON.parse(JSON.stringify(i))
        return (
          Object.defineProperty(r, "~standard", {
            value: {
              ...t["~standard"],
              jsonSchema: { input: h(t, "input", e.processors), output: h(t, "output", e.processors) },
            },
            enumerable: !1,
            writable: !1,
          }),
          r
        )
      } catch (e) {
        throw Error("Error converting schema to JSON.")
      }
    }
    let h =
      (e, t, r = {}) =>
      (n) => {
        let { libraryOptions: o, target: a } = n ?? {},
          l = i({ ...(o ?? {}), target: a, io: t, processors: r })
        return (s(e, l), f(l, e), y(l, e))
      }
    r.d(
      t,
      {},
      {
        Lp: s,
        OA:
          (e, t = {}) =>
          (r) => {
            let n = i({ ...r, processors: t })
            return (s(e, n), f(n, e), y(n, e))
          },
        Wb: f,
        _S: function (e, t, r, n, o) {
          let a =
            "function" == typeof t.unrepresentable
              ? t.unrepresentable({ zodSchema: e, path: n.path, message: o })
              : t.unrepresentable
          if ("any" === a) return !1
          if (void 0 === a || "throw" === a) throw Error(o)
          return (Object.assign(r, a), !0)
        },
        az: i,
        jE: y,
        uE: h,
      },
    )
  },
}
//# sourceMappingURL=421959.568eeacded.js.map
