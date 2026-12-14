;(() => {
  var e = {
      436(e, t, r) {
        var n = { "./index.ts": ["988", [285]] }
        function i(e) {
          if (!r.o(n, e))
            return Promise.resolve().then(() => {
              var t = Error("Cannot find module '" + e + "'")
              throw ((t.code = "MODULE_NOT_FOUND"), t)
            })
          var t = n[e],
            i = t[0]
          return r.e(t[1][0]).then(() => r(i))
        }
        ;((i.keys = () => Object.keys(n)), (i.id = 436), (e.exports = i))
      },
      776(e, t, r) {
        e.exports = r(84).Symbol
      },
      41(e) {
        e.exports = function (e, t) {
          for (var r = -1, n = null == e ? 0 : e.length, i = Array(n); ++r < n;) i[r] = t(e[r], r, e)
          return i
        }
      },
      21(e, t, r) {
        var n = r(776),
          i = r(876),
          o = r(531),
          s = n ? n.toStringTag : void 0
        e.exports = function (e) {
          return null == e ? (void 0 === e ? "[object Undefined]" : "[object Null]") : s && s in Object(e) ? i(e) : o(e)
        }
      },
      497(e, t, r) {
        var n = r(776),
          i = r(41),
          o = r(984),
          s = r(205),
          a = n ? n.prototype : void 0,
          l = a ? a.toString : void 0
        e.exports = function e(t) {
          if ("string" == typeof t) return t
          if (o(t)) return i(t, e) + ""
          if (s(t)) return l ? l.call(t) : ""
          var r = t + ""
          return "0" == r && 1 / t == -1 / 0 ? "-0" : r
        }
      },
      365(e) {
        e.exports = "object" == typeof global && global && global.Object === Object && global
      },
      876(e, t, r) {
        var n = r(776),
          i = Object.prototype,
          o = i.hasOwnProperty,
          s = i.toString,
          a = n ? n.toStringTag : void 0
        e.exports = function (e) {
          var t = o.call(e, a),
            r = e[a]
          try {
            e[a] = void 0
            var n = !0
          } catch (e) {}
          var i = s.call(e)
          return (n && (t ? (e[a] = r) : delete e[a]), i)
        }
      },
      531(e) {
        var t = Object.prototype.toString
        e.exports = function (e) {
          return t.call(e)
        }
      },
      84(e, t, r) {
        var n = r(365),
          i = "object" == typeof self && self && self.Object === Object && self
        e.exports = n || i || Function("return this")()
      },
      347(e, t, r) {
        var n = r(265),
          i = /[\\^$.*+?()[\]{}|]/g,
          o = RegExp(i.source)
        e.exports = function (e) {
          return (e = n(e)) && o.test(e) ? e.replace(i, "\\$&") : e
        }
      },
      984(e) {
        e.exports = Array.isArray
      },
      653(e) {
        e.exports = function (e) {
          return null != e && "object" == typeof e
        }
      },
      205(e, t, r) {
        var n = r(21),
          i = r(653)
        e.exports = function (e) {
          return "symbol" == typeof e || (i(e) && "[object Symbol]" == n(e))
        }
      },
      265(e, t, r) {
        var n = r(497)
        e.exports = function (e) {
          return null == e ? "" : n(e)
        }
      },
      988(e, t, r) {
        "use strict"
        r.r(t)
        let n = new Map()
        r.d(t, {}, { formats: n })
      },
    },
    t = {}
  function r(n) {
    var i = t[n]
    if (void 0 !== i) return i.exports
    var o = (t[n] = { exports: {} })
    return (e[n](o, o.exports, r), o.exports)
  }
  ;((r.n = (e) => {
    var t = e && e.__esModule ? () => e.default : () => e
    return (r.d(t, { a: t }), t)
  }),
    (r.d = (e, t, n) => {
      var i = (t, n) => {
        for (var i in t) r.o(t, i) && !r.o(e, i) && Object.defineProperty(e, i, { enumerable: !0, [n]: t[i] })
      }
      ;(i(t, "get"), i(n, "value"))
    }),
    (r.e = () => Promise.resolve()),
    (r.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
    (r.r = (e) => {
      Object.defineProperties(e, { [Symbol.toStringTag]: { value: "Module" }, __esModule: { value: !0 } })
    }),
    (() => {
      "use strict"
      let e, t, n, i, o, s, a, l, u, c, d, f
      function p(e) {
        let t = Object.values(e).filter((e) => "number" == typeof e)
        return Object.entries(e)
          .filter(([e, r]) => -1 === t.indexOf(+e))
          .map(([e, t]) => t)
      }
      function h(e, t = "|") {
        return e.map((e) => I(e)).join(t)
      }
      function m(e, t) {
        return "bigint" == typeof t ? t.toString() : t
      }
      class y {
        constructor(e) {
          ;((this._getter = e), (this._value = void 0))
        }
        get value() {
          let e = this._getter
          return (void 0 !== e && ((this._value = e()), (this._getter = void 0)), this._value)
        }
      }
      function g(e) {
        let t = +!!e.startsWith("^"),
          r = e.endsWith("$") ? e.length - 1 : e.length
        return e.slice(t, r)
      }
      function v(e, t, r) {
        Object.defineProperty(e, t, { value: r, writable: !0, enumerable: !0, configurable: !0 })
      }
      function _(e) {
        let t = Object.getOwnPropertyDescriptor(e, "shape")
        return t?.get ? t.get.raw : t?.value
      }
      function b(e) {
        return _(e._zod.def) ?? e._zod.def.shape
      }
      function z(e, t, r) {
        Object.defineProperty(e, t, {
          get() {
            let e = r()
            return (v(this, t, e), e)
          },
          enumerable: !0,
          configurable: !0,
        })
      }
      function w(e, t, r) {
        t in e ? v(e, t, r) : (e[t] = r)
      }
      function O(e, t, r, n) {
        let i = b(t)
        for (let o of r) {
          let r = Object.getOwnPropertyDescriptor(i, o)
          r.enumerable &&
            (r.get
              ? z(e, o, () => {
                  let e = t._zod.def.shape[o]
                  return n ? n(e, o) : e
                })
              : w(e, o, n ? n(r.value, o) : r.value))
        }
      }
      function k(...e) {
        let t = {}
        for (let r of e) Object.assign(t, Object.getOwnPropertyDescriptors(r))
        return Object.defineProperties({}, t)
      }
      let x = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {}
      function $(e) {
        return "object" == typeof e && null !== e && !Array.isArray(e)
      }
      let j = new y(() => {
        if (ei.jitless || ("u" > typeof navigator && navigator?.userAgent?.includes("Cloudflare"))) return !1
        try {
          return (Function(""), !0)
        } catch (e) {
          return !1
        }
      })
      function S(e) {
        if (!1 === $(e)) return !1
        let t = e.constructor
        if (void 0 === t || "function" != typeof t) return !0
        let r = t.prototype
        return !1 !== $(r) && !1 !== Object.prototype.hasOwnProperty.call(r, "isPrototypeOf")
      }
      function P(e) {
        return S(e)
          ? { ...e }
          : Array.isArray(e)
            ? [...e]
            : e instanceof Map
              ? new Map(e)
              : e instanceof Set
                ? new Set(e)
                : e
      }
      let E = new Set(["string", "number", "symbol"])
      function T(e, t, r) {
        let n = new e._zod.constr(t ?? e._zod.def)
        return ((!t || r?.parent) && (n._zod.parent = e), n)
      }
      function N(e) {
        if (!e) return {}
        if ("string" == typeof e) return { error: () => e }
        if (e?.message !== void 0) {
          if (e?.error !== void 0) throw Error("Cannot specify both `message` and `error` params")
          e.error = e.message
        }
        return (delete e.message, "string" == typeof e.error) ? { ...e, error: () => e.error } : e
      }
      function I(e) {
        return "bigint" == typeof e ? e.toString() + "n" : "string" == typeof e ? `"${e}"` : `${e}`
      }
      let A = {
          safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
          int32: [-0x80000000, 0x7fffffff],
          uint32: [0, 0xffffffff],
          float32: [-34028234663852886e22, 34028234663852886e22],
          float64: [-Number.MAX_VALUE, Number.MAX_VALUE],
        },
        Z = {
          int64: [BigInt("-9223372036854775808"), BigInt("9223372036854775807")],
          uint64: [BigInt(0), BigInt("18446744073709551615")],
        }
      function J(e, t) {
        let r = b(e),
          n = []
        for (let e of Reflect.ownKeys(t)) {
          if (!Object.getOwnPropertyDescriptor(r, e)?.enumerable) throw Error(`Unrecognized key: "${String(e)}"`)
          t[e] && n.push(e)
        }
        return n
      }
      function R(e, t) {
        let r = {}
        O(r, e, Reflect.ownKeys(b(e)))
        for (let e of Reflect.ownKeys(t)) {
          let n = Object.getOwnPropertyDescriptor(t, e)
          n.enumerable && (n.get ? z(r, e, () => t[e]) : w(r, e, n.value))
        }
        return r
      }
      function D(e, t, r, n = "partial") {
        let i = t._zod.def.checks
        if (i && i.length > 0) throw Error(`.${n}() cannot be used on object schemas containing refinements`)
        let o = r ? new Set(J(t, r)) : void 0,
          s = {}
        return (
          O(
            s,
            t,
            Reflect.ownKeys(b(t)),
            e && ((t, r) => (o && !o.has(r) ? t : new e({ type: "optional", innerType: t }))),
          ),
          T(t, k(t._zod.def, { shape: s, checks: [] }))
        )
      }
      function M(e, t = 0) {
        if (!0 === e.aborted) return !0
        for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue !== !0) return !0
        return !1
      }
      function C(e, t) {
        return t.map((t) => (t.path ?? (t.path = []), t.path.unshift(e), t))
      }
      function U(e) {
        return "string" == typeof e ? e : e?.message
      }
      function F(e) {
        let t = []
        for (let r of e ?? []) {
          let e = r._zod.def
          if (!/_(length|size)$|_equals$/.test(e.check)) break
          let n = e.maximum ?? e.length ?? e.size
          n >= 0 && t.push([n, r])
        }
        return t
      }
      function K(e, t, r) {
        var n
        for (let i = t; i < e.length; i++) (n = e[i]).schema ?? (n.schema = r)
      }
      function q(e, t, r) {
        let n = e.inst?._zod?.traits
        n?.has("$ZodType") && (n.has("$ZodCheck") ? (e.schema ?? (e.schema = e.inst)) : (e.schema = e.inst))
        let i = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0,
          o = e.message
            ? e.message
            : (U(e.inst?._zod.def?.error?.(e)) ??
              U(i?.(e)) ??
              U(t?.error?.(e)) ??
              U(r.customError?.(e)) ??
              U(r.localeError?.(e)) ??
              "Invalid input"),
          s = {}
        for (let t of Object.keys(e))
          "inst" !== t && "schema" !== t && "continue" !== t && "input" !== t && "__proto__" !== t && (s[t] = e[t])
        return (s.path ?? (s.path = []), (s.message = o), t?.reportInput && (s.input = e.input), s)
      }
      let V = /[\uD800-\uDBFF]/
      function L(e) {
        let t = e.length
        if (!V.test(e)) return t
        let r = t
        for (let n = 0; n < t - 1; n++)
          (64512 & e.charCodeAt(n)) == 55296 && (64512 & e.charCodeAt(n + 1)) == 56320 && (r--, n++)
        return r
      }
      function W(e) {
        return Array.isArray(e) ? "array" : "string" == typeof e ? "string" : "unknown"
      }
      function B(...e) {
        let [t, r, n] = e
        return "string" == typeof t ? { message: t, code: "custom", input: r, inst: n } : { ...t }
      }
      function X(e, t, r, n = !0) {
        return (Object.defineProperty(e, t, { configurable: !0, writable: !0, enumerable: n, value: r }), r)
      }
      let G = !1,
        Y = {
          configurable: !0,
          get() {
            G = !0
          },
        }
      function H(t, r, n) {
        let i = Object.getPrototypeOf(t._zod)
        if (r in i && e !== t._zod) {
          e = void 0
          return
        }
        ;((e = t._zod),
          Object.defineProperty(i, r, {
            configurable: !0,
            get() {
              Object.defineProperty(this, r, Y)
              let e = G
              G = !1
              try {
                let t = n(this)
                return (
                  G ? delete this[r] : Object.defineProperty(this, r, { configurable: !0, writable: !0, value: t }),
                  (G = G || e),
                  t
                )
              } catch (t) {
                throw (delete this[r], (G = G || e), t)
              }
            },
            set(e) {
              Object.defineProperty(this, r, { configurable: !0, writable: !0, value: e })
            },
          }))
      }
      let Q = { value: void 0, enumerable: !1 },
        ee = "captureStackTrace" in Error ? Error : null
      function et(e, t, r, n) {
        function i(e) {
          ;((this.def = e), (this.constr = u), (this.traits = new Set()))
        }
        i.prototype = {}
        let o = r && new WeakSet()
        function s(n, s) {
          if (n._zod) {
            if (n._zod.traits.has(e)) return
          } else {
            Q.value = new i(s)
            try {
              Object.defineProperty(n, "_zod", Q)
            } finally {
              Q.value = void 0
            }
          }
          if ((n._zod.traits.add(e), t(n, s), o)) {
            let e = Object.getPrototypeOf(n),
              t = n._zod.constr.prototype,
              i = e
            for (; i && i !== t;) i = Object.getPrototypeOf(i)
            let s = i ?? e
            if (!o.has(s)) {
              o.add(s)
              for (let e in r) {
                let t = Object.getOwnPropertyDescriptor(r, e)
                t.get
                  ? Object.defineProperty(s, e, { ...t, enumerable: !1 })
                  : (function (e, t, r) {
                      Object.defineProperty(e, t, {
                        configurable: !0,
                        get() {
                          return this == null ? r : X(this, t, r.bind(this))
                        },
                        set(e) {
                          X(this, t, e)
                        },
                      })
                    })(s, e, t.value)
              }
            }
          }
          let a = u.prototype
          for (let e in a) Object.prototype.hasOwnProperty.call(a, e) && (e in n || (n[e] = a[e].bind(n)))
        }
        let a = n?.Parent ?? Object
        class l extends a {}
        function u(e) {
          let t = n?.Parent
            ? (function (e) {
                let t = ee
                if (t) {
                  let r = t.stackTraceLimit
                  if ("number" == typeof r) {
                    try {
                      t.stackTraceLimit = 0
                    } catch {
                      return ((ee = null), new e())
                    }
                    try {
                      return new e()
                    } finally {
                      t.stackTraceLimit = r
                    }
                  }
                }
                return new e()
              })(l)
            : this
          s(t, e)
          let r = t._zod.deferred
          if (r) {
            for (let e of r) e()
            t._zod.deferred = void 0
          }
          let i = globalThis.__zod_globalConfig?.postProcessor
          return (i && i(t), t)
        }
        return (
          Object.defineProperty(l, "name", { value: e }),
          Object.defineProperty(u, "init", { value: s }),
          Object.defineProperty(u, Symbol.hasInstance, {
            value: (t) => (!!n?.Parent && t instanceof n.Parent) || t?._zod?.traits?.has(e),
          }),
          Object.defineProperty(u, "name", { value: e }),
          u
        )
      }
      class er extends Error {
        constructor() {
          super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")
        }
      }
      class en extends Error {
        constructor(e) {
          ;(super(`Encountered unidirectional transform during encode: ${e}`), (this.name = "ZodEncodeError"))
        }
      }
      ;(rm = globalThis).__zod_globalConfig ?? (rm.__zod_globalConfig = {})
      let ei = globalThis.__zod_globalConfig
      function eo(e) {
        return (e && Object.assign(ei, e), ei)
      }
      class es extends Error {
        constructor() {
          ;(super("Cannot parse a reference cycle that closes through a transform"), (this.name = "ZodCyclicError"))
        }
      }
      let ea = "~memo",
        el = []
      function eu(e) {
        return null !== e && "object" == typeof e
      }
      function ec(e) {
        return e.map((e) => (e.path ? { ...e, path: e.path.slice() } : { ...e }))
      }
      let ed = new WeakMap(),
        ef = [],
        ep = {
          alloc(e, r, n) {
            let i = t
            if (!i) return n
            t = void 0
            let o = { value: n, issues: null }
            return (i.set(r.value, o), ef.push(o), n)
          },
          guard(e) {
            var t
            ;((t = e._zod).deferred ?? (t.deferred = []),
              e._zod.deferred.push(() => {
                let t = e._zod.parse,
                  r = (e, r) => {
                    var n, i
                    let o
                    if (
                      "backward" !== r.direction &&
                      ((n = r), (i = e.value), void 0 !== (o = n[ea]?.backEdges) && eu(i) && o.has(i))
                    )
                      throw new es()
                    return t(e, r)
                  }
                ;((e._zod.parse = r), e._zod.run === t && (e._zod.run = r))
              }))
          },
          attach(e) {
            var r
            let n,
              i,
              o,
              s = !1
            ;((r = e._zod).deferred ?? (r.deferred = []),
              e._zod.deferred.push(() => {
                let r = e._zod.parse,
                  a = (l, u) => {
                    let c
                    if (void 0 === n) {
                      let t = (function e(t, r, n) {
                        var i, o
                        let s = ed.get(t)
                        if (void 0 !== s) return 2 * !!s
                        if (r.has(t)) return 2
                        r.add(t)
                        let a = 0,
                          l = (t) => {
                            if (2 !== a && t?._zod) {
                              let i = e(t, r, n)
                              i > a && (a = i)
                            }
                          },
                          u = (e) => {
                            e > a && (a = e)
                          },
                          c = t._zod.def
                        switch (c.type) {
                          case "object": {
                            let t = _(c)
                            ;(u(
                              t
                                ? ((t, i) => {
                                    let o = 0
                                    for (let s of Reflect.ownKeys(t)) {
                                      let a = Object.getOwnPropertyDescriptor(t, s)
                                      if (i && !a.enumerable) continue
                                      let l = a.get ? 1 : a.value?._zod ? e(a.value, r, n) : 0
                                      l > o && (o = l)
                                    }
                                    return o
                                  })(t, !0)
                                : 1,
                            ),
                              l(c.catchall))
                            break
                          }
                          case "array":
                            l(c.element)
                            break
                          case "tuple":
                            for (let e of c.items) l(e)
                            l(c.rest)
                            break
                          case "record":
                          case "map":
                            ;(l(c.keyType), l(c.valueType))
                            break
                          case "set":
                            l(c.valueType)
                            break
                          case "union":
                            for (let e of c.options) l(e)
                            break
                          case "intersection":
                            ;(l(c.left), l(c.right))
                            break
                          case "optional":
                          case "nullable":
                          case "default":
                          case "prefault":
                          case "catch":
                          case "readonly":
                          case "nonoptional":
                          case "promise":
                          case "success":
                            l(c.innerType)
                            break
                          case "pipe":
                            ;(l(c.in), l(c.out))
                            break
                          case "function":
                            ;(l(c.input), l(c.output))
                            break
                          case "lazy": {
                            let i = c._cachedInner ?? (n ? t._zod.innerType : void 0)
                            u(i ? e(i, r, !1) : 1)
                            break
                          }
                          case "template_literal":
                          case "string":
                          case "number":
                          case "int":
                          case "boolean":
                          case "bigint":
                          case "symbol":
                          case "undefined":
                          case "null":
                          case "void":
                          case "never":
                          case "any":
                          case "unknown":
                          case "date":
                          case "nan":
                          case "enum":
                          case "literal":
                          case "file":
                          case "transform":
                          case "custom":
                            break
                          default:
                            for (let e in c) {
                              let t = Object.getOwnPropertyDescriptor(c, e)
                              if (!t || t.get) continue
                              let r = t.value
                              if (r && "object" == typeof r) {
                                if (r._zod) l(r)
                                else if (Array.isArray(r)) for (let e of r) l(e)
                              }
                            }
                        }
                        return (r.delete(t), (i = t), 1 !== (o = a) && ed.set(i, 2 === o), o)
                      })(e, new Set(), !1)
                      if (0 === t) return ((e._zod.parse = r), e._zod.run === a && (e._zod.run = r), r(l, u))
                      2 === t || s ? (n = !0) : (s = !0)
                    }
                    let d = l.value
                    if (!eu(d)) return r(l, u)
                    let f = u[ea]
                    if ((f || ((f = { buckets: new WeakMap(), backEdges: void 0 }), (u[ea] = f)), i === u)) c = o
                    else {
                      var p
                      let t
                      ;((t = (p = f).buckets.get(e)) || ((t = new WeakMap()), p.buckets.set(e, t)),
                        (c = t),
                        (i = u),
                        (o = c))
                    }
                    let h = c.get(d)
                    if (h)
                      return (
                        (l.value = h.value),
                        h.issues
                          ? h.issues.length && l.issues.push(...ec(h.issues))
                          : ((l.memo = !0), f.backEdges ?? (f.backEdges = new WeakSet()), f.backEdges.add(h.value)),
                        l
                      )
                    t = c
                    let m = ef.length,
                      y = r(l, u)
                    t = void 0
                    let g = ef.length > m ? ef.pop() : void 0
                    return y instanceof Promise
                      ? y.then((e) => (g && (g.issues = e.issues.length ? ec(e.issues) : el), e))
                      : (g && (g.issues = y.issues.length ? ec(y.issues) : el), y)
                  }
                ;((e._zod.parse = a), e._zod.run === r && (e._zod.run = a))
              }))
          },
        },
        eh = et("$ZodCheck", (e, t) => {
          var r
          ;(e._zod ?? (e._zod = {}), (e._zod.def = t), (r = e._zod).onattach ?? (r.onattach = []))
        }),
        em = (e) => {
          let t = e.value
          return null != t && void 0 !== t.length
        },
        ey = et("$ZodCheckMaxLength", (e, t) => {
          var r
          ;(eh.init(e, t),
            (r = e._zod.def).when ?? (r.when = em),
            (e._zod.check = (r) => {
              let n = r.value,
                i = n.length
              if (("string" == typeof n && i > t.maximum ? L(n) : i) <= t.maximum) return
              let o = W(n)
              r.issues.push({
                origin: o,
                code: "too_big",
                maximum: t.maximum,
                inclusive: !0,
                input: n,
                inst: e,
                continue: !t.abort,
              })
            }))
        }),
        eg = et("$ZodCheckMinLength", (e, t) => {
          var r
          ;(eh.init(e, t),
            (r = e._zod.def).when ?? (r.when = em),
            (e._zod.check = (r) => {
              let n = r.value,
                i = n.length
              if (("string" == typeof n && i >= t.minimum && i < 2 * t.minimum ? L(n) : i) >= t.minimum) return
              let o = W(n)
              r.issues.push({
                origin: o,
                code: "too_small",
                minimum: t.minimum,
                inclusive: !0,
                input: n,
                inst: e,
                continue: !t.abort,
              })
            }))
        }),
        ev = et("$ZodCheckLengthEquals", (e, t) => {
          var r
          ;(eh.init(e, t),
            (r = e._zod.def).when ?? (r.when = em),
            (e._zod.check = (r) => {
              let n = r.value,
                i = n.length,
                o = "string" == typeof n && i >= t.length && i <= 2 * t.length ? L(n) : i
              if (o === t.length) return
              let s = W(n),
                a = o > t.length
              r.issues.push({
                origin: s,
                ...(a ? { code: "too_big", maximum: t.length } : { code: "too_small", minimum: t.length }),
                inclusive: !0,
                exact: !0,
                input: r.value,
                inst: e,
                continue: !t.abort,
              })
            }))
        }),
        e_ = et("$ZodCheckOverwrite", (e, t) => {
          ;(eh.init(e, t),
            (e._zod.check = (e) => {
              e.value = t.tx(e.value)
            }))
        })
      class eb {
        constructor(e = [], t = {}) {
          ;((this.content = []), (this.indent = 0), (this.args = e), (this.closed = t))
        }
        indented(e) {
          this.indent += 1
          try {
            e(this)
          } finally {
            this.indent -= 1
          }
        }
        write(e) {
          if ("function" == typeof e) {
            ;(e(this, { execution: "sync" }), e(this, { execution: "async" }))
            return
          }
          let t = e.split("\n").filter((e) => e),
            r = Math.min(...t.map((e) => e.length - e.trimStart().length))
          for (let e of t.map((e) => e.slice(r)).map((e) => " ".repeat(2 * this.indent) + e)) this.content.push(e)
        }
        compile() {
          let e = Function,
            t = this?.content ?? [""]
          return new e(
            ...Object.keys(this.closed),
            `return function (${this.args.join(", ")}) {
${t.join("\n")}
};`,
          )(...Object.values(this.closed))
        }
      }
      let ez = { major: 4, minor: 6, patch: 7 },
        ew = et(
          "$ZodType",
          (e, t) => {
            var r
            ;(e ?? (e = {}), (e._zod.def = t), (e._zod.bag = e._zod.bag || {}), (e._zod.version = ez))
            let n = e._zod.def.checks,
              i = e._zod.traits.has("$ZodCheck") ? [e, ...(n ?? [])] : n?.length ? [...n] : []
            for (let t of i) for (let r of t._zod.onattach) r(e)
            if (0 === i.length)
              ((r = e._zod).deferred ?? (r.deferred = []),
                e._zod.deferred?.push(() => {
                  e._zod.run = e._zod.parse
                }))
            else {
              let t = (t, r, n) => {
                  let i
                  if (t.memo) return t
                  let o = M(t)
                  for (let s of r) {
                    if (s._zod.def.when) {
                      if (
                        (function (e, t = 0) {
                          if (!0 === e.aborted) return !0
                          for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue === !1) return !0
                          return !1
                        })(t) ||
                        !s._zod.def.when(t)
                      )
                        continue
                    } else if (o) continue
                    let r = t.issues.length,
                      a = s._zod.check(t)
                    if (a instanceof Promise && n?.async === !1) throw new er()
                    if (i || a instanceof Promise)
                      i = (i ?? Promise.resolve()).then(async () => {
                        ;(await a, t.issues.length !== r && (K(t.issues, r, e), o || (o = M(t, r))))
                      })
                    else {
                      if (t.issues.length === r) continue
                      ;(K(t.issues, r, e), o || (o = M(t, r)))
                    }
                  }
                  return i ? i.then(() => t) : t
                },
                r = (r, n, o) => {
                  if (M(r)) return ((r.aborted = !0), r)
                  let s = t(n, i, o)
                  if (s instanceof Promise) {
                    if (!1 === o.async) throw new er()
                    return s.then((t) => e._zod.parse(t, o))
                  }
                  return e._zod.parse(s, o)
                }
              e._zod.run = (n, o) => {
                if (o.skipChecks) return e._zod.parse(n, o)
                if ("backward" === o.direction) {
                  let t = e._zod.parse({ value: n.value, issues: [] }, { ...o, skipChecks: !0 })
                  return t instanceof Promise ? t.then((e) => r(e, n, o)) : r(t, n, o)
                }
                let s = e._zod.parse(n, o)
                if (s instanceof Promise) {
                  if (!1 === o.async) throw new er()
                  return s.then((e) => t(e, i, o))
                }
                return t(s, i, o)
              }
            }
          },
          {
            get "~standard"() {
              return X(this, "~standard", ek(this), !1)
            },
            set "~standard"(e) {
              X(this, "~standard", e)
            },
          },
        ),
        eO = (e, t) => (e.issues.length ? { issues: e.issues.map((e) => q(e, t, eo())) } : { value: e.value })
      function ek(e) {
        return {
          validate: (t) => {
            let r = { async: !1 }
            try {
              let n = e._zod.run({ value: t, issues: [] }, r)
              if (!(n instanceof Promise)) return eO(n, r)
            } catch (e) {}
            return (async function (e, t) {
              let r = { async: !0 }
              return eO(await e._zod.run({ value: t, issues: [] }, r), r)
            })(e, t)
          },
          vendor: "zod",
          version: 1,
        }
      }
      let ex = et("$ZodUnknown", (e, t) => {
          ;(ew.init(e, t), (e._zod.parse = (e) => e))
        }),
        e$ = et("$ZodNever", (e, t) => {
          ;(ew.init(e, t),
            (e._zod.parse = (t, r) => (
              t.issues.push({ expected: "never", code: "invalid_type", input: t.value, inst: e }),
              t
            )))
        }),
        ej = (e) => (Array.isArray(e) ? e.length : -1)
      function eS(e, t, r) {
        ;(e.issues.length && t.issues.push(...C(r, e.issues)), (t.value[r] = e.value))
      }
      let eP = et("$ZodArray", (e, t) => {
        ew.init(e, t)
        let r = ei.memoizer
        ;(r?.attach(e),
          (e._zod.parse = (n, i) => {
            let o = n.value
            if (!Array.isArray(o))
              return (n.issues.push({ expected: "array", code: "invalid_type", input: o, inst: e }), n)
            n.value = r ? r.alloc(e, n, Array(o.length), i) : Array(o.length)
            let s = [],
              a = i?.abortEarly
            for (let e = 0; e < o.length; e++) {
              let r = o[e],
                l = t.element._zod.run({ value: r, issues: [] }, i)
              if (l instanceof Promise) s.push(l.then((t) => eS(t, n, e)))
              else if ((eS(l, n, e), a && 0 !== l.issues.length && M(l))) break
            }
            return s.length ? Promise.all(s).then(() => n) : n
          }),
          (function (e, t) {
            let r = F(e._zod.def.checks)
            if (!r.length) return
            let n = Math.min(...r.map((e) => e[0])),
              i = e._zod.parse
            e._zod.parse = (r, o) => {
              let s = t(r.value)
              if (s > n && !o?.skipChecks && o?.direction !== "backward") {
                for (let [t, n] of F(e._zod.def.checks))
                  if (s > t && n._zod.def.when(r)) {
                    let t = r.issues.length
                    return (n._zod.check(r), (r.issues[t].continue = !1), K(r.issues, t, e), r)
                  }
              }
              return i(r, o)
            }
          })(e, ej))
      })
      function eE(e, t, r, n, i, o) {
        let s = r in n,
          a = "optional" === o
        if (s || !a || "optional" !== i) {
          if (e.issues.length) {
            if (void 0 !== i && a && !s) return
            t.issues.push(...C(r, e.issues))
          }
          if (!s && void 0 === i) {
            e.issues.length ||
              t.issues.push({ code: "invalid_type", expected: "nonoptional", input: void 0, path: [r] })
            return
          }
          void 0 === e.value ? (s || ("defaulted" === i && !a)) && (t.value[r] = void 0) : (t.value[r] = e.value)
        }
      }
      let eT = []
      function eN(e) {
        var t
        let r = Object.keys(e.shape),
          n = Object.getOwnPropertySymbols(e.shape),
          i = n.length ? n : eT,
          o = i.length ? [...r, ...i] : r
        for (let t of o)
          if (!e.shape?.[t]?._zod?.traits?.has("$ZodType"))
            throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`)
        let s = Object.keys((t = e.shape)).filter((e) => void 0 !== t[e]._zod.optin && "optional" === t[e]._zod.optout)
        return { ...e, allKeys: o, symbolKeys: i, keySet: new Set(r), numKeys: r.length, optionalKeys: new Set(s) }
      }
      function eI(e, t, r, n, i, o, s) {
        let a = [],
          l = i.keySet,
          u = i.catchall._zod,
          c = u.def.type,
          d = u.optin,
          f = u.optout,
          p = 0
        for (let i in t) {
          if (s && r.issues.length !== p) {
            if (M(r, p)) break
            p = r.issues.length
          }
          if (l.has(i)) continue
          if ("__proto__" === i) {
            "never" === c && a.push(i)
            continue
          }
          if ("never" === c) {
            a.push(i)
            continue
          }
          let o = u.run({ value: t[i], issues: [] }, n)
          o instanceof Promise ? e.push(o.then((e) => eE(e, r, i, t, d, f))) : eE(o, r, i, t, d, f)
        }
        return (a.length && r.issues.push({ code: "unrecognized_keys", keys: a, input: t, inst: o, continue: !0 }),
        e.length)
          ? Promise.all(e).then(() => r)
          : r
      }
      let eA = et("$ZodObject", (e, t) => {
          let r
          ew.init(e, t)
          let n = Object.getOwnPropertyDescriptor(t, "shape"),
            i = n?.get ? n.get.raw : (t.shape ?? {})
          if (i) {
            let e = () => {
              let r = { ...i }
              return (Object.defineProperty(t, "shape", { value: r }), (e.raw = r), r)
            }
            ;((e.raw = i), Object.defineProperty(t, "shape", { get: e }))
          }
          let o = new y(() => eN(t))
          H(e, "propValues", (e) => {
            let t = e.def.shape,
              r = {}
            for (let e in t) {
              let n = t[e]._zod
              if (n.values) {
                for (let t of (Object.prototype.hasOwnProperty.call(r, e) || v(r, e, new Set()), n.values)) r[e].add(t)
                void 0 !== n.optin && r[e].add(void 0)
              }
            }
            return r
          })
          let s = t.catchall,
            a = ei.memoizer
          ;(a?.attach(e),
            (e._zod.parse = (t, n) => {
              r ?? (r = o.value)
              let i = t.value
              if (!$(i)) return (t.issues.push({ expected: "object", code: "invalid_type", input: i, inst: e }), t)
              t.value = a ? a.alloc(e, t, {}, n) : {}
              let l = [],
                u = r.shape,
                c = n?.abortEarly,
                d = t.issues.length
              for (let e of r.allKeys) {
                if (c && t.issues.length !== d) {
                  if (M(t, d)) break
                  d = t.issues.length
                }
                if ("__proto__" === e) continue
                let r = u[e],
                  o = r._zod.optin,
                  s = r._zod.optout,
                  a = r._zod.run({ value: i[e], issues: [] }, n)
                a instanceof Promise ? l.push(a.then((r) => eE(r, t, e, i, o, s))) : eE(a, t, e, i, o, s)
              }
              return s ? eI(l, i, t, n, o.value, e, !0 === c) : l.length ? Promise.all(l).then(() => t) : t
            }))
        }),
        eZ = et("$ZodObjectJIT", (e, t) => {
          let r, n
          eA.init(e, t)
          let i = e._zod.parse,
            o = new y(() => eN(t)),
            s = ei.memoizer,
            a = !ei.jitless,
            l = a && j.value,
            u = t.catchall
          e._zod.parse = (c, d) => {
            n ?? (n = o.value)
            let f = c.value
            return $(f)
              ? a && l && d?.async === !1 && !0 !== d.jitless
                ? (r ||
                    (r = ((t) => {
                      let r = o.value,
                        n = r.symbolKeys,
                        i = new eb(["payload", "ctx"], { shape: t, inst: e, memo: s, syms: n }),
                        a = (e) => `shape[${e}]._zod.run({ value: input[${e}], issues: [] }, ctx)`,
                        l = (e, t) => `
          let ${e}_ab = false;
          for (let i = 0; i < ${e}.issues.length; i++) {
            const iss = ${e}.issues[i];
            iss.path = iss.path ? [${t}, ...iss.path] : [${t}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e}_ab = true;
          }
          if (${e}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`
                      i.write("const input = payload.value;")
                      let u = Object.create(null),
                        c = 0
                      for (let e of r.allKeys) u[e] = `key_${c++}`
                      for (let e of (i.write(
                        s ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};",
                      ),
                      r.allKeys)) {
                        if ("__proto__" === e) continue
                        let r = u[e],
                          o = "symbol" == typeof e ? `syms[${n.indexOf(e)}]` : JSON.stringify(e),
                          s = `${o} in input`,
                          c = t[e],
                          d = c?._zod?.optin,
                          f = void 0 !== d,
                          p = c?._zod?.optout === "optional"
                        if ((i.write(`const ${r} = ${a(o)};`), f && p)) {
                          let e = "optional" === d ? `${r}_present` : `${r}.value !== undefined || ${r}_present`
                          i.write(`
        const ${r}_present = ${s};
        if (!${r}.issues.length || ${r}_present) {
          if (${r}.issues.length) {${l(r, o)}
          }

          if (${e}) {
            newResult[${o}] = ${r}.value;
          }
        }

      `)
                        } else
                          f
                            ? (i.write(`
        if (${r}.issues.length) {${l(r, o)}
        }
      `),
                              "defaulted" === d
                                ? i.write(`newResult[${o}] = ${r}.value;`)
                                : i.write(`
        if (${r}.value !== undefined || ${s}) {
          newResult[${o}] = ${r}.value;
        }
      `))
                            : i.write(`
        const ${r}_present = ${s};
        if (${r}.issues.length) {${l(r, o)}
        }
        if (!${r}_present && !${r}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${o}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${r}_present) {
          newResult[${o}] = ${r}.value;
        }

      `)
                      }
                      return (i.write("payload.value = newResult;"), i.write("return payload;"), i.compile())
                    })(t.shape)),
                  (c = r(c, d)),
                  u)
                  ? eI([], f, c, d, n, e, d?.abortEarly === !0)
                  : c
                : i(c, d)
              : (c.issues.push({ expected: "object", code: "invalid_type", input: f, inst: e }), c)
          }
        })
      function eJ(e, t, r, n) {
        for (let r of e) if (0 === r.issues.length) return ((t.value = r.value), t)
        let i = e.filter((e) => !M(e))
        return 1 === i.length
          ? ((t.value = i[0].value), i[0])
          : (t.issues.push({
              code: "invalid_union",
              input: t.value,
              inst: r,
              errors: e.map((e) => e.issues.map((e) => q(e, n, eo()))),
            }),
            t)
      }
      let eR = et("$ZodUnion", (e, t) => {
          ;(ew.init(e, t),
            H(e, "optin", (e) =>
              e.def.options.some((e) => "defaulted" === e._zod.optin)
                ? "defaulted"
                : e.def.options.some((e) => void 0 !== e._zod.optin)
                  ? "optional"
                  : void 0,
            ),
            H(e, "optout", (e) => (e.def.options.some((e) => "optional" === e._zod.optout) ? "optional" : void 0)),
            H(e, "values", (e) => {
              if (e.def.options.every((e) => e._zod.values))
                return new Set(e.def.options.flatMap((e) => Array.from(e._zod.values)))
            }),
            H(e, "pattern", (e) => {
              if (e.def.options.every((e) => e._zod.pattern)) {
                let t = e.def.options.map((e) => e._zod.pattern)
                return RegExp(`^(${t.map((e) => g(e.source)).join("|")})$`)
              }
            }))
          let r = 1 === t.options.length ? t.options[0]._zod.run : null
          e._zod.parse = (n, i) => {
            if (r) return r(n, i)
            let o = !1,
              s = []
            for (let e of t.options) {
              let t = e._zod.run({ value: n.value, issues: [] }, i)
              if (t instanceof Promise) (s.push(t), (o = !0))
              else {
                if (0 === t.issues.length) return t
                s.push(t)
              }
            }
            return o ? Promise.all(s).then((t) => eJ(t, n, e, i)) : eJ(s, n, e, i)
          }
        }),
        eD = et("$ZodIntersection", (e, t) => {
          ;(ew.init(e, t),
            (e._zod.parse = (e, r) => {
              let n = e.value,
                i = t.left._zod.run({ value: n, issues: [] }, r),
                o = t.right._zod.run({ value: n, issues: [] }, r)
              return i instanceof Promise || o instanceof Promise
                ? Promise.all([i, o]).then(([t, r]) => eM(e, t, r))
                : eM(e, i, o)
            }))
        })
      function eM(e, t, r) {
        let n,
          i = new Map(),
          o = new Map(),
          s = (e, t) => {
            let r
            if ("unrecognized_keys" !== e.code || e.path?.length)
              if ("invalid_key" !== e.code || "record" !== e.origin || e.path?.length !== 1) return !1
              else {
                let t = String(e.path[0])
                ;(o.has(t) || o.set(t, e), (r = [t]))
              }
            else (n ?? (n = e), (r = e.keys))
            for (let e of r) (i.has(e) || i.set(e, {}), (i.get(e)[t] = !0))
            return !0
          }
        for (let r of t.issues) s(r, "l") || e.issues.push(r)
        for (let t of r.issues) s(t, "r") || e.issues.push(t)
        let a = [...i].filter(([, e]) => e.l && e.r).map(([e]) => e)
        if (a.length) {
          let t = n ? a.filter((e) => n.keys.includes(e)) : []
          for (let r of (t.length && e.issues.push({ ...n, keys: t }), a))
            !t.includes(r) && o.has(r) && e.issues.push(o.get(r))
        }
        let l = (function e(t, r) {
          if (t === r || (t instanceof Date && r instanceof Date && +t == +r)) return { valid: !0, data: t }
          if (S(t) && S(r)) {
            let n = Object.keys(r),
              i = Object.keys(t).filter((e) => -1 !== n.indexOf(e)),
              o = { ...t, ...r }
            for (let n of (Object.prototype.hasOwnProperty.call(o, "__proto__") && delete o.__proto__, i)) {
              if ("__proto__" === n) continue
              let i = e(t[n], r[n])
              if (!i.valid) return { valid: !1, mergeErrorPath: [n, ...i.mergeErrorPath] }
              o[n] = i.data
            }
            return { valid: !0, data: o }
          }
          if (Array.isArray(t) && Array.isArray(r)) {
            if (t.length !== r.length) return { valid: !1, mergeErrorPath: [] }
            let n = []
            for (let i = 0; i < t.length; i++) {
              let o = e(t[i], r[i])
              if (!o.valid) return { valid: !1, mergeErrorPath: [i, ...o.mergeErrorPath] }
              n.push(o.data)
            }
            return { valid: !0, data: n }
          }
          return { valid: !1, mergeErrorPath: [] }
        })(t.value, r.value)
        if (!l.valid) {
          if (M(e)) return e
          throw Error(`Unmergable intersection. Error path: ${JSON.stringify(l.mergeErrorPath)}`)
        }
        return ((e.value = l.data), e)
      }
      let eC = et("$ZodEnum", (e, t) => {
          ew.init(e, t)
          let r = p(t.entries),
            n = new Set(r)
          ;((e._zod.values = n),
            H(e, "pattern", (e) => {
              let t = p(e.def.entries).filter((e) => E.has(typeof e))
              return new RegExp(
                t.length
                  ? `^(${t.map((e) => e.toString().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})$`
                  : "^[^\\s\\S]$",
              )
            }),
            (e._zod.parse = (t, i) => {
              let o = t.value
              return (n.has(o) || t.issues.push({ code: "invalid_value", values: r, input: o, inst: e }), t)
            }))
        }),
        eU = et("$ZodTransform", (e, t) => {
          ;(ew.init(e, t),
            (e._zod.optin = "optional"),
            ei.memoizer?.guard(e),
            (e._zod.parse = (r, n) => {
              if ("backward" === n.direction) throw new en(e.constructor.name)
              let i = t.transform(r.value, r)
              if (n.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((e) => ((r.value = e), r))
              if (i instanceof Promise) throw new er()
              return ((r.value = i), r)
            }))
        })
      function eF(e, t) {
        return ((e.value = t.issues.length ? void 0 : t.value), e)
      }
      let eK = et("$ZodOptional", (e, t) => {
          ;(ew.init(e, t),
            H(e, "optin", (e) => ("defaulted" === e.def.innerType._zod.optin ? "defaulted" : "optional")),
            (e._zod.optout = "optional"),
            H(e, "values", (e) => {
              let t = e.def.innerType._zod.values
              return t ? new Set([...t, void 0]) : void 0
            }),
            H(e, "pattern", (e) => {
              let t = e.def.innerType._zod.pattern
              return t ? RegExp(`^(${g(t.source)})?$`) : void 0
            }),
            (e._zod.parse = (e, r) => {
              if (void 0 === e.value) {
                if ("defaulted" !== t.innerType._zod.optin) return e
                let n = t.innerType._zod.run({ value: e.value, issues: [] }, r)
                return n instanceof Promise ? n.then((t) => eF(e, t)) : eF(e, n)
              }
              return t.innerType._zod.run(e, r)
            }))
        }),
        eq = et("$ZodExactOptional", (e, t) => {
          ;(eK.init(e, t),
            H(e, "values", (e) => e.def.innerType._zod.values),
            H(e, "pattern", (e) => e.def.innerType._zod.pattern),
            (e._zod.parse = (e, r) => t.innerType._zod.run(e, r)))
        }),
        eV = et("$ZodNullable", (e, t) => {
          ;(ew.init(e, t),
            H(e, "optin", (e) => e.def.innerType._zod.optin),
            H(e, "optout", (e) => e.def.innerType._zod.optout),
            H(e, "pattern", (e) => {
              let t = e.def.innerType._zod.pattern
              return t ? RegExp(`^(${g(t.source)}|null)$`) : void 0
            }),
            H(e, "values", (e) =>
              e.def.innerType._zod.values ? new Set([...e.def.innerType._zod.values, null]) : void 0,
            ),
            (e._zod.parse = (e, r) => (null === e.value ? e : t.innerType._zod.run(e, r))))
        }),
        eL = et("$ZodDefault", (e, t) => {
          ;(ew.init(e, t),
            (e._zod.optin = "defaulted"),
            H(e, "values", (e) => e.def.innerType._zod.values),
            (e._zod.parse = (e, r) => {
              if ("backward" === r.direction) return t.innerType._zod.run(e, r)
              if (void 0 === e.value) return ((e.value = t.defaultValue), e)
              let n = t.innerType._zod.run(e, r)
              return n instanceof Promise ? n.then((e) => eW(e, t)) : eW(n, t)
            }))
        })
      function eW(e, t) {
        return (void 0 === e.value && (e.value = t.defaultValue), e)
      }
      let eB = et("$ZodPrefault", (e, t) => {
          ;(ew.init(e, t),
            (e._zod.optin = "defaulted"),
            H(e, "values", (e) => e.def.innerType._zod.values),
            (e._zod.parse = (e, r) => (
              "backward" === r.direction || (void 0 === e.value && (e.value = t.defaultValue)),
              t.innerType._zod.run(e, r)
            )))
        }),
        eX = et("$ZodNonOptional", (e, t) => {
          ;(ew.init(e, t),
            H(e, "values", (e) => {
              let t = e.def.innerType._zod.values
              return t ? new Set([...t].filter((e) => void 0 !== e)) : void 0
            }),
            (e._zod.parse = (r, n) => {
              let i = t.innerType._zod.run(r, n)
              return i instanceof Promise ? i.then((t) => eG(t, e)) : eG(i, e)
            }))
        })
      function eG(e, t) {
        return (
          e.issues.length ||
            void 0 !== e.value ||
            e.issues.push({ code: "invalid_type", expected: "nonoptional", input: e.value, inst: t }),
          e
        )
      }
      function eY(e, t, r, n) {
        return (
          t.issues.length
            ? (e.value = r.catchValue({
                ...t,
                value: e.value,
                error: { issues: t.issues.map((e) => q(e, n, eo())) },
                input: e.value,
              }))
            : ((e.value = t.value), t.memo && (e.memo = !0)),
          e
        )
      }
      let eH = et("$ZodCatch", (e, t) => {
          ;(ew.init(e, t),
            H(e, "optin", (e) => ("defaulted" === e.def.innerType._zod.optin ? "defaulted" : "optional")),
            H(e, "optout", (e) => e.def.innerType._zod.optout),
            H(e, "values", (e) => e.def.innerType._zod.values),
            (e._zod.parse = (e, r) => {
              if ("backward" === r.direction) return t.innerType._zod.run(e, r)
              let n = t.innerType._zod.run({ value: e.value, issues: [] }, r)
              return n instanceof Promise ? n.then((n) => eY(e, n, t, r)) : eY(e, n, t, r)
            }))
        }),
        eQ = et("$ZodPipe", (e, t) => {
          ;(ew.init(e, t),
            H(e, "values", (e) => e.def.in._zod.values),
            H(e, "optin", (e) => e.def.in._zod.optin),
            H(e, "optout", (e) => e.def.out._zod.optout),
            H(e, "propValues", (e) => e.def.in._zod.propValues),
            (e._zod.parse = (e, r) => {
              if ("backward" === r.direction) {
                let n = t.out._zod.run(e, r)
                return n instanceof Promise ? n.then((e) => e0(e, t.in, r)) : e0(n, t.in, r)
              }
              let n = t.in._zod.run(e, r)
              return n instanceof Promise ? n.then((e) => e0(e, t.out, r)) : e0(n, t.out, r)
            }))
        })
      function e0(e, t, r) {
        return e.issues.some((e) => "unrecognized_keys" !== e.code)
          ? ((e.aborted = !0), e)
          : t._zod.run({ value: e.value, issues: e.issues }, r)
      }
      let e1 = et("$ZodReadonly", (e, t) => {
        ;(ew.init(e, t),
          H(e, "propValues", (e) => e.def.innerType._zod.propValues),
          H(e, "values", (e) => e.def.innerType._zod.values),
          H(e, "optin", (e) => e.def.innerType?._zod?.optin),
          H(e, "optout", (e) => e.def.innerType?._zod?.optout),
          (e._zod.parse = (e, r) => {
            if ("backward" === r.direction) return t.innerType._zod.run(e, r)
            let n = t.innerType._zod.run(e, r)
            return n instanceof Promise ? n.then(e2) : e2(n)
          }))
      })
      function e2(e) {
        return (e.memo || (e.value = Object.freeze(e.value)), e)
      }
      let e4 = et("$ZodCustom", (e, t) => {
        ;(eh.init(e, t),
          ew.init(e, t),
          (e._zod.parse = (e, t) => e),
          (e._zod.check = (r) => {
            let n = r.value,
              i = t.fn(n)
            if (i instanceof Promise) return i.then((t) => e6(t, r, n, e))
            e6(i, r, n, e)
          }))
      })
      function e6(e, t, r, n) {
        if (!e) {
          let e = { code: "custom", input: r, inst: n, path: [...(n._zod.def.path ?? [])], continue: !n._zod.def.abort }
          ;(n._zod.def.params && (e.params = n._zod.def.params), t.issues.push(B(e)))
        }
      }
      ;(ry = globalThis).__zod_globalRegistry ??
        (ry.__zod_globalRegistry = new (class e {
          constructor() {
            ;((this._map = new WeakMap()), (this._idmap = new Map()))
          }
          add(e, ...t) {
            let r = t[0]
            return (this._map.set(e, r), r && "object" == typeof r && "id" in r && this._idmap.set(r.id, e), this)
          }
          clear() {
            return ((this._map = new WeakMap()), (this._idmap = new Map()), this)
          }
          remove(e) {
            let t = this._map.get(e)
            return (t && "object" == typeof t && "id" in t && this._idmap.delete(t.id), this._map.delete(e), this)
          }
          get(e) {
            let t = e._zod.parent
            if (t) {
              let r = { ...(this.get(t) ?? {}) }
              delete r.id
              let n = { ...r, ...this._map.get(e) }
              return Object.keys(n).length ? n : void 0
            }
            return this._map.get(e)
          }
          has(e) {
            return this._map.has(e)
          }
        })())
      let e8 = globalThis.__zod_globalRegistry
      function e7(e, t) {
        return new eg({ check: "min_length", ...N(t), minimum: e })
      }
      function e3(e, ...t) {
        for (let r of t)
          for (let t of Reflect.ownKeys(r)) Object.prototype.propertyIsEnumerable.call(r, t) && v(e, t, r[t])
        return e
      }
      function e5(e) {
        let t = e?.target ?? "draft-2020-12"
        return (
          "draft-4" === t && (t = "draft-04"),
          "draft-7" === t && (t = "draft-07"),
          {
            processors: e.processors ?? {},
            metadataRegistry: e?.metadata ?? e8,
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
      function e9(e, t, r, n, i) {
        let o =
          "function" == typeof t.unrepresentable
            ? t.unrepresentable({ zodSchema: e, path: n.path, message: i })
            : t.unrepresentable
        if ("any" === o) return !1
        if (void 0 === o || "throw" === o) throw Error(i)
        return (Object.assign(r, o), !0)
      }
      function te(e, t, r = { path: [], schemaPath: [] }) {
        var n
        let i = e._zod.def,
          o = t.seen.get(e)
        if (o) return (o.count++, r.schemaPath.includes(e) && (o.cycle = r.path), o.schema)
        let s = { schema: {}, count: 1, cycle: void 0, path: r.path }
        ;(t.seen.set(e, s), (t.sharedDefsExtractedFor = void 0), (t.sharedEmitDoneFor = void 0))
        let a = e._zod.toJSONSchema?.()
        if (a) s.schema = a
        else {
          let n = { ...r, schemaPath: [...r.schemaPath, e], path: r.path }
          if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, s.schema, n)
          else {
            let r = s.schema,
              o = t.processors[i.type]
            if (!o) throw Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`)
            o(e, t, r, n)
          }
          let o = e._zod.parent
          o && (s.ref || (s.ref = o), te(o, t, n), (t.seen.get(o).isParent = !0))
        }
        let l = t.metadataRegistry.get(e)
        return (
          l && e3(s.schema, l),
          "input" === t.io &&
            (function e(t, r) {
              let n = r ?? { seen: new Set() }
              if (n.seen.has(t)) return !1
              n.seen.add(t)
              let i = t._zod.def
              if ("transform" === i.type) return !0
              if ("array" === i.type) return e(i.element, n)
              if ("set" === i.type) return e(i.valueType, n)
              if ("lazy" === i.type) return e(i.getter(), n)
              if (
                "promise" === i.type ||
                "optional" === i.type ||
                "nonoptional" === i.type ||
                "nullable" === i.type ||
                "readonly" === i.type ||
                "default" === i.type ||
                "prefault" === i.type ||
                "catch" === i.type
              )
                return e(i.innerType, n)
              if ("intersection" === i.type) return e(i.left, n) || e(i.right, n)
              if ("record" === i.type || "map" === i.type) return e(i.keyType, n) || e(i.valueType, n)
              if ("pipe" === i.type) return !!t._zod.traits.has("$ZodCodec") || e(i.in, n) || e(i.out, n)
              if ("object" === i.type) {
                for (let t in i.shape) if (e(i.shape[t], n)) return !0
                return !1
              }
              if ("union" === i.type) {
                for (let t of i.options) if (e(t, n)) return !0
                return !1
              }
              if ("tuple" === i.type) {
                for (let t of i.items) if (e(t, n)) return !0
                if (i.rest && e(i.rest, n)) return !0
              }
              return !1
            })(e) &&
            (delete s.schema.examples, delete s.schema.default),
          "input" === t.io && "_prefault" in s.schema && ((n = s.schema).default ?? (n.default = s.schema._prefault)),
          delete s.schema._prefault,
          t.seen.get(e).schema
        )
      }
      function tt(e) {
        return e.replace(/~/g, "~0").replace(/\//g, "~1")
      }
      function tr(e, t) {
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
        let i = (t) => {
          if (t[1].schema.$ref) return
          let n = t[1],
            { ref: i, defId: o } = ((t) => {
              let n = "draft-2020-12" === e.target ? "$defs" : "definitions"
              if (e.external) {
                let r = e.external.registry.get(t[0])?.id,
                  i = e.external.uri ?? ((e) => e)
                if (r) return { ref: i(r) }
                let o = t[1].defId ?? t[1].schema.id ?? `schema${e.counter++}`
                return ((t[1].defId = o), { defId: o, ref: `${i("__shared")}#/${n}/${tt(o)}` })
              }
              let i = `#/${n}/`
              if (t[1] === r && !t[1].schema.id) return { ref: "#" }
              let o = t[1].schema.id ?? `__schema${e.counter++}`
              return { defId: o, ref: i + tt(o) }
            })(t)
          ;((n.def = { ...n.schema }), o && (n.defId = o))
          let s = n.schema
          for (let e in s) delete s[e]
          s.$ref = i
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
            i(r)
            continue
          }
          if (e.external) {
            let n = e.external.registry.get(r[0])?.id
            if (t !== r[0] && n) {
              i(r)
              continue
            }
          }
          if (e.metadataRegistry.get(r[0])?.id || n.cycle) {
            i(r)
            continue
          }
          n.count > 1 && "ref" === e.reused && i(r)
        }
        e.external && (e.sharedDefsExtractedFor = e.external)
      }
      let tn = new Set(["type", "properties", "required", "additionalProperties"]),
        ti = ["oneOf", "anyOf"]
      function to(e) {
        let t = e.additionalProperties
        return void 0 === t || !1 === t || "object" != typeof t || null === t ? null : Object.keys(t).length ? t : null
      }
      function ts(e) {
        let t = []
        for (let r of e) {
          if ("object" != typeof r || "object" !== r.type) return null
          for (let e in r) if (!tn.has(e)) return null
          t.push(r)
        }
        let r = {},
          n = new Set()
        for (let e of t) {
          for (let n in e.properties) {
            if (Object.prototype.hasOwnProperty.call(r, n)) continue
            let e = []
            for (let r of t) {
              let t = r.properties?.[n] ?? to(r)
              null != t && (e.some((e) => JSON.stringify(e) === JSON.stringify(t)) || e.push(t))
            }
            v(r, n, 1 === e.length ? e[0] : (ts(e) ?? { allOf: e }))
          }
          for (let t of e.required ?? []) n.add(t)
        }
        let i = { type: "object", properties: r }
        if ((n.size && (i.required = [...n]), t.every((e) => !1 === e.additionalProperties)))
          i.additionalProperties = !1
        else {
          let e = []
          for (let r of t) {
            let t = to(r)
            t && !e.some((e) => JSON.stringify(e) === JSON.stringify(t)) && e.push(t)
          }
          1 === e.length ? (i.additionalProperties = e[0]) : e.length > 1 && (i.additionalProperties = { allOf: e })
        }
        return i
      }
      function ta(e, t) {
        let r = e.seen.get(t)
        if (!r) throw Error("Unprocessed schema. This is a bug in Zod.")
        let n = (t) => {
          let r = e.seen.get(t)
          if (null === r.ref) return
          let i = r.def ?? r.schema,
            o = { ...i },
            s = r.ref
          if (((r.ref = null), s)) {
            n(s)
            let r = e.seen.get(s),
              a = r.schema
            if (
              (a.$ref && ("draft-07" === e.target || "draft-04" === e.target || "openapi-3.0" === e.target)
                ? ((i.allOf = i.allOf ?? []), i.allOf.push(a))
                : e3(i, a),
              e3(i, o),
              t._zod.parent === s)
            )
              for (let e in i) "$ref" !== e && "allOf" !== e && (e in o || delete i[e])
            if (a.$ref && r.def)
              for (let e in i)
                "$ref" !== e &&
                  "allOf" !== e &&
                  e in r.def &&
                  JSON.stringify(i[e]) === JSON.stringify(r.def[e]) &&
                  delete i[e]
          }
          let a = t._zod.parent
          if (a && a !== s) {
            n(a)
            let t = e.seen.get(a)
            if (t?.schema.$ref && ((i.$ref = t.schema.$ref), t.def))
              for (let e in i)
                "$ref" !== e &&
                  "allOf" !== e &&
                  e in t.def &&
                  JSON.stringify(i[e]) === JSON.stringify(t.def[e]) &&
                  delete i[e]
          }
          e.override({ zodSchema: t, jsonSchema: i, path: r.path ?? [] })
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
                  let i = t.type
                  for (let e of Array.isArray(i) ? i : [i]) {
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
                  for (let t of tn) if (t in e) return
                  let r = t.filter((e) => ti.some((t) => Array.isArray(e[t]))),
                    n = null
                  if (r.length) {
                    let e = r[0],
                      i = ti.find((t) => Array.isArray(e[t]))
                    if (1 !== Object.keys(e).length) return
                    let o = t.filter((t) => t !== e),
                      s = e[i].map((e) => ts([...o, e]))
                    if (s.some((e) => !e)) return
                    n = { [i]: s }
                  } else n = ts(t)
                  n && (delete e.allOf, e3(e, n))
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
        e3(i, r.defId ? r.schema : (r.def ?? r.schema))
        let o = e.metadataRegistry.get(t)?.id
        void 0 !== o && i.id === o && delete i.id
        let s = e.external?.defs ?? {}
        if (!e.external || e.sharedEmitDoneFor !== e.external)
          for (let t of e.seen.entries()) {
            let e = t[1]
            e.def && e.defId && (e.def.id === e.defId && delete e.def.id, v(s, e.defId, e.def))
          }
        ;(e.external && (e.sharedEmitDoneFor = e.external),
          e.external ||
            (Object.keys(s).length > 0 && ("draft-2020-12" === e.target ? (i.$defs = s) : (i.definitions = s))))
        try {
          let r = JSON.parse(JSON.stringify(i))
          return (
            Object.defineProperty(r, "~standard", {
              value: {
                ...t["~standard"],
                jsonSchema: { input: tl(t, "input", e.processors), output: tl(t, "output", e.processors) },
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
      let tl =
          (e, t, r = {}) =>
          (n) => {
            let { libraryOptions: i, target: o } = n ?? {},
              s = e5({ ...(i ?? {}), target: o, io: t, processors: r })
            return (te(e, s), tr(s, e), ta(s, e))
          },
        tu = (e, t, r) => {
          ;(void 0 === e[t] || r > e[t]) && (e[t] = r)
        },
        tc = (e, t, r) => {
          ;(void 0 === e[t] || r < e[t]) && (e[t] = r)
        },
        td = (e, t) => {
          ;(tu(e, "minimum", t), tc(e, "maximum", t))
        },
        tf = (e, t) => {
          ;(e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t))
        },
        tp = (e, t) => {
          ;(e.patterns ?? (e.patterns = new Set()), e.patterns.add(t))
        },
        th = (e, t) => {
          e.mime = e.mime ? e.mime.filter((e) => t.includes(e)) : [...t]
        },
        tm = (e, t) => {
          ;((e.format = t), t.includes("int") && (e.isInt = !0))
        },
        ty = (e, t) => tu(e, "minimum", t.minimum),
        tg = (e, t) => tc(e, "maximum", t.maximum),
        tv = (e) => (t, r) => {
          tm(t, r.format)
          let [n, i] = e[r.format]
          ;(tu(t, "minimum", n), tc(t, "maximum", i))
        },
        t_ = {
          greater_than: (e, t) => tu(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
          less_than: (e, t) => tc(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
          multiple_of: (e, t) => tf(e, t.value),
          number_format: tv(A),
          bigint_format: tv(Z),
          min_length: ty,
          max_length: tg,
          length_equals: (e, t) => td(e, t.length),
          min_size: ty,
          max_size: tg,
          size_equals: (e, t) => td(e, t.size),
          string_format: (e, t) => {
            ;(tm(e, t.format),
              t.pattern && tp(e, t.pattern),
              ("base64" === t.format || "base64url" === t.format) && (e.contentEncoding = t.format),
              (t.local || -1 === t.precision) && (e.laxFormat = !0))
          },
          mime_type: (e, t) => th(e, t.mime),
        }
      new WeakMap()
      let tb = Symbol()
      function tz(e, t, r, n, i) {
        let o = !1,
          s = JSON.stringify(e, (e, t) => ("bigint" != typeof t ? t : ((o = !0), null)))
        return o ? (e9(t, r, n, i, "BigInt defaults cannot be represented in JSON Schema"), tb) : JSON.parse(s)
      }
      let tw = (e, t, r, n) => {
          let i = e._zod.def
          ;(te(i.innerType, t, n), (t.seen.get(e).ref = i.innerType))
        },
        tO = {
          get: function () {
            let e = this._zod
            return (e.message ?? (e.message = JSON.stringify(e.def, m, 2)), e.message)
          },
          set: function (e) {
            this._zod.message = e
          },
          enumerable: !0,
          configurable: !0,
        },
        tk = { value: void 0, enumerable: !1 },
        tx = new WeakSet([Object.prototype, Error.prototype]),
        t$ = (e, t) => {
          ;((e.name = "$ZodError"),
            (tk.value = t),
            Object.defineProperty(e, "issues", tk),
            (tk.value = void 0),
            Object.defineProperty(e, "message", tO))
          let r = Object.getPrototypeOf(e)
          tx.has(r) ||
            (tx.add(r),
            Object.defineProperty(r, "toString", {
              configurable: !0,
              enumerable: !1,
              get() {
                let e = () => this.message
                return (Object.defineProperty(this, "toString", { value: e, configurable: !0, writable: !0 }), e)
              },
              set(e) {
                Object.defineProperty(this, "toString", { value: e, configurable: !0, writable: !0 })
              },
            }))
        },
        tj = et("$ZodError", t$)
      function tS(e, t) {
        return { callee: t?.callee ?? e, Err: t?.Err }
      }
      et("$ZodError", t$, void 0, { Parent: Error })
      let tP = (e) => {
          let t = (r, n, i, o) => {
            let s = i ? { ...i, async: !1 } : { async: !1 },
              a = r._zod.run({ value: n, issues: [] }, s)
            if (a instanceof Promise) throw new er()
            if (a.issues.length) {
              let r = new (o?.Err ?? e)(a.issues.map((e) => q(e, s, eo())))
              throw (x(r, o?.callee ?? t), r)
            }
            return a.value
          }
          return t
        },
        tE = (e) => {
          let t = async (r, n, i, o) => {
            let s = i ? { ...i, async: !0 } : { async: !0 },
              a = r._zod.run({ value: n, issues: [] }, s)
            if ((a instanceof Promise && (a = await a), a.issues.length)) {
              let r = new (o?.Err ?? e)(a.issues.map((e) => q(e, s, eo())))
              throw (x(r, o?.callee ?? t), r)
            }
            return a.value
          }
          return t
        },
        tT = (e) => (t, r, n) => {
          let i = n ? { ...n, async: !1 } : { async: !1 },
            o = t._zod.run({ value: r, issues: [] }, i)
          if (o instanceof Promise) throw new er()
          return o.issues.length ? tN(e, o.issues, i) : { success: !0, data: o.value }
        }
      function tN(e, t, r) {
        let n
        return {
          success: !1,
          get error() {
            return (n || ((n = new e(t.map((e) => q(e, r, eo())))), (t = void 0), (r = void 0)), n)
          },
          set error(e) {
            ;((n = e), (t = void 0), (r = void 0))
          },
        }
      }
      let tI = (e) => async (t, r, n) => {
          let i = n ? { ...n, async: !0 } : { async: !0 },
            o = t._zod.run({ value: r, issues: [] }, i)
          return (
            o instanceof Promise && (o = await o),
            o.issues.length ? tN(e, o.issues, i) : { success: !0, data: o.value }
          )
        },
        tA = Symbol.for("zod.compile.invalid"),
        tZ = Symbol.for("zod.compile.fallback"),
        tJ = new WeakSet([Object.prototype, Error.prototype])
      function tR(e, t, r) {
        Object.defineProperty(e, t, {
          configurable: !0,
          enumerable: !1,
          get() {
            let e = r(this)
            return (Object.defineProperty(this, t, { value: e, configurable: !0, writable: !0 }), e)
          },
          set(e) {
            Object.defineProperty(this, t, { value: e, configurable: !0, writable: !0 })
          },
        })
      }
      let tD = et(
          "ZodError",
          (e, t) => {
            ;(tj.init(e, t), (e.name = "ZodError"))
            let r = Object.getPrototypeOf(e)
            tJ.has(r) ||
              (tJ.add(r),
              tR(
                r,
                "format",
                (e) => (t) =>
                  (function (e, t = (e) => e.message) {
                    let r = { _errors: [] },
                      n = (e, i = []) => {
                        for (let o of e.issues)
                          if ("invalid_union" === o.code && o.errors.length)
                            o.errors.map((e) => n({ issues: e }, [...i, ...o.path]))
                          else if ("invalid_key" === o.code) n({ issues: o.issues }, [...i, ...o.path])
                          else if ("invalid_element" === o.code) n({ issues: o.issues }, [...i, ...o.path])
                          else {
                            let e = [...i, ...o.path]
                            if (0 === e.length) r._errors.push(t(o))
                            else {
                              let n = r,
                                i = 0
                              for (; i < e.length;) {
                                let r = e[i],
                                  s = i === e.length - 1
                                if ("_errors" === r) {
                                  ;(s && n._errors.push(t(o)), i++)
                                  continue
                                }
                                Object.prototype.hasOwnProperty.call(n, r) ||
                                  Object.defineProperty(n, r, {
                                    value: { _errors: [] },
                                    enumerable: !0,
                                    writable: !0,
                                    configurable: !0,
                                  })
                                let a = n[r]
                                ;(s && a._errors.push(t(o)), (n = a), i++)
                              }
                            }
                          }
                      }
                    return (n(e), r)
                  })(e, t),
              ),
              tR(
                r,
                "flatten",
                (e) => (t) =>
                  (function (e, t = (e) => e.message) {
                    let r = {},
                      n = []
                    for (let s of e.issues)
                      if (s.path.length > 0) {
                        var i, o
                        ;((i = s.path[0]),
                        (o = () => []),
                        !Object.prototype.hasOwnProperty.call(r, i) &&
                          ("__proto__" === i
                            ? Object.defineProperty(r, i, {
                                value: o(),
                                writable: !0,
                                enumerable: !0,
                                configurable: !0,
                              })
                            : (r[i] = o())),
                        r[i]).push(t(s))
                      } else n.push(t(s))
                    return { formErrors: n, fieldErrors: r }
                  })(e, t),
              ),
              tR(r, "addIssue", (e) => (t) => {
                ;(e.issues.push(t), (e.message = JSON.stringify(e.issues, m, 2)))
              }),
              tR(r, "addIssues", (e) => (t) => {
                ;(e.issues.push(...t), (e.message = JSON.stringify(e.issues, m, 2)))
              }),
              Object.defineProperty(r, "isEmpty", {
                configurable: !0,
                enumerable: !1,
                get() {
                  return 0 === this.issues.length
                },
              }))
          },
          void 0,
          { Parent: Error },
        ),
        tM = tP(tD),
        tC = tE(tD),
        tU = tT(tD),
        tF = tI(tD),
        tK =
          ((i = tP(tD)),
          (o = (e, t, r, n) => i(e, t, r ? { ...r, direction: "backward" } : { direction: "backward" }, tS(o, n)))),
        tq = ((s = tP(tD)), (a = (e, t, r, n) => s(e, t, r, tS(a, n)))),
        tV =
          ((l = tE(tD)),
          (u = async (e, t, r, n) => {
            let i = r ? { ...r, direction: "backward" } : { direction: "backward" }
            return await l(e, t, i, tS(u, n))
          })),
        tL = ((c = tE(tD)), (d = async (e, t, r, n) => await c(e, t, r, tS(d, n)))),
        tW = (e, t, r) => {
          let n = r ? { ...r, direction: "backward" } : { direction: "backward" }
          return tT(tD)(e, t, n)
        },
        tB = (e, t, r) => tT(tD)(e, t, r),
        tX = async (e, t, r) => {
          let n = r ? { ...r, direction: "backward" } : { direction: "backward" }
          return tI(tD)(e, t, n)
        },
        tG = async (e, t, r) => tI(tD)(e, t, r)
      function tY() {
        ei.memoizer || eo({ memoizer: ep })
      }
      let tH = et(
          "ZodType",
          (e, t) => (
            ei.localeError ||
              eo({
                localeError: (() => {
                  let e = {
                      string: { unit: "characters", verb: "to have" },
                      file: { unit: "bytes", verb: "to have" },
                      array: { unit: "items", verb: "to have" },
                      set: { unit: "items", verb: "to have" },
                      map: { unit: "entries", verb: "to have" },
                    },
                    t = {
                      regex: "input",
                      email: "email address",
                      url: "URL",
                      emoji: "emoji",
                      uuid: "UUID",
                      uuidv4: "UUIDv4",
                      uuidv6: "UUIDv6",
                      nanoid: "nanoid",
                      guid: "GUID",
                      cuid: "cuid",
                      cuid2: "cuid2",
                      ulid: "ULID",
                      xid: "XID",
                      ksuid: "KSUID",
                      datetime: "ISO datetime",
                      date: "ISO date",
                      time: "ISO time",
                      duration: "ISO duration",
                      ipv4: "IPv4 address",
                      ipv6: "IPv6 address",
                      mac: "MAC address",
                      cidrv4: "IPv4 range",
                      cidrv6: "IPv6 range",
                      base64: "base64-encoded string",
                      base64url: "base64url-encoded string",
                      json_string: "JSON string",
                      e164: "E.164 number",
                      currency_code: "currency code",
                      credit_card: "credit card number",
                      iban: "IBAN",
                      jwt: "JWT",
                      template_literal: "input",
                    },
                    r = { nan: "NaN" }
                  function n(e, t) {
                    return "number" !== e || "number" != typeof t || Number.isFinite(t) ? (r[e] ?? e) : String(t)
                  }
                  return (r) => {
                    switch (r.code) {
                      case "invalid_type": {
                        let e = n(r.expected),
                          t = n(
                            (function (e) {
                              let t = typeof e
                              switch (t) {
                                case "number":
                                  return Number.isNaN(e) ? "nan" : "number"
                                case "object":
                                  if (null === e) return "null"
                                  if (Array.isArray(e)) return "array"
                                  if (
                                    e &&
                                    Object.getPrototypeOf(e) !== Object.prototype &&
                                    "constructor" in e &&
                                    e.constructor
                                  )
                                    return e.constructor.name
                              }
                              return t
                            })(r.input),
                            r.input,
                          )
                        return `Invalid input: expected ${e}, received ${t}`
                      }
                      case "invalid_value":
                        if (1 === r.values.length) return `Invalid input: expected ${I(r.values[0])}`
                        return `Invalid option: expected one of ${h(r.values, "|")}`
                      case "too_big": {
                        let t = r.exact ? "exactly " : r.inclusive ? "<=" : "<",
                          n = e[r.origin] ?? null
                        if (n)
                          return `Too big: expected ${r.origin ?? "value"} to have ${t}${r.maximum.toString()} ${n.unit ?? "elements"}`
                        return `Too big: expected ${r.origin ?? "value"} to be ${t}${r.maximum.toString()}`
                      }
                      case "too_small": {
                        let t = r.exact ? "exactly " : r.inclusive ? ">=" : ">",
                          n = e[r.origin] ?? null
                        if (n) return `Too small: expected ${r.origin} to have ${t}${r.minimum.toString()} ${n.unit}`
                        return `Too small: expected ${r.origin} to be ${t}${r.minimum.toString()}`
                      }
                      case "invalid_format":
                        if ("starts_with" === r.format) return `Invalid string: must start with "${r.prefix}"`
                        if ("ends_with" === r.format) return `Invalid string: must end with "${r.suffix}"`
                        if ("includes" === r.format) return `Invalid string: must include "${r.includes}"`
                        if ("regex" === r.format) return `Invalid string: must match pattern ${r.pattern}`
                        return `Invalid ${t[r.format] ?? r.format}`
                      case "not_multiple_of":
                        return `Invalid number: must be a multiple of ${r.divisor}`
                      case "unrecognized_keys":
                        return `Unrecognized key${r.keys.length > 1 ? "s" : ""}: ${h(r.keys, ", ")}`
                      case "invalid_key":
                        return `Invalid key in ${r.origin}`
                      case "invalid_union":
                        if (r.options && Array.isArray(r.options) && r.options.length > 0) {
                          let e = r.options.map((e) => `'${e}'`).join(" | ")
                          return `Invalid discriminator value. Expected ${e}`
                        }
                        if (!1 === r.inclusive) return "Invalid input: more than one option matched"
                        return "Invalid input"
                      case "invalid_element":
                        return `Invalid value in ${r.origin}`
                      default:
                        return "Invalid input"
                    }
                  }
                })(),
              }),
            ew.init(e, t),
            (e.def = t),
            (e.type = t.type),
            e
          ),
          {
            check(...e) {
              let t = this.def
              return this.clone(
                k(t, {
                  checks: [
                    ...(t.checks ?? []),
                    ...e.map((e) =>
                      "function" == typeof e ? { _zod: { check: e, def: { check: "custom" }, onattach: [] } } : e,
                    ),
                  ],
                }),
                { parent: !0 },
              )
            },
            with(...e) {
              return this.check(...e)
            },
            clone(e, t) {
              return T(this, e, t)
            },
            brand() {
              return this
            },
            register(e, t) {
              return (e.add(this, t), this)
            },
            refine(e, t) {
              return this.check(
                (function (e, t = {}) {
                  return new rc({ type: "custom", check: "custom", fn: e, ...N(t) })
                })(e, t),
              )
            },
            superRefine(e, t) {
              return this.check(
                (function (e, t) {
                  var r
                  let n, i
                  return (
                    (r = (t) => (
                      (t.addIssue = (e) => {
                        "string" == typeof e
                          ? t.issues.push(B(e, t.value, n._zod.def))
                          : (e.fatal && (e.continue = !1),
                            e.code ?? (e.code = "custom"),
                            "input" in e || (e.input = t.value),
                            e.inst ?? (e.inst = n),
                            e.continue ?? (e.continue = !n._zod.def.abort),
                            t.issues.push(B(e)))
                      }),
                      e(t.value, t)
                    )),
                    ((i = new eh({ check: "custom", ...N(t) }))._zod.check = r),
                    (n = i)
                  )
                })(e, t),
              )
            },
            overwrite(e) {
              return this.check(new e_({ check: "overwrite", tx: e }))
            },
            optional() {
              return t9(this)
            },
            exactOptional() {
              var e
              return ((e = this), new re({ type: "optional", innerType: e }))
            },
            nullable() {
              return rr(this)
            },
            nullish() {
              return t9(rr(this))
            },
            nonoptional(e) {
              var t
              return ((t = this), new ro({ type: "nonoptional", innerType: t, ...N(e) }))
            },
            array() {
              return (function (e) {
                return new t2({ type: "array", element: e, ...N(void 0) })
              })(this)
            },
            or(e) {
              return new t6({ type: "union", options: [this, e], ...N(void 0) })
            },
            and(e) {
              var t
              return ((t = this), new t8({ type: "intersection", left: t, right: e }))
            },
            transform(e) {
              return rl(this, new t3({ type: "transform", transform: e }))
            },
            default(e) {
              var t, r
              return (
                (t = this),
                (r = e),
                new rn({
                  type: "default",
                  innerType: t,
                  get defaultValue() {
                    return "function" == typeof r ? r() : P(r)
                  },
                })
              )
            },
            prefault(e) {
              var t, r
              return (
                (t = this),
                (r = e),
                new ri({
                  type: "prefault",
                  innerType: t,
                  get defaultValue() {
                    return "function" == typeof r ? r() : P(r)
                  },
                })
              )
            },
            catch(e) {
              return (function (e, t) {
                let r
                return new rs({
                  type: "catch",
                  innerType: e,
                  catchValue: "function" == typeof t ? t : (((r = () => t)["~constantCatch"] = !0), r),
                })
              })(this, e)
            },
            pipe(e) {
              return rl(this, e)
            },
            readonly() {
              var e
              return ((e = this), new ru({ type: "readonly", innerType: e }))
            },
            describe(e) {
              let t = this.clone()
              return (e8.add(t, { description: e }), t)
            },
            meta(...e) {
              if (0 === e.length) return e8.get(this)
              let t = this.clone()
              return (e8.add(t, e[0]), t)
            },
            isOptional() {
              return this.safeParse(void 0).success
            },
            isNullable() {
              return this.safeParse(null).success
            },
            apply(e, ...t) {
              return 0 === t.length ? e(this) : e(this, ...t)
            },
            get "~standard"() {
              return X(
                this,
                "~standard",
                { ...ek(this), jsonSchema: { input: tl(this, "input"), output: tl(this, "output") } },
                !1,
              )
            },
            set "~standard"(e) {
              X(this, "~standard", e)
            },
            parse: function e(t, r) {
              return tM(this, t, r, { callee: e })
            },
            parseAsync: async function e(t, r) {
              return await tC(this, t, r, { callee: e })
            },
            safeParse(e, t) {
              return tU(this, e, t)
            },
            async safeParseAsync(e, t) {
              return tF(this, e, t)
            },
            get spa() {
              return this?.safeParseAsync
            },
            set spa(e) {
              X(this, "spa", e)
            },
            validate(e, t) {
              let r = this._zod.bag.validator
              if (void 0 !== r) {
                if (r(e) !== tA) return !0
                if (!0 === r.definite && void 0 === t) return !1
              }
              return (function (e, t, r) {
                let n,
                  i = r ? { ...r, async: !1, abortEarly: !0 } : { async: !1, abortEarly: !0 },
                  o = e._zod.bag.fallbackRun
                if (
                  (o
                    ? ((i[tZ] = !0), (n = o({ value: t, issues: [] }, i)))
                    : (n = e._zod.run({ value: t, issues: [] }, i)),
                  n instanceof Promise)
                )
                  throw new er()
                return 0 === n.issues.length
              })(this, e, t)
            },
            validateAsync(e, t) {
              return (async (e, t, r) => {
                let n = r ? { ...r, async: !0, abortEarly: !0 } : { async: !0, abortEarly: !0 },
                  i = e._zod.run({ value: t, issues: [] }, n)
                return (i instanceof Promise && (i = await i), 0 === i.issues.length)
              })(this, e, t)
            },
            encode: function e(t, r) {
              return tK(this, t, r, { callee: e })
            },
            decode: function e(t, r) {
              return tq(this, t, r, { callee: e })
            },
            encodeAsync: async function e(t, r) {
              return await tV(this, t, r, { callee: e })
            },
            decodeAsync: async function e(t, r) {
              return await tL(this, t, r, { callee: e })
            },
            safeEncode(e, t) {
              return tW(this, e, t)
            },
            safeDecode(e, t) {
              return tB(this, e, t)
            },
            async safeEncodeAsync(e, t) {
              return tX(this, e, t)
            },
            async safeDecodeAsync(e, t) {
              return tG(this, e, t)
            },
            toJSONSchema(e) {
              return (
                (e, t = {}) =>
                (r) => {
                  let n = e5({ ...r, processors: t })
                  return (te(e, n), tr(n, e), ta(n, e))
                }
              )(
                this,
                {},
              )(e)
            },
            get description() {
              return e8.get(this)?.description
            },
            get _def() {
              return this._zod.def
            },
          },
        ),
        tQ = et("ZodUnknown", (e, t) => {
          ;(ex.init(e, t), tH.init(e, t), (e._zod.processJSONSchema = (e, t, r) => void 0))
        })
      function t0() {
        return new tQ({ type: "unknown" })
      }
      let t1 = et("ZodNever", (e, t) => {
          ;(e$.init(e, t),
            tH.init(e, t),
            (e._zod.processJSONSchema = (e, t, r) => {
              t.not = {}
            }))
        }),
        t2 = et(
          "ZodArray",
          (e, t) => {
            ;(tY(),
              eP.init(e, t),
              tH.init(e, t),
              (e._zod.processJSONSchema = (t, r, n) =>
                ((e, t, r, n) => {
                  let i = e._zod.def,
                    { minimum: o, maximum: s } = (function (e) {
                      let t = {},
                        r = e._zod.def
                      for (let n of e._zod.traits.has("$ZodCheck") ? [e, ...(r.checks ?? [])] : (r.checks ?? []))
                        t_[n._zod.def.check]?.(t, n._zod.def)
                      let n = e._zod.bag
                      for (let e of (void 0 !== n.minimum && tu(t, "minimum", n.minimum),
                      void 0 !== n.exclusiveMinimum && tu(t, "exclusiveMinimum", n.exclusiveMinimum),
                      void 0 !== n.maximum && tc(t, "maximum", n.maximum),
                      void 0 !== n.exclusiveMaximum && tc(t, "exclusiveMaximum", n.exclusiveMaximum),
                      void 0 !== n.multipleOf && tf(t, n.multipleOf),
                      void 0 !== n.format &&
                        (t.format ?? (t.format = n.format), n.format.includes("int") && (t.isInt = !0)),
                      n.mime && th(t, n.mime),
                      n.patterns ?? []))
                        tp(t, e)
                      return t
                    })(e)
                  ;("number" == typeof o && (r.minItems = o),
                    "number" == typeof s && (r.maxItems = s),
                    (r.type = "array"),
                    (r.items = te(i.element, t, { ...n, path: [...n.path, "items"] })))
                })(e, t, r, n)),
              (e.element = t.element))
          },
          {
            min(e, t) {
              return this.check(e7(e, t))
            },
            nonempty(e) {
              return this.check(e7(1, e))
            },
            max(e, t) {
              return this.check(new ey({ check: "max_length", ...N(t), maximum: e }))
            },
            length(e, t) {
              return this.check(new ev({ check: "length_equals", ...N(t), length: e }))
            },
            unwrap() {
              return this.element
            },
          },
        ),
        t4 = et(
          "ZodObject",
          (e, t) => {
            var r
            let n, i
            ;(tY(),
              eZ.init(e, t),
              tH.init(e, t),
              (e._zod.processJSONSchema = (t, r, n) =>
                ((e, t, r, n) => {
                  let i = e._zod.def,
                    o = i.shape
                  if (
                    Object.getOwnPropertySymbols(o).length &&
                    e9(e, t, r, n, "Symbol keys cannot be represented in JSON Schema")
                  )
                    return
                  for (let e in ((r.type = "object"), (r.properties = {}), o))
                    v(r.properties, e, te(o[e], t, { ...n, path: [...n.path, "properties", e] }))
                  let s = []
                  for (let e of Object.keys(o)) {
                    let r = i.shape[e]
                    ;("input" === t.io
                      ? void 0 ===
                        (function e(t) {
                          let r = t._zod.def
                          return "pipe" === r.type && r.in._zod.traits.has("$ZodTransform")
                            ? e(r.out)
                            : "catch" === r.type
                              ? e(r.innerType)
                              : t._zod.optin
                        })(r)
                      : void 0 === r._zod.optout) && s.push(e)
                  }
                  ;(s.length > 0 && (r.required = s),
                    i.catchall?._zod.def.type === "never"
                      ? (r.additionalProperties = !1)
                      : i.catchall
                        ? i.catchall &&
                          (r.additionalProperties = te(i.catchall, t, {
                            ...n,
                            path: [...n.path, "additionalProperties"],
                          }))
                        : "output" === t.io && (r.additionalProperties = !1))
                })(e, t, r, n)),
              (r = "shape"),
              (i = r in (n = Object.getPrototypeOf(e)) ? void 0 : n) &&
                Object.defineProperty(i, r, {
                  configurable: !0,
                  get() {
                    let e = { configurable: !0, writable: !0, enumerable: !1, value: void 0 }
                    return (
                      Object.defineProperty(this, r, e),
                      (e.value = ((e) => e._zod.def.shape)(this)),
                      Object.defineProperty(this, r, e),
                      e.value
                    )
                  },
                  set(e) {
                    Object.defineProperty(this, r, { configurable: !0, writable: !0, enumerable: !1, value: e })
                  },
                }))
          },
          {
            keyof() {
              var e
              return new t7({
                type: "enum",
                entries: Array.isArray((e = Object.keys(this._zod.def.shape)))
                  ? Object.fromEntries(e.map((e) => [e, e]))
                  : e,
                ...N(void 0),
              })
            },
            catchall(e) {
              return this.clone(k(this._zod.def, { catchall: e }))
            },
            passthrough() {
              return this.clone(k(this._zod.def, { catchall: t0() }))
            },
            loose() {
              return this.clone(k(this._zod.def, { catchall: t0() }))
            },
            strict() {
              return this.clone(k(this._zod.def, { catchall: new t1({ type: "never", ...N(void 0) }) }))
            },
            strip() {
              return this.clone(k(this._zod.def, { catchall: void 0 }))
            },
            extend(e) {
              if (!S(e)) throw Error("Invalid input to extend: expected a plain object")
              let t = this._zod.def.checks
              if (t && t.length > 0) {
                let t = b(this)
                for (let r of Reflect.ownKeys(e))
                  if (void 0 !== Object.getOwnPropertyDescriptor(t, r))
                    throw Error(
                      "Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.",
                    )
              }
              return T(this, k(this._zod.def, { shape: R(this, e) }))
            },
            safeExtend(e) {
              if (!S(e)) throw Error("Invalid input to safeExtend: expected a plain object")
              return T(this, k(this._zod.def, { shape: R(this, e) }))
            },
            merge(e) {
              if (!e?._zod?.def)
                throw Error(
                  "Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.",
                )
              if (this._zod.def.checks?.length)
                throw Error(
                  ".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.",
                )
              let t = {}
              return (
                O(t, this, Reflect.ownKeys(b(this))),
                O(t, e, Reflect.ownKeys(b(e))),
                T(
                  this,
                  k(this._zod.def, {
                    shape: t,
                    get catchall() {
                      return e._zod.def.catchall
                    },
                    checks: e._zod.def.checks ?? [],
                  }),
                )
              )
            },
            pick(e) {
              return (function (e, t) {
                let r = e._zod.def,
                  n = r.checks
                if (n && n.length > 0) throw Error(".pick() cannot be used on object schemas containing refinements")
                let i = {}
                return (O(i, e, J(e, t)), T(e, k(r, { shape: i, checks: [] })))
              })(this, e)
            },
            omit(e) {
              return (function (e, t) {
                let r = e._zod.def,
                  n = r.checks
                if (n && n.length > 0) throw Error(".omit() cannot be used on object schemas containing refinements")
                let i = new Set(J(e, t)),
                  o = {}
                return (
                  O(
                    o,
                    e,
                    Reflect.ownKeys(b(e)).filter((e) => !i.has(e)),
                  ),
                  T(e, k(r, { shape: o, checks: [] }))
                )
              })(this, e)
            },
            partial(...e) {
              return D(t5, this, e[0])
            },
            exactPartial(...e) {
              return D(re, this, e[0], "exactPartial")
            },
            required(...e) {
              var t
              let r, n
              return (
                (r = (t = e[0]) ? new Set(J(this, t)) : void 0),
                O((n = {}), this, Reflect.ownKeys(b(this)), (e, t) =>
                  r && !r.has(t) ? e : new ro({ type: "nonoptional", innerType: e }),
                ),
                T(this, k(this._zod.def, { shape: n }))
              )
            },
          },
        ),
        t6 = et("ZodUnion", (e, t) => {
          ;(eR.init(e, t),
            tH.init(e, t),
            (e._zod.processJSONSchema = (t, r, n) => {
              let i, o, s
              ;((o = !1 === (i = e._zod.def).inclusive),
                (s = i.options.map((e, r) => te(e, t, { ...n, path: [...n.path, o ? "oneOf" : "anyOf", r] }))),
                o ? (r.oneOf = s) : (r.anyOf = s))
            }),
            (e.options = t.options))
        }),
        t8 = et("ZodIntersection", (e, t) => {
          ;(eD.init(e, t),
            tH.init(e, t),
            (e._zod.processJSONSchema = (t, r, n) => {
              let i, o, s, a, l
              ;((o = te((i = e._zod.def).left, t, { ...n, path: [...n.path, "allOf", 0] })),
                (s = te(i.right, t, { ...n, path: [...n.path, "allOf", 1] })),
                (r.allOf = l =
                  [
                    ...((a = (e) => "allOf" in e && 1 === Object.keys(e).length)(o) ? o.allOf : [o]),
                    ...(a(s) ? s.allOf : [s]),
                  ]),
                t.intersections.push(l))
            }))
        }),
        t7 = et("ZodEnum", (e, t) => {
          ;(eC.init(e, t),
            tH.init(e, t),
            (e._zod.processJSONSchema = (t, r, n) =>
              ((e, t) => {
                let r = p(e._zod.def.entries)
                if (0 === r.length) {
                  t.not = {}
                  return
                }
                ;(r.every((e) => "number" == typeof e) && (t.type = "number"),
                  r.every((e) => "string" == typeof e) && (t.type = "string"),
                  (t.enum = r))
              })(e, r)),
            (e.enum = t.entries),
            (e.options = [...e._zod.values]))
          let r = new Set(Object.keys(t.entries))
          ;((e.extract = (e, n) => {
            let i = {}
            for (let n of e)
              if (r.has(n)) i[n] = t.entries[n]
              else throw Error(`Key ${n} not found in enum`)
            return new t7({ ...t, checks: [], ...N(n), entries: i })
          }),
            (e.exclude = (e, n) => {
              let i = { ...t.entries }
              for (let t of e)
                if (r.has(t)) delete i[t]
                else throw Error(`Key ${t} not found in enum`)
              return new t7({ ...t, checks: [], ...N(n), entries: i })
            }))
        }),
        t3 = et("ZodTransform", (e, t) => {
          ;(tY(),
            eU.init(e, t),
            tH.init(e, t),
            (e._zod.processJSONSchema = (t, r, n) => {
              e9(e, t, r, n, "Transforms cannot be represented in JSON Schema")
            }),
            (e._zod.parse = (r, n) => {
              if ("backward" === n.direction) throw new en(e.constructor.name)
              r.addIssue = (n) => {
                "string" == typeof n
                  ? r.issues.push(B(n, r.value, t))
                  : (n.fatal && (n.continue = !1),
                    n.code ?? (n.code = "custom"),
                    "input" in n || (n.input = r.value),
                    n.inst ?? (n.inst = e),
                    r.issues.push(B(n)))
              }
              let i = t.transform(r.value, r)
              return i instanceof Promise ? i.then((e) => ((r.value = e), r)) : ((r.value = i), r)
            }))
        }),
        t5 = et("ZodOptional", (e, t) => {
          ;(eK.init(e, t),
            tH.init(e, t),
            (e._zod.processJSONSchema = (t, r, n) => tw(e, t, r, n)),
            (e.unwrap = () => e._zod.def.innerType))
        })
      function t9(e) {
        return new t5({ type: "optional", innerType: e })
      }
      let re = et("ZodExactOptional", (e, t) => {
          ;(eq.init(e, t),
            tH.init(e, t),
            (e._zod.processJSONSchema = (t, r, n) => tw(e, t, r, n)),
            (e.unwrap = () => e._zod.def.innerType))
        }),
        rt = et("ZodNullable", (e, t) => {
          ;(eV.init(e, t),
            tH.init(e, t),
            (e._zod.processJSONSchema = (t, r, n) => {
              let i, o, s
              ;((o = te((i = e._zod.def).innerType, t, n)),
                (s = t.seen.get(e)),
                "openapi-3.0" === t.target
                  ? ((s.ref = i.innerType), (r.nullable = !0))
                  : (r.anyOf = [o, { type: "null" }]))
            }),
            (e.unwrap = () => e._zod.def.innerType))
        })
      function rr(e) {
        return new rt({ type: "nullable", innerType: e })
      }
      let rn = et("ZodDefault", (e, t) => {
          ;(eL.init(e, t),
            tH.init(e, t),
            (e._zod.processJSONSchema = (t, r, n) => {
              let i, o
              ;(te((i = e._zod.def).innerType, t, n),
                (t.seen.get(e).ref = i.innerType),
                (o = tz(i.defaultValue, e, t, r, n)) !== tb && (r.default = o))
            }),
            (e.unwrap = () => e._zod.def.innerType),
            (e.removeDefault = e.unwrap))
        }),
        ri = et("ZodPrefault", (e, t) => {
          ;(eB.init(e, t),
            tH.init(e, t),
            (e._zod.processJSONSchema = (t, r, n) =>
              ((e, t, r, n) => {
                let i = e._zod.def
                if ((te(i.innerType, t, n), (t.seen.get(e).ref = i.innerType), "input" !== t.io)) return
                let o = tz(i.defaultValue, e, t, r, n)
                o !== tb && (r._prefault = o)
              })(e, t, r, n)),
            (e.unwrap = () => e._zod.def.innerType))
        }),
        ro = et("ZodNonOptional", (e, t) => {
          ;(eX.init(e, t),
            tH.init(e, t),
            (e._zod.processJSONSchema = (t, r, n) => {
              let i
              ;(te((i = e._zod.def).innerType, t, n), (t.seen.get(e).ref = i.innerType))
            }),
            (e.unwrap = () => e._zod.def.innerType))
        }),
        rs = et("ZodCatch", (e, t) => {
          ;(eH.init(e, t),
            tH.init(e, t),
            (e._zod.processJSONSchema = (t, r, n) =>
              ((e, t, r, n) => {
                let i,
                  o = e._zod.def
                ;(te(o.innerType, t, n), (t.seen.get(e).ref = o.innerType))
                try {
                  i = o.catchValue(void 0)
                } catch {
                  e9(e, t, r, n, "Dynamic catch values are not supported in JSON Schema")
                  return
                }
                r.default = i
              })(e, t, r, n)),
            (e.unwrap = () => e._zod.def.innerType),
            (e.removeCatch = e.unwrap))
        }),
        ra = et("ZodPipe", (e, t) => {
          ;(eQ.init(e, t),
            tH.init(e, t),
            (e._zod.processJSONSchema = (t, r, n) => {
              let i, o, s
              ;((o = (i = e._zod.def).in._zod.traits.has("$ZodTransform")),
                te((s = "input" === t.io ? (o ? i.out : i.in) : i.out), t, n),
                (t.seen.get(e).ref = s))
            }),
            (e.in = t.in),
            (e.out = t.out))
        })
      function rl(e, t) {
        return new ra({ type: "pipe", in: e, out: t })
      }
      let ru = et("ZodReadonly", (e, t) => {
          ;(e1.init(e, t),
            tH.init(e, t),
            (e._zod.processJSONSchema = (t, r, n) => {
              let i
              ;(te((i = e._zod.def).innerType, t, n), (t.seen.get(e).ref = i.innerType), (r.readOnly = !0))
            }),
            (e.unwrap = () => e._zod.def.innerType))
        }),
        rc = et("ZodCustom", (e, t) => {
          ;(e4.init(e, t),
            tH.init(e, t),
            (e._zod.processJSONSchema = (t, r, n) => {
              e9(e, t, r, n, "Custom types cannot be represented in JSON Schema")
            }))
        }),
        rd = require("node:fs"),
        rf = require("node:fs/promises"),
        rp = require("node:path")
      var rh,
        rm,
        ry,
        rg = r.n(rp),
        rv = r(347),
        r_ = r.n(rv)
      function rb(e, t) {
        return Array.from(e.slice(-2 * t))
          .slice(-t)
          .join("")
      }
      let rz = r(436),
        rw = new t4({
          type: "object",
          shape:
            {
              extractText:
                ((rh = ((e) => "function" == typeof e) ?? (() => !0)),
                (f = N(void 0)).abort ?? (f.abort = !0),
                new rc({ type: "custom", check: "custom", fn: rh, ...f })),
            } ?? {},
          ...N(void 0),
        }),
        rO = Promise.resolve()
      process.on("message", (e) => {
        rO = rO.then(() =>
          (async function (e) {
            try {
              if ("start" === e.type) {
                await n?.return(void 0)
                let t = rw.parse(await rz(`./${e.request.format}.ts`))
                n = (async function* (e, t) {
                  let r,
                    n = await (async function (e, t) {
                      let r = t.split("\\" === rg().sep ? /[\\/]/ : "/")
                      if (r.some((e) => !e || ".." === e || rg().parse(e).root)) return null
                      let n = process.cwd()
                      try {
                        for (let t of (process.chdir(e), r.slice(0, -1))) {
                          let e = await (0, rf.lstat)(t, { bigint: !0 })
                          if (!e.isDirectory()) return null
                          process.chdir(t)
                          let r = await (0, rf.stat)(".", { bigint: !0 })
                          if (r.dev !== e.dev || r.ino !== e.ino) return null
                        }
                        let t = r.at(-1)
                        if (null == t) return null
                        let n = await (0, rf.lstat)(t, { bigint: !0 })
                        if (!n.isFile()) return null
                        let i = await (0, rf.open)(
                          t,
                          rd.constants.O_RDONLY | (rd.constants.O_NOFOLLOW ?? 0) | (rd.constants.O_NONBLOCK ?? 0),
                        )
                        try {
                          let e = await i.stat({ bigint: !0 })
                          if (e.isFile() && e.dev === n.dev && e.ino === n.ino) return i
                        } catch (e) {
                          throw (await i.close(), e)
                        }
                        return (await i.close(), null)
                      } finally {
                        process.chdir(n)
                      }
                    })(e.root, e.relative)
                  if (null == n) return
                  let i = new RegExp(r_()(e.query), /\p{Uppercase}/u.test(e.query) ? "u" : "iu"),
                    o = 1,
                    s = 0,
                    a = "",
                    l = !1,
                    u = !1
                  try {
                    for await (let { location: c, text: d, end: f } of t.extractText(n)) {
                      let t = d.split(/[\n\v\f\r\u001c-\u001e\u0085\u2028\u2029]/u),
                        n = 0
                      for (let p = 0; p < t.length; p++) {
                        let h = t[p],
                          m = p < t.length - 1 || f
                        if (!l) {
                          if (null == r) {
                            let t = a + h,
                              n = i.exec(t)
                            null == n
                              ? (a = rb(t, 48 + e.query.length))
                              : ((r = {
                                  location: c,
                                  line: o,
                                  column: s - a.length + n.index + 1,
                                  before: rb(t.slice(0, n.index), 48),
                                  hit: n[0],
                                  after: t.slice(n.index + n[0].length),
                                }),
                                (a = ""))
                          } else r.after += h.slice(0, 256)
                          if (null != r) {
                            let e = Array.from(r.after.slice(0, 256))
                            ;((r.after = e.slice(0, 128).join("")),
                              (m || e.length > 128 || e[127]?.isWellFormed()) && (yield r, (r = void 0), (l = !0)))
                          }
                        }
                        if (((s += h.length), (n += h.length), h && (u = !1), m)) {
                          let e = d[n++]
                          ;((!u || "\n" !== e) && o++,
                            (u = "\r" === e),
                            (s = p < t.length - 1 ? s + 1 : 0),
                            (a = ""),
                            (r = void 0),
                            (l = !1))
                        }
                      }
                    }
                    null != r && (yield r)
                  } finally {
                    await n.close()
                  }
                })(e.request, t)
              }
              let t = await n?.next()
              t?.done === !1
                ? process.send?.({ type: "match", match: t.value })
                : ((n = void 0), process.send?.({ type: "done", limited: !1 }))
            } catch {
              ;(await n?.return(void 0).catch(() => {}), (n = void 0), process.send?.({ type: "done", limited: !0 }))
            }
          })(e),
        )
      })
    })(),
    (module.exports = {}))
})()
//# sourceMappingURL=document-search-worker.js.map
