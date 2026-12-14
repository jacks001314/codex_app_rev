;(() => {
  var e = {
      216(e, t, r) {
        var n = r(123),
          i = r(295),
          o = r(206),
          s = r(410),
          a = r(698)
        function l(e) {
          var t = -1,
            r = null == e ? 0 : e.length
          for (this.clear(); ++t < r;) {
            var n = e[t]
            this.set(n[0], n[1])
          }
        }
        ;((l.prototype.clear = n),
          (l.prototype.delete = i),
          (l.prototype.get = o),
          (l.prototype.has = s),
          (l.prototype.set = a),
          (e.exports = l))
      },
      900(e, t, r) {
        var n = r(583),
          i = r(923),
          o = r(674),
          s = r(254),
          a = r(182)
        function l(e) {
          var t = -1,
            r = null == e ? 0 : e.length
          for (this.clear(); ++t < r;) {
            var n = e[t]
            this.set(n[0], n[1])
          }
        }
        ;((l.prototype.clear = n),
          (l.prototype.delete = i),
          (l.prototype.get = o),
          (l.prototype.has = s),
          (l.prototype.set = a),
          (e.exports = l))
      },
      760(e, t, r) {
        e.exports = r(61)(r(84), "Map")
      },
      244(e, t, r) {
        var n = r(439),
          i = r(323),
          o = r(562),
          s = r(270),
          a = r(766)
        function l(e) {
          var t = -1,
            r = null == e ? 0 : e.length
          for (this.clear(); ++t < r;) {
            var n = e[t]
            this.set(n[0], n[1])
          }
        }
        ;((l.prototype.clear = n),
          (l.prototype.delete = i),
          (l.prototype.get = o),
          (l.prototype.has = s),
          (l.prototype.set = a),
          (e.exports = l))
      },
      776(e, t, r) {
        e.exports = r(84).Symbol
      },
      232(e, t, r) {
        var n = r(847)
        e.exports = function (e, t) {
          for (var r = e.length; r--;) if (n(e[r][0], t)) return r
          return -1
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
      798(e, t, r) {
        var n = r(785),
          i = r(869),
          o = r(74),
          s = r(568),
          a = /^\[object .+?Constructor\]$/,
          l = Object.prototype,
          u = Function.prototype.toString,
          c = l.hasOwnProperty,
          A = RegExp(
            "^" +
              u
                .call(c)
                .replace(/[\\^$.*+?()[\]{}|]/g, "\\$&")
                .replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") +
              "$",
          )
        e.exports = function (e) {
          return !(!o(e) || i(e)) && (n(e) ? A : a).test(s(e))
        }
      },
      340(e, t, r) {
        e.exports = r(84)["__core-js_shared__"]
      },
      365(e) {
        e.exports = "object" == typeof global && global && global.Object === Object && global
      },
      858(e, t, r) {
        var n = r(285)
        e.exports = function (e, t) {
          var r = e.__data__
          return n(t) ? r["string" == typeof t ? "string" : "hash"] : r.map
        }
      },
      61(e, t, r) {
        var n = r(798),
          i = r(229)
        e.exports = function (e, t) {
          var r = i(e, t)
          return n(r) ? r : void 0
        }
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
      229(e) {
        e.exports = function (e, t) {
          return null == e ? void 0 : e[t]
        }
      },
      123(e, t, r) {
        var n = r(331)
        e.exports = function () {
          ;((this.__data__ = n ? n(null) : {}), (this.size = 0))
        }
      },
      295(e) {
        e.exports = function (e) {
          var t = this.has(e) && delete this.__data__[e]
          return ((this.size -= !!t), t)
        }
      },
      206(e, t, r) {
        var n = r(331),
          i = Object.prototype.hasOwnProperty
        e.exports = function (e) {
          var t = this.__data__
          if (n) {
            var r = t[e]
            return "__lodash_hash_undefined__" === r ? void 0 : r
          }
          return i.call(t, e) ? t[e] : void 0
        }
      },
      410(e, t, r) {
        var n = r(331),
          i = Object.prototype.hasOwnProperty
        e.exports = function (e) {
          var t = this.__data__
          return n ? void 0 !== t[e] : i.call(t, e)
        }
      },
      698(e, t, r) {
        var n = r(331)
        e.exports = function (e, t) {
          var r = this.__data__
          return ((this.size += +!this.has(e)), (r[e] = n && void 0 === t ? "__lodash_hash_undefined__" : t), this)
        }
      },
      285(e) {
        e.exports = function (e) {
          var t = typeof e
          return "string" == t || "number" == t || "symbol" == t || "boolean" == t ? "__proto__" !== e : null === e
        }
      },
      869(e, t, r) {
        var n,
          i = r(340),
          o = (n = /[^.]+$/.exec((i && i.keys && i.keys.IE_PROTO) || "")) ? "Symbol(src)_1." + n : ""
        e.exports = function (e) {
          return !!o && o in e
        }
      },
      583(e) {
        e.exports = function () {
          ;((this.__data__ = []), (this.size = 0))
        }
      },
      923(e, t, r) {
        var n = r(232),
          i = Array.prototype.splice
        e.exports = function (e) {
          var t = this.__data__,
            r = n(t, e)
          return !(r < 0) && (r == t.length - 1 ? t.pop() : i.call(t, r, 1), --this.size, !0)
        }
      },
      674(e, t, r) {
        var n = r(232)
        e.exports = function (e) {
          var t = this.__data__,
            r = n(t, e)
          return r < 0 ? void 0 : t[r][1]
        }
      },
      254(e, t, r) {
        var n = r(232)
        e.exports = function (e) {
          return n(this.__data__, e) > -1
        }
      },
      182(e, t, r) {
        var n = r(232)
        e.exports = function (e, t) {
          var r = this.__data__,
            i = n(r, e)
          return (i < 0 ? (++this.size, r.push([e, t])) : (r[i][1] = t), this)
        }
      },
      439(e, t, r) {
        var n = r(216),
          i = r(900),
          o = r(760)
        e.exports = function () {
          ;((this.size = 0), (this.__data__ = { hash: new n(), map: new (o || i)(), string: new n() }))
        }
      },
      323(e, t, r) {
        var n = r(858)
        e.exports = function (e) {
          var t = n(this, e).delete(e)
          return ((this.size -= !!t), t)
        }
      },
      562(e, t, r) {
        var n = r(858)
        e.exports = function (e) {
          return n(this, e).get(e)
        }
      },
      270(e, t, r) {
        var n = r(858)
        e.exports = function (e) {
          return n(this, e).has(e)
        }
      },
      766(e, t, r) {
        var n = r(858)
        e.exports = function (e, t) {
          var r = n(this, e),
            i = r.size
          return (r.set(e, t), (this.size += +(r.size != i)), this)
        }
      },
      331(e, t, r) {
        e.exports = r(61)(Object, "create")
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
      568(e) {
        var t = Function.prototype.toString
        e.exports = function (e) {
          if (null != e) {
            try {
              return t.call(e)
            } catch (e) {}
            try {
              return e + ""
            } catch (e) {}
          }
          return ""
        }
      },
      847(e) {
        e.exports = function (e, t) {
          return e === t || (e != e && t != t)
        }
      },
      785(e, t, r) {
        var n = r(21),
          i = r(74)
        e.exports = function (e) {
          if (!i(e)) return !1
          var t = n(e)
          return (
            "[object Function]" == t ||
            "[object GeneratorFunction]" == t ||
            "[object AsyncFunction]" == t ||
            "[object Proxy]" == t
          )
        }
      },
      74(e) {
        e.exports = function (e) {
          var t = typeof e
          return null != e && ("object" == t || "function" == t)
        }
      },
      353(e, t, r) {
        var n = r(244)
        function i(e, t) {
          if ("function" != typeof e || (null != t && "function" != typeof t)) throw TypeError("Expected a function")
          var r = function () {
            var n = arguments,
              i = t ? t.apply(this, n) : n[0],
              o = r.cache
            if (o.has(i)) return o.get(i)
            var s = e.apply(this, n)
            return ((r.cache = o.set(i, s) || o), s)
          }
          return ((r.cache = new (i.Cache || n)()), r)
        }
        ;((i.Cache = n), (e.exports = i))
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
    (r.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
    (r.r = (e) => {
      Object.defineProperties(e, { [Symbol.toStringTag]: { value: "Module" }, __esModule: { value: !0 } })
    }))
  var n = {}
  ;((() => {
    "use strict"
    let e, t, i, o, s, a, l, u, c, A, d, h, p, f, g, m
    ;(r.r(n), r.d(n, { ThreadCatalogEntryWorker: () => AK }))
    var y,
      b,
      v,
      w,
      k,
      x,
      C,
      I,
      E,
      B,
      S,
      D,
      F,
      T,
      R,
      _,
      O,
      N,
      Q,
      z,
      L,
      W,
      P = {}
    ;(r.r(P),
      r.d(P, {
        attentionMarkers: () => rm,
        contentInitial: () => rA,
        disable: () => ry,
        document: () => rc,
        flow: () => rh,
        flowInitial: () => rd,
        insideSpan: () => rg,
        string: () => rp,
        text: () => rf,
      }))
    let U = require("node:worker_threads"),
      G = Symbol("workers-module")
    ;(Symbol.dispose || (Symbol.dispose = Symbol.for("dispose")),
      Symbol.asyncDispose || (Symbol.asyncDispose = Symbol.for("asyncDispose")),
      Promise.withResolvers ||
        (Promise.withResolvers = function () {
          let e, t
          return {
            promise: new Promise((r, n) => {
              ;((e = r), (t = n))
            }),
            resolve: e,
            reject: t,
          }
        }))
    let Z = globalThis[G],
      K = Z ? Z.RpcTarget : class {},
      j = async function () {}.constructor,
      H = "u" > typeof Buffer ? Buffer.prototype : void 0
    function M(e) {
      switch (typeof e) {
        case "boolean":
        case "number":
        case "string":
          return "primitive"
        case "undefined":
          return "undefined"
        case "object":
        case "function":
          break
        case "bigint":
          return "bigint"
        default:
          return "unsupported"
      }
      if (null === e) return "primitive"
      let t = Object.getPrototypeOf(e)
      switch (t) {
        case Object.prototype:
          return "object"
        case Function.prototype:
        case j.prototype:
          return "function"
        case Array.prototype:
          return "array"
        case Date.prototype:
          return "date"
        case Uint8Array.prototype:
        case H:
        case ArrayBuffer.prototype:
        case DataView.prototype:
        case Int8Array.prototype:
        case Uint8ClampedArray.prototype:
        case Int16Array.prototype:
        case Uint16Array.prototype:
        case Int32Array.prototype:
        case Uint32Array.prototype:
        case BigInt64Array.prototype:
        case BigUint64Array.prototype:
        case Float32Array.prototype:
        case Float64Array.prototype:
          return "bytes"
        case WritableStream.prototype:
          return "writable"
        case ReadableStream.prototype:
          return "readable"
        case URL.prototype:
          return "url"
        case Headers.prototype:
          return "headers"
        case Request.prototype:
          return "request"
        case Response.prototype:
          return "response"
        case Blob.prototype:
          return "blob"
        case ei.prototype:
          return "stub"
        case eo.prototype:
          return "rpc-promise"
        default:
          if (Z) {
            if (t == Z.RpcStub.prototype || e instanceof Z.ServiceStub) return "rpc-target"
            else if (t == Z.RpcPromise.prototype || t == Z.RpcProperty.prototype) return "rpc-thenable"
          }
          if (e instanceof K) return "rpc-target"
          if (e instanceof Error) return "error"
          return "unsupported"
      }
    }
    function Y() {
      throw Error("RPC map() implementation was not loaded.")
    }
    let J = { applyMap: Y, sendMap: Y }
    function q() {
      throw Error("Stream implementation was not loaded.")
    }
    let V = { createWritableStreamHook: q, createWritableStreamFromHook: q, createReadableStreamHook: q }
    var X = class {
        stream(e, t) {
          let r,
            n = this.call(e, t).pull()
          return (
            n instanceof Promise
              ? (r = n.then((e) => {
                  e.dispose()
                }))
              : (n.dispose(), (r = Promise.resolve())),
            { promise: r }
          )
        }
      },
      $ = class extends X {
        error
        constructor(e) {
          ;(super(), (this.error = e))
        }
        call(e, t) {
          return this
        }
        map(e, t, r) {
          return this
        }
        get(e) {
          return this
        }
        dup() {
          return this
        }
        pull() {
          return Promise.reject(this.error)
        }
        ignoreUnhandledRejections() {}
        dispose() {}
        onBroken(e) {
          try {
            e(this.error)
          } catch (e) {
            Promise.resolve(e)
          }
        }
      }
    let ee = new $(Error("Attempted to use RPC stub after it has been disposed.")),
      et = (e, t, r) => e.call(t, r),
      er = Symbol("realStub"),
      en = {
        apply(e, t, r) {
          let n = e.raw
          return new eo(et(n.hook, n.pathIfPromise || [], el.fromAppParams(r)), [])
        },
        get(e, t, r) {
          let n = e.raw
          return t === er
            ? n
            : t in eo.prototype
              ? n[t]
              : "string" == typeof t
                ? new eo(n.hook, n.pathIfPromise ? [...n.pathIfPromise, t] : [t])
                : t !== Symbol.dispose || (n.pathIfPromise && 0 != n.pathIfPromise.length)
                  ? void 0
                  : () => {
                      ;(n.hook.dispose(), (n.hook = ee))
                    }
        },
        has(e, t) {
          let r = e.raw
          return (
            t === er ||
            (t in eo.prototype
              ? t in r
              : "string" == typeof t ||
                (t === Symbol.dispose && (!r.pathIfPromise || 0 == r.pathIfPromise.length)) ||
                !1)
          )
        },
        construct(e, t) {
          throw Error("An RPC stub cannot be used as a constructor.")
        },
        defineProperty(e, t, r) {
          throw Error("Can't define properties on RPC stubs.")
        },
        deleteProperty(e, t) {
          throw Error("Can't delete properties on RPC stubs.")
        },
        getOwnPropertyDescriptor(e, t) {},
        getPrototypeOf: (e) => Object.getPrototypeOf(e.raw),
        isExtensible: (e) => !1,
        ownKeys: (e) => [],
        preventExtensions: (e) => !0,
        set(e, t, r, n) {
          throw Error("Can't assign properties on RPC stubs.")
        },
        setPrototypeOf(e, t) {
          throw Error("Can't override prototype of RPC stubs.")
        },
      }
    var ei = class e extends K {
        static setMessagePortServiceName(t, r) {
          if (!(t instanceof e)) return
          let n = es(t)
          if (!(n instanceof eS) || !n.entry) return
          let i = n.entry
          ;(null != r && (i.session.hasMessagePortServices = !0),
            void 0 === i.messagePortService
              ? (i.messagePortService = null != r ? { service: r } : null)
              : i.messagePortService?.service !== r && (i.messagePortService = null))
        }
        constructor(e, t) {
          if ((super(), !(e instanceof X))) {
            let r = e
            if (((e = r instanceof K || r instanceof Function ? eh.create(r, void 0) : new eA(el.fromAppReturn(r))), t))
              throw TypeError("RpcStub constructor expected one argument, received two.")
          }
          ;((this.hook = e), (this.pathIfPromise = t))
          let r = () => {}
          return ((r.raw = this), new Proxy(r, en))
        }
        hook
        pathIfPromise
        dup() {
          let t = this[er]
          return new e(t.pathIfPromise ? t.hook.get(t.pathIfPromise) : t.hook.dup())
        }
        onRpcBroken(e) {
          this[er].hook.onBroken(e)
        }
        map(e) {
          let { hook: t, pathIfPromise: r } = this[er]
          return J.sendMap(t, r || [], e)
        }
        toString() {
          return "[object RpcStub]"
        }
      },
      eo = class extends ei {
        constructor(e, t) {
          super(e, t)
        }
        then(e, t) {
          return ea(this).then(...arguments)
        }
        catch(e) {
          return ea(this).catch(...arguments)
        }
        finally(e) {
          return ea(this).finally(...arguments)
        }
        toString() {
          return "[object RpcPromise]"
        }
      }
    function es(e) {
      let { hook: t, pathIfPromise: r } = e[er]
      if (!r || !(r.length > 0)) return t
    }
    async function ea(e) {
      let { hook: t, pathIfPromise: r } = e[er]
      return (r.length > 0 && (t = t.get(r)), (await t.pull()).deliverResolve())
    }
    var el = class e {
      value
      source
      hooks
      promises
      static fromAppParams(t) {
        return new e(t, "params")
      }
      static fromAppReturn(t) {
        return new e(t, "return")
      }
      static fromArray(t) {
        let r = [],
          n = [],
          i = []
        for (let e of t) {
          for (let t of (e.ensureDeepCopied(), e.hooks)) r.push(t)
          for (let t of e.promises)
            (t.parent === e && (t = { parent: i, property: i.length, promise: t.promise }), n.push(t))
          i.push(e.value)
        }
        return new e(i, "owned", r, n)
      }
      static forEvaluate(t, r) {
        return new e(null, "owned", t, r)
      }
      static deepCopyFrom(t, r, n) {
        let i = new e(null, "owned", [], [])
        return ((i.value = i.deepCopy(t, r, "value", i, !0, n)), i)
      }
      constructor(e, t, r, n) {
        ;((this.value = e), (this.source = t), (this.hooks = r), (this.promises = n))
      }
      rpcTargets
      getHookForRpcTarget(e, t, r = !0) {
        if ("params" === this.source) {
          if (r) {
            let t = e
            "function" == typeof t.dup && (e = t.dup())
          }
          return eh.create(e, t)
        }
        if ("return" === this.source) {
          let n = this.rpcTargets?.get(e)
          if (n)
            if (r) return n.dup()
            else return (this.rpcTargets?.delete(e), n)
          return ((n = eh.create(e, t)), r)
            ? (this.rpcTargets || (this.rpcTargets = new Map()), this.rpcTargets.set(e, n), n.dup())
            : n
        }
        throw Error("owned payload shouldn't contain raw RpcTargets")
      }
      getHookForWritableStream(e, t, r = !0) {
        if ("params" === this.source) return V.createWritableStreamHook(e)
        if ("return" === this.source) {
          let t = this.rpcTargets?.get(e)
          if (t)
            if (r) return t.dup()
            else return (this.rpcTargets?.delete(e), t)
          return ((t = V.createWritableStreamHook(e)), r)
            ? (this.rpcTargets || (this.rpcTargets = new Map()), this.rpcTargets.set(e, t), t.dup())
            : t
        }
        throw Error("owned payload shouldn't contain raw WritableStreams")
      }
      getHookForReadableStream(e, t, r = !0) {
        if ("params" === this.source) return V.createReadableStreamHook(e)
        if ("return" === this.source) {
          let t = this.rpcTargets?.get(e)
          if (t)
            if (r) return t.dup()
            else return (this.rpcTargets?.delete(e), t)
          return ((t = V.createReadableStreamHook(e)), r)
            ? (this.rpcTargets || (this.rpcTargets = new Map()), this.rpcTargets.set(e, t), t.dup())
            : t
        }
        throw Error("owned payload shouldn't contain raw ReadableStreams")
      }
      deepCopy(e, t, r, n, i, o) {
        switch (M(e)) {
          case "unsupported":
          case "primitive":
          case "bigint":
          case "date":
          case "bytes":
          case "blob":
          case "url":
          case "error":
          case "undefined":
            return e
          case "array": {
            let t = e.length,
              r = Array(t)
            for (let n = 0; n < t; n++) r[n] = this.deepCopy(e[n], e, n, r, i, o)
            return r
          }
          case "object": {
            let t = {}
            for (let r in e) t[r] = this.deepCopy(e[r], e, r, t, i, o)
            return t
          }
          case "stub":
          case "rpc-promise": {
            let t
            if (
              ((t = i
                ? (function (e) {
                    let { hook: t, pathIfPromise: r } = e[er]
                    return r ? t.get(r) : t.dup()
                  })(e)
                : (function (e) {
                    let { hook: t, pathIfPromise: r } = e[er]
                    return r && r.length > 0 ? t.get(r) : t
                  })(e)),
              !(e instanceof eo))
            )
              return (this.hooks.push(t), new ei(t))
            {
              let e = new eo(t, [])
              return (this.promises.push({ parent: n, property: r, promise: e }), e)
            }
          }
          case "function":
          case "rpc-target": {
            let r
            return ((r = o ? o.getHookForRpcTarget(e, t, i) : eh.create(e, t)), this.hooks.push(r), new ei(r))
          }
          case "rpc-thenable": {
            let s
            return (
              (s = o ? new eo(o.getHookForRpcTarget(e, t, i), []) : new eo(eh.create(e, t), [])),
              this.promises.push({ parent: n, property: r, promise: s }),
              s
            )
          }
          case "writable": {
            let r
            return (
              (r = o ? o.getHookForWritableStream(e, t, i) : V.createWritableStreamHook(e)),
              this.hooks.push(r),
              e
            )
          }
          case "readable": {
            let r
            return (
              (r = o ? o.getHookForReadableStream(e, t, i) : V.createReadableStreamHook(e)),
              this.hooks.push(r),
              e
            )
          }
          case "headers":
            return new Headers(e)
          case "request":
            return (e.body && this.deepCopy(e.body, e, "body", e, i, o), new Request(e))
          case "response":
            return (e.body && this.deepCopy(e.body, e, "body", e, i, o), new Response(e.body, e))
          default:
            throw Error("unreachable")
        }
      }
      ensureDeepCopied() {
        if ("owned" !== this.source) {
          let e = "params" === this.source
          ;((this.hooks = []), (this.promises = []))
          try {
            this.value = this.deepCopy(this.value, void 0, "value", this, e, this)
          } catch (e) {
            throw ((this.hooks = void 0), (this.promises = void 0), e)
          }
          if (((this.source = "owned"), this.rpcTargets && this.rpcTargets.size > 0))
            throw Error("Not all rpcTargets were accounted for in deep-copy?")
          this.rpcTargets = void 0
        }
      }
      deliverTo(t, r, n) {
        if ((this.ensureDeepCopied(), this.value instanceof eo)) e.deliverRpcPromiseTo(this.value, t, r, n)
        else
          for (let i of ((t[r] = this.value), this.promises)) e.deliverRpcPromiseTo(i.promise, i.parent, i.property, n)
      }
      static deliverRpcPromiseTo(t, r, n, i) {
        let o = es(t)
        if (!o) throw Error("property promises should have been resolved earlier")
        let s = o.pull()
        s instanceof e
          ? s.deliverTo(r, n, i)
          : i.push(
              s.then((e) => {
                let t = []
                if ((e.deliverTo(r, n, t), t.length > 0)) return Promise.all(t)
              }),
            )
      }
      async deliverCall(t, r) {
        try {
          let n = []
          ;(this.deliverTo(this, "value", n), n.length > 0 && (await Promise.all(n)))
          let i = Function.prototype.apply.call(t, r, this.value)
          if (i instanceof eo) return e.fromAppReturn(i)
          return e.fromAppReturn(await i)
        } finally {
          this.dispose()
        }
      }
      async deliverStreamWrite(t) {
        try {
          let r = []
          ;(this.deliverTo(this, "value", r), r.length > 0 && (await Promise.all(r)))
          let n = this.value[0]
          if ((this.hooks.length > 0 || this.promises.length > 0) && n instanceof Object)
            return (
              Symbol.dispose in n ||
                Object.defineProperty(n, Symbol.dispose, {
                  value: () => this.dispose(),
                  writable: !0,
                  enumerable: !1,
                  configurable: !0,
                }),
              await t.write(n),
              e.fromAppReturn(void 0)
            )
          return (await t.write(n), this.dispose(), e.fromAppReturn(void 0))
        } catch (e) {
          throw (this.dispose(), e)
        }
      }
      async deliverResolve() {
        try {
          let e = []
          ;(this.deliverTo(this, "value", e), e.length > 0 && (await Promise.all(e)))
          let t = this.value
          return (
            t instanceof Object &&
              !(Symbol.dispose in t) &&
              Object.defineProperty(t, Symbol.dispose, {
                value: () => this.dispose(),
                writable: !0,
                enumerable: !1,
                configurable: !0,
              }),
            t
          )
        } catch (e) {
          throw (this.dispose(), e)
        }
      }
      dispose() {
        if ("owned" === this.source)
          (this.hooks.forEach((e) => e.dispose()), this.promises.forEach((e) => e.promise[Symbol.dispose]()))
        else if (
          "return" === this.source &&
          (this.disposeImpl(this.value, void 0), this.rpcTargets && this.rpcTargets.size > 0)
        )
          throw Error("Not all rpcTargets were accounted for in disposeImpl()?")
        ;((this.source = "owned"), (this.hooks = []), (this.promises = []))
      }
      disposeImpl(e, t) {
        switch (M(e)) {
          case "unsupported":
          case "primitive":
          case "bigint":
          case "bytes":
          case "blob":
          case "date":
          case "url":
          case "error":
          case "undefined":
          case "rpc-thenable":
          case "headers":
          default:
            return
          case "array": {
            let t = e.length
            for (let r = 0; r < t; r++) this.disposeImpl(e[r], e)
            return
          }
          case "object":
            for (let t in e) this.disposeImpl(e[t], e)
            return
          case "stub":
          case "rpc-promise": {
            let t = es(e)
            t && t.dispose()
            return
          }
          case "function":
          case "rpc-target": {
            let t = this.rpcTargets?.get(e)
            t ? (t.dispose(), this.rpcTargets.delete(e)) : ed(e)
            return
          }
          case "request":
          case "response":
            e.body && this.disposeImpl(e.body, e)
            return
          case "writable": {
            let t = this.rpcTargets?.get(e)
            ;(t ? this.rpcTargets.delete(e) : (t = V.createWritableStreamHook(e)), t.dispose())
            return
          }
          case "readable": {
            let t = this.rpcTargets?.get(e)
            ;(t ? this.rpcTargets.delete(e) : (t = V.createReadableStreamHook(e)), t.dispose())
            return
          }
        }
      }
      ignoreUnhandledRejections() {
        this.hooks
          ? (this.hooks.forEach((e) => {
              e.ignoreUnhandledRejections()
            }),
            this.promises.forEach((e) => e.promise[er].hook.ignoreUnhandledRejections()))
          : this.ignoreUnhandledRejectionsImpl(this.value)
      }
      ignoreUnhandledRejectionsImpl(e) {
        switch (M(e)) {
          case "unsupported":
          case "primitive":
          case "bigint":
          case "bytes":
          case "blob":
          case "date":
          case "error":
          case "undefined":
          case "function":
          case "rpc-target":
          case "writable":
          case "readable":
          case "url":
          case "headers":
          case "request":
          case "response":
          default:
            return
          case "array": {
            let t = e.length
            for (let r = 0; r < t; r++) this.ignoreUnhandledRejectionsImpl(e[r])
            return
          }
          case "object":
            for (let t in e) this.ignoreUnhandledRejectionsImpl(e[t])
            return
          case "stub":
          case "rpc-promise":
            e[er].hook.ignoreUnhandledRejections()
            return
          case "rpc-thenable":
            e.then(
              (e) => {},
              (e) => {},
            )
            return
        }
      }
    }
    function eu(e, t, r, n) {
      for (let i = 0; i < r.length; i++) {
        t = e
        let o = r[i]
        if (o in Object.prototype) {
          e = void 0
          continue
        }
        switch (M(e)) {
          case "object":
          case "function":
            e = Object.hasOwn(e, o) ? e[o] : void 0
            break
          case "array":
            e = Number.isInteger(o) && o >= 0 ? e[o] : void 0
            break
          case "rpc-target":
          case "rpc-thenable":
            if (Object.hasOwn(e, o))
              throw TypeError(
                `Attempted to access property '${o}', which is an instance property of the RpcTarget. To avoid leaking private internals, instance properties cannot be accessed over RPC. If you want to make this property available over RPC, define it as a method or getter on the class, instead of an instance property.`,
              )
            ;((e = e[o]), (n = null))
            break
          case "stub":
          case "rpc-promise": {
            let { hook: t, pathIfPromise: n } = e[er]
            return { hook: t, remainingPath: n ? n.concat(r.slice(i)) : r.slice(i) }
          }
          case "writable":
          case "readable":
          case "primitive":
          case "bigint":
          case "bytes":
          case "blob":
          case "date":
          case "error":
          case "url":
          case "headers":
          case "request":
          case "response":
            e = void 0
            break
          case "undefined":
            e = e[o]
            break
          case "unsupported":
            if (0 === i) throw TypeError("RPC stub points at a non-serializable type.")
            {
              let e = r.slice(0, i).join("."),
                t = r.slice(0, i).join(".")
              throw TypeError(`'${e}' is not a serializable type, so property ${t} cannot be accessed.`)
            }
          default:
            throw TypeError("unreachable")
        }
      }
      if (e instanceof eo) {
        let { hook: t, pathIfPromise: r } = e[er]
        return { hook: t, remainingPath: r || [] }
      }
      return { value: e, parent: t, owner: n }
    }
    var ec = class extends X {
        call(e, t) {
          try {
            let { value: r, owner: n } = this.getValue(),
              i = eu(r, void 0, e, n)
            if (i.hook) return i.hook.call(i.remainingPath, t)
            if ("function" != typeof i.value) throw TypeError(`'${e.join(".")}' is not a function.`)
            return new ep(t.deliverCall(i.value, i.parent).then((e) => new eA(e)))
          } catch (e) {
            return new $(e)
          }
        }
        map(e, t, r) {
          try {
            let n
            try {
              let { value: t, owner: r } = this.getValue()
              n = eu(t, void 0, e, r)
            } catch (e) {
              for (let e of t) e.dispose()
              throw e
            }
            if (n.hook) return n.hook.map(n.remainingPath, t, r)
            return J.applyMap(n.value, n.parent, n.owner, t, r)
          } catch (e) {
            return new $(e)
          }
        }
        get(e) {
          try {
            let { value: t, owner: r } = this.getValue()
            if (0 === e.length && null === r) throw Error("Can't dup an RpcTarget stub as a promise.")
            let n = eu(t, void 0, e, r)
            if (n.hook) return n.hook.get(n.remainingPath)
            return new eA(el.deepCopyFrom(n.value, n.parent, n.owner))
          } catch (e) {
            return new $(e)
          }
        }
      },
      eA = class e extends ec {
        constructor(e) {
          ;(super(), (this.payload = e))
        }
        payload
        getPayload() {
          if (this.payload) return this.payload
          throw Error("Attempted to use an RPC StubHook after it was disposed.")
        }
        getValue() {
          let e = this.getPayload()
          return { value: e.value, owner: e }
        }
        dup() {
          let t = this.getPayload()
          return new e(el.deepCopyFrom(t.value, void 0, t))
        }
        pull() {
          return this.getPayload()
        }
        ignoreUnhandledRejections() {
          this.payload && this.payload.ignoreUnhandledRejections()
        }
        dispose() {
          this.payload && (this.payload.dispose(), (this.payload = void 0))
        }
        onBroken(e) {
          this.payload && this.payload.value instanceof ei && this.payload.value.onRpcBroken(e)
        }
      }
    function ed(e) {
      if (Symbol.dispose in e)
        try {
          e[Symbol.dispose]()
        } catch (e) {
          Promise.reject(e)
        }
    }
    var eh = class e extends ec {
        static create(t, r) {
          return ("function" != typeof t && (r = void 0), new e(t, r))
        }
        constructor(e, t, r) {
          ;(super(),
            (this.target = e),
            (this.parent = t),
            r
              ? r.refcount && ((this.refcount = r.refcount), ++this.refcount.count)
              : Symbol.dispose in e && (this.refcount = { count: 1 }))
        }
        target
        parent
        refcount
        getTarget() {
          if (this.target) return this.target
          throw Error("Attempted to use an RPC StubHook after it was disposed.")
        }
        getValue() {
          return { value: this.getTarget(), owner: null }
        }
        dup() {
          return new e(this.getTarget(), this.parent, this)
        }
        pull() {
          let e = this.getTarget()
          return "then" in e
            ? Promise.resolve(e).then((e) => el.fromAppReturn(e))
            : Promise.reject(Error("Tried to resolve a non-promise stub."))
        }
        ignoreUnhandledRejections() {}
        dispose() {
          this.target && (this.refcount && 0 == --this.refcount.count && ed(this.target), (this.target = void 0))
        }
        onBroken(e) {}
      },
      ep = class e extends X {
        promise
        resolution
        constructor(e) {
          ;(super(), (this.promise = e.then((e) => ((this.resolution = e), e))))
        }
        call(t, r) {
          return (r.ensureDeepCopied(), new e(this.promise.then((e) => e.call(t, r))))
        }
        stream(e, t) {
          return (t.ensureDeepCopied(), { promise: this.promise.then((r) => r.stream(e, t).promise) })
        }
        map(t, r, n) {
          return new e(
            this.promise.then(
              (e) => e.map(t, r, n),
              (e) => {
                for (let e of r) e.dispose()
                throw e
              },
            ),
          )
        }
        get(t) {
          return new e(this.promise.then((e) => e.get(t)))
        }
        dup() {
          return this.resolution ? this.resolution.dup() : new e(this.promise.then((e) => e.dup()))
        }
        pull() {
          return this.resolution ? this.resolution.pull() : this.promise.then((e) => e.pull())
        }
        ignoreUnhandledRejections() {
          this.resolution
            ? this.resolution.ignoreUnhandledRejections()
            : this.promise.then(
                (e) => {
                  e.ignoreUnhandledRejections()
                },
                (e) => {},
              )
        }
        dispose() {
          this.resolution
            ? this.resolution.dispose()
            : this.promise.then(
                (e) => {
                  e.dispose()
                },
                (e) => {},
              )
        }
        onBroken(e) {
          this.resolution
            ? this.resolution.onBroken(e)
            : this.promise.then((t) => {
                t.onBroken(e)
              }, e)
        }
      }
    let ef = { maxBigIntDigits: 16384, maxDepth: 256, maxMessageSize: 0x2000000 },
      eg = 1 === new Uint8Array(new Uint16Array([1]).buffer)[0],
      em = [
        "ArrayBuffer",
        "DataView",
        "Int8Array",
        "Uint8Array",
        "Uint8ClampedArray",
        "Int16Array",
        "Uint16Array",
        "Int32Array",
        "Uint32Array",
        "BigInt64Array",
        "BigUint64Array",
        "Float32Array",
        "Float64Array",
      ],
      ey = {
        ArrayBuffer: void 0,
        DataView: void 0,
        Int8Array: void 0,
        Uint8Array: void 0,
        Uint8ClampedArray: void 0,
        Int16Array: 2,
        Uint16Array: 2,
        Int32Array: 4,
        Uint32Array: 4,
        BigInt64Array: 8,
        BigUint64Array: 8,
        Float32Array: 4,
        Float64Array: 8,
      },
      eb = {
        ArrayBuffer: ArrayBuffer.prototype,
        DataView: DataView.prototype,
        Int8Array: Int8Array.prototype,
        Uint8ClampedArray: Uint8ClampedArray.prototype,
        Int16Array: Int16Array.prototype,
        Uint16Array: Uint16Array.prototype,
        Int32Array: Int32Array.prototype,
        Uint32Array: Uint32Array.prototype,
        BigInt64Array: BigInt64Array.prototype,
        BigUint64Array: BigUint64Array.prototype,
        Float32Array: Float32Array.prototype,
        Float64Array: Float64Array.prototype,
      },
      ev = new Map()
    for (let e of Object.keys(eb)) ev.set(eb[e], e)
    function ew(e, t) {
      if (2 !== t && 4 !== t && 8 !== t) throw RangeError(`Unsupported element size: ${t}`)
      let r = new DataView(e.buffer, e.byteOffset, e.byteLength)
      for (let n = 0; n < e.byteLength; n += t)
        switch (t) {
          case 2:
            r.setUint16(n, r.getUint16(n, !1), !0)
            break
          case 4:
            r.setUint32(n, r.getUint32(n, !1), !0)
            break
          case 8:
            r.setBigUint64(n, r.getBigUint64(n, !1), !0)
        }
    }
    let ek = new (class {
        exportStub(e) {
          throw Error("Cannot serialize RPC stubs without an RPC session.")
        }
        exportPromise(e) {
          throw Error("Cannot serialize RPC stubs without an RPC session.")
        }
        getImport(e) {}
        unexport(e) {}
        createPipe(e) {
          throw Error("Cannot create pipes without an RPC session.")
        }
        onSendError(e) {}
      })(),
      ex = {
        __proto__: null,
        Error,
        EvalError,
        RangeError,
        ReferenceError,
        SyntaxError,
        TypeError,
        URIError,
        AggregateError,
      }
    var eC = class e {
        exporter
        source
        encodingLevel
        constructor(e, t, r) {
          ;((this.exporter = e), (this.source = t), (this.encodingLevel = r))
        }
        static devaluate(t, r, n = ek, i, o = "string", s) {
          let a = new e(n, i, o)
          a.messageOrigin = s
          try {
            return a.devaluateImpl(t, r, 0)
          } catch (e) {
            if (a.exports)
              try {
                n.unexport(a.exports)
              } catch (e) {}
            throw e
          }
        }
        exports
        devaluateImpl(e, t, r) {
          if (r >= 256) throw Error("Serialization exceeded maximum allowed depth. (Does the message contain cycles?)")
          switch (M(e)) {
            case "unsupported": {
              let t
              try {
                t = `Cannot serialize value: ${e}`
              } catch (e) {
                t = "Cannot serialize value: (couldn't stringify value)"
              }
              throw TypeError(t)
            }
            case "primitive":
              if ("number" != typeof e || isFinite(e) || "structuredClonable" === this.encodingLevel) return e
              if (1 / 0 === e) return ["inf"]
              if (-1 / 0 === e) return ["-inf"]
              return ["nan"]
            case "object": {
              let t = {}
              for (let n in e) t[n] = this.devaluateImpl(e[n], e, r + 1)
              return t
            }
            case "array": {
              let t = e.length,
                n = Array(t)
              for (let i = 0; i < t; i++) n[i] = this.devaluateImpl(e[i], e, r + 1)
              return [n]
            }
            case "bigint":
              if ("structuredClonable" === this.encodingLevel) return e
              return ["bigint", e.toString()]
            case "date": {
              if ("structuredClonable" === this.encodingLevel) return e
              let t = e.getTime()
              return ["date", Number.isNaN(t) ? null : t]
            }
            case "bytes": {
              let t,
                r,
                n = ev.get(Object.getPrototypeOf(e))
              if ("ArrayBuffer" === n) t = new Uint8Array(e)
              else if (void 0 === n) t = e
              else {
                t = new Uint8Array(e.buffer, e.byteOffset, e.byteLength)
                let r = ey[n]
                !eg && r && ew((t = t.slice()), r)
              }
              if ("structuredClonable" === this.encodingLevel || "jsonCompatibleWithBytes" === this.encodingLevel)
                return void 0 === n ? ["bytes", t] : ["bytes", t, n]
              if (t.toBase64) r = t.toBase64({ omitPadding: !0 })
              else if ("u" > typeof Buffer)
                r = (t instanceof Buffer ? t : Buffer.from(t.buffer, t.byteOffset, t.byteLength)).toString("base64")
              else {
                let e = ""
                for (let r = 0; r < t.length; r++) e += String.fromCharCode(t[r])
                r = btoa(e)
              }
              return ((r = r.replace(/=+$/, "")), void 0 === n ? ["bytes", r] : ["bytes", r, n])
            }
            case "url":
              return ["url", e.href]
            case "headers":
              return ["headers", [...e]]
            case "request": {
              let t = {}
              "GET" !== e.method && (t.method = e.method)
              let n = [...e.headers]
              if ((n.length > 0 && (t.headers = n), e.body))
                ((t.body = this.devaluateImpl(e.body, e, r + 1)), (t.duplex = e.duplex || "half"))
              else if (void 0 === e.body && !["GET", "HEAD", "OPTIONS", "TRACE", "DELETE"].includes(e.method)) {
                let r = e.arrayBuffer(),
                  n = new ReadableStream({
                    async start(e) {
                      try {
                        ;(e.enqueue(new Uint8Array(await r)), e.close())
                      } catch (t) {
                        e.error(t)
                      }
                    },
                  }),
                  i = V.createReadableStreamHook(n)
                ;((t.body = ["readable", this.exporter.createPipe(n, i)]), (t.duplex = e.duplex || "half"))
              }
              return (
                e.cache && "default" !== e.cache && (t.cache = e.cache),
                "follow" !== e.redirect && (t.redirect = e.redirect),
                e.integrity && (t.integrity = e.integrity),
                e.mode && "cors" !== e.mode && (t.mode = e.mode),
                e.credentials && "same-origin" !== e.credentials && (t.credentials = e.credentials),
                e.referrer && "about:client" !== e.referrer && (t.referrer = e.referrer),
                e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
                e.keepalive && (t.keepalive = e.keepalive),
                e.cf && (t.cf = e.cf),
                e.encodeResponseBody &&
                  "automatic" !== e.encodeResponseBody &&
                  (t.encodeResponseBody = e.encodeResponseBody),
                ["request", e.url, t]
              )
            }
            case "response": {
              let t = this.devaluateImpl(e.body, e, r + 1),
                n = {}
              ;(200 !== e.status && (n.status = e.status), e.statusText && (n.statusText = e.statusText))
              let i = [...e.headers]
              if (
                (i.length > 0 && (n.headers = i),
                e.cf && (n.cf = e.cf),
                e.encodeBody && "automatic" !== e.encodeBody && (n.encodeBody = e.encodeBody),
                e.webSocket)
              )
                throw TypeError("Can't serialize a Response containing a webSocket.")
              return ["response", t, n]
            }
            case "blob": {
              let t = e.stream(),
                r = V.createReadableStreamHook(t),
                n = this.exporter.createPipe(t, r)
              return ["blob", e.type, ["readable", n]]
            }
            case "error": {
              let t,
                n = e,
                i = this.exporter.onSendError(n)
              i && (n = i)
              let o = n,
                s = (e, i) => {
                  let o = this.exports?.length ?? 0
                  try {
                    let o = this.devaluateImpl(i, n, r + 1)
                    ;(t || (t = {}), (t[e] = o))
                  } catch (e) {
                    if (this.exports && this.exports.length > o) {
                      let e = this.exports.splice(o)
                      try {
                        this.exporter.unexport(e)
                      } catch (e) {}
                    }
                  }
                }
              for (let e of Object.keys(n)) "name" !== e && "message" !== e && "stack" !== e && s(e, o[e])
              ;("cause" in n && s("cause", o.cause), n instanceof AggregateError && s("errors", n.errors))
              let a = ["error", n.name, n.message]
              return (t ? (a.push(i && i.stack ? i.stack : null), a.push(t)) : i && i.stack && a.push(i.stack), a)
            }
            case "undefined":
              if ("structuredClonable" === this.encodingLevel) return
              return ["undefined"]
            case "stub":
            case "rpc-promise": {
              if (!this.source) throw Error("Can't serialize RPC stubs in this context.")
              let { hook: t, pathIfPromise: r } = e[er],
                n = this.exporter.getImport(t)
              if (void 0 !== n)
                if (!r) return ["import", n]
                else if (r.length > 0) return ["pipeline", n, r]
                else return ["pipeline", n]
              return ((t = r ? t.get(r) : t.dup()), this.devaluateHook(r ? "promise" : "export", t))
            }
            case "function":
            case "rpc-target": {
              if (!this.source) throw Error("Can't serialize RPC stubs in this context.")
              let r = this.source.getHookForRpcTarget(e, t)
              return this.devaluateHook("export", r)
            }
            case "rpc-thenable": {
              if (!this.source) throw Error("Can't serialize RPC stubs in this context.")
              let r = this.source.getHookForRpcTarget(e, t)
              return this.devaluateHook("promise", r)
            }
            case "writable": {
              if (!this.source) throw Error("Can't serialize WritableStream in this context.")
              let r = this.source.getHookForWritableStream(e, t)
              return this.devaluateHook("writable", r)
            }
            case "readable": {
              if (!this.source) throw Error("Can't serialize ReadableStream in this context.")
              let r = this.source.getHookForReadableStream(e, t)
              return ["readable", this.exporter.createPipe(e, r)]
            }
            default:
              throw Error("unreachable")
          }
        }
        devaluateHook(e, t) {
          this.exports || (this.exports = [])
          let r = "promise" === e ? this.exporter.exportPromise(t) : this.exporter.exportStub(t, this.messageOrigin)
          return (this.exports.push(r), [e, r])
        }
      },
      eI = class e {
        importer
        encodingLevel
        limits
        constructor(e, t = "string", r) {
          ;((this.messageOrigin = r), (this.importer = e), (this.encodingLevel = t), (this.limits = e.getLimits()))
        }
        hooks = []
        promises = []
        evaluate(e) {
          return this.evaluateWithDepth(e, 0)
        }
        evaluateWithDepth(e, t) {
          let r = el.forEvaluate(this.hooks, this.promises)
          try {
            return ((r.value = this.evaluateImpl(e, r, "value", t)), r)
          } catch (e) {
            throw (r.dispose(), e)
          }
        }
        evaluateCopy(e) {
          return this.evaluate(structuredClone(e))
        }
        evaluateImpl(t, r, n, i) {
          let o = this.limits.maxDepth
          if (i >= o) throw TypeError(`Deserialization exceeded maximum allowed message depth of ${o}.`)
          if ("structuredClonable" === this.encodingLevel && (t instanceof Date || "bigint" == typeof t)) return t
          if (t instanceof Array) {
            var s
            if (1 == t.length && t[0] instanceof Array) {
              let e = t[0]
              for (let t = 0; t < e.length; t++) e[t] = this.evaluateImpl(e[t], e, t, i + 1)
              return e
            }
            switch (t[0]) {
              case "bigint":
                if ("string" == typeof t[1]) {
                  let e = t[1],
                    r = this.limits.maxBigIntDigits
                  if (e.length > r) throw TypeError(`Deserialized bigint exceeds maximum length of ${r} digits.`)
                  return BigInt(e)
                }
                break
              case "date":
                if (null === t[1]) return new Date(0 / 0)
                if ("number" == typeof t[1]) return new Date(t[1])
                break
              case "bytes": {
                let e
                if (t[1] instanceof Uint8Array) e = t[1]
                else if ("string" == typeof t[1])
                  if ("u" > typeof Buffer) e = Buffer.from(t[1], "base64")
                  else if (Uint8Array.fromBase64) e = Uint8Array.fromBase64(t[1])
                  else {
                    let r = atob(t[1]),
                      n = r.length
                    e = new Uint8Array(n)
                    for (let t = 0; t < n; t++) e[t] = r.charCodeAt(t)
                  }
                else break
                if (2 === t.length) return e
                if ("string" != typeof t[2]) throw TypeError(`Unknown bytes type marker type: ${typeof t[2]}`)
                if (((s = t[2]), !em.includes(s))) {
                  let e = t[2].slice(0, 64)
                  throw TypeError(`Unknown bytes type marker: ${e}`)
                }
                let r = t[2],
                  n = ey[r]
                if (void 0 !== n && e.byteLength % n != 0)
                  throw TypeError(`Invalid byte length ${e.byteLength} for ${r}; expected a multiple of ${n}`)
                let i = e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength)
                switch ((!eg && void 0 !== n && ew(new Uint8Array(i), n), r)) {
                  case "ArrayBuffer":
                    return i
                  case "DataView":
                    return new DataView(i)
                  case "Int8Array":
                    return new Int8Array(i)
                  case "Uint8Array":
                    return new Uint8Array(i)
                  case "Uint8ClampedArray":
                    return new Uint8ClampedArray(i)
                  case "Int16Array":
                    return new Int16Array(i)
                  case "Uint16Array":
                    return new Uint16Array(i)
                  case "Int32Array":
                    return new Int32Array(i)
                  case "Uint32Array":
                    return new Uint32Array(i)
                  case "BigInt64Array":
                    return new BigInt64Array(i)
                  case "BigUint64Array":
                    return new BigUint64Array(i)
                  case "Float32Array":
                    return new Float32Array(i)
                  case "Float64Array":
                    return new Float64Array(i)
                }
              }
              case "error":
                if (t.length >= 3 && "string" == typeof t[1] && "string" == typeof t[2]) {
                  let e = ex[t[1]] || Error,
                    r = e === AggregateError ? new e([], t[2]) : new e(t[2])
                  if (("string" == typeof t[3] && (r.stack = t[3]), t.length >= 5)) {
                    let e = t[4]
                    if (!e || "object" != typeof e || Array.isArray(e)) break
                    for (let t of Object.keys(e))
                      if ("name" !== t && "message" !== t && "stack" !== t) {
                        if (t in Object.prototype || "toJSON" === t) {
                          this.evaluateImpl(e[t], r, t, i + 1)
                          continue
                        }
                        r[t] = this.evaluateImpl(e[t], r, t, i + 1)
                      }
                  }
                  return r
                }
                break
              case "undefined":
                if (1 === t.length) return
                break
              case "inf":
                return 1 / 0
              case "-inf":
                return -1 / 0
              case "nan":
                return 0 / 0
              case "url":
                if (2 === t.length && "string" == typeof t[1]) return new URL(t[1])
                break
              case "headers":
                if (2 === t.length && t[1] instanceof Array) return new Headers(t[1])
                break
              case "request": {
                if (3 !== t.length || "string" != typeof t[1]) break
                let e = t[1],
                  o = t[2]
                if ("object" != typeof o || null === o) break
                if (o.body)
                  if (
                    ((o.body = this.evaluateImpl(o.body, o, "body", i + 1)),
                    null === o.body ||
                      "string" == typeof o.body ||
                      o.body instanceof Uint8Array ||
                      o.body instanceof ReadableStream)
                  );
                  else throw TypeError("Request body must be of type ReadableStream.")
                if (
                  o.signal &&
                  ((o.signal = this.evaluateImpl(o.signal, o, "signal", i + 1)), !(o.signal instanceof AbortSignal))
                )
                  throw TypeError("Request siganl must be of type AbortSignal.")
                if (o.headers && !(o.headers instanceof Array))
                  throw TypeError("Request headers must be serialized as an array of pairs.")
                let s = new Request(e, o)
                if (!(o.body instanceof ReadableStream) || void 0 !== s.body) return s
                {
                  let e = new eo(
                    new ep(
                      new Response(o.body).arrayBuffer().then((e) => {
                        let t = new Request(s, { body: new Uint8Array(e) })
                        return new eA(el.fromAppReturn(t))
                      }),
                    ),
                    [],
                  )
                  return (this.promises.push({ promise: e, parent: r, property: n }), e)
                }
              }
              case "response": {
                if (3 !== t.length) break
                let e = this.evaluateImpl(t[1], r, n, i + 1)
                if (null === e || "string" == typeof e || e instanceof Uint8Array || e instanceof ReadableStream);
                else throw TypeError("Response body must be of type ReadableStream.")
                let o = t[2]
                if ("object" != typeof o || null === o) break
                if (o.webSocket) throw TypeError("Can't deserialize a Response containing a webSocket.")
                if (o.headers && !(o.headers instanceof Array))
                  throw TypeError("Request headers must be serialized as an array of pairs.")
                return new Response(e, o)
              }
              case "blob": {
                if (3 !== t.length || "string" != typeof t[1]) break
                let e = t[1],
                  o = this.evaluateImpl(t[2], r, n, i + 1)
                if (!(o instanceof ReadableStream))
                  throw TypeError("Blob content must be serialized as a ReadableStream.")
                let s = new eo(
                  new ep(
                    (async function (e, t) {
                      let r = await new Response(e).blob()
                      return r.type === t ? r : r.slice(0, r.size, t)
                    })(o, e).then((e) => new eA(el.fromAppReturn(e))),
                  ),
                  [],
                )
                return (this.promises.push({ promise: s, parent: r, property: n }), s)
              }
              case "import":
              case "pipeline": {
                if (t.length < 2 || t.length > 4 || "number" != typeof t[1]) break
                let o = this.importer.getExport(t[1])
                if (!o) throw Error(`no such entry on exports table: ${t[1]}`)
                let s = "pipeline" == t[0],
                  a = (e) => {
                    if (!s) return (this.hooks.push(e), new eo(e, []))
                    {
                      let t = new eo(e, [])
                      return (this.promises.push({ promise: t, parent: r, property: n }), t)
                    }
                  }
                if (2 == t.length)
                  if (s) return a(o.get([]))
                  else return a(o.dup())
                let l = t[2]
                if (!(l instanceof Array) || !l.every((e) => "string" == typeof e || "number" == typeof e)) break
                if (3 == t.length) return a(o.get(l))
                let u = t[3]
                if (!(u instanceof Array)) break
                return ((u = new e(this.importer).evaluateWithDepth([u], i)), a(o.call(l, u)))
              }
              case "remap": {
                if (
                  5 !== t.length ||
                  "number" != typeof t[1] ||
                  !(t[2] instanceof Array) ||
                  !(t[3] instanceof Array) ||
                  !(t[4] instanceof Array)
                )
                  break
                let e = this.importer.getExport(t[1])
                if (!e) throw Error(`no such entry on exports table: ${t[1]}`)
                let i = t[2]
                if (!i.every((e) => "string" == typeof e || "number" == typeof e)) break
                let o = t[3].map((e) => {
                    if (
                      !(e instanceof Array) ||
                      2 !== e.length ||
                      ("import" !== e[0] && "export" !== e[0]) ||
                      "number" != typeof e[1]
                    )
                      throw TypeError(`unknown map capture: ${JSON.stringify(e)}`)
                    if ("export" === e[0]) return this.importer.importStub(e[1])
                    {
                      let t = this.importer.getExport(e[1])
                      if (!t) throw Error(`no such entry on exports table: ${e[1]}`)
                      return t.dup()
                    }
                  }),
                  s = t[4],
                  a = new eo(e.map(i, o, s), [])
                return (this.promises.push({ promise: a, parent: r, property: n }), a)
              }
              case "export":
              case "promise":
                if ("number" == typeof t[1])
                  if ("promise" == t[0]) {
                    let e = new eo(this.importer.importPromise(t[1]), [])
                    return (this.promises.push({ parent: r, property: n, promise: e }), e)
                  } else {
                    let e = this.importer.importStub(t[1])
                    return (this.hooks.push(e), new ei(e))
                  }
                break
              case "writable":
                if ("number" == typeof t[1]) {
                  let e = this.importer.importStub(t[1]),
                    r = V.createWritableStreamFromHook(e)
                  return (this.hooks.push(e), r)
                }
                break
              case "readable":
                if ("number" == typeof t[1]) {
                  let e = this.importer.getPipeReadable(t[1], this.messageOrigin),
                    r = V.createReadableStreamHook(e)
                  return (this.hooks.push(r), e)
                }
            }
            throw TypeError(`unknown special value: ${JSON.stringify(t)}`)
          }
          if (!(t instanceof Object)) return t
          for (let e in t)
            e in Object.prototype || "toJSON" === e
              ? (this.evaluateImpl(t[e], t, e, i + 1), delete t[e])
              : (t[e] = this.evaluateImpl(t[e], t, e, i + 1))
          return t
        }
      }
    function eE(e) {
      return 2 + 3 * e.length
    }
    var eB = class {
        session
        importId
        constructor(e, t, r) {
          ;((this.session = e), (this.importId = t), r && (this.activePull = Promise.withResolvers()))
        }
        localRefcount = 0
        remoteRefcount = 1
        activePull
        resolution
        onBrokenRegistrations
        resolve(e) {
          if (0 == this.localRefcount) return void e.dispose()
          if (((this.resolution = e), this.sendRelease(), this.onBrokenRegistrations)) {
            for (let t of this.onBrokenRegistrations) {
              let { callback: r, index: n } = t,
                i = this.session.onBrokenCallbacks.length
              e.onBroken(r)
              let o = this.session.onBrokenCallbacks[i]
              o?.callback === r
                ? ((o.index = n), (this.session.onBrokenCallbacks[n] = o), delete this.session.onBrokenCallbacks[i])
                : delete this.session.onBrokenCallbacks[n]
            }
            this.onBrokenRegistrations = void 0
          }
          this.activePull && (this.activePull.resolve(), (this.activePull = void 0))
        }
        async awaitResolution() {
          return (
            this.activePull || (this.session.sendPull(this.importId), (this.activePull = Promise.withResolvers())),
            await this.activePull.promise,
            this.resolution.pull()
          )
        }
        dispose() {
          this.resolution
            ? this.resolution.dispose()
            : (this.abort(Error("RPC was canceled because the RpcPromise was disposed.")), this.sendRelease())
        }
        abort(e) {
          if (
            !this.resolution &&
            ((this.resolution = new $(e)),
            this.activePull && (this.activePull.reject(e), (this.activePull = void 0)),
            this.onBrokenRegistrations)
          ) {
            for (let e of this.onBrokenRegistrations) delete this.session.onBrokenCallbacks[e.index]
            this.onBrokenRegistrations = void 0
          }
        }
        onBroken(e) {
          if (this.resolution) this.resolution.onBroken(e)
          else {
            let t = { callback: e, index: this.session.onBrokenCallbacks.length }
            ;(this.session.onBrokenCallbacks.push(t),
              this.onBrokenRegistrations || (this.onBrokenRegistrations = []),
              this.onBrokenRegistrations.push(t))
          }
        }
        sendRelease() {
          this.remoteRefcount > 0 &&
            (this.session.sendRelease(this.importId, this.remoteRefcount), (this.remoteRefcount = 0))
        }
      },
      eS = class e extends X {
        isPromise
        entry
        constructor(e, t) {
          ;(super(), (this.isPromise = e), ++t.localRefcount, (this.entry = t))
        }
        collectPath(e) {
          return this
        }
        getEntry() {
          if (this.entry) return this.entry
          throw Error("This RpcImportHook was already disposed.")
        }
        call(e, t) {
          let r = this.getEntry()
          return r.resolution ? r.resolution.call(e, t) : r.session.sendCall(r.importId, e, t)
        }
        stream(e, t) {
          let r = this.getEntry()
          return r.resolution ? r.resolution.stream(e, t) : r.session.sendStream(r.importId, e, t)
        }
        map(e, t, r) {
          let n
          try {
            n = this.getEntry()
          } catch (e) {
            for (let e of t) e.dispose()
            throw e
          }
          return n.resolution ? n.resolution.map(e, t, r) : n.session.sendMap(n.importId, e, t, r)
        }
        get(e) {
          let t = this.getEntry()
          return t.resolution ? t.resolution.get(e) : t.session.sendCall(t.importId, e)
        }
        dup() {
          return new e(!1, this.getEntry())
        }
        pull() {
          let e = this.getEntry()
          if (!this.isPromise) throw Error("Can't pull this hook because it's not a promise hook.")
          return e.resolution ? e.resolution.pull() : e.awaitResolution()
        }
        ignoreUnhandledRejections() {}
        dispose() {
          let e = this.entry
          ;((this.entry = void 0), e && 0 == --e.localRefcount && e.dispose())
        }
        onBroken(e) {
          this.entry && this.entry.onBroken(e)
        }
      },
      eD = class extends eS {
        session
        constructor(e) {
          ;(super(!1, e), (this.session = e.session))
        }
        dispose() {
          if (this.session) {
            let e = this.session
            ;((this.session = void 0), e.shutdown())
          }
        }
      },
      eF = class {
        transport
        options
        exports = []
        reverseExports = new Map()
        imports = []
        abortReason
        cancelReadLoop
        nextExportId = -1
        onBatchDone
        pullCount = 0
        onBrokenCallbacks = []
        encodingLevel
        limits
        constructor(e, t, r) {
          ;((this.transport = e), (this.options = r))
          let n = "string"
          if ("encodingLevel" in e) {
            let t = e.encodingLevel
            if (void 0 !== t) {
              if (
                "string" !== t &&
                "jsonCompatible" !== t &&
                "jsonCompatibleWithBytes" !== t &&
                "structuredClonable" !== t
              )
                throw TypeError(`Unknown transport encodingLevel: ${String(t)}`)
              n = t
            }
          }
          ;((this.encodingLevel = n),
            (this.limits = { ...ef, ...r.limits }),
            this.exports.push({ hook: t, refcount: 1 }),
            this.imports.push(new eB(this, 0, !1)),
            this.readLoop().catch((e) => this.abort(e)))
        }
        getMainImport() {
          return new eD(this.imports[0])
        }
        shutdown() {
          this.abort(Error("RPC session was shut down by disposing the main stub"), !1)
        }
        exportStub(e, t) {
          if (this.abortReason) throw this.abortReason
          let r = this.reverseExports.get(e)
          if (void 0 !== r) {
            let e = this.exports[r],
              n = e.messageOrigin
            return (
              n && n.service !== t?.service
                ? (e.messageOrigin = void 0)
                : n?.method !== void 0 && n.method !== t?.method && (e.messageOrigin = { service: n.service }),
              ++e.refcount,
              r
            )
          }
          {
            let r = this.nextExportId--
            return (
              (this.exports[r] = { hook: e, refcount: 1 }),
              t && (this.exports[r].messageOrigin = t),
              this.reverseExports.set(e, r),
              r
            )
          }
        }
        exportPromise(e) {
          if (this.abortReason) throw this.abortReason
          let t = this.nextExportId--
          return (
            (this.exports[t] = { hook: e, refcount: 1 }),
            this.reverseExports.set(e, t),
            this.ensureResolvingExport(t),
            t
          )
        }
        unexport(e) {
          for (let t of e) this.releaseExport(t, 1)
        }
        releaseExport(e, t) {
          let r = this.exports[e]
          if (!r) throw Error(`no such export ID: ${e}`)
          if (r.refcount < t) throw Error(`refcount would go negative: ${r.refcount} < ${t}`)
          ;((r.refcount -= t),
            0 === r.refcount && (delete this.exports[e], this.reverseExports.delete(r.hook), r.hook.dispose()))
        }
        onSendError(e) {
          if (this.options.onSendError) return this.options.onSendError(e)
        }
        ensureResolvingExport(e) {
          let t = this.exports[e]
          if (!t) throw Error(`no such export ID: ${e}`)
          if (!t.pull) {
            let r = async () => {
                let e = t.hook
                for (;;) {
                  let t = await e.pull()
                  if (t.value instanceof ei) {
                    let { hook: r, pathIfPromise: n } = t.value[er]
                    if (n && 0 == n.length && void 0 === this.getImport(e)) {
                      e = r
                      continue
                    }
                  }
                  return t
                }
              },
              n = t.autoRelease
            ;(++this.pullCount,
              (t.pull = r()
                .then(
                  (t) => {
                    let r = eC.devaluate(t.value, void 0, this, t, this.encodingLevel)
                    ;(this.send(["resolve", e, r]), n && this.releaseExport(e, 1))
                  },
                  (t) => {
                    ;(this.send(["reject", e, eC.devaluate(t, void 0, this, void 0, this.encodingLevel)]),
                      n && this.releaseExport(e, 1))
                  },
                )
                .catch((t) => {
                  try {
                    ;(this.send(["reject", e, eC.devaluate(t, void 0, this, void 0, this.encodingLevel)]),
                      n && this.releaseExport(e, 1))
                  } catch (e) {
                    this.abort(e)
                  }
                })
                .finally(() => {
                  0 == --this.pullCount && this.onBatchDone && this.onBatchDone.resolve()
                })))
          }
        }
        getImport(e) {
          return e instanceof eS && e.entry && e.entry.session === this ? e.entry.importId : void 0
        }
        importStub(e) {
          if (this.abortReason) throw this.abortReason
          let t = this.imports[e]
          return (t || ((t = new eB(this, e, !1)), (this.imports[e] = t)), new eS(!1, t))
        }
        importPromise(e) {
          if (this.abortReason) throw this.abortReason
          if (this.imports[e])
            return new $(Error("Bug in RPC system: The peer sent a promise reusing an existing export ID."))
          let t = new eB(this, e, !0)
          return ((this.imports[e] = t), new eS(!0, t))
        }
        getExport(e) {
          return this.exports[e]?.hook
        }
        getPipeReadable(e, t) {
          let r = this.exports[e]
          if (!r || !r.pipeReadable) throw Error(`Export ${e} is not a pipe or its readable end was already consumed.`)
          t && (r.messageOrigin = t)
          let n = r.pipeReadable
          return ((r.pipeReadable = void 0), n)
        }
        getLimits() {
          return this.limits
        }
        createPipe(e, t) {
          if (this.abortReason) throw this.abortReason
          this.send(["pipe"])
          let r = this.imports.length,
            n = new eB(this, r, !1)
          this.imports.push(n)
          let i = new eS(!1, n),
            o = V.createWritableStreamFromHook(i)
          return (
            e
              .pipeTo(o)
              .catch(() => {})
              .finally(() => t.dispose()),
            r
          )
        }
        send(e) {
          if (void 0 !== this.abortReason) return 0
          if ("string" === this.encodingLevel) {
            let t
            try {
              t = JSON.stringify(e)
            } catch (e) {
              try {
                this.abort(e)
              } catch (e) {}
              throw e
            }
            try {
              let e = this.transport.send(t)
              void 0 !== e && "function" == typeof e.catch && e.catch((e) => this.abort(e, !1))
            } catch (e) {
              queueMicrotask(() => this.abort(e, !1))
            }
            return t.length
          }
          try {
            let t = this.transport.send(e)
            if ("number" == typeof t) return t
            t && "function" == typeof t.then && Promise.resolve(t).catch((e) => this.abort(e, !1))
            return
          } catch (e) {
            queueMicrotask(() => this.abort(e, !1))
            return
          }
        }
        sendCall(e, t, r) {
          if (this.abortReason) throw this.abortReason
          let n = this.imports[e]?.messagePortService,
            i =
              n && this.options.onMessagePortRead && 1 === t.length && this.options.messagePortReadMethods?.has(t[0])
                ? { service: n.service, method: t[0] }
                : n,
            o = ["pipeline", e, t]
          if (r) {
            let e = eC.devaluate(r.value, void 0, this, r, this.encodingLevel, i)
            o.push(e[0])
          }
          this.send(["push", o])
          let s = new eB(this, this.imports.length, !1)
          return (i && (s.messageOrigin = i), this.imports.push(s), new eS(!0, s))
        }
        sendStream(e, t, r) {
          if (this.abortReason) throw this.abortReason
          let n = ["pipeline", e, t],
            i = eC.devaluate(r.value, void 0, this, r, this.encodingLevel)
          n.push(i[0])
          let o = ["stream", n],
            s = this.send(o)
          void 0 === s &&
            (s = (function e(t, r, n = 0) {
              if (n >= 64) return 8
              switch (typeof t) {
                case "string":
                  return eE(t)
                case "number":
                case "bigint":
                case "undefined":
                default:
                  return 16
                case "boolean":
                  return 8
                case "object": {
                  if (null === t) return 8
                  if (ArrayBuffer.isView(t) || t instanceof ArrayBuffer) return 16 + t.byteLength
                  if ("u" > typeof Blob && t instanceof Blob) return 16 + t.size
                  if (t instanceof Date) return 16
                  if ((r ??= new WeakSet()).has(t)) return 8
                  if ((r.add(t), t instanceof Array)) {
                    let i = 16
                    for (let o of t) i += 8 + e(o, r, n + 1)
                    return i
                  }
                  if (t instanceof Error) {
                    let i = 16 + eE(t.name) + eE(t.message) + eE(t.stack ?? "")
                    for (let o of Object.keys(t)) i += 8 + eE(o) + e(t[o], r, n + 1)
                    return i
                  }
                  let i = 16
                  for (let o of Object.keys(t)) i += 8 + eE(o) + e(t[o], r, n + 1)
                  return i
                }
              }
            })(o))
          let a = this.imports.length,
            l = new eB(this, a, !0)
          return (
            (l.remoteRefcount = 0),
            (l.localRefcount = 1),
            this.imports.push(l),
            {
              promise: l.awaitResolution().then(
                (e) => {
                  ;(e.dispose(), delete this.imports[a])
                },
                (e) => {
                  throw (delete this.imports[a], e)
                },
              ),
              size: s,
            }
          )
        }
        sendMap(e, t, r, n) {
          if (this.abortReason) {
            for (let e of r) e.dispose()
            throw this.abortReason
          }
          let i = [
            "remap",
            e,
            t,
            r.map((e) => {
              let t = this.getImport(e)
              return void 0 !== t ? ["import", t] : ["export", this.exportStub(e)]
            }),
            n,
          ]
          this.send(["push", i])
          let o = new eB(this, this.imports.length, !1)
          return (this.imports.push(o), new eS(!0, o))
        }
        sendPull(e) {
          if (this.abortReason) throw this.abortReason
          this.send(["pull", e])
        }
        sendRelease(e, t) {
          this.abortReason || (this.send(["release", e, t]), delete this.imports[e])
        }
        abort(e, t = !0) {
          if (void 0 === this.abortReason) {
            if ((this.cancelReadLoop?.(e), (this.cancelReadLoop = void 0), t))
              try {
                let t = ["abort", eC.devaluate(e, void 0, this, void 0, this.encodingLevel)]
                if ("string" === this.encodingLevel) {
                  let e = this.transport.send(JSON.stringify(t))
                  void 0 !== e && "function" == typeof e.catch && e.catch((e) => {})
                } else {
                  let e = this.transport.send(t)
                  e && "function" == typeof e.then && Promise.resolve(e).catch((e) => {})
                }
              } catch (e) {}
            if (
              (void 0 === e && (e = "undefined"),
              (this.abortReason = e),
              this.onBatchDone && this.onBatchDone.reject(e),
              this.transport.abort)
            )
              try {
                this.transport.abort(e)
              } catch (e) {
                Promise.resolve(e)
              }
            for (let t of Object.values(this.onBrokenCallbacks))
              try {
                t.callback(e)
              } catch (e) {
                Promise.resolve(e)
              }
            for (let t in this.imports) this.imports[t].abort(e)
            for (let e in this.exports) this.exports[e].hook.dispose()
          }
        }
        async readLoop() {
          for (; !this.abortReason;) {
            let e,
              t = Promise.withResolvers()
            this.cancelReadLoop = t.reject
            try {
              e = await Promise.race([this.transport.receive(), t.promise])
            } finally {
              this.cancelReadLoop === t.reject && (this.cancelReadLoop = void 0)
            }
            if ("string" === this.encodingLevel && e.length > this.limits.maxMessageSize)
              throw TypeError(
                `Incoming message exceeds maximum size of ${this.limits.maxMessageSize} UTF-16 code units.`,
              )
            if (this.abortReason) break
            let r = "string" === this.encodingLevel ? JSON.parse(e) : e
            if (r instanceof Array)
              switch (r[0]) {
                case "push":
                  if (r.length > 1) {
                    let e = new eA(new eI(this, this.encodingLevel).evaluate(r[1]))
                    ;(e.ignoreUnhandledRejections(), this.exports.push({ hook: e, refcount: 1 }))
                    continue
                  }
                  break
                case "stream":
                  if (r.length > 1) {
                    let e = new eA(new eI(this, this.encodingLevel).evaluate(r[1]))
                    e.ignoreUnhandledRejections()
                    let t = this.exports.length
                    ;(this.exports.push({ hook: e, refcount: 1, autoRelease: !0 }), this.ensureResolvingExport(t))
                    continue
                  }
                  break
                case "pipe": {
                  let { readable: e, writable: t } = new TransformStream(),
                    r = V.createWritableStreamHook(t)
                  this.exports.push({ hook: r, refcount: 1, pipeReadable: e })
                  continue
                }
                case "pull": {
                  let e = r[1]
                  if ("number" == typeof e) {
                    this.ensureResolvingExport(e)
                    continue
                  }
                  break
                }
                case "resolve":
                case "reject": {
                  let e = r[1]
                  if ("number" == typeof e && r.length > 2) {
                    let t = this.imports[e]
                    if (t)
                      if ("resolve" == r[0]) {
                        let e = new eI(this, this.encodingLevel, t.messageOrigin).evaluate(r[2])
                        ;(this.hasMessagePortServices &&
                          Array.isArray(r[2]) &&
                          "export" === r[2][0] &&
                          ei.setMessagePortServiceName(e.value, t.messageOrigin?.service ?? null),
                          t.resolve(new eA(e)))
                      } else {
                        let e = new eI(this, this.encodingLevel).evaluate(r[2])
                        ;(e.dispose(), t.resolve(new $(e.value)))
                      }
                    else "resolve" == r[0] && new eI(this, this.encodingLevel).evaluate(r[2]).dispose()
                    continue
                  }
                  break
                }
                case "release": {
                  let e = r[1],
                    t = r[2]
                  if ("number" == typeof e && "number" == typeof t) {
                    this.releaseExport(e, t)
                    continue
                  }
                  break
                }
                case "abort": {
                  let e = new eI(this, this.encodingLevel).evaluate(r[1])
                  ;(e.dispose(), this.abort(e.value, !1))
                }
              }
            throw Error(`bad RPC message: ${JSON.stringify(r)}`)
          }
        }
        async drain() {
          if (this.abortReason) throw this.abortReason
          if (this.pullCount > 0) {
            let { promise: e, resolve: t, reject: r } = Promise.withResolvers()
            ;((this.onBatchDone = { resolve: t, reject: r }), await e)
          }
        }
        getStats() {
          let e = { imports: 0, exports: 0 }
          for (let t in this.imports) ++e.imports
          for (let t in this.exports) ++e.exports
          return e
        }
      },
      eT = class {
        #e
        #t
        constructor(e, t, r = {}) {
          let n
          ;((n = t ? new eA(el.fromAppReturn(t)) : new $(Error("This connection has no main object."))),
            (this.#e = new eF(e, n, r)),
            (this.#t = new ei(this.#e.getMainImport())))
        }
        messagePortReadOrigin(e) {
          if (Array.isArray(e)) {
            if (("resolve" === e[0] || "reject" === e[0]) && "number" == typeof e[1])
              return this.#e.imports[e[1]]?.messageOrigin
            if (("pull" === e[0] || "release" === e[0]) && "number" == typeof e[1])
              return this.#e.exports[e[1]]?.messageOrigin
            if (
              ("push" === e[0] || "stream" === e[0]) &&
              Array.isArray(e[1]) &&
              "pipeline" === e[1][0] &&
              "number" == typeof e[1][1]
            )
              return this.#e.exports[e[1][1]]?.messageOrigin
          }
        }
        getRemoteMain() {
          return this.#t
        }
        getStats() {
          return this.#e.getStats()
        }
        drain() {
          return this.#e.drain()
        }
      },
      eR = class {
        encodingLevel = "structuredClonable"
        constructor(e, t) {
          ;((this.#r = e),
            e.start(),
            e.addEventListener("message", (e) => {
              if (this.#n) return
              let r = t?.onMessagePortRead,
                n = r ? performance.now() : 0,
                i = e.data,
                o = r ? performance.now() : 0
              ;(null === i
                ? this.#i(Error("Peer closed MessagePort connection."))
                : this.#o
                  ? (this.#o(i), (this.#o = void 0), (this.#s = void 0))
                  : this.#a.push(i),
                r?.(i, n, o, this.readOrigin(i)))
            }),
            e.addEventListener("messageerror", (e) => {
              this.#i(Error("MessagePort message error."))
            }))
        }
        #r
        #o
        #s
        #a = []
        #n
        send(e) {
          if (this.#n) throw this.#n
          this.#r.postMessage(e)
        }
        async receive() {
          if (this.#a.length > 0) return this.#a.shift()
          if (!this.#n)
            return new Promise((e, t) => {
              ;((this.#o = e), (this.#s = t))
            })
          throw this.#n
        }
        abort(e) {
          try {
            this.#r.postMessage(null)
          } catch (e) {}
          ;(this.#r.close(), this.#n || (this.#n = e))
        }
        #i(e) {
          !this.#n && ((this.#n = e), this.#s && (this.#s(e), (this.#o = void 0), (this.#s = void 0)))
        }
      },
      e_ = class {
        context
        captureMap = new Map()
        instructions = []
        constructor(t, r) {
          ;(e
            ? (this.context = { parent: e, captures: [], subject: e.capture(t), path: r })
            : (this.context = { parent: void 0, captures: [], subject: t, path: r }),
            (e = this))
        }
        unregister() {
          e = this.context.parent
        }
        makeInput() {
          return new eN(this, 0)
        }
        makeOutput(e) {
          let t
          try {
            t = eC.devaluate(e.value, void 0, this, e)
          } finally {
            e.dispose()
          }
          return (this.instructions.push(t), this.context.parent)
            ? (this.context.parent.instructions.push([
                "remap",
                this.context.subject,
                this.context.path,
                this.context.captures.map((e) => ["import", e]),
                this.instructions,
              ]),
              new eN(this.context.parent, this.context.parent.instructions.length))
            : this.context.subject.map(this.context.path, this.context.captures, this.instructions)
        }
        pushCall(e, t, r) {
          let n = eC.devaluate(r.value, void 0, this, r)
          n = n[0]
          let i = this.capture(e.dup())
          return (this.instructions.push(["pipeline", i, t, n]), new eN(this, this.instructions.length))
        }
        pushGet(e, t) {
          let r = this.capture(e.dup())
          return (this.instructions.push(["pipeline", r, t]), new eN(this, this.instructions.length))
        }
        capture(e) {
          if (e instanceof eN && e.mapper === this) return e.idx
          let t = this.captureMap.get(e)
          if (void 0 === t) {
            if (this.context.parent) {
              let t = this.context.parent.capture(e)
              this.context.captures.push(t)
            } else this.context.captures.push(e)
            ;((t = -this.context.captures.length), this.captureMap.set(e, t))
          }
          return t
        }
        exportStub(e) {
          throw Error(
            "Can't construct an RpcTarget or RPC callback inside a mapper function. Try creating a new RpcStub outside the callback first, then using it inside the callback.",
          )
        }
        exportPromise(e) {
          return this.exportStub(e)
        }
        getImport(e) {
          return this.capture(e)
        }
        unexport(e) {}
        createPipe(e) {
          throw Error("Cannot send ReadableStream inside a mapper function.")
        }
        onSendError(e) {}
      }
    function eO() {
      throw Error(
        "Attempted to use an abstract placeholder from a mapper function. Please make sure your map function has no side effects.",
      )
    }
    J.sendMap = (e, t, r) => {
      let n,
        i = new e_(e, t)
      try {
        n = el.fromAppReturn(
          (function (e, t) {
            let r = et
            et = e
            try {
              return t()
            } finally {
              et = r
            }
          })(i.pushCall.bind(i), () => r(new eo(i.makeInput(), []))),
        )
      } finally {
        i.unregister()
      }
      if (n instanceof Promise) throw (n.catch((e) => {}), Error("RPC map() callbacks cannot be async."))
      return new eo(i.makeOutput(n), [])
    }
    var eN = class extends X {
        mapper
        idx
        constructor(e, t) {
          ;(super(), (this.mapper = e), (this.idx = t))
        }
        dup() {
          return this
        }
        dispose() {}
        get(t) {
          return 0 == t.length ? this : e ? e.pushGet(this, t) : void eO()
        }
        call(e, t) {
          eO()
        }
        map(e, t, r) {
          eO()
        }
        pull() {
          eO()
        }
        ignoreUnhandledRejections() {}
        onBroken(e) {
          eO()
        }
      },
      eQ = class {
        captures
        variables
        constructor(e, t) {
          ;((this.captures = e), (this.variables = [t]))
        }
        dispose() {
          for (let e of this.variables) e.dispose()
        }
        apply(e) {
          try {
            if (e.length < 1) throw Error("Invalid empty mapper function.")
            for (let t of e.slice(0, -1)) {
              let e = new eI(this).evaluateCopy(t)
              if (e.value instanceof ei) {
                let t = es(e.value)
                if (t) {
                  this.variables.push(t)
                  continue
                }
              }
              this.variables.push(new eA(e))
            }
            return new eI(this).evaluateCopy(e[e.length - 1])
          } finally {
            for (let e of this.variables) e.dispose()
          }
        }
        importStub(e) {
          throw Error("A mapper function cannot refer to exports.")
        }
        importPromise(e) {
          return this.importStub(e)
        }
        getExport(e) {
          return e < 0 ? this.captures[-e - 1] : this.variables[e]
        }
        getPipeReadable(e) {
          throw Error("A mapper function cannot use pipe readables.")
        }
        getLimits() {
          return ef
        }
      }
    function ez(e, t, r, n, i) {
      let o = new eQ(n, new eA(el.deepCopyFrom(e, t, r)))
      try {
        return o.apply(i)
      } finally {
        o.dispose()
      }
    }
    J.applyMap = (e, t, r, n, i) => {
      try {
        let o
        if (e instanceof eo) throw Error("applyMap() can't be called on RpcPromise")
        if (e instanceof Array) {
          let t = []
          try {
            for (let o of e) t.push(ez(o, e, r, n, i))
          } catch (e) {
            for (let e of t) e.dispose()
            throw e
          }
          o = el.fromArray(t)
        } else o = null == e ? el.fromAppReturn(e) : ez(e, t, r, n, i)
        return new eA(o)
      } finally {
        for (let e of n) e.dispose()
      }
    }
    var eL = class {
        now
        window = 262144
        bytesInFlight = 0
        inStartupPhase = !0
        delivered = 0
        deliveredTime = 0
        firstAckTime = 0
        firstAckDelivered = 0
        minRtt = 1 / 0
        roundsWithoutIncrease = 0
        lastRoundWindow = 0
        roundStartTime = 0
        constructor(e) {
          this.now = e
        }
        onSend(e) {
          this.bytesInFlight += e
          let t = {
            sentTime: this.now(),
            size: e,
            deliveredAtSend: this.delivered,
            deliveredTimeAtSend: this.deliveredTime,
            windowAtSend: this.window,
            windowFullAtSend: this.bytesInFlight >= this.window,
          }
          return { token: t, shouldBlock: t.windowFullAtSend }
        }
        onError(e) {
          this.bytesInFlight -= e.size
        }
        onAck(e) {
          let t = this.now()
          ;((this.delivered += e.size), (this.deliveredTime = t), (this.bytesInFlight -= e.size))
          let r = t - e.sentTime
          if (((this.minRtt = Math.min(this.minRtt, r)), 0 === this.firstAckTime))
            ((this.firstAckTime = t), (this.firstAckDelivered = this.delivered))
          else {
            let r, n
            0 === e.deliveredTimeAtSend
              ? ((r = this.firstAckTime), (n = this.firstAckDelivered))
              : ((r = e.deliveredTimeAtSend), (n = e.deliveredAtSend))
            let i = t - r,
              o = (this.delivered - n) / i,
              s = this.inStartupPhase ? 2 : 1.25,
              a = o * this.minRtt * s
            ;((a = Math.min(a, e.windowAtSend * s)),
              (a = e.windowFullAtSend ? Math.max(a, 0.9 * e.windowAtSend) : Math.max(a, this.window)),
              (this.window = Math.max(Math.min(a, 0x40000000), 65536)),
              this.inStartupPhase &&
                e.sentTime >= this.roundStartTime &&
                (this.window > 1.25 * this.lastRoundWindow
                  ? (this.roundsWithoutIncrease = 0)
                  : ++this.roundsWithoutIncrease >= 3 && (this.inStartupPhase = !1),
                (this.roundStartTime = t),
                (this.lastRoundWindow = this.window)))
          }
          return this.bytesInFlight < this.window
        }
      },
      eW = class e extends X {
        state
        static create(t) {
          return new e({ refcount: 1, stream: t, canceled: !1 })
        }
        constructor(e, t) {
          ;(super(), (this.state = e), t && ++e.refcount)
        }
        call(e, t) {
          return (t.dispose(), new $(Error("Cannot call methods on a ReadableStream stub")))
        }
        map(e, t, r) {
          for (let e of t) e.dispose()
          return new $(Error("Cannot use map() on a ReadableStream"))
        }
        get(e) {
          return new $(Error("Cannot access properties on a ReadableStream stub"))
        }
        dup() {
          let t = this.state
          if (!t) throw Error("Attempted to dup a ReadableStreamStubHook after it was disposed.")
          return new e(t, this)
        }
        pull() {
          return Promise.reject(Error("Cannot pull a ReadableStream stub"))
        }
        ignoreUnhandledRejections() {}
        dispose() {
          let e = this.state
          ;((this.state = void 0),
            e &&
              0 == --e.refcount &&
              !e.canceled &&
              ((e.canceled = !0),
              e.stream.locked ||
                e.stream.cancel(Error("ReadableStream RPC stub was disposed without being consumed")).catch(() => {})))
        }
        onBroken(e) {}
      }
    ;((V.createWritableStreamHook = class e extends X {
      state
      static create(t) {
        return new e({ refcount: 1, writer: t.getWriter(), closed: !1 })
      }
      constructor(e, t) {
        ;(super(), (this.state = e), t && ++e.refcount)
      }
      getState() {
        if (this.state) return this.state
        throw Error("Attempted to use a WritableStreamStubHook after it was disposed.")
      }
      call(e, t) {
        try {
          let r = this.getState()
          if (1 !== e.length || "string" != typeof e[0])
            throw Error("WritableStream stub only supports direct method calls")
          let n = e[0]
          if ("write" !== n && "close" !== n && "abort" !== n)
            throw (t.dispose(), Error(`Unknown WritableStream method: ${n}`))
          return (
            ("close" === n || "abort" === n) && (r.closed = !0),
            new ep(
              ("write" === n ? t.deliverStreamWrite(r.writer) : t.deliverCall(r.writer[n], r.writer)).then(
                (e) => new eA(e),
              ),
            )
          )
        } catch (e) {
          return new $(e)
        }
      }
      map(e, t, r) {
        for (let e of t) e.dispose()
        return new $(Error("Cannot use map() on a WritableStream"))
      }
      get(e) {
        return new $(Error("Cannot access properties on a WritableStream stub"))
      }
      dup() {
        return new e(this.getState(), this)
      }
      pull() {
        return Promise.reject(Error("Cannot pull a WritableStream stub"))
      }
      ignoreUnhandledRejections() {}
      dispose() {
        let e = this.state
        ;((this.state = void 0),
          e &&
            0 == --e.refcount &&
            (e.closed ||
              e.writer.abort(Error("WritableStream RPC stub was disposed without calling close()")).catch(() => {}),
            e.writer.releaseLock()))
      }
      onBroken(e) {}
    }.create),
      (V.createWritableStreamFromHook = function (e) {
        let t,
          r,
          n,
          i = !1,
          o = new eL(() => performance.now()),
          s = () => {
            i || ((i = !0), e.dispose())
          }
        return new WritableStream({
          write(i, a) {
            if (void 0 !== n) throw n
            let l = el.fromAppParams([i]),
              { promise: u, size: c } = e.stream(["write"], l)
            if (void 0 === c)
              return u.catch((e) => {
                throw (void 0 === n && (n = e), e)
              })
            {
              let { token: e, shouldBlock: i } = o.onSend(c)
              if (
                (u.then(
                  () => {
                    o.onAck(e) && t && (t(), (t = void 0), (r = void 0))
                  },
                  (i) => {
                    ;(o.onError(e), void 0 === n && ((n = i), a.error(i), s()), r && (r(i), (t = void 0), (r = void 0)))
                  },
                ),
                i)
              )
                return new Promise((e, n) => {
                  ;((t = e), (r = n))
                })
            }
          },
          async close() {
            if (void 0 !== n) throw (s(), n)
            let { promise: t } = e.stream(["close"], el.fromAppParams([]))
            try {
              await t
            } catch (e) {
              throw n ?? e
            } finally {
              s()
            }
          },
          abort(i) {
            if (void 0 !== n) return
            ;((n = i ?? Error("WritableStream was aborted")), r && (r(n), (t = void 0), (r = void 0)))
            let { promise: o } = e.stream(["abort"], el.fromAppParams([i]))
            o.then(
              () => s(),
              () => s(),
            )
          },
        })
      }),
      (V.createReadableStreamHook = eW.create))
    let eP = K
    var eU = r(353)
    let eG = [
        "AElig",
        "AMP",
        "Aacute",
        "Acirc",
        "Agrave",
        "Aring",
        "Atilde",
        "Auml",
        "COPY",
        "Ccedil",
        "ETH",
        "Eacute",
        "Ecirc",
        "Egrave",
        "Euml",
        "GT",
        "Iacute",
        "Icirc",
        "Igrave",
        "Iuml",
        "LT",
        "Ntilde",
        "Oacute",
        "Ocirc",
        "Ograve",
        "Oslash",
        "Otilde",
        "Ouml",
        "QUOT",
        "REG",
        "THORN",
        "Uacute",
        "Ucirc",
        "Ugrave",
        "Uuml",
        "Yacute",
        "aacute",
        "acirc",
        "acute",
        "aelig",
        "agrave",
        "amp",
        "aring",
        "atilde",
        "auml",
        "brvbar",
        "ccedil",
        "cedil",
        "cent",
        "copy",
        "curren",
        "deg",
        "divide",
        "eacute",
        "ecirc",
        "egrave",
        "eth",
        "euml",
        "frac12",
        "frac14",
        "frac34",
        "gt",
        "iacute",
        "icirc",
        "iexcl",
        "igrave",
        "iquest",
        "iuml",
        "laquo",
        "lt",
        "macr",
        "micro",
        "middot",
        "nbsp",
        "not",
        "ntilde",
        "oacute",
        "ocirc",
        "ograve",
        "ordf",
        "ordm",
        "oslash",
        "otilde",
        "ouml",
        "para",
        "plusmn",
        "pound",
        "quot",
        "raquo",
        "reg",
        "sect",
        "shy",
        "sup1",
        "sup2",
        "sup3",
        "szlig",
        "thorn",
        "times",
        "uacute",
        "ucirc",
        "ugrave",
        "uml",
        "uuml",
        "yacute",
        "yen",
        "yuml",
      ],
      eZ = {
        0: "\uFFFD",
        128: "\u20AC",
        130: "\u201A",
        131: "\u0192",
        132: "\u201E",
        133: "\u2026",
        134: "\u2020",
        135: "\u2021",
        136: "\u02C6",
        137: "\u2030",
        138: "\u0160",
        139: "\u2039",
        140: "\u0152",
        142: "\u017D",
        145: "\u2018",
        146: "\u2019",
        147: "\u201C",
        148: "\u201D",
        149: "\u2022",
        150: "\u2013",
        151: "\u2014",
        152: "\u02DC",
        153: "\u2122",
        154: "\u0161",
        155: "\u203A",
        156: "\u0153",
        158: "\u017E",
        159: "\u0178",
      }
    function eK(e) {
      let t = "string" == typeof e ? e.charCodeAt(0) : e
      return t >= 48 && t <= 57
    }
    function ej(e) {
      let t = "string" == typeof e ? e.charCodeAt(0) : e
      return (t >= 97 && t <= 102) || (t >= 65 && t <= 70) || (t >= 48 && t <= 57)
    }
    function eH(e) {
      let t
      return ((t = "string" == typeof e ? e.charCodeAt(0) : e) >= 97 && t <= 122) || (t >= 65 && t <= 90) || eK(e)
    }
    let eM = {
        AElig: "\xc6",
        AMP: "&",
        Aacute: "\xc1",
        Abreve: "\u0102",
        Acirc: "\xc2",
        Acy: "\u0410",
        Afr: "\u{1D504}",
        Agrave: "\xc0",
        Alpha: "\u0391",
        Amacr: "\u0100",
        And: "\u2A53",
        Aogon: "\u0104",
        Aopf: "\u{1D538}",
        ApplyFunction: "\u2061",
        Aring: "\xc5",
        Ascr: "\u{1D49C}",
        Assign: "\u2254",
        Atilde: "\xc3",
        Auml: "\xc4",
        Backslash: "\u2216",
        Barv: "\u2AE7",
        Barwed: "\u2306",
        Bcy: "\u0411",
        Because: "\u2235",
        Bernoullis: "\u212C",
        Beta: "\u0392",
        Bfr: "\u{1D505}",
        Bopf: "\u{1D539}",
        Breve: "\u02D8",
        Bscr: "\u212C",
        Bumpeq: "\u224E",
        CHcy: "\u0427",
        COPY: "\xa9",
        Cacute: "\u0106",
        Cap: "\u22D2",
        CapitalDifferentialD: "\u2145",
        Cayleys: "\u212D",
        Ccaron: "\u010C",
        Ccedil: "\xc7",
        Ccirc: "\u0108",
        Cconint: "\u2230",
        Cdot: "\u010A",
        Cedilla: "\xb8",
        CenterDot: "\xb7",
        Cfr: "\u212D",
        Chi: "\u03A7",
        CircleDot: "\u2299",
        CircleMinus: "\u2296",
        CirclePlus: "\u2295",
        CircleTimes: "\u2297",
        ClockwiseContourIntegral: "\u2232",
        CloseCurlyDoubleQuote: "\u201D",
        CloseCurlyQuote: "\u2019",
        Colon: "\u2237",
        Colone: "\u2A74",
        Congruent: "\u2261",
        Conint: "\u222F",
        ContourIntegral: "\u222E",
        Copf: "\u2102",
        Coproduct: "\u2210",
        CounterClockwiseContourIntegral: "\u2233",
        Cross: "\u2A2F",
        Cscr: "\u{1D49E}",
        Cup: "\u22D3",
        CupCap: "\u224D",
        DD: "\u2145",
        DDotrahd: "\u2911",
        DJcy: "\u0402",
        DScy: "\u0405",
        DZcy: "\u040F",
        Dagger: "\u2021",
        Darr: "\u21A1",
        Dashv: "\u2AE4",
        Dcaron: "\u010E",
        Dcy: "\u0414",
        Del: "\u2207",
        Delta: "\u0394",
        Dfr: "\u{1D507}",
        DiacriticalAcute: "\xb4",
        DiacriticalDot: "\u02D9",
        DiacriticalDoubleAcute: "\u02DD",
        DiacriticalGrave: "`",
        DiacriticalTilde: "\u02DC",
        Diamond: "\u22C4",
        DifferentialD: "\u2146",
        Dopf: "\u{1D53B}",
        Dot: "\xa8",
        DotDot: "\u20DC",
        DotEqual: "\u2250",
        DoubleContourIntegral: "\u222F",
        DoubleDot: "\xa8",
        DoubleDownArrow: "\u21D3",
        DoubleLeftArrow: "\u21D0",
        DoubleLeftRightArrow: "\u21D4",
        DoubleLeftTee: "\u2AE4",
        DoubleLongLeftArrow: "\u27F8",
        DoubleLongLeftRightArrow: "\u27FA",
        DoubleLongRightArrow: "\u27F9",
        DoubleRightArrow: "\u21D2",
        DoubleRightTee: "\u22A8",
        DoubleUpArrow: "\u21D1",
        DoubleUpDownArrow: "\u21D5",
        DoubleVerticalBar: "\u2225",
        DownArrow: "\u2193",
        DownArrowBar: "\u2913",
        DownArrowUpArrow: "\u21F5",
        DownBreve: "\u0311",
        DownLeftRightVector: "\u2950",
        DownLeftTeeVector: "\u295E",
        DownLeftVector: "\u21BD",
        DownLeftVectorBar: "\u2956",
        DownRightTeeVector: "\u295F",
        DownRightVector: "\u21C1",
        DownRightVectorBar: "\u2957",
        DownTee: "\u22A4",
        DownTeeArrow: "\u21A7",
        Downarrow: "\u21D3",
        Dscr: "\u{1D49F}",
        Dstrok: "\u0110",
        ENG: "\u014A",
        ETH: "\xd0",
        Eacute: "\xc9",
        Ecaron: "\u011A",
        Ecirc: "\xca",
        Ecy: "\u042D",
        Edot: "\u0116",
        Efr: "\u{1D508}",
        Egrave: "\xc8",
        Element: "\u2208",
        Emacr: "\u0112",
        EmptySmallSquare: "\u25FB",
        EmptyVerySmallSquare: "\u25AB",
        Eogon: "\u0118",
        Eopf: "\u{1D53C}",
        Epsilon: "\u0395",
        Equal: "\u2A75",
        EqualTilde: "\u2242",
        Equilibrium: "\u21CC",
        Escr: "\u2130",
        Esim: "\u2A73",
        Eta: "\u0397",
        Euml: "\xcb",
        Exists: "\u2203",
        ExponentialE: "\u2147",
        Fcy: "\u0424",
        Ffr: "\u{1D509}",
        FilledSmallSquare: "\u25FC",
        FilledVerySmallSquare: "\u25AA",
        Fopf: "\u{1D53D}",
        ForAll: "\u2200",
        Fouriertrf: "\u2131",
        Fscr: "\u2131",
        GJcy: "\u0403",
        GT: ">",
        Gamma: "\u0393",
        Gammad: "\u03DC",
        Gbreve: "\u011E",
        Gcedil: "\u0122",
        Gcirc: "\u011C",
        Gcy: "\u0413",
        Gdot: "\u0120",
        Gfr: "\u{1D50A}",
        Gg: "\u22D9",
        Gopf: "\u{1D53E}",
        GreaterEqual: "\u2265",
        GreaterEqualLess: "\u22DB",
        GreaterFullEqual: "\u2267",
        GreaterGreater: "\u2AA2",
        GreaterLess: "\u2277",
        GreaterSlantEqual: "\u2A7E",
        GreaterTilde: "\u2273",
        Gscr: "\u{1D4A2}",
        Gt: "\u226B",
        HARDcy: "\u042A",
        Hacek: "\u02C7",
        Hat: "^",
        Hcirc: "\u0124",
        Hfr: "\u210C",
        HilbertSpace: "\u210B",
        Hopf: "\u210D",
        HorizontalLine: "\u2500",
        Hscr: "\u210B",
        Hstrok: "\u0126",
        HumpDownHump: "\u224E",
        HumpEqual: "\u224F",
        IEcy: "\u0415",
        IJlig: "\u0132",
        IOcy: "\u0401",
        Iacute: "\xcd",
        Icirc: "\xce",
        Icy: "\u0418",
        Idot: "\u0130",
        Ifr: "\u2111",
        Igrave: "\xcc",
        Im: "\u2111",
        Imacr: "\u012A",
        ImaginaryI: "\u2148",
        Implies: "\u21D2",
        Int: "\u222C",
        Integral: "\u222B",
        Intersection: "\u22C2",
        InvisibleComma: "\u2063",
        InvisibleTimes: "\u2062",
        Iogon: "\u012E",
        Iopf: "\u{1D540}",
        Iota: "\u0399",
        Iscr: "\u2110",
        Itilde: "\u0128",
        Iukcy: "\u0406",
        Iuml: "\xcf",
        Jcirc: "\u0134",
        Jcy: "\u0419",
        Jfr: "\u{1D50D}",
        Jopf: "\u{1D541}",
        Jscr: "\u{1D4A5}",
        Jsercy: "\u0408",
        Jukcy: "\u0404",
        KHcy: "\u0425",
        KJcy: "\u040C",
        Kappa: "\u039A",
        Kcedil: "\u0136",
        Kcy: "\u041A",
        Kfr: "\u{1D50E}",
        Kopf: "\u{1D542}",
        Kscr: "\u{1D4A6}",
        LJcy: "\u0409",
        LT: "<",
        Lacute: "\u0139",
        Lambda: "\u039B",
        Lang: "\u27EA",
        Laplacetrf: "\u2112",
        Larr: "\u219E",
        Lcaron: "\u013D",
        Lcedil: "\u013B",
        Lcy: "\u041B",
        LeftAngleBracket: "\u27E8",
        LeftArrow: "\u2190",
        LeftArrowBar: "\u21E4",
        LeftArrowRightArrow: "\u21C6",
        LeftCeiling: "\u2308",
        LeftDoubleBracket: "\u27E6",
        LeftDownTeeVector: "\u2961",
        LeftDownVector: "\u21C3",
        LeftDownVectorBar: "\u2959",
        LeftFloor: "\u230A",
        LeftRightArrow: "\u2194",
        LeftRightVector: "\u294E",
        LeftTee: "\u22A3",
        LeftTeeArrow: "\u21A4",
        LeftTeeVector: "\u295A",
        LeftTriangle: "\u22B2",
        LeftTriangleBar: "\u29CF",
        LeftTriangleEqual: "\u22B4",
        LeftUpDownVector: "\u2951",
        LeftUpTeeVector: "\u2960",
        LeftUpVector: "\u21BF",
        LeftUpVectorBar: "\u2958",
        LeftVector: "\u21BC",
        LeftVectorBar: "\u2952",
        Leftarrow: "\u21D0",
        Leftrightarrow: "\u21D4",
        LessEqualGreater: "\u22DA",
        LessFullEqual: "\u2266",
        LessGreater: "\u2276",
        LessLess: "\u2AA1",
        LessSlantEqual: "\u2A7D",
        LessTilde: "\u2272",
        Lfr: "\u{1D50F}",
        Ll: "\u22D8",
        Lleftarrow: "\u21DA",
        Lmidot: "\u013F",
        LongLeftArrow: "\u27F5",
        LongLeftRightArrow: "\u27F7",
        LongRightArrow: "\u27F6",
        Longleftarrow: "\u27F8",
        Longleftrightarrow: "\u27FA",
        Longrightarrow: "\u27F9",
        Lopf: "\u{1D543}",
        LowerLeftArrow: "\u2199",
        LowerRightArrow: "\u2198",
        Lscr: "\u2112",
        Lsh: "\u21B0",
        Lstrok: "\u0141",
        Lt: "\u226A",
        Map: "\u2905",
        Mcy: "\u041C",
        MediumSpace: "\u205F",
        Mellintrf: "\u2133",
        Mfr: "\u{1D510}",
        MinusPlus: "\u2213",
        Mopf: "\u{1D544}",
        Mscr: "\u2133",
        Mu: "\u039C",
        NJcy: "\u040A",
        Nacute: "\u0143",
        Ncaron: "\u0147",
        Ncedil: "\u0145",
        Ncy: "\u041D",
        NegativeMediumSpace: "\u200B",
        NegativeThickSpace: "\u200B",
        NegativeThinSpace: "\u200B",
        NegativeVeryThinSpace: "\u200B",
        NestedGreaterGreater: "\u226B",
        NestedLessLess: "\u226A",
        NewLine: "\n",
        Nfr: "\u{1D511}",
        NoBreak: "\u2060",
        NonBreakingSpace: "\xa0",
        Nopf: "\u2115",
        Not: "\u2AEC",
        NotCongruent: "\u2262",
        NotCupCap: "\u226D",
        NotDoubleVerticalBar: "\u2226",
        NotElement: "\u2209",
        NotEqual: "\u2260",
        NotEqualTilde: "\u2242\u0338",
        NotExists: "\u2204",
        NotGreater: "\u226F",
        NotGreaterEqual: "\u2271",
        NotGreaterFullEqual: "\u2267\u0338",
        NotGreaterGreater: "\u226B\u0338",
        NotGreaterLess: "\u2279",
        NotGreaterSlantEqual: "\u2A7E\u0338",
        NotGreaterTilde: "\u2275",
        NotHumpDownHump: "\u224E\u0338",
        NotHumpEqual: "\u224F\u0338",
        NotLeftTriangle: "\u22EA",
        NotLeftTriangleBar: "\u29CF\u0338",
        NotLeftTriangleEqual: "\u22EC",
        NotLess: "\u226E",
        NotLessEqual: "\u2270",
        NotLessGreater: "\u2278",
        NotLessLess: "\u226A\u0338",
        NotLessSlantEqual: "\u2A7D\u0338",
        NotLessTilde: "\u2274",
        NotNestedGreaterGreater: "\u2AA2\u0338",
        NotNestedLessLess: "\u2AA1\u0338",
        NotPrecedes: "\u2280",
        NotPrecedesEqual: "\u2AAF\u0338",
        NotPrecedesSlantEqual: "\u22E0",
        NotReverseElement: "\u220C",
        NotRightTriangle: "\u22EB",
        NotRightTriangleBar: "\u29D0\u0338",
        NotRightTriangleEqual: "\u22ED",
        NotSquareSubset: "\u228F\u0338",
        NotSquareSubsetEqual: "\u22E2",
        NotSquareSuperset: "\u2290\u0338",
        NotSquareSupersetEqual: "\u22E3",
        NotSubset: "\u2282\u20D2",
        NotSubsetEqual: "\u2288",
        NotSucceeds: "\u2281",
        NotSucceedsEqual: "\u2AB0\u0338",
        NotSucceedsSlantEqual: "\u22E1",
        NotSucceedsTilde: "\u227F\u0338",
        NotSuperset: "\u2283\u20D2",
        NotSupersetEqual: "\u2289",
        NotTilde: "\u2241",
        NotTildeEqual: "\u2244",
        NotTildeFullEqual: "\u2247",
        NotTildeTilde: "\u2249",
        NotVerticalBar: "\u2224",
        Nscr: "\u{1D4A9}",
        Ntilde: "\xd1",
        Nu: "\u039D",
        OElig: "\u0152",
        Oacute: "\xd3",
        Ocirc: "\xd4",
        Ocy: "\u041E",
        Odblac: "\u0150",
        Ofr: "\u{1D512}",
        Ograve: "\xd2",
        Omacr: "\u014C",
        Omega: "\u03A9",
        Omicron: "\u039F",
        Oopf: "\u{1D546}",
        OpenCurlyDoubleQuote: "\u201C",
        OpenCurlyQuote: "\u2018",
        Or: "\u2A54",
        Oscr: "\u{1D4AA}",
        Oslash: "\xd8",
        Otilde: "\xd5",
        Otimes: "\u2A37",
        Ouml: "\xd6",
        OverBar: "\u203E",
        OverBrace: "\u23DE",
        OverBracket: "\u23B4",
        OverParenthesis: "\u23DC",
        PartialD: "\u2202",
        Pcy: "\u041F",
        Pfr: "\u{1D513}",
        Phi: "\u03A6",
        Pi: "\u03A0",
        PlusMinus: "\xb1",
        Poincareplane: "\u210C",
        Popf: "\u2119",
        Pr: "\u2ABB",
        Precedes: "\u227A",
        PrecedesEqual: "\u2AAF",
        PrecedesSlantEqual: "\u227C",
        PrecedesTilde: "\u227E",
        Prime: "\u2033",
        Product: "\u220F",
        Proportion: "\u2237",
        Proportional: "\u221D",
        Pscr: "\u{1D4AB}",
        Psi: "\u03A8",
        QUOT: '"',
        Qfr: "\u{1D514}",
        Qopf: "\u211A",
        Qscr: "\u{1D4AC}",
        RBarr: "\u2910",
        REG: "\xae",
        Racute: "\u0154",
        Rang: "\u27EB",
        Rarr: "\u21A0",
        Rarrtl: "\u2916",
        Rcaron: "\u0158",
        Rcedil: "\u0156",
        Rcy: "\u0420",
        Re: "\u211C",
        ReverseElement: "\u220B",
        ReverseEquilibrium: "\u21CB",
        ReverseUpEquilibrium: "\u296F",
        Rfr: "\u211C",
        Rho: "\u03A1",
        RightAngleBracket: "\u27E9",
        RightArrow: "\u2192",
        RightArrowBar: "\u21E5",
        RightArrowLeftArrow: "\u21C4",
        RightCeiling: "\u2309",
        RightDoubleBracket: "\u27E7",
        RightDownTeeVector: "\u295D",
        RightDownVector: "\u21C2",
        RightDownVectorBar: "\u2955",
        RightFloor: "\u230B",
        RightTee: "\u22A2",
        RightTeeArrow: "\u21A6",
        RightTeeVector: "\u295B",
        RightTriangle: "\u22B3",
        RightTriangleBar: "\u29D0",
        RightTriangleEqual: "\u22B5",
        RightUpDownVector: "\u294F",
        RightUpTeeVector: "\u295C",
        RightUpVector: "\u21BE",
        RightUpVectorBar: "\u2954",
        RightVector: "\u21C0",
        RightVectorBar: "\u2953",
        Rightarrow: "\u21D2",
        Ropf: "\u211D",
        RoundImplies: "\u2970",
        Rrightarrow: "\u21DB",
        Rscr: "\u211B",
        Rsh: "\u21B1",
        RuleDelayed: "\u29F4",
        SHCHcy: "\u0429",
        SHcy: "\u0428",
        SOFTcy: "\u042C",
        Sacute: "\u015A",
        Sc: "\u2ABC",
        Scaron: "\u0160",
        Scedil: "\u015E",
        Scirc: "\u015C",
        Scy: "\u0421",
        Sfr: "\u{1D516}",
        ShortDownArrow: "\u2193",
        ShortLeftArrow: "\u2190",
        ShortRightArrow: "\u2192",
        ShortUpArrow: "\u2191",
        Sigma: "\u03A3",
        SmallCircle: "\u2218",
        Sopf: "\u{1D54A}",
        Sqrt: "\u221A",
        Square: "\u25A1",
        SquareIntersection: "\u2293",
        SquareSubset: "\u228F",
        SquareSubsetEqual: "\u2291",
        SquareSuperset: "\u2290",
        SquareSupersetEqual: "\u2292",
        SquareUnion: "\u2294",
        Sscr: "\u{1D4AE}",
        Star: "\u22C6",
        Sub: "\u22D0",
        Subset: "\u22D0",
        SubsetEqual: "\u2286",
        Succeeds: "\u227B",
        SucceedsEqual: "\u2AB0",
        SucceedsSlantEqual: "\u227D",
        SucceedsTilde: "\u227F",
        SuchThat: "\u220B",
        Sum: "\u2211",
        Sup: "\u22D1",
        Superset: "\u2283",
        SupersetEqual: "\u2287",
        Supset: "\u22D1",
        THORN: "\xde",
        TRADE: "\u2122",
        TSHcy: "\u040B",
        TScy: "\u0426",
        Tab: "	",
        Tau: "\u03A4",
        Tcaron: "\u0164",
        Tcedil: "\u0162",
        Tcy: "\u0422",
        Tfr: "\u{1D517}",
        Therefore: "\u2234",
        Theta: "\u0398",
        ThickSpace: "\u205F\u200A",
        ThinSpace: "\u2009",
        Tilde: "\u223C",
        TildeEqual: "\u2243",
        TildeFullEqual: "\u2245",
        TildeTilde: "\u2248",
        Topf: "\u{1D54B}",
        TripleDot: "\u20DB",
        Tscr: "\u{1D4AF}",
        Tstrok: "\u0166",
        Uacute: "\xda",
        Uarr: "\u219F",
        Uarrocir: "\u2949",
        Ubrcy: "\u040E",
        Ubreve: "\u016C",
        Ucirc: "\xdb",
        Ucy: "\u0423",
        Udblac: "\u0170",
        Ufr: "\u{1D518}",
        Ugrave: "\xd9",
        Umacr: "\u016A",
        UnderBar: "_",
        UnderBrace: "\u23DF",
        UnderBracket: "\u23B5",
        UnderParenthesis: "\u23DD",
        Union: "\u22C3",
        UnionPlus: "\u228E",
        Uogon: "\u0172",
        Uopf: "\u{1D54C}",
        UpArrow: "\u2191",
        UpArrowBar: "\u2912",
        UpArrowDownArrow: "\u21C5",
        UpDownArrow: "\u2195",
        UpEquilibrium: "\u296E",
        UpTee: "\u22A5",
        UpTeeArrow: "\u21A5",
        Uparrow: "\u21D1",
        Updownarrow: "\u21D5",
        UpperLeftArrow: "\u2196",
        UpperRightArrow: "\u2197",
        Upsi: "\u03D2",
        Upsilon: "\u03A5",
        Uring: "\u016E",
        Uscr: "\u{1D4B0}",
        Utilde: "\u0168",
        Uuml: "\xdc",
        VDash: "\u22AB",
        Vbar: "\u2AEB",
        Vcy: "\u0412",
        Vdash: "\u22A9",
        Vdashl: "\u2AE6",
        Vee: "\u22C1",
        Verbar: "\u2016",
        Vert: "\u2016",
        VerticalBar: "\u2223",
        VerticalLine: "|",
        VerticalSeparator: "\u2758",
        VerticalTilde: "\u2240",
        VeryThinSpace: "\u200A",
        Vfr: "\u{1D519}",
        Vopf: "\u{1D54D}",
        Vscr: "\u{1D4B1}",
        Vvdash: "\u22AA",
        Wcirc: "\u0174",
        Wedge: "\u22C0",
        Wfr: "\u{1D51A}",
        Wopf: "\u{1D54E}",
        Wscr: "\u{1D4B2}",
        Xfr: "\u{1D51B}",
        Xi: "\u039E",
        Xopf: "\u{1D54F}",
        Xscr: "\u{1D4B3}",
        YAcy: "\u042F",
        YIcy: "\u0407",
        YUcy: "\u042E",
        Yacute: "\xdd",
        Ycirc: "\u0176",
        Ycy: "\u042B",
        Yfr: "\u{1D51C}",
        Yopf: "\u{1D550}",
        Yscr: "\u{1D4B4}",
        Yuml: "\u0178",
        ZHcy: "\u0416",
        Zacute: "\u0179",
        Zcaron: "\u017D",
        Zcy: "\u0417",
        Zdot: "\u017B",
        ZeroWidthSpace: "\u200B",
        Zeta: "\u0396",
        Zfr: "\u2128",
        Zopf: "\u2124",
        Zscr: "\u{1D4B5}",
        aacute: "\xe1",
        abreve: "\u0103",
        ac: "\u223E",
        acE: "\u223E\u0333",
        acd: "\u223F",
        acirc: "\xe2",
        acute: "\xb4",
        acy: "\u0430",
        aelig: "\xe6",
        af: "\u2061",
        afr: "\u{1D51E}",
        agrave: "\xe0",
        alefsym: "\u2135",
        aleph: "\u2135",
        alpha: "\u03B1",
        amacr: "\u0101",
        amalg: "\u2A3F",
        amp: "&",
        and: "\u2227",
        andand: "\u2A55",
        andd: "\u2A5C",
        andslope: "\u2A58",
        andv: "\u2A5A",
        ang: "\u2220",
        ange: "\u29A4",
        angle: "\u2220",
        angmsd: "\u2221",
        angmsdaa: "\u29A8",
        angmsdab: "\u29A9",
        angmsdac: "\u29AA",
        angmsdad: "\u29AB",
        angmsdae: "\u29AC",
        angmsdaf: "\u29AD",
        angmsdag: "\u29AE",
        angmsdah: "\u29AF",
        angrt: "\u221F",
        angrtvb: "\u22BE",
        angrtvbd: "\u299D",
        angsph: "\u2222",
        angst: "\xc5",
        angzarr: "\u237C",
        aogon: "\u0105",
        aopf: "\u{1D552}",
        ap: "\u2248",
        apE: "\u2A70",
        apacir: "\u2A6F",
        ape: "\u224A",
        apid: "\u224B",
        apos: "'",
        approx: "\u2248",
        approxeq: "\u224A",
        aring: "\xe5",
        ascr: "\u{1D4B6}",
        ast: "*",
        asymp: "\u2248",
        asympeq: "\u224D",
        atilde: "\xe3",
        auml: "\xe4",
        awconint: "\u2233",
        awint: "\u2A11",
        bNot: "\u2AED",
        backcong: "\u224C",
        backepsilon: "\u03F6",
        backprime: "\u2035",
        backsim: "\u223D",
        backsimeq: "\u22CD",
        barvee: "\u22BD",
        barwed: "\u2305",
        barwedge: "\u2305",
        bbrk: "\u23B5",
        bbrktbrk: "\u23B6",
        bcong: "\u224C",
        bcy: "\u0431",
        bdquo: "\u201E",
        becaus: "\u2235",
        because: "\u2235",
        bemptyv: "\u29B0",
        bepsi: "\u03F6",
        bernou: "\u212C",
        beta: "\u03B2",
        beth: "\u2136",
        between: "\u226C",
        bfr: "\u{1D51F}",
        bigcap: "\u22C2",
        bigcirc: "\u25EF",
        bigcup: "\u22C3",
        bigodot: "\u2A00",
        bigoplus: "\u2A01",
        bigotimes: "\u2A02",
        bigsqcup: "\u2A06",
        bigstar: "\u2605",
        bigtriangledown: "\u25BD",
        bigtriangleup: "\u25B3",
        biguplus: "\u2A04",
        bigvee: "\u22C1",
        bigwedge: "\u22C0",
        bkarow: "\u290D",
        blacklozenge: "\u29EB",
        blacksquare: "\u25AA",
        blacktriangle: "\u25B4",
        blacktriangledown: "\u25BE",
        blacktriangleleft: "\u25C2",
        blacktriangleright: "\u25B8",
        blank: "\u2423",
        blk12: "\u2592",
        blk14: "\u2591",
        blk34: "\u2593",
        block: "\u2588",
        bne: "=\u20E5",
        bnequiv: "\u2261\u20E5",
        bnot: "\u2310",
        bopf: "\u{1D553}",
        bot: "\u22A5",
        bottom: "\u22A5",
        bowtie: "\u22C8",
        boxDL: "\u2557",
        boxDR: "\u2554",
        boxDl: "\u2556",
        boxDr: "\u2553",
        boxH: "\u2550",
        boxHD: "\u2566",
        boxHU: "\u2569",
        boxHd: "\u2564",
        boxHu: "\u2567",
        boxUL: "\u255D",
        boxUR: "\u255A",
        boxUl: "\u255C",
        boxUr: "\u2559",
        boxV: "\u2551",
        boxVH: "\u256C",
        boxVL: "\u2563",
        boxVR: "\u2560",
        boxVh: "\u256B",
        boxVl: "\u2562",
        boxVr: "\u255F",
        boxbox: "\u29C9",
        boxdL: "\u2555",
        boxdR: "\u2552",
        boxdl: "\u2510",
        boxdr: "\u250C",
        boxh: "\u2500",
        boxhD: "\u2565",
        boxhU: "\u2568",
        boxhd: "\u252C",
        boxhu: "\u2534",
        boxminus: "\u229F",
        boxplus: "\u229E",
        boxtimes: "\u22A0",
        boxuL: "\u255B",
        boxuR: "\u2558",
        boxul: "\u2518",
        boxur: "\u2514",
        boxv: "\u2502",
        boxvH: "\u256A",
        boxvL: "\u2561",
        boxvR: "\u255E",
        boxvh: "\u253C",
        boxvl: "\u2524",
        boxvr: "\u251C",
        bprime: "\u2035",
        breve: "\u02D8",
        brvbar: "\xa6",
        bscr: "\u{1D4B7}",
        bsemi: "\u204F",
        bsim: "\u223D",
        bsime: "\u22CD",
        bsol: "\\",
        bsolb: "\u29C5",
        bsolhsub: "\u27C8",
        bull: "\u2022",
        bullet: "\u2022",
        bump: "\u224E",
        bumpE: "\u2AAE",
        bumpe: "\u224F",
        bumpeq: "\u224F",
        cacute: "\u0107",
        cap: "\u2229",
        capand: "\u2A44",
        capbrcup: "\u2A49",
        capcap: "\u2A4B",
        capcup: "\u2A47",
        capdot: "\u2A40",
        caps: "\u2229\uFE00",
        caret: "\u2041",
        caron: "\u02C7",
        ccaps: "\u2A4D",
        ccaron: "\u010D",
        ccedil: "\xe7",
        ccirc: "\u0109",
        ccups: "\u2A4C",
        ccupssm: "\u2A50",
        cdot: "\u010B",
        cedil: "\xb8",
        cemptyv: "\u29B2",
        cent: "\xa2",
        centerdot: "\xb7",
        cfr: "\u{1D520}",
        chcy: "\u0447",
        check: "\u2713",
        checkmark: "\u2713",
        chi: "\u03C7",
        cir: "\u25CB",
        cirE: "\u29C3",
        circ: "\u02C6",
        circeq: "\u2257",
        circlearrowleft: "\u21BA",
        circlearrowright: "\u21BB",
        circledR: "\xae",
        circledS: "\u24C8",
        circledast: "\u229B",
        circledcirc: "\u229A",
        circleddash: "\u229D",
        cire: "\u2257",
        cirfnint: "\u2A10",
        cirmid: "\u2AEF",
        cirscir: "\u29C2",
        clubs: "\u2663",
        clubsuit: "\u2663",
        colon: ":",
        colone: "\u2254",
        coloneq: "\u2254",
        comma: ",",
        commat: "@",
        comp: "\u2201",
        compfn: "\u2218",
        complement: "\u2201",
        complexes: "\u2102",
        cong: "\u2245",
        congdot: "\u2A6D",
        conint: "\u222E",
        copf: "\u{1D554}",
        coprod: "\u2210",
        copy: "\xa9",
        copysr: "\u2117",
        crarr: "\u21B5",
        cross: "\u2717",
        cscr: "\u{1D4B8}",
        csub: "\u2ACF",
        csube: "\u2AD1",
        csup: "\u2AD0",
        csupe: "\u2AD2",
        ctdot: "\u22EF",
        cudarrl: "\u2938",
        cudarrr: "\u2935",
        cuepr: "\u22DE",
        cuesc: "\u22DF",
        cularr: "\u21B6",
        cularrp: "\u293D",
        cup: "\u222A",
        cupbrcap: "\u2A48",
        cupcap: "\u2A46",
        cupcup: "\u2A4A",
        cupdot: "\u228D",
        cupor: "\u2A45",
        cups: "\u222A\uFE00",
        curarr: "\u21B7",
        curarrm: "\u293C",
        curlyeqprec: "\u22DE",
        curlyeqsucc: "\u22DF",
        curlyvee: "\u22CE",
        curlywedge: "\u22CF",
        curren: "\xa4",
        curvearrowleft: "\u21B6",
        curvearrowright: "\u21B7",
        cuvee: "\u22CE",
        cuwed: "\u22CF",
        cwconint: "\u2232",
        cwint: "\u2231",
        cylcty: "\u232D",
        dArr: "\u21D3",
        dHar: "\u2965",
        dagger: "\u2020",
        daleth: "\u2138",
        darr: "\u2193",
        dash: "\u2010",
        dashv: "\u22A3",
        dbkarow: "\u290F",
        dblac: "\u02DD",
        dcaron: "\u010F",
        dcy: "\u0434",
        dd: "\u2146",
        ddagger: "\u2021",
        ddarr: "\u21CA",
        ddotseq: "\u2A77",
        deg: "\xb0",
        delta: "\u03B4",
        demptyv: "\u29B1",
        dfisht: "\u297F",
        dfr: "\u{1D521}",
        dharl: "\u21C3",
        dharr: "\u21C2",
        diam: "\u22C4",
        diamond: "\u22C4",
        diamondsuit: "\u2666",
        diams: "\u2666",
        die: "\xa8",
        digamma: "\u03DD",
        disin: "\u22F2",
        div: "\xf7",
        divide: "\xf7",
        divideontimes: "\u22C7",
        divonx: "\u22C7",
        djcy: "\u0452",
        dlcorn: "\u231E",
        dlcrop: "\u230D",
        dollar: "$",
        dopf: "\u{1D555}",
        dot: "\u02D9",
        doteq: "\u2250",
        doteqdot: "\u2251",
        dotminus: "\u2238",
        dotplus: "\u2214",
        dotsquare: "\u22A1",
        doublebarwedge: "\u2306",
        downarrow: "\u2193",
        downdownarrows: "\u21CA",
        downharpoonleft: "\u21C3",
        downharpoonright: "\u21C2",
        drbkarow: "\u2910",
        drcorn: "\u231F",
        drcrop: "\u230C",
        dscr: "\u{1D4B9}",
        dscy: "\u0455",
        dsol: "\u29F6",
        dstrok: "\u0111",
        dtdot: "\u22F1",
        dtri: "\u25BF",
        dtrif: "\u25BE",
        duarr: "\u21F5",
        duhar: "\u296F",
        dwangle: "\u29A6",
        dzcy: "\u045F",
        dzigrarr: "\u27FF",
        eDDot: "\u2A77",
        eDot: "\u2251",
        eacute: "\xe9",
        easter: "\u2A6E",
        ecaron: "\u011B",
        ecir: "\u2256",
        ecirc: "\xea",
        ecolon: "\u2255",
        ecy: "\u044D",
        edot: "\u0117",
        ee: "\u2147",
        efDot: "\u2252",
        efr: "\u{1D522}",
        eg: "\u2A9A",
        egrave: "\xe8",
        egs: "\u2A96",
        egsdot: "\u2A98",
        el: "\u2A99",
        elinters: "\u23E7",
        ell: "\u2113",
        els: "\u2A95",
        elsdot: "\u2A97",
        emacr: "\u0113",
        empty: "\u2205",
        emptyset: "\u2205",
        emptyv: "\u2205",
        emsp13: "\u2004",
        emsp14: "\u2005",
        emsp: "\u2003",
        eng: "\u014B",
        ensp: "\u2002",
        eogon: "\u0119",
        eopf: "\u{1D556}",
        epar: "\u22D5",
        eparsl: "\u29E3",
        eplus: "\u2A71",
        epsi: "\u03B5",
        epsilon: "\u03B5",
        epsiv: "\u03F5",
        eqcirc: "\u2256",
        eqcolon: "\u2255",
        eqsim: "\u2242",
        eqslantgtr: "\u2A96",
        eqslantless: "\u2A95",
        equals: "=",
        equest: "\u225F",
        equiv: "\u2261",
        equivDD: "\u2A78",
        eqvparsl: "\u29E5",
        erDot: "\u2253",
        erarr: "\u2971",
        escr: "\u212F",
        esdot: "\u2250",
        esim: "\u2242",
        eta: "\u03B7",
        eth: "\xf0",
        euml: "\xeb",
        euro: "\u20AC",
        excl: "!",
        exist: "\u2203",
        expectation: "\u2130",
        exponentiale: "\u2147",
        fallingdotseq: "\u2252",
        fcy: "\u0444",
        female: "\u2640",
        ffilig: "\uFB03",
        fflig: "\uFB00",
        ffllig: "\uFB04",
        ffr: "\u{1D523}",
        filig: "\uFB01",
        fjlig: "fj",
        flat: "\u266D",
        fllig: "\uFB02",
        fltns: "\u25B1",
        fnof: "\u0192",
        fopf: "\u{1D557}",
        forall: "\u2200",
        fork: "\u22D4",
        forkv: "\u2AD9",
        fpartint: "\u2A0D",
        frac12: "\xbd",
        frac13: "\u2153",
        frac14: "\xbc",
        frac15: "\u2155",
        frac16: "\u2159",
        frac18: "\u215B",
        frac23: "\u2154",
        frac25: "\u2156",
        frac34: "\xbe",
        frac35: "\u2157",
        frac38: "\u215C",
        frac45: "\u2158",
        frac56: "\u215A",
        frac58: "\u215D",
        frac78: "\u215E",
        frasl: "\u2044",
        frown: "\u2322",
        fscr: "\u{1D4BB}",
        gE: "\u2267",
        gEl: "\u2A8C",
        gacute: "\u01F5",
        gamma: "\u03B3",
        gammad: "\u03DD",
        gap: "\u2A86",
        gbreve: "\u011F",
        gcirc: "\u011D",
        gcy: "\u0433",
        gdot: "\u0121",
        ge: "\u2265",
        gel: "\u22DB",
        geq: "\u2265",
        geqq: "\u2267",
        geqslant: "\u2A7E",
        ges: "\u2A7E",
        gescc: "\u2AA9",
        gesdot: "\u2A80",
        gesdoto: "\u2A82",
        gesdotol: "\u2A84",
        gesl: "\u22DB\uFE00",
        gesles: "\u2A94",
        gfr: "\u{1D524}",
        gg: "\u226B",
        ggg: "\u22D9",
        gimel: "\u2137",
        gjcy: "\u0453",
        gl: "\u2277",
        glE: "\u2A92",
        gla: "\u2AA5",
        glj: "\u2AA4",
        gnE: "\u2269",
        gnap: "\u2A8A",
        gnapprox: "\u2A8A",
        gne: "\u2A88",
        gneq: "\u2A88",
        gneqq: "\u2269",
        gnsim: "\u22E7",
        gopf: "\u{1D558}",
        grave: "`",
        gscr: "\u210A",
        gsim: "\u2273",
        gsime: "\u2A8E",
        gsiml: "\u2A90",
        gt: ">",
        gtcc: "\u2AA7",
        gtcir: "\u2A7A",
        gtdot: "\u22D7",
        gtlPar: "\u2995",
        gtquest: "\u2A7C",
        gtrapprox: "\u2A86",
        gtrarr: "\u2978",
        gtrdot: "\u22D7",
        gtreqless: "\u22DB",
        gtreqqless: "\u2A8C",
        gtrless: "\u2277",
        gtrsim: "\u2273",
        gvertneqq: "\u2269\uFE00",
        gvnE: "\u2269\uFE00",
        hArr: "\u21D4",
        hairsp: "\u200A",
        half: "\xbd",
        hamilt: "\u210B",
        hardcy: "\u044A",
        harr: "\u2194",
        harrcir: "\u2948",
        harrw: "\u21AD",
        hbar: "\u210F",
        hcirc: "\u0125",
        hearts: "\u2665",
        heartsuit: "\u2665",
        hellip: "\u2026",
        hercon: "\u22B9",
        hfr: "\u{1D525}",
        hksearow: "\u2925",
        hkswarow: "\u2926",
        hoarr: "\u21FF",
        homtht: "\u223B",
        hookleftarrow: "\u21A9",
        hookrightarrow: "\u21AA",
        hopf: "\u{1D559}",
        horbar: "\u2015",
        hscr: "\u{1D4BD}",
        hslash: "\u210F",
        hstrok: "\u0127",
        hybull: "\u2043",
        hyphen: "\u2010",
        iacute: "\xed",
        ic: "\u2063",
        icirc: "\xee",
        icy: "\u0438",
        iecy: "\u0435",
        iexcl: "\xa1",
        iff: "\u21D4",
        ifr: "\u{1D526}",
        igrave: "\xec",
        ii: "\u2148",
        iiiint: "\u2A0C",
        iiint: "\u222D",
        iinfin: "\u29DC",
        iiota: "\u2129",
        ijlig: "\u0133",
        imacr: "\u012B",
        image: "\u2111",
        imagline: "\u2110",
        imagpart: "\u2111",
        imath: "\u0131",
        imof: "\u22B7",
        imped: "\u01B5",
        in: "\u2208",
        incare: "\u2105",
        infin: "\u221E",
        infintie: "\u29DD",
        inodot: "\u0131",
        int: "\u222B",
        intcal: "\u22BA",
        integers: "\u2124",
        intercal: "\u22BA",
        intlarhk: "\u2A17",
        intprod: "\u2A3C",
        iocy: "\u0451",
        iogon: "\u012F",
        iopf: "\u{1D55A}",
        iota: "\u03B9",
        iprod: "\u2A3C",
        iquest: "\xbf",
        iscr: "\u{1D4BE}",
        isin: "\u2208",
        isinE: "\u22F9",
        isindot: "\u22F5",
        isins: "\u22F4",
        isinsv: "\u22F3",
        isinv: "\u2208",
        it: "\u2062",
        itilde: "\u0129",
        iukcy: "\u0456",
        iuml: "\xef",
        jcirc: "\u0135",
        jcy: "\u0439",
        jfr: "\u{1D527}",
        jmath: "\u0237",
        jopf: "\u{1D55B}",
        jscr: "\u{1D4BF}",
        jsercy: "\u0458",
        jukcy: "\u0454",
        kappa: "\u03BA",
        kappav: "\u03F0",
        kcedil: "\u0137",
        kcy: "\u043A",
        kfr: "\u{1D528}",
        kgreen: "\u0138",
        khcy: "\u0445",
        kjcy: "\u045C",
        kopf: "\u{1D55C}",
        kscr: "\u{1D4C0}",
        lAarr: "\u21DA",
        lArr: "\u21D0",
        lAtail: "\u291B",
        lBarr: "\u290E",
        lE: "\u2266",
        lEg: "\u2A8B",
        lHar: "\u2962",
        lacute: "\u013A",
        laemptyv: "\u29B4",
        lagran: "\u2112",
        lambda: "\u03BB",
        lang: "\u27E8",
        langd: "\u2991",
        langle: "\u27E8",
        lap: "\u2A85",
        laquo: "\xab",
        larr: "\u2190",
        larrb: "\u21E4",
        larrbfs: "\u291F",
        larrfs: "\u291D",
        larrhk: "\u21A9",
        larrlp: "\u21AB",
        larrpl: "\u2939",
        larrsim: "\u2973",
        larrtl: "\u21A2",
        lat: "\u2AAB",
        latail: "\u2919",
        late: "\u2AAD",
        lates: "\u2AAD\uFE00",
        lbarr: "\u290C",
        lbbrk: "\u2772",
        lbrace: "{",
        lbrack: "[",
        lbrke: "\u298B",
        lbrksld: "\u298F",
        lbrkslu: "\u298D",
        lcaron: "\u013E",
        lcedil: "\u013C",
        lceil: "\u2308",
        lcub: "{",
        lcy: "\u043B",
        ldca: "\u2936",
        ldquo: "\u201C",
        ldquor: "\u201E",
        ldrdhar: "\u2967",
        ldrushar: "\u294B",
        ldsh: "\u21B2",
        le: "\u2264",
        leftarrow: "\u2190",
        leftarrowtail: "\u21A2",
        leftharpoondown: "\u21BD",
        leftharpoonup: "\u21BC",
        leftleftarrows: "\u21C7",
        leftrightarrow: "\u2194",
        leftrightarrows: "\u21C6",
        leftrightharpoons: "\u21CB",
        leftrightsquigarrow: "\u21AD",
        leftthreetimes: "\u22CB",
        leg: "\u22DA",
        leq: "\u2264",
        leqq: "\u2266",
        leqslant: "\u2A7D",
        les: "\u2A7D",
        lescc: "\u2AA8",
        lesdot: "\u2A7F",
        lesdoto: "\u2A81",
        lesdotor: "\u2A83",
        lesg: "\u22DA\uFE00",
        lesges: "\u2A93",
        lessapprox: "\u2A85",
        lessdot: "\u22D6",
        lesseqgtr: "\u22DA",
        lesseqqgtr: "\u2A8B",
        lessgtr: "\u2276",
        lesssim: "\u2272",
        lfisht: "\u297C",
        lfloor: "\u230A",
        lfr: "\u{1D529}",
        lg: "\u2276",
        lgE: "\u2A91",
        lhard: "\u21BD",
        lharu: "\u21BC",
        lharul: "\u296A",
        lhblk: "\u2584",
        ljcy: "\u0459",
        ll: "\u226A",
        llarr: "\u21C7",
        llcorner: "\u231E",
        llhard: "\u296B",
        lltri: "\u25FA",
        lmidot: "\u0140",
        lmoust: "\u23B0",
        lmoustache: "\u23B0",
        lnE: "\u2268",
        lnap: "\u2A89",
        lnapprox: "\u2A89",
        lne: "\u2A87",
        lneq: "\u2A87",
        lneqq: "\u2268",
        lnsim: "\u22E6",
        loang: "\u27EC",
        loarr: "\u21FD",
        lobrk: "\u27E6",
        longleftarrow: "\u27F5",
        longleftrightarrow: "\u27F7",
        longmapsto: "\u27FC",
        longrightarrow: "\u27F6",
        looparrowleft: "\u21AB",
        looparrowright: "\u21AC",
        lopar: "\u2985",
        lopf: "\u{1D55D}",
        loplus: "\u2A2D",
        lotimes: "\u2A34",
        lowast: "\u2217",
        lowbar: "_",
        loz: "\u25CA",
        lozenge: "\u25CA",
        lozf: "\u29EB",
        lpar: "(",
        lparlt: "\u2993",
        lrarr: "\u21C6",
        lrcorner: "\u231F",
        lrhar: "\u21CB",
        lrhard: "\u296D",
        lrm: "\u200E",
        lrtri: "\u22BF",
        lsaquo: "\u2039",
        lscr: "\u{1D4C1}",
        lsh: "\u21B0",
        lsim: "\u2272",
        lsime: "\u2A8D",
        lsimg: "\u2A8F",
        lsqb: "[",
        lsquo: "\u2018",
        lsquor: "\u201A",
        lstrok: "\u0142",
        lt: "<",
        ltcc: "\u2AA6",
        ltcir: "\u2A79",
        ltdot: "\u22D6",
        lthree: "\u22CB",
        ltimes: "\u22C9",
        ltlarr: "\u2976",
        ltquest: "\u2A7B",
        ltrPar: "\u2996",
        ltri: "\u25C3",
        ltrie: "\u22B4",
        ltrif: "\u25C2",
        lurdshar: "\u294A",
        luruhar: "\u2966",
        lvertneqq: "\u2268\uFE00",
        lvnE: "\u2268\uFE00",
        mDDot: "\u223A",
        macr: "\xaf",
        male: "\u2642",
        malt: "\u2720",
        maltese: "\u2720",
        map: "\u21A6",
        mapsto: "\u21A6",
        mapstodown: "\u21A7",
        mapstoleft: "\u21A4",
        mapstoup: "\u21A5",
        marker: "\u25AE",
        mcomma: "\u2A29",
        mcy: "\u043C",
        mdash: "\u2014",
        measuredangle: "\u2221",
        mfr: "\u{1D52A}",
        mho: "\u2127",
        micro: "\xb5",
        mid: "\u2223",
        midast: "*",
        midcir: "\u2AF0",
        middot: "\xb7",
        minus: "\u2212",
        minusb: "\u229F",
        minusd: "\u2238",
        minusdu: "\u2A2A",
        mlcp: "\u2ADB",
        mldr: "\u2026",
        mnplus: "\u2213",
        models: "\u22A7",
        mopf: "\u{1D55E}",
        mp: "\u2213",
        mscr: "\u{1D4C2}",
        mstpos: "\u223E",
        mu: "\u03BC",
        multimap: "\u22B8",
        mumap: "\u22B8",
        nGg: "\u22D9\u0338",
        nGt: "\u226B\u20D2",
        nGtv: "\u226B\u0338",
        nLeftarrow: "\u21CD",
        nLeftrightarrow: "\u21CE",
        nLl: "\u22D8\u0338",
        nLt: "\u226A\u20D2",
        nLtv: "\u226A\u0338",
        nRightarrow: "\u21CF",
        nVDash: "\u22AF",
        nVdash: "\u22AE",
        nabla: "\u2207",
        nacute: "\u0144",
        nang: "\u2220\u20D2",
        nap: "\u2249",
        napE: "\u2A70\u0338",
        napid: "\u224B\u0338",
        napos: "\u0149",
        napprox: "\u2249",
        natur: "\u266E",
        natural: "\u266E",
        naturals: "\u2115",
        nbsp: "\xa0",
        nbump: "\u224E\u0338",
        nbumpe: "\u224F\u0338",
        ncap: "\u2A43",
        ncaron: "\u0148",
        ncedil: "\u0146",
        ncong: "\u2247",
        ncongdot: "\u2A6D\u0338",
        ncup: "\u2A42",
        ncy: "\u043D",
        ndash: "\u2013",
        ne: "\u2260",
        neArr: "\u21D7",
        nearhk: "\u2924",
        nearr: "\u2197",
        nearrow: "\u2197",
        nedot: "\u2250\u0338",
        nequiv: "\u2262",
        nesear: "\u2928",
        nesim: "\u2242\u0338",
        nexist: "\u2204",
        nexists: "\u2204",
        nfr: "\u{1D52B}",
        ngE: "\u2267\u0338",
        nge: "\u2271",
        ngeq: "\u2271",
        ngeqq: "\u2267\u0338",
        ngeqslant: "\u2A7E\u0338",
        nges: "\u2A7E\u0338",
        ngsim: "\u2275",
        ngt: "\u226F",
        ngtr: "\u226F",
        nhArr: "\u21CE",
        nharr: "\u21AE",
        nhpar: "\u2AF2",
        ni: "\u220B",
        nis: "\u22FC",
        nisd: "\u22FA",
        niv: "\u220B",
        njcy: "\u045A",
        nlArr: "\u21CD",
        nlE: "\u2266\u0338",
        nlarr: "\u219A",
        nldr: "\u2025",
        nle: "\u2270",
        nleftarrow: "\u219A",
        nleftrightarrow: "\u21AE",
        nleq: "\u2270",
        nleqq: "\u2266\u0338",
        nleqslant: "\u2A7D\u0338",
        nles: "\u2A7D\u0338",
        nless: "\u226E",
        nlsim: "\u2274",
        nlt: "\u226E",
        nltri: "\u22EA",
        nltrie: "\u22EC",
        nmid: "\u2224",
        nopf: "\u{1D55F}",
        not: "\xac",
        notin: "\u2209",
        notinE: "\u22F9\u0338",
        notindot: "\u22F5\u0338",
        notinva: "\u2209",
        notinvb: "\u22F7",
        notinvc: "\u22F6",
        notni: "\u220C",
        notniva: "\u220C",
        notnivb: "\u22FE",
        notnivc: "\u22FD",
        npar: "\u2226",
        nparallel: "\u2226",
        nparsl: "\u2AFD\u20E5",
        npart: "\u2202\u0338",
        npolint: "\u2A14",
        npr: "\u2280",
        nprcue: "\u22E0",
        npre: "\u2AAF\u0338",
        nprec: "\u2280",
        npreceq: "\u2AAF\u0338",
        nrArr: "\u21CF",
        nrarr: "\u219B",
        nrarrc: "\u2933\u0338",
        nrarrw: "\u219D\u0338",
        nrightarrow: "\u219B",
        nrtri: "\u22EB",
        nrtrie: "\u22ED",
        nsc: "\u2281",
        nsccue: "\u22E1",
        nsce: "\u2AB0\u0338",
        nscr: "\u{1D4C3}",
        nshortmid: "\u2224",
        nshortparallel: "\u2226",
        nsim: "\u2241",
        nsime: "\u2244",
        nsimeq: "\u2244",
        nsmid: "\u2224",
        nspar: "\u2226",
        nsqsube: "\u22E2",
        nsqsupe: "\u22E3",
        nsub: "\u2284",
        nsubE: "\u2AC5\u0338",
        nsube: "\u2288",
        nsubset: "\u2282\u20D2",
        nsubseteq: "\u2288",
        nsubseteqq: "\u2AC5\u0338",
        nsucc: "\u2281",
        nsucceq: "\u2AB0\u0338",
        nsup: "\u2285",
        nsupE: "\u2AC6\u0338",
        nsupe: "\u2289",
        nsupset: "\u2283\u20D2",
        nsupseteq: "\u2289",
        nsupseteqq: "\u2AC6\u0338",
        ntgl: "\u2279",
        ntilde: "\xf1",
        ntlg: "\u2278",
        ntriangleleft: "\u22EA",
        ntrianglelefteq: "\u22EC",
        ntriangleright: "\u22EB",
        ntrianglerighteq: "\u22ED",
        nu: "\u03BD",
        num: "#",
        numero: "\u2116",
        numsp: "\u2007",
        nvDash: "\u22AD",
        nvHarr: "\u2904",
        nvap: "\u224D\u20D2",
        nvdash: "\u22AC",
        nvge: "\u2265\u20D2",
        nvgt: ">\u20D2",
        nvinfin: "\u29DE",
        nvlArr: "\u2902",
        nvle: "\u2264\u20D2",
        nvlt: "<\u20D2",
        nvltrie: "\u22B4\u20D2",
        nvrArr: "\u2903",
        nvrtrie: "\u22B5\u20D2",
        nvsim: "\u223C\u20D2",
        nwArr: "\u21D6",
        nwarhk: "\u2923",
        nwarr: "\u2196",
        nwarrow: "\u2196",
        nwnear: "\u2927",
        oS: "\u24C8",
        oacute: "\xf3",
        oast: "\u229B",
        ocir: "\u229A",
        ocirc: "\xf4",
        ocy: "\u043E",
        odash: "\u229D",
        odblac: "\u0151",
        odiv: "\u2A38",
        odot: "\u2299",
        odsold: "\u29BC",
        oelig: "\u0153",
        ofcir: "\u29BF",
        ofr: "\u{1D52C}",
        ogon: "\u02DB",
        ograve: "\xf2",
        ogt: "\u29C1",
        ohbar: "\u29B5",
        ohm: "\u03A9",
        oint: "\u222E",
        olarr: "\u21BA",
        olcir: "\u29BE",
        olcross: "\u29BB",
        oline: "\u203E",
        olt: "\u29C0",
        omacr: "\u014D",
        omega: "\u03C9",
        omicron: "\u03BF",
        omid: "\u29B6",
        ominus: "\u2296",
        oopf: "\u{1D560}",
        opar: "\u29B7",
        operp: "\u29B9",
        oplus: "\u2295",
        or: "\u2228",
        orarr: "\u21BB",
        ord: "\u2A5D",
        order: "\u2134",
        orderof: "\u2134",
        ordf: "\xaa",
        ordm: "\xba",
        origof: "\u22B6",
        oror: "\u2A56",
        orslope: "\u2A57",
        orv: "\u2A5B",
        oscr: "\u2134",
        oslash: "\xf8",
        osol: "\u2298",
        otilde: "\xf5",
        otimes: "\u2297",
        otimesas: "\u2A36",
        ouml: "\xf6",
        ovbar: "\u233D",
        par: "\u2225",
        para: "\xb6",
        parallel: "\u2225",
        parsim: "\u2AF3",
        parsl: "\u2AFD",
        part: "\u2202",
        pcy: "\u043F",
        percnt: "%",
        period: ".",
        permil: "\u2030",
        perp: "\u22A5",
        pertenk: "\u2031",
        pfr: "\u{1D52D}",
        phi: "\u03C6",
        phiv: "\u03D5",
        phmmat: "\u2133",
        phone: "\u260E",
        pi: "\u03C0",
        pitchfork: "\u22D4",
        piv: "\u03D6",
        planck: "\u210F",
        planckh: "\u210E",
        plankv: "\u210F",
        plus: "+",
        plusacir: "\u2A23",
        plusb: "\u229E",
        pluscir: "\u2A22",
        plusdo: "\u2214",
        plusdu: "\u2A25",
        pluse: "\u2A72",
        plusmn: "\xb1",
        plussim: "\u2A26",
        plustwo: "\u2A27",
        pm: "\xb1",
        pointint: "\u2A15",
        popf: "\u{1D561}",
        pound: "\xa3",
        pr: "\u227A",
        prE: "\u2AB3",
        prap: "\u2AB7",
        prcue: "\u227C",
        pre: "\u2AAF",
        prec: "\u227A",
        precapprox: "\u2AB7",
        preccurlyeq: "\u227C",
        preceq: "\u2AAF",
        precnapprox: "\u2AB9",
        precneqq: "\u2AB5",
        precnsim: "\u22E8",
        precsim: "\u227E",
        prime: "\u2032",
        primes: "\u2119",
        prnE: "\u2AB5",
        prnap: "\u2AB9",
        prnsim: "\u22E8",
        prod: "\u220F",
        profalar: "\u232E",
        profline: "\u2312",
        profsurf: "\u2313",
        prop: "\u221D",
        propto: "\u221D",
        prsim: "\u227E",
        prurel: "\u22B0",
        pscr: "\u{1D4C5}",
        psi: "\u03C8",
        puncsp: "\u2008",
        qfr: "\u{1D52E}",
        qint: "\u2A0C",
        qopf: "\u{1D562}",
        qprime: "\u2057",
        qscr: "\u{1D4C6}",
        quaternions: "\u210D",
        quatint: "\u2A16",
        quest: "?",
        questeq: "\u225F",
        quot: '"',
        rAarr: "\u21DB",
        rArr: "\u21D2",
        rAtail: "\u291C",
        rBarr: "\u290F",
        rHar: "\u2964",
        race: "\u223D\u0331",
        racute: "\u0155",
        radic: "\u221A",
        raemptyv: "\u29B3",
        rang: "\u27E9",
        rangd: "\u2992",
        range: "\u29A5",
        rangle: "\u27E9",
        raquo: "\xbb",
        rarr: "\u2192",
        rarrap: "\u2975",
        rarrb: "\u21E5",
        rarrbfs: "\u2920",
        rarrc: "\u2933",
        rarrfs: "\u291E",
        rarrhk: "\u21AA",
        rarrlp: "\u21AC",
        rarrpl: "\u2945",
        rarrsim: "\u2974",
        rarrtl: "\u21A3",
        rarrw: "\u219D",
        ratail: "\u291A",
        ratio: "\u2236",
        rationals: "\u211A",
        rbarr: "\u290D",
        rbbrk: "\u2773",
        rbrace: "}",
        rbrack: "]",
        rbrke: "\u298C",
        rbrksld: "\u298E",
        rbrkslu: "\u2990",
        rcaron: "\u0159",
        rcedil: "\u0157",
        rceil: "\u2309",
        rcub: "}",
        rcy: "\u0440",
        rdca: "\u2937",
        rdldhar: "\u2969",
        rdquo: "\u201D",
        rdquor: "\u201D",
        rdsh: "\u21B3",
        real: "\u211C",
        realine: "\u211B",
        realpart: "\u211C",
        reals: "\u211D",
        rect: "\u25AD",
        reg: "\xae",
        rfisht: "\u297D",
        rfloor: "\u230B",
        rfr: "\u{1D52F}",
        rhard: "\u21C1",
        rharu: "\u21C0",
        rharul: "\u296C",
        rho: "\u03C1",
        rhov: "\u03F1",
        rightarrow: "\u2192",
        rightarrowtail: "\u21A3",
        rightharpoondown: "\u21C1",
        rightharpoonup: "\u21C0",
        rightleftarrows: "\u21C4",
        rightleftharpoons: "\u21CC",
        rightrightarrows: "\u21C9",
        rightsquigarrow: "\u219D",
        rightthreetimes: "\u22CC",
        ring: "\u02DA",
        risingdotseq: "\u2253",
        rlarr: "\u21C4",
        rlhar: "\u21CC",
        rlm: "\u200F",
        rmoust: "\u23B1",
        rmoustache: "\u23B1",
        rnmid: "\u2AEE",
        roang: "\u27ED",
        roarr: "\u21FE",
        robrk: "\u27E7",
        ropar: "\u2986",
        ropf: "\u{1D563}",
        roplus: "\u2A2E",
        rotimes: "\u2A35",
        rpar: ")",
        rpargt: "\u2994",
        rppolint: "\u2A12",
        rrarr: "\u21C9",
        rsaquo: "\u203A",
        rscr: "\u{1D4C7}",
        rsh: "\u21B1",
        rsqb: "]",
        rsquo: "\u2019",
        rsquor: "\u2019",
        rthree: "\u22CC",
        rtimes: "\u22CA",
        rtri: "\u25B9",
        rtrie: "\u22B5",
        rtrif: "\u25B8",
        rtriltri: "\u29CE",
        ruluhar: "\u2968",
        rx: "\u211E",
        sacute: "\u015B",
        sbquo: "\u201A",
        sc: "\u227B",
        scE: "\u2AB4",
        scap: "\u2AB8",
        scaron: "\u0161",
        sccue: "\u227D",
        sce: "\u2AB0",
        scedil: "\u015F",
        scirc: "\u015D",
        scnE: "\u2AB6",
        scnap: "\u2ABA",
        scnsim: "\u22E9",
        scpolint: "\u2A13",
        scsim: "\u227F",
        scy: "\u0441",
        sdot: "\u22C5",
        sdotb: "\u22A1",
        sdote: "\u2A66",
        seArr: "\u21D8",
        searhk: "\u2925",
        searr: "\u2198",
        searrow: "\u2198",
        sect: "\xa7",
        semi: ";",
        seswar: "\u2929",
        setminus: "\u2216",
        setmn: "\u2216",
        sext: "\u2736",
        sfr: "\u{1D530}",
        sfrown: "\u2322",
        sharp: "\u266F",
        shchcy: "\u0449",
        shcy: "\u0448",
        shortmid: "\u2223",
        shortparallel: "\u2225",
        shy: "\xad",
        sigma: "\u03C3",
        sigmaf: "\u03C2",
        sigmav: "\u03C2",
        sim: "\u223C",
        simdot: "\u2A6A",
        sime: "\u2243",
        simeq: "\u2243",
        simg: "\u2A9E",
        simgE: "\u2AA0",
        siml: "\u2A9D",
        simlE: "\u2A9F",
        simne: "\u2246",
        simplus: "\u2A24",
        simrarr: "\u2972",
        slarr: "\u2190",
        smallsetminus: "\u2216",
        smashp: "\u2A33",
        smeparsl: "\u29E4",
        smid: "\u2223",
        smile: "\u2323",
        smt: "\u2AAA",
        smte: "\u2AAC",
        smtes: "\u2AAC\uFE00",
        softcy: "\u044C",
        sol: "/",
        solb: "\u29C4",
        solbar: "\u233F",
        sopf: "\u{1D564}",
        spades: "\u2660",
        spadesuit: "\u2660",
        spar: "\u2225",
        sqcap: "\u2293",
        sqcaps: "\u2293\uFE00",
        sqcup: "\u2294",
        sqcups: "\u2294\uFE00",
        sqsub: "\u228F",
        sqsube: "\u2291",
        sqsubset: "\u228F",
        sqsubseteq: "\u2291",
        sqsup: "\u2290",
        sqsupe: "\u2292",
        sqsupset: "\u2290",
        sqsupseteq: "\u2292",
        squ: "\u25A1",
        square: "\u25A1",
        squarf: "\u25AA",
        squf: "\u25AA",
        srarr: "\u2192",
        sscr: "\u{1D4C8}",
        ssetmn: "\u2216",
        ssmile: "\u2323",
        sstarf: "\u22C6",
        star: "\u2606",
        starf: "\u2605",
        straightepsilon: "\u03F5",
        straightphi: "\u03D5",
        strns: "\xaf",
        sub: "\u2282",
        subE: "\u2AC5",
        subdot: "\u2ABD",
        sube: "\u2286",
        subedot: "\u2AC3",
        submult: "\u2AC1",
        subnE: "\u2ACB",
        subne: "\u228A",
        subplus: "\u2ABF",
        subrarr: "\u2979",
        subset: "\u2282",
        subseteq: "\u2286",
        subseteqq: "\u2AC5",
        subsetneq: "\u228A",
        subsetneqq: "\u2ACB",
        subsim: "\u2AC7",
        subsub: "\u2AD5",
        subsup: "\u2AD3",
        succ: "\u227B",
        succapprox: "\u2AB8",
        succcurlyeq: "\u227D",
        succeq: "\u2AB0",
        succnapprox: "\u2ABA",
        succneqq: "\u2AB6",
        succnsim: "\u22E9",
        succsim: "\u227F",
        sum: "\u2211",
        sung: "\u266A",
        sup1: "\xb9",
        sup2: "\xb2",
        sup3: "\xb3",
        sup: "\u2283",
        supE: "\u2AC6",
        supdot: "\u2ABE",
        supdsub: "\u2AD8",
        supe: "\u2287",
        supedot: "\u2AC4",
        suphsol: "\u27C9",
        suphsub: "\u2AD7",
        suplarr: "\u297B",
        supmult: "\u2AC2",
        supnE: "\u2ACC",
        supne: "\u228B",
        supplus: "\u2AC0",
        supset: "\u2283",
        supseteq: "\u2287",
        supseteqq: "\u2AC6",
        supsetneq: "\u228B",
        supsetneqq: "\u2ACC",
        supsim: "\u2AC8",
        supsub: "\u2AD4",
        supsup: "\u2AD6",
        swArr: "\u21D9",
        swarhk: "\u2926",
        swarr: "\u2199",
        swarrow: "\u2199",
        swnwar: "\u292A",
        szlig: "\xdf",
        target: "\u2316",
        tau: "\u03C4",
        tbrk: "\u23B4",
        tcaron: "\u0165",
        tcedil: "\u0163",
        tcy: "\u0442",
        tdot: "\u20DB",
        telrec: "\u2315",
        tfr: "\u{1D531}",
        there4: "\u2234",
        therefore: "\u2234",
        theta: "\u03B8",
        thetasym: "\u03D1",
        thetav: "\u03D1",
        thickapprox: "\u2248",
        thicksim: "\u223C",
        thinsp: "\u2009",
        thkap: "\u2248",
        thksim: "\u223C",
        thorn: "\xfe",
        tilde: "\u02DC",
        times: "\xd7",
        timesb: "\u22A0",
        timesbar: "\u2A31",
        timesd: "\u2A30",
        tint: "\u222D",
        toea: "\u2928",
        top: "\u22A4",
        topbot: "\u2336",
        topcir: "\u2AF1",
        topf: "\u{1D565}",
        topfork: "\u2ADA",
        tosa: "\u2929",
        tprime: "\u2034",
        trade: "\u2122",
        triangle: "\u25B5",
        triangledown: "\u25BF",
        triangleleft: "\u25C3",
        trianglelefteq: "\u22B4",
        triangleq: "\u225C",
        triangleright: "\u25B9",
        trianglerighteq: "\u22B5",
        tridot: "\u25EC",
        trie: "\u225C",
        triminus: "\u2A3A",
        triplus: "\u2A39",
        trisb: "\u29CD",
        tritime: "\u2A3B",
        trpezium: "\u23E2",
        tscr: "\u{1D4C9}",
        tscy: "\u0446",
        tshcy: "\u045B",
        tstrok: "\u0167",
        twixt: "\u226C",
        twoheadleftarrow: "\u219E",
        twoheadrightarrow: "\u21A0",
        uArr: "\u21D1",
        uHar: "\u2963",
        uacute: "\xfa",
        uarr: "\u2191",
        ubrcy: "\u045E",
        ubreve: "\u016D",
        ucirc: "\xfb",
        ucy: "\u0443",
        udarr: "\u21C5",
        udblac: "\u0171",
        udhar: "\u296E",
        ufisht: "\u297E",
        ufr: "\u{1D532}",
        ugrave: "\xf9",
        uharl: "\u21BF",
        uharr: "\u21BE",
        uhblk: "\u2580",
        ulcorn: "\u231C",
        ulcorner: "\u231C",
        ulcrop: "\u230F",
        ultri: "\u25F8",
        umacr: "\u016B",
        uml: "\xa8",
        uogon: "\u0173",
        uopf: "\u{1D566}",
        uparrow: "\u2191",
        updownarrow: "\u2195",
        upharpoonleft: "\u21BF",
        upharpoonright: "\u21BE",
        uplus: "\u228E",
        upsi: "\u03C5",
        upsih: "\u03D2",
        upsilon: "\u03C5",
        upuparrows: "\u21C8",
        urcorn: "\u231D",
        urcorner: "\u231D",
        urcrop: "\u230E",
        uring: "\u016F",
        urtri: "\u25F9",
        uscr: "\u{1D4CA}",
        utdot: "\u22F0",
        utilde: "\u0169",
        utri: "\u25B5",
        utrif: "\u25B4",
        uuarr: "\u21C8",
        uuml: "\xfc",
        uwangle: "\u29A7",
        vArr: "\u21D5",
        vBar: "\u2AE8",
        vBarv: "\u2AE9",
        vDash: "\u22A8",
        vangrt: "\u299C",
        varepsilon: "\u03F5",
        varkappa: "\u03F0",
        varnothing: "\u2205",
        varphi: "\u03D5",
        varpi: "\u03D6",
        varpropto: "\u221D",
        varr: "\u2195",
        varrho: "\u03F1",
        varsigma: "\u03C2",
        varsubsetneq: "\u228A\uFE00",
        varsubsetneqq: "\u2ACB\uFE00",
        varsupsetneq: "\u228B\uFE00",
        varsupsetneqq: "\u2ACC\uFE00",
        vartheta: "\u03D1",
        vartriangleleft: "\u22B2",
        vartriangleright: "\u22B3",
        vcy: "\u0432",
        vdash: "\u22A2",
        vee: "\u2228",
        veebar: "\u22BB",
        veeeq: "\u225A",
        vellip: "\u22EE",
        verbar: "|",
        vert: "|",
        vfr: "\u{1D533}",
        vltri: "\u22B2",
        vnsub: "\u2282\u20D2",
        vnsup: "\u2283\u20D2",
        vopf: "\u{1D567}",
        vprop: "\u221D",
        vrtri: "\u22B3",
        vscr: "\u{1D4CB}",
        vsubnE: "\u2ACB\uFE00",
        vsubne: "\u228A\uFE00",
        vsupnE: "\u2ACC\uFE00",
        vsupne: "\u228B\uFE00",
        vzigzag: "\u299A",
        wcirc: "\u0175",
        wedbar: "\u2A5F",
        wedge: "\u2227",
        wedgeq: "\u2259",
        weierp: "\u2118",
        wfr: "\u{1D534}",
        wopf: "\u{1D568}",
        wp: "\u2118",
        wr: "\u2240",
        wreath: "\u2240",
        wscr: "\u{1D4CC}",
        xcap: "\u22C2",
        xcirc: "\u25EF",
        xcup: "\u22C3",
        xdtri: "\u25BD",
        xfr: "\u{1D535}",
        xhArr: "\u27FA",
        xharr: "\u27F7",
        xi: "\u03BE",
        xlArr: "\u27F8",
        xlarr: "\u27F5",
        xmap: "\u27FC",
        xnis: "\u22FB",
        xodot: "\u2A00",
        xopf: "\u{1D569}",
        xoplus: "\u2A01",
        xotime: "\u2A02",
        xrArr: "\u27F9",
        xrarr: "\u27F6",
        xscr: "\u{1D4CD}",
        xsqcup: "\u2A06",
        xuplus: "\u2A04",
        xutri: "\u25B3",
        xvee: "\u22C1",
        xwedge: "\u22C0",
        yacute: "\xfd",
        yacy: "\u044F",
        ycirc: "\u0177",
        ycy: "\u044B",
        yen: "\xa5",
        yfr: "\u{1D536}",
        yicy: "\u0457",
        yopf: "\u{1D56A}",
        yscr: "\u{1D4CE}",
        yucy: "\u044E",
        yuml: "\xff",
        zacute: "\u017A",
        zcaron: "\u017E",
        zcy: "\u0437",
        zdot: "\u017C",
        zeetrf: "\u2128",
        zeta: "\u03B6",
        zfr: "\u{1D537}",
        zhcy: "\u0436",
        zigrarr: "\u21DD",
        zopf: "\u{1D56B}",
        zscr: "\u{1D4CF}",
        zwj: "\u200D",
        zwnj: "\u200C",
      },
      eY = {}.hasOwnProperty
    function eJ(e) {
      return !!eY.call(eM, e) && eM[e]
    }
    let eq = [
      "",
      "Named character references must be terminated by a semicolon",
      "Numeric character references must be terminated by a semicolon",
      "Named character references cannot be empty",
      "Numeric character references cannot be empty",
      "Named character references must be known",
      "Numeric character references cannot be disallowed",
      "Numeric character references cannot be outside the permissible Unicode range",
    ]
    function eV(e, t) {
      let r,
        n,
        i,
        o = t || {},
        s = "string" == typeof o.additional ? o.additional.charCodeAt(0) : o.additional,
        a = [],
        l = 0,
        u = -1,
        c = ""
      o.position &&
        ("start" in o.position || "indent" in o.position
          ? ((n = o.position.indent), (r = o.position.start))
          : (r = o.position))
      let A = (r ? r.line : 0) || 1,
        d = (r ? r.column : 0) || 1,
        h = g()
      for (l--; ++l <= e.length;)
        if ((10 === i && (d = (n ? n[u] : 0) || 1), 38 === (i = e.charCodeAt(l)))) {
          let t,
            r = e.charCodeAt(l + 1)
          if (
            9 === r ||
            10 === r ||
            12 === r ||
            32 === r ||
            38 === r ||
            60 === r ||
            Number.isNaN(r) ||
            (s && r === s)
          ) {
            ;((c += String.fromCharCode(i)), d++)
            continue
          }
          let n = l + 1,
            u = n,
            A = n
          if (35 === r) {
            A = ++u
            let r = e.charCodeAt(A)
            88 === r || 120 === r ? ((t = "hexadecimal"), (A = ++u)) : (t = "decimal")
          } else t = "named"
          let b = "",
            v = "",
            w = "",
            k = "named" === t ? eH : "decimal" === t ? eK : ej
          for (A--; ++A <= e.length;) {
            let r = e.charCodeAt(A)
            if (!k(r)) break
            ;((w += String.fromCharCode(r)), "named" === t && eG.includes(w) && ((b = w), (v = eJ(w))))
          }
          let x = 59 === e.charCodeAt(A)
          if (x) {
            A++
            let e = "named" === t && eJ(w)
            e && ((b = w), (v = e))
          }
          let C = 1 + A - n,
            I = ""
          if (x || !1 !== o.nonTerminated)
            if (w)
              if ("named" === t) {
                if (x && !v) m(5, 1)
                else if ((b !== w && ((C = 1 + (A = u + b.length) - u), (x = !1)), !x)) {
                  let t = b ? 1 : 3
                  if (o.attribute) {
                    let r = e.charCodeAt(A)
                    61 === r ? (m(t, C), (v = "")) : eH(r) ? (v = "") : m(t, C)
                  } else m(t, C)
                }
                I = v
              } else {
                var p, f
                x || m(2, C)
                let e = Number.parseInt(w, "hexadecimal" === t ? 16 : 10)
                if (((p = e) >= 55296 && p <= 57343) || p > 1114111) (m(7, C), (I = String.fromCharCode(65533)))
                else if (e in eZ) (m(6, C), (I = eZ[e]))
                else {
                  let t = ""
                  ;((((f = e) >= 1 && f <= 8) ||
                    11 === f ||
                    (f >= 13 && f <= 31) ||
                    (f >= 127 && f <= 159) ||
                    (f >= 64976 && f <= 65007) ||
                    (65535 & f) == 65535 ||
                    (65535 & f) == 65534) &&
                    m(6, C),
                    e > 65535 &&
                      ((e -= 65536), (t += String.fromCharCode((e >>> 10) | 55296)), (e = 56320 | (1023 & e))),
                    (I = t + String.fromCharCode(e)))
                }
              }
            else "named" !== t && m(4, C)
          if (I) {
            ;(y(), (h = g()), (l = A - 1), (d += A - n + 1), a.push(I))
            let t = g()
            ;(t.offset++,
              o.reference && o.reference.call(o.referenceContext || void 0, I, { start: h, end: t }, e.slice(n - 1, A)),
              (h = t))
          } else ((w = e.slice(n - 1, A)), (c += w), (d += w.length), (l = A - 1))
        } else (10 === i && (A++, u++, (d = 0)), Number.isNaN(i) ? y() : ((c += String.fromCharCode(i)), d++))
      return a.join("")
      function g() {
        return { line: A, column: d, offset: l + ((r ? r.offset : 0) || 0) }
      }
      function m(e, t) {
        let r
        o.warning &&
          ((r = g()), (r.column += t), (r.offset += t), o.warning.call(o.warningContext || void 0, eq[e], r, e))
      }
      function y() {
        c && (a.push(c), o.text && o.text.call(o.textContext || void 0, c, { start: h, end: g() }), (c = ""))
      }
    }
    function eX() {
      return {
        canContainEols: ["textDirective"],
        enter: {
          directiveContainer: e$,
          directiveContainerAttributes: e8,
          directiveContainerLabel: e3,
          directiveLeaf: e0,
          directiveLeafAttributes: e8,
          directiveText: e1,
          directiveTextAttributes: e8,
        },
        exit: {
          directiveContainer: tr,
          directiveContainerAttributeClassValue: e9,
          directiveContainerAttributeIdValue: e6,
          directiveContainerAttributeName: te,
          directiveContainerAttributeValue: e7,
          directiveContainerAttributes: tt,
          directiveContainerLabel: e5,
          directiveContainerName: e4,
          directiveLeaf: tr,
          directiveLeafAttributeClassValue: e9,
          directiveLeafAttributeIdValue: e6,
          directiveLeafAttributeName: te,
          directiveLeafAttributeValue: e7,
          directiveLeafAttributes: tt,
          directiveLeafName: e4,
          directiveText: tr,
          directiveTextAttributeClassValue: e9,
          directiveTextAttributeIdValue: e6,
          directiveTextAttributeName: te,
          directiveTextAttributeValue: e7,
          directiveTextAttributes: tt,
          directiveTextName: e4,
        },
      }
    }
    function e$(e) {
      e2.call(this, "containerDirective", e)
    }
    function e0(e) {
      e2.call(this, "leafDirective", e)
    }
    function e1(e) {
      e2.call(this, "textDirective", e)
    }
    function e2(e, t) {
      this.enter({ type: e, name: "", attributes: {}, children: [] }, t)
    }
    function e4(e) {
      let t = this.stack[this.stack.length - 1]
      ;("containerDirective" === t.type || "leafDirective" === t.type || t.type, (t.name = this.sliceSerialize(e)))
    }
    function e3(e) {
      this.enter({ type: "paragraph", data: { directiveLabel: !0 }, children: [] }, e)
    }
    function e5(e) {
      this.exit(e)
    }
    function e8() {
      ;((this.data.directiveAttributes = []), this.buffer())
    }
    function e6(e) {
      this.data.directiveAttributes.push(["id", eV(this.sliceSerialize(e), { attribute: !0 })])
    }
    function e9(e) {
      this.data.directiveAttributes.push(["class", eV(this.sliceSerialize(e), { attribute: !0 })])
    }
    function e7(e) {
      let t = this.data.directiveAttributes
      t[t.length - 1][1] = eV(this.sliceSerialize(e), { attribute: !0 })
    }
    function te(e) {
      this.data.directiveAttributes.push([this.sliceSerialize(e), ""])
    }
    function tt() {
      let e = this.data.directiveAttributes,
        t = {},
        r = -1
      for (; ++r < e.length;) {
        let n = e[r]
        "class" === n[0] && t.class ? (t.class += " " + n[1]) : (t[n[0]] = n[1])
      }
      ;((this.data.directiveAttributes = void 0), this.resume())
      let n = this.stack[this.stack.length - 1]
      ;("containerDirective" === n.type || "leafDirective" === n.type || n.type, (n.attributes = t))
    }
    function tr(e) {
      this.exit(e)
    }
    let tn = {}
    function ti(e, t) {
      let r = t || tn
      return to(
        e,
        "boolean" != typeof r.includeImageAlt || r.includeImageAlt,
        "boolean" != typeof r.includeHtml || r.includeHtml,
      )
    }
    function to(e, t, r) {
      var n
      if ((n = e) && "object" == typeof n) {
        if ("value" in e) return "html" !== e.type || r ? e.value : ""
        if (t && "alt" in e && e.alt) return e.alt
        if ("children" in e) return ts(e.children, t, r)
      }
      return Array.isArray(e) ? ts(e, t, r) : ""
    }
    function ts(e, t, r) {
      let n = [],
        i = -1
      for (; ++i < e.length;) n[i] = to(e[i], t, r)
      return n.join("")
    }
    function ta(e, t, r, n) {
      let i,
        o = e.length,
        s = 0
      if (((t = t < 0 ? (-t > o ? 0 : o + t) : t > o ? o : t), (r = r > 0 ? r : 0), n.length < 1e4))
        ((i = Array.from(n)).unshift(t, r), e.splice(...i))
      else
        for (r && e.splice(t, r); s < n.length;)
          ((i = n.slice(s, s + 1e4)).unshift(t, 0), e.splice(...i), (s += 1e4), (t += 1e4))
    }
    function tl(e, t) {
      return e.length > 0 ? (ta(e, e.length, 0, t), e) : t
    }
    class tu {
      constructor(e) {
        ;((this.left = e ? [...e] : []), (this.right = []))
      }
      get(e) {
        if (e < 0 || e >= this.left.length + this.right.length)
          throw RangeError(
            "Cannot access index `" +
              e +
              "` in a splice buffer of size `" +
              (this.left.length + this.right.length) +
              "`",
          )
        return e < this.left.length ? this.left[e] : this.right[this.right.length - e + this.left.length - 1]
      }
      get length() {
        return this.left.length + this.right.length
      }
      shift() {
        return (this.setCursor(0), this.right.pop())
      }
      slice(e, t) {
        let r = null == t ? 1 / 0 : t
        return r < this.left.length
          ? this.left.slice(e, r)
          : e > this.left.length
            ? this.right
                .slice(this.right.length - r + this.left.length, this.right.length - e + this.left.length)
                .reverse()
            : this.left.slice(e).concat(this.right.slice(this.right.length - r + this.left.length).reverse())
      }
      splice(e, t, r) {
        this.setCursor(Math.trunc(e))
        let n = this.right.splice(this.right.length - (t || 0), 1 / 0)
        return (r && tc(this.left, r), n.reverse())
      }
      pop() {
        return (this.setCursor(1 / 0), this.left.pop())
      }
      push(e) {
        ;(this.setCursor(1 / 0), this.left.push(e))
      }
      pushMany(e) {
        ;(this.setCursor(1 / 0), tc(this.left, e))
      }
      unshift(e) {
        ;(this.setCursor(0), this.right.push(e))
      }
      unshiftMany(e) {
        ;(this.setCursor(0), tc(this.right, e.reverse()))
      }
      setCursor(e) {
        if (
          e !== this.left.length &&
          (!(e > this.left.length) || 0 !== this.right.length) &&
          (!(e < 0) || 0 !== this.left.length)
        )
          if (e < this.left.length) {
            let t = this.left.splice(e, 1 / 0)
            tc(this.right, t.reverse())
          } else {
            let t = this.right.splice(this.left.length + this.right.length - e, 1 / 0)
            tc(this.left, t.reverse())
          }
      }
    }
    function tc(e, t) {
      let r = 0
      if (t.length < 1e4) e.push(...t)
      else for (; r < t.length;) (e.push(...t.slice(r, r + 1e4)), (r += 1e4))
    }
    function tA(e) {
      let t,
        r,
        n,
        i,
        o,
        s,
        a,
        l = {},
        u = -1,
        c = new tu(e)
      for (; ++u < c.length;) {
        for (; u in l;) u = l[u]
        if (
          ((t = c.get(u)),
          u &&
            "chunkFlow" === t[1].type &&
            "listItemPrefix" === c.get(u - 1)[1].type &&
            ((n = 0) < (s = t[1]._tokenizer.events).length && "lineEndingBlank" === s[n][1].type && (n += 2),
            n < s.length && "content" === s[n][1].type))
        )
          for (; ++n < s.length && "content" !== s[n][1].type;)
            "chunkText" === s[n][1].type && ((s[n][1]._isInFirstContentOfListItem = !0), n++)
        if ("enter" === t[0])
          t[1].contentType &&
            (Object.assign(
              l,
              (function (e, t) {
                let r,
                  n,
                  i = e.get(t)[1],
                  o = e.get(t)[2],
                  s = t - 1,
                  a = [],
                  l = i._tokenizer
                !l &&
                  ((l = o.parser[i.contentType](i.start)),
                  i._contentTypeTextTrailing && (l._contentTypeTextTrailing = !0))
                let u = l.events,
                  c = [],
                  A = {},
                  d = -1,
                  h = i,
                  p = 0,
                  f = 0,
                  g = [0]
                for (; h;) {
                  for (; e.get(++s)[1] !== h;);
                  ;(a.push(s),
                    !h._tokenizer &&
                      ((r = o.sliceStream(h)),
                      h.next || r.push(null),
                      n && l.defineSkip(h.start),
                      h._isInFirstContentOfListItem && (l._gfmTasklistFirstContentOfListItem = !0),
                      l.write(r),
                      h._isInFirstContentOfListItem && (l._gfmTasklistFirstContentOfListItem = void 0)),
                    (n = h),
                    (h = h.next))
                }
                for (h = i; ++d < u.length;)
                  "exit" === u[d][0] &&
                    "enter" === u[d - 1][0] &&
                    u[d][1].type === u[d - 1][1].type &&
                    u[d][1].start.line !== u[d][1].end.line &&
                    ((f = d + 1), g.push(f), (h._tokenizer = void 0), (h.previous = void 0), (h = h.next))
                for (
                  l.events = [], h ? ((h._tokenizer = void 0), (h.previous = void 0)) : g.pop(), d = g.length;
                  d--;
                ) {
                  let t = u.slice(g[d], g[d + 1]),
                    r = a.pop()
                  ;(c.push([r, r + t.length - 1]), e.splice(r, 2, t))
                }
                for (c.reverse(), d = -1; ++d < c.length;)
                  ((A[p + c[d][0]] = p + c[d][1]), (p += c[d][1] - c[d][0] - 1))
                return A
              })(c, u),
            ),
            (u = l[u]),
            (a = !0))
        else if (t[1]._container) {
          for (n = u, r = void 0; n--;)
            if ("lineEnding" === (i = c.get(n))[1].type || "lineEndingBlank" === i[1].type)
              "enter" === i[0] && (r && (c.get(r)[1].type = "lineEndingBlank"), (i[1].type = "lineEnding"), (r = n))
            else if ("linePrefix" === i[1].type || "listItemIndent" === i[1].type);
            else break
          r && ((t[1].end = { ...c.get(r)[1].start }), (o = c.slice(r, u)).unshift(t), c.splice(r, u - r + 1, o))
        }
      }
      return (ta(e, 0, 1 / 0, c.slice(0)), !a)
    }
    let td = {}.hasOwnProperty
    function th(e) {
      let t = {},
        r = -1
      for (; ++r < e.length;)
        !(function (e, t) {
          let r
          for (r in t) {
            let n,
              i = (td.call(e, r) ? e[r] : void 0) || (e[r] = {}),
              o = t[r]
            if (o)
              for (n in o) {
                td.call(i, n) || (i[n] = [])
                let e = o[n]
                !(function (e, t) {
                  let r = -1,
                    n = []
                  for (; ++r < t.length;) ("after" === t[r].add ? e : n).push(t[r])
                  ta(e, 0, 0, n)
                })(i[n], Array.isArray(e) ? e : e ? [e] : [])
              }
          }
        })(t, e[r])
      return t
    }
    let tp = tE(/[A-Za-z]/),
      tf = tE(/[\dA-Za-z]/),
      tg = tE(/[#-'*+\--9=?A-Z^-~]/)
    function tm(e) {
      return null !== e && (e < 32 || 127 === e)
    }
    let ty = tE(/\d/),
      tb = tE(/[\dA-Fa-f]/),
      tv = tE(/[!-/:-@[-`{-~]/)
    function tw(e) {
      return null !== e && e < -2
    }
    function tk(e) {
      return null !== e && (e < 0 || 32 === e)
    }
    function tx(e) {
      return -2 === e || -1 === e || 32 === e
    }
    let tC = tE(/\p{P}|\p{S}/u),
      tI = tE(/\s/)
    function tE(e) {
      return function (t) {
        return null !== t && t > -1 && e.test(String.fromCharCode(t))
      }
    }
    function tB(e, t, r, n) {
      let i = n ? n - 1 : 1 / 0,
        o = 0
      return function (n) {
        return tx(n)
          ? (e.enter(r),
            (function n(s) {
              return tx(s) && o++ < i ? (e.consume(s), n) : (e.exit(r), t(s))
            })(n))
          : t(n)
      }
    }
    let tS = {
        tokenize: function (e) {
          let t,
            r = e.attempt(
              this.parser.constructs.contentInitial,
              function (t) {
                return null === t
                  ? void e.consume(t)
                  : (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), tB(e, r, "linePrefix"))
              },
              function (r) {
                return (
                  e.enter("paragraph"),
                  (function r(n) {
                    let i = e.enter("chunkText", { contentType: "text", previous: t })
                    return (
                      t && (t.next = i),
                      (t = i),
                      (function t(n) {
                        if (null === n) {
                          ;(e.exit("chunkText"), e.exit("paragraph"), e.consume(n))
                          return
                        }
                        return tw(n) ? (e.consume(n), e.exit("chunkText"), r) : (e.consume(n), t)
                      })(n)
                    )
                  })(r)
                )
              },
            )
          return r
        },
      },
      tD = {
        tokenize: function (e) {
          let t,
            r,
            n,
            i = this,
            o = [],
            s = 0
          return a
          function a(t) {
            if (s < o.length) {
              let r = o[s]
              return ((i.containerState = r[1]), e.attempt(r[0].continuation, l, u)(t))
            }
            return u(t)
          }
          function l(e) {
            if ((s++, i.containerState._closeFlow)) {
              let r
              ;((i.containerState._closeFlow = void 0), t && m())
              let n = i.events.length,
                o = n
              for (; o--;)
                if ("exit" === i.events[o][0] && "chunkFlow" === i.events[o][1].type) {
                  r = i.events[o][1].end
                  break
                }
              g(s)
              let a = n
              for (; a < i.events.length;) ((i.events[a][1].end = { ...r }), a++)
              return (ta(i.events, o + 1, 0, i.events.slice(n)), (i.events.length = a), u(e))
            }
            return a(e)
          }
          function u(r) {
            if (s === o.length) {
              if (!t) return d(r)
              if (t.currentConstruct && t.currentConstruct.concrete) return p(r)
              i.interrupt = !!(t.currentConstruct && !t._gfmTableDynamicInterruptHack)
            }
            return ((i.containerState = {}), e.check(tF, c, A)(r))
          }
          function c(e) {
            return (t && m(), g(s), d(e))
          }
          function A(e) {
            return ((i.parser.lazy[i.now().line] = s !== o.length), (n = i.now().offset), p(e))
          }
          function d(t) {
            return ((i.containerState = {}), e.attempt(tF, h, p)(t))
          }
          function h(e) {
            return (s++, o.push([i.currentConstruct, i.containerState]), d(e))
          }
          function p(n) {
            if (null === n) {
              ;(t && m(), g(0), e.consume(n))
              return
            }
            return (
              (t = t || i.parser.flow(i.now())),
              e.enter("chunkFlow", { _tokenizer: t, contentType: "flow", previous: r }),
              (function t(r) {
                if (null === r) {
                  ;(f(e.exit("chunkFlow"), !0), g(0), e.consume(r))
                  return
                }
                return tw(r)
                  ? (e.consume(r), f(e.exit("chunkFlow")), (s = 0), (i.interrupt = void 0), a)
                  : (e.consume(r), t)
              })(n)
            )
          }
          function f(e, o) {
            let a = i.sliceStream(e)
            if (
              (o && a.push(null),
              (e.previous = r),
              r && (r.next = e),
              (r = e),
              t.defineSkip(e.start),
              t.write(a),
              i.parser.lazy[e.start.line])
            ) {
              let e,
                r,
                o = t.events.length
              for (; o--;)
                if (t.events[o][1].start.offset < n && (!t.events[o][1].end || t.events[o][1].end.offset > n)) return
              let a = i.events.length,
                l = a
              for (; l--;)
                if ("exit" === i.events[l][0] && "chunkFlow" === i.events[l][1].type) {
                  if (e) {
                    r = i.events[l][1].end
                    break
                  }
                  e = !0
                }
              for (g(s), o = a; o < i.events.length;) ((i.events[o][1].end = { ...r }), o++)
              ;(ta(i.events, l + 1, 0, i.events.slice(a)), (i.events.length = o))
            }
          }
          function g(t) {
            let r = o.length
            for (; r-- > t;) {
              let t = o[r]
              ;((i.containerState = t[1]), t[0].exit.call(i, e))
            }
            o.length = t
          }
          function m() {
            ;(t.write([null]), (r = void 0), (t = void 0), (i.containerState._closeFlow = void 0))
          }
        },
      },
      tF = {
        tokenize: function (e, t, r) {
          return tB(
            e,
            e.attempt(this.parser.constructs.document, t, r),
            "linePrefix",
            this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4,
          )
        },
      },
      tT = {
        partial: !0,
        tokenize: function (e, t, r) {
          return function (t) {
            return tx(t) ? tB(e, n, "linePrefix")(t) : n(t)
          }
          function n(e) {
            return null === e || tw(e) ? t(e) : r(e)
          }
        },
      },
      tR = {
        resolve: function (e) {
          return (tA(e), e)
        },
        tokenize: function (e, t) {
          let r
          return function (t) {
            return (e.enter("content"), (r = e.enter("chunkContent", { contentType: "content" })), n(t))
          }
          function n(t) {
            return null === t ? i(t) : tw(t) ? e.check(t_, o, i)(t) : (e.consume(t), n)
          }
          function i(r) {
            return (e.exit("chunkContent"), e.exit("content"), t(r))
          }
          function o(t) {
            return (
              e.consume(t),
              e.exit("chunkContent"),
              (r.next = e.enter("chunkContent", { contentType: "content", previous: r })),
              (r = r.next),
              n
            )
          }
        },
      },
      t_ = {
        partial: !0,
        tokenize: function (e, t, r) {
          let n = this
          return function (t) {
            return (
              e.exit("chunkContent"),
              e.enter("lineEnding"),
              e.consume(t),
              e.exit("lineEnding"),
              tB(e, i, "linePrefix")
            )
          }
          function i(i) {
            if (null === i || tw(i)) return r(i)
            let o = n.events[n.events.length - 1]
            return !n.parser.constructs.disable.null.includes("codeIndented") &&
              o &&
              "linePrefix" === o[1].type &&
              o[2].sliceSerialize(o[1], !0).length >= 4
              ? t(i)
              : e.interrupt(n.parser.constructs.flow, r, t)(i)
          }
        },
      },
      tO = {
        tokenize: function (e) {
          let t = this,
            r = e.attempt(
              tT,
              function (n) {
                return null === n
                  ? void e.consume(n)
                  : (e.enter("lineEndingBlank"),
                    e.consume(n),
                    e.exit("lineEndingBlank"),
                    (t.currentConstruct = void 0),
                    r)
              },
              e.attempt(
                this.parser.constructs.flowInitial,
                n,
                tB(e, e.attempt(this.parser.constructs.flow, n, e.attempt(tR, n)), "linePrefix"),
              ),
            )
          return r
          function n(n) {
            return null === n
              ? void e.consume(n)
              : (e.enter("lineEnding"), e.consume(n), e.exit("lineEnding"), (t.currentConstruct = void 0), r)
          }
        },
      },
      tN = { resolveAll: tW() },
      tQ = tL("string"),
      tz = tL("text")
    function tL(e) {
      return {
        resolveAll: tW("text" === e ? tP : void 0),
        tokenize: function (t) {
          let r = this,
            n = this.parser.constructs[e],
            i = t.attempt(n, o, s)
          return o
          function o(e) {
            return l(e) ? i(e) : s(e)
          }
          function s(e) {
            return null === e ? void t.consume(e) : (t.enter("data"), t.consume(e), a)
          }
          function a(e) {
            return l(e) ? (t.exit("data"), i(e)) : (t.consume(e), a)
          }
          function l(e) {
            if (null === e) return !0
            let t = n[e],
              i = -1
            if (t)
              for (; ++i < t.length;) {
                let e = t[i]
                if (!e.previous || e.previous.call(r, r.previous)) return !0
              }
            return !1
          }
        },
      }
    }
    function tW(e) {
      return function (t, r) {
        let n = 0,
          i = 0
        for (; n < t.length;) {
          let e = t[n++]
          if (((t[i++] = e), "data" === e[1].type)) {
            for (t[i++] = t[n++]; t[n]?.[1].type === "data";) n++
            e[1].end = t[n - 1][1].end
          }
        }
        return ((t.length = i), e ? e(t, r) : t)
      }
    }
    function tP(e, t) {
      let r = 0
      for (; ++r <= e.length;)
        if ((r === e.length || "lineEnding" === e[r][1].type) && "data" === e[r - 1][1].type) {
          let n,
            i = e[r - 1][1],
            o = t.sliceStream(i),
            s = o.length,
            a = -1,
            l = 0
          for (; s--;) {
            let e = o[s]
            if ("string" == typeof e) {
              for (a = e.length; 32 === e.charCodeAt(a - 1);) (l++, a--)
              if (a) break
              a = -1
            } else if (-2 === e) ((n = !0), l++)
            else if (-1 === e);
            else {
              s++
              break
            }
          }
          if ((t._contentTypeTextTrailing && r === e.length && (l = 0), l)) {
            let o = {
              type: r === e.length || n || l < 2 ? "lineSuffix" : "hardBreakTrailing",
              start: {
                _bufferIndex: s ? a : i.start._bufferIndex + a,
                _index: i.start._index + s,
                line: i.end.line,
                column: i.end.column - l,
                offset: i.end.offset - l,
              },
              end: { ...i.end },
            }
            ;((i.end = { ...o.start }),
              i.start.offset === i.end.offset
                ? Object.assign(i, o)
                : (e.splice(r, 0, ["enter", o, t], ["exit", o, t]), (r += 2)))
          }
          r++
        }
      return e
    }
    let tU = {
        name: "thematicBreak",
        tokenize: function (e, t, r) {
          let n,
            i = 0
          return function (o) {
            var s
            return (
              e.enter("thematicBreak"),
              (n = s = o),
              (function o(s) {
                return s === n
                  ? (e.enter("thematicBreakSequence"),
                    (function t(r) {
                      return r === n
                        ? (e.consume(r), i++, t)
                        : (e.exit("thematicBreakSequence"), tx(r) ? tB(e, o, "whitespace")(r) : o(r))
                    })(s))
                  : i >= 3 && (null === s || tw(s))
                    ? (e.exit("thematicBreak"), t(s))
                    : r(s)
              })(s)
            )
          }
        },
      },
      tG = {
        continuation: {
          tokenize: function (e, t, r) {
            let n = this
            return (
              (n.containerState._closeFlow = void 0),
              e.check(
                tT,
                function (r) {
                  return (
                    (n.containerState.furtherBlankLines =
                      n.containerState.furtherBlankLines || n.containerState.initialBlankLine),
                    tB(e, t, "listItemIndent", n.containerState.size + 1)(r)
                  )
                },
                function (r) {
                  return n.containerState.furtherBlankLines || !tx(r)
                    ? ((n.containerState.furtherBlankLines = void 0),
                      (n.containerState.initialBlankLine = void 0),
                      i(r))
                    : ((n.containerState.furtherBlankLines = void 0),
                      (n.containerState.initialBlankLine = void 0),
                      e.attempt(tK, t, i)(r))
                },
              )
            )
            function i(i) {
              return (
                (n.containerState._closeFlow = !0),
                (n.interrupt = void 0),
                tB(
                  e,
                  e.attempt(tG, t, r),
                  "linePrefix",
                  n.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4,
                )(i)
              )
            }
          },
        },
        exit: function (e) {
          e.exit(this.containerState.type)
        },
        name: "list",
        tokenize: function (e, t, r) {
          let n = this,
            i = n.events[n.events.length - 1],
            o = i && "linePrefix" === i[1].type ? i[2].sliceSerialize(i[1], !0).length : 0,
            s = 0
          return function (t) {
            let i = n.containerState.type || (42 === t || 43 === t || 45 === t ? "listUnordered" : "listOrdered")
            if ("listUnordered" === i ? !n.containerState.marker || t === n.containerState.marker : ty(t)) {
              if (
                (n.containerState.type || ((n.containerState.type = i), e.enter(i, { _container: !0 })),
                "listUnordered" === i)
              )
                return (e.enter("listItemPrefix"), 42 === t || 45 === t ? e.check(tU, r, a)(t) : a(t))
              if (!n.interrupt || 49 === t)
                return (
                  e.enter("listItemPrefix"),
                  e.enter("listItemValue"),
                  (function t(i) {
                    return ty(i) && ++s < 10
                      ? (e.consume(i), t)
                      : (!n.interrupt || s < 2) &&
                          (n.containerState.marker ? i === n.containerState.marker : 41 === i || 46 === i)
                        ? (e.exit("listItemValue"), a(i))
                        : r(i)
                  })(t)
                )
            }
            return r(t)
          }
          function a(t) {
            return (
              e.enter("listItemMarker"),
              e.consume(t),
              e.exit("listItemMarker"),
              (n.containerState.marker = n.containerState.marker || t),
              e.check(tT, n.interrupt ? r : l, e.attempt(tZ, c, u))
            )
          }
          function l(e) {
            return ((n.containerState.initialBlankLine = !0), o++, c(e))
          }
          function u(t) {
            return tx(t)
              ? (e.enter("listItemPrefixWhitespace"), e.consume(t), e.exit("listItemPrefixWhitespace"), c)
              : r(t)
          }
          function c(r) {
            return ((n.containerState.size = o + n.sliceSerialize(e.exit("listItemPrefix"), !0).length), t(r))
          }
        },
      },
      tZ = {
        partial: !0,
        tokenize: function (e, t, r) {
          let n = this
          return tB(
            e,
            function (e) {
              let i = n.events[n.events.length - 1]
              return !tx(e) && i && "listItemPrefixWhitespace" === i[1].type ? t(e) : r(e)
            },
            "listItemPrefixWhitespace",
            n.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 5,
          )
        },
      },
      tK = {
        partial: !0,
        tokenize: function (e, t, r) {
          let n = this
          return tB(
            e,
            function (e) {
              let i = n.events[n.events.length - 1]
              return i &&
                "listItemIndent" === i[1].type &&
                i[2].sliceSerialize(i[1], !0).length === n.containerState.size
                ? t(e)
                : r(e)
            },
            "listItemIndent",
            n.containerState.size + 1,
          )
        },
      },
      tj = {
        continuation: {
          tokenize: function (e, t, r) {
            let n = this
            return function (t) {
              return tx(t)
                ? tB(e, i, "linePrefix", n.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t)
                : i(t)
            }
            function i(n) {
              return e.attempt(tj, t, r)(n)
            }
          },
        },
        exit: function (e) {
          e.exit("blockQuote")
        },
        name: "blockQuote",
        tokenize: function (e, t, r) {
          let n = this
          return function (t) {
            if (62 === t) {
              let r = n.containerState
              return (
                r.open || (e.enter("blockQuote", { _container: !0 }), (r.open = !0)),
                e.enter("blockQuotePrefix"),
                e.enter("blockQuoteMarker"),
                e.consume(t),
                e.exit("blockQuoteMarker"),
                i
              )
            }
            return r(t)
          }
          function i(r) {
            return tx(r)
              ? (e.enter("blockQuotePrefixWhitespace"),
                e.consume(r),
                e.exit("blockQuotePrefixWhitespace"),
                e.exit("blockQuotePrefix"),
                t)
              : (e.exit("blockQuotePrefix"), t(r))
          }
        },
      }
    function tH(e, t, r, n, i, o, s, a, l) {
      let u = l || 1 / 0,
        c = 0
      return function (t) {
        return 60 === t
          ? (e.enter(n), e.enter(i), e.enter(o), e.consume(t), e.exit(o), A)
          : null === t || 32 === t || 41 === t || tm(t)
            ? r(t)
            : (e.enter(n), e.enter(s), e.enter(a), e.enter("chunkString", { contentType: "string" }), p(t))
      }
      function A(r) {
        return 62 === r
          ? (e.enter(o), e.consume(r), e.exit(o), e.exit(i), e.exit(n), t)
          : (e.enter(a), e.enter("chunkString", { contentType: "string" }), d(r))
      }
      function d(t) {
        return 62 === t
          ? (e.exit("chunkString"), e.exit(a), A(t))
          : null === t || 60 === t || tw(t)
            ? r(t)
            : (e.consume(t), 92 === t ? h : d)
      }
      function h(t) {
        return 60 === t || 62 === t || 92 === t ? (e.consume(t), d) : d(t)
      }
      function p(i) {
        return !c && (null === i || 41 === i || tk(i))
          ? (e.exit("chunkString"), e.exit(a), e.exit(s), e.exit(n), t(i))
          : c < u && 40 === i
            ? (e.consume(i), c++, p)
            : 41 === i
              ? (e.consume(i), c--, p)
              : null === i || 32 === i || 40 === i || tm(i)
                ? r(i)
                : (e.consume(i), 92 === i ? f : p)
      }
      function f(t) {
        return 40 === t || 41 === t || 92 === t ? (e.consume(t), p) : p(t)
      }
    }
    function tM(e, t, r, n, i, o) {
      let s,
        a = this,
        l = 0
      return function (t) {
        return (e.enter(n), e.enter(i), e.consume(t), e.exit(i), e.enter(o), u)
      }
      function u(A) {
        return l > 999 ||
          null === A ||
          91 === A ||
          (93 === A && !s) ||
          (94 === A && !l && "_hiddenFootnoteSupport" in a.parser.constructs)
          ? r(A)
          : 93 === A
            ? (e.exit(o), e.enter(i), e.consume(A), e.exit(i), e.exit(n), t)
            : tw(A)
              ? (e.enter("lineEnding"), e.consume(A), e.exit("lineEnding"), u)
              : (e.enter("chunkString", { contentType: "string" }), c(A))
      }
      function c(t) {
        return null === t || 91 === t || 93 === t || tw(t) || l++ > 999
          ? (e.exit("chunkString"), u(t))
          : (e.consume(t), s || (s = !tx(t)), 92 === t ? A : c)
      }
      function A(t) {
        return 91 === t || 92 === t || 93 === t ? (e.consume(t), l++, c) : c(t)
      }
    }
    function tY(e, t, r, n, i, o) {
      let s
      return function (t) {
        return 34 === t || 39 === t || 40 === t
          ? (e.enter(n), e.enter(i), e.consume(t), e.exit(i), (s = 40 === t ? 41 : t), a)
          : r(t)
      }
      function a(r) {
        return r === s ? (e.enter(i), e.consume(r), e.exit(i), e.exit(n), t) : (e.enter(o), l(r))
      }
      function l(t) {
        return t === s
          ? (e.exit(o), a(s))
          : null === t
            ? r(t)
            : tw(t)
              ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), tB(e, l, "linePrefix"))
              : (e.enter("chunkString", { contentType: "string" }), u(t))
      }
      function u(t) {
        return t === s || null === t || tw(t) ? (e.exit("chunkString"), l(t)) : (e.consume(t), 92 === t ? c : u)
      }
      function c(t) {
        return t === s || 92 === t ? (e.consume(t), u) : u(t)
      }
    }
    function tJ(e, t) {
      let r
      return function n(i) {
        return tw(i)
          ? (e.enter("lineEnding"), e.consume(i), e.exit("lineEnding"), (r = !0), n)
          : tx(i)
            ? tB(e, n, r ? "linePrefix" : "lineSuffix")(i)
            : t(i)
      }
    }
    function tq(e) {
      return e
        .replace(/[\t\n\r ]+/g, " ")
        .replace(/^ | $/g, "")
        .toLowerCase()
        .toUpperCase()
    }
    let tV = {
        partial: !0,
        tokenize: function (e, t, r) {
          return function (t) {
            return tk(t) ? tJ(e, n)(t) : r(t)
          }
          function n(t) {
            return tY(e, i, r, "definitionTitle", "definitionTitleMarker", "definitionTitleString")(t)
          }
          function i(t) {
            return tx(t) ? tB(e, o, "whitespace")(t) : o(t)
          }
          function o(e) {
            return null === e || tw(e) ? t(e) : r(e)
          }
        },
      },
      tX = {
        name: "codeIndented",
        tokenize: function (e, t, r) {
          let n = this
          return function (t) {
            return (e.enter("codeIndented"), tB(e, i, "linePrefix", 5)(t))
          }
          function i(t) {
            let i = n.events[n.events.length - 1]
            return i && "linePrefix" === i[1].type && i[2].sliceSerialize(i[1], !0).length >= 4
              ? (function t(r) {
                  return null === r
                    ? o(r)
                    : tw(r)
                      ? e.attempt(t$, t, o)(r)
                      : (e.enter("codeFlowValue"),
                        (function r(n) {
                          return null === n || tw(n) ? (e.exit("codeFlowValue"), t(n)) : (e.consume(n), r)
                        })(r))
                })(t)
              : r(t)
          }
          function o(r) {
            return (e.exit("codeIndented"), t(r))
          }
        },
      },
      t$ = {
        partial: !0,
        tokenize: function (e, t, r) {
          let n = this
          return i
          function i(t) {
            return n.parser.lazy[n.now().line]
              ? r(t)
              : tw(t)
                ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), i)
                : tB(e, o, "linePrefix", 5)(t)
          }
          function o(e) {
            let o = n.events[n.events.length - 1]
            return o && "linePrefix" === o[1].type && o[2].sliceSerialize(o[1], !0).length >= 4
              ? t(e)
              : tw(e)
                ? i(e)
                : r(e)
          }
        },
      },
      t0 = {
        name: "setextUnderline",
        resolveTo: function (e, t) {
          let r,
            n,
            i,
            o = e.length
          for (; o--;)
            if ("enter" === e[o][0]) {
              if ("content" === e[o][1].type) {
                r = o
                break
              }
              "paragraph" === e[o][1].type && (n = o)
            } else ("content" === e[o][1].type && e.splice(o, 1), i || "definition" !== e[o][1].type || (i = o))
          let s = { type: "setextHeading", start: { ...e[r][1].start }, end: { ...e[e.length - 1][1].end } }
          return (
            (e[n][1].type = "setextHeadingText"),
            i
              ? (e.splice(n, 0, ["enter", s, t]),
                e.splice(i + 1, 0, ["exit", e[r][1], t]),
                (e[r][1].end = { ...e[i][1].end }))
              : (e[r][1] = s),
            e.push(["exit", s, t]),
            e
          )
        },
        tokenize: function (e, t, r) {
          let n,
            i = this
          return function (t) {
            var s
            let a,
              l = i.events.length
            for (; l--;)
              if (
                "lineEnding" !== i.events[l][1].type &&
                "linePrefix" !== i.events[l][1].type &&
                "content" !== i.events[l][1].type
              ) {
                a = "paragraph" === i.events[l][1].type
                break
              }
            return !i.parser.lazy[i.now().line] && (i.interrupt || a)
              ? (e.enter("setextHeadingLine"),
                (n = t),
                (s = t),
                e.enter("setextHeadingLineSequence"),
                (function t(r) {
                  return r === n
                    ? (e.consume(r), t)
                    : (e.exit("setextHeadingLineSequence"), tx(r) ? tB(e, o, "lineSuffix")(r) : o(r))
                })(s))
              : r(t)
          }
          function o(n) {
            return null === n || tw(n) ? (e.exit("setextHeadingLine"), t(n)) : r(n)
          }
        },
      },
      t1 = [
        "address",
        "article",
        "aside",
        "base",
        "basefont",
        "blockquote",
        "body",
        "caption",
        "center",
        "col",
        "colgroup",
        "dd",
        "details",
        "dialog",
        "dir",
        "div",
        "dl",
        "dt",
        "fieldset",
        "figcaption",
        "figure",
        "footer",
        "form",
        "frame",
        "frameset",
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
        "head",
        "header",
        "hr",
        "html",
        "iframe",
        "legend",
        "li",
        "link",
        "main",
        "menu",
        "menuitem",
        "nav",
        "noframes",
        "ol",
        "optgroup",
        "option",
        "p",
        "param",
        "search",
        "section",
        "summary",
        "table",
        "tbody",
        "td",
        "tfoot",
        "th",
        "thead",
        "title",
        "tr",
        "track",
        "ul",
      ],
      t2 = ["pre", "script", "style", "textarea"],
      t4 = {
        partial: !0,
        tokenize: function (e, t, r) {
          return function (n) {
            return (e.enter("lineEnding"), e.consume(n), e.exit("lineEnding"), e.attempt(tT, t, r))
          }
        },
      },
      t3 = {
        partial: !0,
        tokenize: function (e, t, r) {
          let n = this
          return function (t) {
            return tw(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), i) : r(t)
          }
          function i(e) {
            return n.parser.lazy[n.now().line] ? r(e) : t(e)
          }
        },
      },
      t5 = {
        partial: !0,
        tokenize: function (e, t, r) {
          let n = this
          return function (t) {
            return null === t ? r(t) : (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), i)
          }
          function i(e) {
            return n.parser.lazy[n.now().line] ? r(e) : t(e)
          }
        },
      },
      t8 = {
        concrete: !0,
        name: "codeFenced",
        tokenize: function (e, t, r) {
          let n,
            i = this,
            o = {
              partial: !0,
              tokenize: function (e, t, r) {
                let o = 0
                return function (t) {
                  return (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), s)
                }
                function s(t) {
                  return (
                    e.enter("codeFencedFence"),
                    tx(t)
                      ? tB(
                          e,
                          l,
                          "linePrefix",
                          i.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4,
                        )(t)
                      : l(t)
                  )
                }
                function l(t) {
                  return t === n
                    ? (e.enter("codeFencedFenceSequence"),
                      (function t(i) {
                        return i === n
                          ? (o++, e.consume(i), t)
                          : o >= a
                            ? (e.exit("codeFencedFenceSequence"), tx(i) ? tB(e, u, "whitespace")(i) : u(i))
                            : r(i)
                      })(t))
                    : r(t)
                }
                function u(n) {
                  return null === n || tw(n) ? (e.exit("codeFencedFence"), t(n)) : r(n)
                }
              },
            },
            s = 0,
            a = 0
          return function (t) {
            var o
            let u
            return (
              (o = t),
              (s =
                (u = i.events[i.events.length - 1]) && "linePrefix" === u[1].type
                  ? u[2].sliceSerialize(u[1], !0).length
                  : 0),
              (n = o),
              e.enter("codeFenced"),
              e.enter("codeFencedFence"),
              e.enter("codeFencedFenceSequence"),
              (function t(i) {
                return i === n
                  ? (a++, e.consume(i), t)
                  : a < 3
                    ? r(i)
                    : (e.exit("codeFencedFenceSequence"), tx(i) ? tB(e, l, "whitespace")(i) : l(i))
              })(o)
            )
          }
          function l(o) {
            return null === o || tw(o)
              ? (e.exit("codeFencedFence"), i.interrupt ? t(o) : e.check(t5, c, p)(o))
              : (e.enter("codeFencedFenceInfo"),
                e.enter("chunkString", { contentType: "string" }),
                (function t(i) {
                  return null === i || tw(i)
                    ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), l(i))
                    : tx(i)
                      ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), tB(e, u, "whitespace")(i))
                      : 96 === i && i === n
                        ? r(i)
                        : (e.consume(i), t)
                })(o))
          }
          function u(t) {
            return null === t || tw(t)
              ? l(t)
              : (e.enter("codeFencedFenceMeta"),
                e.enter("chunkString", { contentType: "string" }),
                (function t(i) {
                  return null === i || tw(i)
                    ? (e.exit("chunkString"), e.exit("codeFencedFenceMeta"), l(i))
                    : 96 === i && i === n
                      ? r(i)
                      : (e.consume(i), t)
                })(t))
          }
          function c(t) {
            return e.attempt(o, p, A)(t)
          }
          function A(t) {
            return (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), d)
          }
          function d(t) {
            return s > 0 && tx(t) ? tB(e, h, "linePrefix", s + 1)(t) : h(t)
          }
          function h(t) {
            return null === t || tw(t)
              ? e.check(t5, c, p)(t)
              : (e.enter("codeFlowValue"),
                (function t(r) {
                  return null === r || tw(r) ? (e.exit("codeFlowValue"), h(r)) : (e.consume(r), t)
                })(t))
          }
          function p(r) {
            return (e.exit("codeFenced"), t(r))
          }
        },
      },
      t6 = {
        name: "characterReference",
        tokenize: function (e, t, r) {
          let n,
            i,
            o = this,
            s = 0
          return function (t) {
            return (
              e.enter("characterReference"),
              e.enter("characterReferenceMarker"),
              e.consume(t),
              e.exit("characterReferenceMarker"),
              a
            )
          }
          function a(t) {
            return 35 === t
              ? (e.enter("characterReferenceMarkerNumeric"), e.consume(t), e.exit("characterReferenceMarkerNumeric"), l)
              : (e.enter("characterReferenceValue"), (n = 31), (i = tf), u(t))
          }
          function l(t) {
            return 88 === t || 120 === t
              ? (e.enter("characterReferenceMarkerHexadecimal"),
                e.consume(t),
                e.exit("characterReferenceMarkerHexadecimal"),
                e.enter("characterReferenceValue"),
                (n = 6),
                (i = tb),
                u)
              : (e.enter("characterReferenceValue"), (n = 7), (i = ty), u(t))
          }
          function u(a) {
            if (59 === a && s) {
              let n = e.exit("characterReferenceValue")
              return i !== tf || eJ(o.sliceSerialize(n))
                ? (e.enter("characterReferenceMarker"),
                  e.consume(a),
                  e.exit("characterReferenceMarker"),
                  e.exit("characterReference"),
                  t)
                : r(a)
            }
            return i(a) && s++ < n ? (e.consume(a), u) : r(a)
          }
        },
      },
      t9 = {
        name: "characterEscape",
        tokenize: function (e, t, r) {
          return function (t) {
            return (e.enter("characterEscape"), e.enter("escapeMarker"), e.consume(t), e.exit("escapeMarker"), n)
          }
          function n(n) {
            return tv(n)
              ? (e.enter("characterEscapeValue"),
                e.consume(n),
                e.exit("characterEscapeValue"),
                e.exit("characterEscape"),
                t)
              : r(n)
          }
        },
      },
      t7 = {
        name: "lineEnding",
        tokenize: function (e, t) {
          return function (r) {
            return (e.enter("lineEnding"), e.consume(r), e.exit("lineEnding"), tB(e, t, "linePrefix"))
          }
        },
      }
    function re(e, t, r) {
      let n = [],
        i = -1
      for (; ++i < e.length;) {
        let o = e[i].resolveAll
        o && !n.includes(o) && ((t = o(t, r)), n.push(o))
      }
      return t
    }
    let rt = {
        name: "labelEnd",
        resolveAll: function (e) {
          let t = -1,
            r = []
          for (; ++t < e.length;) {
            let n = e[t][1]
            if ((r.push(e[t]), "labelImage" === n.type || "labelLink" === n.type || "labelEnd" === n.type)) {
              let e = "labelImage" === n.type ? 4 : 2
              ;((n.type = "data"), (t += e))
            }
          }
          return (e.length !== r.length && ta(e, 0, e.length, r), e)
        },
        resolveTo: function (e, t) {
          let r,
            n,
            i,
            o,
            s = e.length,
            a = 0
          for (; s--;)
            if (((r = e[s][1]), n)) {
              if ("link" === r.type || ("labelLink" === r.type && r._inactive)) break
              "enter" === e[s][0] && "labelLink" === r.type && (r._inactive = !0)
            } else if (i) {
              if (
                "enter" === e[s][0] &&
                ("labelImage" === r.type || "labelLink" === r.type) &&
                !r._balanced &&
                ((n = s), "labelLink" !== r.type)
              ) {
                a = 2
                break
              }
            } else "labelEnd" === r.type && (i = s)
          let l = {
              type: "labelLink" === e[n][1].type ? "link" : "image",
              start: { ...e[n][1].start },
              end: { ...e[e.length - 1][1].end },
            },
            u = { type: "label", start: { ...e[n][1].start }, end: { ...e[i][1].end } },
            c = { type: "labelText", start: { ...e[n + a + 2][1].end }, end: { ...e[i - 2][1].start } }
          return (
            (o = tl(
              (o = [
                ["enter", l, t],
                ["enter", u, t],
              ]),
              e.slice(n + 1, n + a + 3),
            )),
            (o = tl(o, [["enter", c, t]])),
            (o = tl(o, re(t.parser.constructs.insideSpan.null, e.slice(n + a + 4, i - 3), t))),
            (o = tl(o, [["exit", c, t], e[i - 2], e[i - 1], ["exit", u, t]])),
            (o = tl(o, e.slice(i + 1))),
            (o = tl(o, [["exit", l, t]])),
            ta(e, n, e.length, o),
            e
          )
        },
        tokenize: function (e, t, r) {
          let n,
            i,
            o = this,
            s = o.events.length
          for (; s--;)
            if (
              ("labelImage" === o.events[s][1].type || "labelLink" === o.events[s][1].type) &&
              !o.events[s][1]._balanced
            ) {
              n = o.events[s][1]
              break
            }
          return function (t) {
            return n
              ? n._inactive
                ? c(t)
                : ((i = o.parser.defined.includes(tq(o.sliceSerialize({ start: n.end, end: o.now() })))),
                  e.enter("labelEnd"),
                  e.enter("labelMarker"),
                  e.consume(t),
                  e.exit("labelMarker"),
                  e.exit("labelEnd"),
                  a)
              : r(t)
          }
          function a(t) {
            return 40 === t
              ? e.attempt(rr, u, i ? u : c)(t)
              : 91 === t
                ? e.attempt(rn, u, i ? l : c)(t)
                : i
                  ? u(t)
                  : c(t)
          }
          function l(t) {
            return e.attempt(ri, u, c)(t)
          }
          function u(e) {
            return t(e)
          }
          function c(e) {
            return ((n._balanced = !0), r(e))
          }
        },
      },
      rr = {
        tokenize: function (e, t, r) {
          return function (t) {
            return (e.enter("resource"), e.enter("resourceMarker"), e.consume(t), e.exit("resourceMarker"), n)
          }
          function n(t) {
            return tk(t) ? tJ(e, i)(t) : i(t)
          }
          function i(t) {
            return 41 === t
              ? u(t)
              : tH(
                  e,
                  o,
                  s,
                  "resourceDestination",
                  "resourceDestinationLiteral",
                  "resourceDestinationLiteralMarker",
                  "resourceDestinationRaw",
                  "resourceDestinationString",
                  32,
                )(t)
          }
          function o(t) {
            return tk(t) ? tJ(e, a)(t) : u(t)
          }
          function s(e) {
            return r(e)
          }
          function a(t) {
            return 34 === t || 39 === t || 40 === t
              ? tY(e, l, r, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(t)
              : u(t)
          }
          function l(t) {
            return tk(t) ? tJ(e, u)(t) : u(t)
          }
          function u(n) {
            return 41 === n
              ? (e.enter("resourceMarker"), e.consume(n), e.exit("resourceMarker"), e.exit("resource"), t)
              : r(n)
          }
        },
      },
      rn = {
        tokenize: function (e, t, r) {
          let n = this
          return function (t) {
            return tM.call(n, e, i, o, "reference", "referenceMarker", "referenceString")(t)
          }
          function i(e) {
            return n.parser.defined.includes(tq(n.sliceSerialize(n.events[n.events.length - 1][1]).slice(1, -1)))
              ? t(e)
              : r(e)
          }
          function o(e) {
            return r(e)
          }
        },
      },
      ri = {
        tokenize: function (e, t, r) {
          return function (t) {
            return (e.enter("reference"), e.enter("referenceMarker"), e.consume(t), e.exit("referenceMarker"), n)
          }
          function n(n) {
            return 93 === n
              ? (e.enter("referenceMarker"), e.consume(n), e.exit("referenceMarker"), e.exit("reference"), t)
              : r(n)
          }
        },
      },
      ro = {
        name: "labelStartImage",
        resolveAll: rt.resolveAll,
        tokenize: function (e, t, r) {
          let n = this
          return function (t) {
            return (e.enter("labelImage"), e.enter("labelImageMarker"), e.consume(t), e.exit("labelImageMarker"), i)
          }
          function i(t) {
            return 91 === t
              ? (e.enter("labelMarker"), e.consume(t), e.exit("labelMarker"), e.exit("labelImage"), o)
              : r(t)
          }
          function o(e) {
            return 94 === e && "_hiddenFootnoteSupport" in n.parser.constructs ? r(e) : t(e)
          }
        },
      }
    function rs(e) {
      return null === e || tk(e) || tI(e) ? 1 : tC(e) ? 2 : void 0
    }
    let ra = {
      name: "attention",
      resolveAll: function (e, t) {
        let r,
          n,
          i,
          o,
          s,
          a,
          l,
          u,
          c = -1
        for (; ++c < e.length;)
          if ("enter" === e[c][0] && "attentionSequence" === e[c][1].type && e[c][1]._close) {
            for (r = c; r--;)
              if (
                "exit" === e[r][0] &&
                "attentionSequence" === e[r][1].type &&
                e[r][1]._open &&
                t.sliceSerialize(e[r][1]).charCodeAt(0) === t.sliceSerialize(e[c][1]).charCodeAt(0)
              ) {
                if (
                  (e[r][1]._close || e[c][1]._open) &&
                  (e[c][1].end.offset - e[c][1].start.offset) % 3 &&
                  !((e[r][1].end.offset - e[r][1].start.offset + e[c][1].end.offset - e[c][1].start.offset) % 3)
                )
                  continue
                a =
                  e[r][1].end.offset - e[r][1].start.offset > 1 && e[c][1].end.offset - e[c][1].start.offset > 1 ? 2 : 1
                let A = { ...e[r][1].end },
                  d = { ...e[c][1].start }
                ;(rl(A, -a),
                  rl(d, a),
                  (o = { type: a > 1 ? "strongSequence" : "emphasisSequence", start: A, end: { ...e[r][1].end } }),
                  (s = { type: a > 1 ? "strongSequence" : "emphasisSequence", start: { ...e[c][1].start }, end: d }),
                  (i = {
                    type: a > 1 ? "strongText" : "emphasisText",
                    start: { ...e[r][1].end },
                    end: { ...e[c][1].start },
                  }),
                  (n = { type: a > 1 ? "strong" : "emphasis", start: { ...o.start }, end: { ...s.end } }),
                  (e[r][1].end = { ...o.start }),
                  (e[c][1].start = { ...s.end }),
                  (l = []),
                  e[r][1].end.offset - e[r][1].start.offset &&
                    (l = tl(l, [
                      ["enter", e[r][1], t],
                      ["exit", e[r][1], t],
                    ])),
                  (l = tl(l, [
                    ["enter", n, t],
                    ["enter", o, t],
                    ["exit", o, t],
                    ["enter", i, t],
                  ])),
                  (l = tl(l, re(t.parser.constructs.insideSpan.null, e.slice(r + 1, c), t))),
                  (l = tl(l, [
                    ["exit", i, t],
                    ["enter", s, t],
                    ["exit", s, t],
                    ["exit", n, t],
                  ])),
                  e[c][1].end.offset - e[c][1].start.offset
                    ? ((u = 2),
                      (l = tl(l, [
                        ["enter", e[c][1], t],
                        ["exit", e[c][1], t],
                      ])))
                    : (u = 0),
                  ta(e, r - 1, c - r + 3, l),
                  (c = r + l.length - u - 2))
                break
              }
          }
        for (c = -1; ++c < e.length;) "attentionSequence" === e[c][1].type && (e[c][1].type = "data")
        return e
      },
      tokenize: function (e, t) {
        let r,
          n = this.parser.constructs.attentionMarkers.null,
          i = this.previous,
          o = rs(i)
        return function (s) {
          return (
            (r = s),
            e.enter("attentionSequence"),
            (function s(a) {
              if (a === r) return (e.consume(a), s)
              let l = e.exit("attentionSequence"),
                u = rs(a),
                c = !u || (2 === u && o) || n.includes(a),
                A = !o || (2 === o && u) || n.includes(i)
              return (
                (l._open = !!(42 === r ? c : c && (o || !A))),
                (l._close = !!(42 === r ? A : A && (u || !c))),
                t(a)
              )
            })(s)
          )
        }
      },
    }
    function rl(e, t) {
      ;((e.column += t), (e.offset += t), (e._bufferIndex += t))
    }
    let ru = {
        name: "labelStartLink",
        resolveAll: rt.resolveAll,
        tokenize: function (e, t, r) {
          let n = this
          return function (t) {
            return (
              e.enter("labelLink"),
              e.enter("labelMarker"),
              e.consume(t),
              e.exit("labelMarker"),
              e.exit("labelLink"),
              i
            )
          }
          function i(e) {
            return 94 === e && "_hiddenFootnoteSupport" in n.parser.constructs ? r(e) : t(e)
          }
        },
      },
      rc = {
        42: tG,
        43: tG,
        45: tG,
        48: tG,
        49: tG,
        50: tG,
        51: tG,
        52: tG,
        53: tG,
        54: tG,
        55: tG,
        56: tG,
        57: tG,
        62: tj,
      },
      rA = {
        91: {
          name: "definition",
          tokenize: function (e, t, r) {
            let n,
              i = this
            return function (t) {
              var n
              return (
                e.enter("definition"),
                (n = t),
                tM.call(i, e, o, r, "definitionLabel", "definitionLabelMarker", "definitionLabelString")(n)
              )
            }
            function o(t) {
              return ((n = tq(i.sliceSerialize(i.events[i.events.length - 1][1]).slice(1, -1))), 58 === t)
                ? (e.enter("definitionMarker"), e.consume(t), e.exit("definitionMarker"), s)
                : r(t)
            }
            function s(t) {
              return tk(t) ? tJ(e, a)(t) : a(t)
            }
            function a(t) {
              return tH(
                e,
                l,
                r,
                "definitionDestination",
                "definitionDestinationLiteral",
                "definitionDestinationLiteralMarker",
                "definitionDestinationRaw",
                "definitionDestinationString",
              )(t)
            }
            function l(t) {
              return e.attempt(tV, u, u)(t)
            }
            function u(t) {
              return tx(t) ? tB(e, c, "whitespace")(t) : c(t)
            }
            function c(o) {
              return null === o || tw(o) ? (e.exit("definition"), i.parser.defined.push(n), t(o)) : r(o)
            }
          },
        },
      },
      rd = { [-2]: tX, [-1]: tX, 32: tX },
      rh = {
        35: {
          name: "headingAtx",
          resolve: function (e, t) {
            let r,
              n,
              i = e.length - 2,
              o = 3
            return (
              "whitespace" === e[3][1].type && (o += 2),
              i - 2 > o && "whitespace" === e[i][1].type && (i -= 2),
              "atxHeadingSequence" === e[i][1].type &&
                (o === i - 1 || (i - 4 > o && "whitespace" === e[i - 2][1].type)) &&
                (i -= o + 1 === i ? 2 : 4),
              i > o &&
                ((r = { type: "atxHeadingText", start: e[o][1].start, end: e[i][1].end }),
                (n = { type: "chunkText", start: e[o][1].start, end: e[i][1].end, contentType: "text" }),
                ta(e, o, i - o + 1, [
                  ["enter", r, t],
                  ["enter", n, t],
                  ["exit", n, t],
                  ["exit", r, t],
                ])),
              e
            )
          },
          tokenize: function (e, t, r) {
            let n = 0
            return function (i) {
              var o
              return (
                e.enter("atxHeading"),
                (o = i),
                e.enter("atxHeadingSequence"),
                (function i(o) {
                  return 35 === o && n++ < 6
                    ? (e.consume(o), i)
                    : null === o || tk(o)
                      ? (e.exit("atxHeadingSequence"),
                        (function r(n) {
                          return 35 === n
                            ? (e.enter("atxHeadingSequence"),
                              (function t(n) {
                                return 35 === n ? (e.consume(n), t) : (e.exit("atxHeadingSequence"), r(n))
                              })(n))
                            : null === n || tw(n)
                              ? (e.exit("atxHeading"), t(n))
                              : tx(n)
                                ? tB(e, r, "whitespace")(n)
                                : (e.enter("atxHeadingText"),
                                  (function t(n) {
                                    return null === n || 35 === n || tk(n)
                                      ? (e.exit("atxHeadingText"), r(n))
                                      : (e.consume(n), t)
                                  })(n))
                        })(o))
                      : r(o)
                })(o)
              )
            }
          },
        },
        42: tU,
        45: [t0, tU],
        60: {
          concrete: !0,
          name: "htmlFlow",
          resolveTo: function (e) {
            let t = e.length
            for (; t-- && ("enter" !== e[t][0] || "htmlFlow" !== e[t][1].type););
            return (
              t > 1 &&
                "linePrefix" === e[t - 2][1].type &&
                ((e[t][1].start = e[t - 2][1].start), (e[t + 1][1].start = e[t - 2][1].start), e.splice(t - 2, 2)),
              e
            )
          },
          tokenize: function (e, t, r) {
            let n,
              i,
              o,
              s,
              a,
              l = this
            return function (t) {
              var r
              return ((r = t), e.enter("htmlFlow"), e.enter("htmlFlowData"), e.consume(r), u)
            }
            function u(s) {
              return 33 === s
                ? (e.consume(s), c)
                : 47 === s
                  ? (e.consume(s), (i = !0), h)
                  : 63 === s
                    ? (e.consume(s), (n = 3), l.interrupt ? t : R)
                    : tp(s)
                      ? (e.consume(s), (o = String.fromCharCode(s)), p)
                      : r(s)
            }
            function c(i) {
              return 45 === i
                ? (e.consume(i), (n = 2), A)
                : 91 === i
                  ? (e.consume(i), (n = 5), (s = 0), d)
                  : tp(i)
                    ? (e.consume(i), (n = 4), l.interrupt ? t : R)
                    : r(i)
            }
            function A(n) {
              return 45 === n ? (e.consume(n), l.interrupt ? t : R) : r(n)
            }
            function d(n) {
              let i = "CDATA["
              return n === i.charCodeAt(s++) ? ((e.consume(n), s === i.length) ? (l.interrupt ? t : C) : d) : r(n)
            }
            function h(t) {
              return tp(t) ? (e.consume(t), (o = String.fromCharCode(t)), p) : r(t)
            }
            function p(s) {
              if (null === s || 47 === s || 62 === s || tk(s)) {
                let a = 47 === s,
                  u = o.toLowerCase()
                return !a && !i && t2.includes(u)
                  ? ((n = 1), l.interrupt ? t(s) : C(s))
                  : t1.includes(o.toLowerCase())
                    ? ((n = 6), a)
                      ? (e.consume(s), f)
                      : l.interrupt
                        ? t(s)
                        : C(s)
                    : ((n = 7),
                      l.interrupt && !l.parser.lazy[l.now().line]
                        ? r(s)
                        : i
                          ? (function t(r) {
                              return tx(r) ? (e.consume(r), t) : k(r)
                            })(s)
                          : g(s))
              }
              return 45 === s || tf(s) ? (e.consume(s), (o += String.fromCharCode(s)), p) : r(s)
            }
            function f(n) {
              return 62 === n ? (e.consume(n), l.interrupt ? t : C) : r(n)
            }
            function g(t) {
              return 47 === t
                ? (e.consume(t), k)
                : 58 === t || 95 === t || tp(t)
                  ? (e.consume(t), m)
                  : tx(t)
                    ? (e.consume(t), g)
                    : k(t)
            }
            function m(t) {
              return 45 === t || 46 === t || 58 === t || 95 === t || tf(t) ? (e.consume(t), m) : y(t)
            }
            function y(t) {
              return 61 === t ? (e.consume(t), b) : tx(t) ? (e.consume(t), y) : g(t)
            }
            function b(t) {
              return null === t || 60 === t || 61 === t || 62 === t || 96 === t
                ? r(t)
                : 34 === t || 39 === t
                  ? (e.consume(t), (a = t), v)
                  : tx(t)
                    ? (e.consume(t), b)
                    : (function t(r) {
                        return null === r ||
                          34 === r ||
                          39 === r ||
                          47 === r ||
                          60 === r ||
                          61 === r ||
                          62 === r ||
                          96 === r ||
                          tk(r)
                          ? y(r)
                          : (e.consume(r), t)
                      })(t)
            }
            function v(t) {
              return t === a ? (e.consume(t), (a = null), w) : null === t || tw(t) ? r(t) : (e.consume(t), v)
            }
            function w(e) {
              return 47 === e || 62 === e || tx(e) ? g(e) : r(e)
            }
            function k(t) {
              return 62 === t ? (e.consume(t), x) : r(t)
            }
            function x(t) {
              return null === t || tw(t) ? C(t) : tx(t) ? (e.consume(t), x) : r(t)
            }
            function C(t) {
              return 45 === t && 2 === n
                ? (e.consume(t), S)
                : 60 === t && 1 === n
                  ? (e.consume(t), D)
                  : 62 === t && 4 === n
                    ? (e.consume(t), _)
                    : 63 === t && 3 === n
                      ? (e.consume(t), R)
                      : 93 === t && 5 === n
                        ? (e.consume(t), T)
                        : tw(t) && (6 === n || 7 === n)
                          ? (e.exit("htmlFlowData"), e.check(t4, O, I)(t))
                          : null === t || tw(t)
                            ? (e.exit("htmlFlowData"), I(t))
                            : (e.consume(t), C)
            }
            function I(t) {
              return e.check(t3, E, O)(t)
            }
            function E(t) {
              return (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), B)
            }
            function B(t) {
              return null === t || tw(t) ? I(t) : (e.enter("htmlFlowData"), C(t))
            }
            function S(t) {
              return 45 === t ? (e.consume(t), R) : C(t)
            }
            function D(t) {
              return 47 === t ? (e.consume(t), (o = ""), F) : C(t)
            }
            function F(t) {
              if (62 === t) {
                let r = o.toLowerCase()
                return t2.includes(r) ? (e.consume(t), _) : C(t)
              }
              return tp(t) && o.length < 8 ? (e.consume(t), (o += String.fromCharCode(t)), F) : C(t)
            }
            function T(t) {
              return 93 === t ? (e.consume(t), R) : C(t)
            }
            function R(t) {
              return 62 === t ? (e.consume(t), _) : 45 === t && 2 === n ? (e.consume(t), R) : C(t)
            }
            function _(t) {
              return null === t || tw(t) ? (e.exit("htmlFlowData"), O(t)) : (e.consume(t), _)
            }
            function O(r) {
              return (e.exit("htmlFlow"), t(r))
            }
          },
        },
        61: t0,
        95: tU,
        96: t8,
        126: t8,
      },
      rp = { 38: t6, 92: t9 },
      rf = {
        [-5]: t7,
        [-4]: t7,
        [-3]: t7,
        33: ro,
        38: t6,
        42: ra,
        60: [
          {
            name: "autolink",
            tokenize: function (e, t, r) {
              let n = 0
              return function (t) {
                return (
                  e.enter("autolink"),
                  e.enter("autolinkMarker"),
                  e.consume(t),
                  e.exit("autolinkMarker"),
                  e.enter("autolinkProtocol"),
                  i
                )
              }
              function i(t) {
                return tp(t) ? (e.consume(t), o) : 64 === t ? r(t) : a(t)
              }
              function o(t) {
                return 43 === t || 45 === t || 46 === t || tf(t)
                  ? ((n = 1),
                    (function t(r) {
                      return 58 === r
                        ? (e.consume(r), (n = 0), s)
                        : (43 === r || 45 === r || 46 === r || tf(r)) && n++ < 32
                          ? (e.consume(r), t)
                          : ((n = 0), a(r))
                    })(t))
                  : a(t)
              }
              function s(n) {
                return 62 === n
                  ? (e.exit("autolinkProtocol"),
                    e.enter("autolinkMarker"),
                    e.consume(n),
                    e.exit("autolinkMarker"),
                    e.exit("autolink"),
                    t)
                  : null === n || 32 === n || 60 === n || tm(n)
                    ? r(n)
                    : (e.consume(n), s)
              }
              function a(t) {
                return 64 === t ? (e.consume(t), l) : tg(t) ? (e.consume(t), a) : r(t)
              }
              function l(i) {
                return tf(i)
                  ? (function i(o) {
                      return 46 === o
                        ? (e.consume(o), (n = 0), l)
                        : 62 === o
                          ? ((e.exit("autolinkProtocol").type = "autolinkEmail"),
                            e.enter("autolinkMarker"),
                            e.consume(o),
                            e.exit("autolinkMarker"),
                            e.exit("autolink"),
                            t)
                          : (function t(o) {
                              if ((45 === o || tf(o)) && n++ < 63) {
                                let r = 45 === o ? t : i
                                return (e.consume(o), r)
                              }
                              return r(o)
                            })(o)
                    })(i)
                  : r(i)
              }
            },
          },
          {
            name: "htmlText",
            tokenize: function (e, t, r) {
              let n,
                i,
                o,
                s = this
              return function (t) {
                return (e.enter("htmlText"), e.enter("htmlTextData"), e.consume(t), a)
              }
              function a(t) {
                return 33 === t
                  ? (e.consume(t), l)
                  : 47 === t
                    ? (e.consume(t), v)
                    : 63 === t
                      ? (e.consume(t), y)
                      : tp(t)
                        ? (e.consume(t), k)
                        : r(t)
              }
              function l(t) {
                return 45 === t
                  ? (e.consume(t), u)
                  : 91 === t
                    ? (e.consume(t), (i = 0), h)
                    : tp(t)
                      ? (e.consume(t), m)
                      : r(t)
              }
              function u(t) {
                return 45 === t ? (e.consume(t), d) : r(t)
              }
              function c(t) {
                return null === t ? r(t) : 45 === t ? (e.consume(t), A) : tw(t) ? ((o = c), F(t)) : (e.consume(t), c)
              }
              function A(t) {
                return 45 === t ? (e.consume(t), d) : c(t)
              }
              function d(e) {
                return 62 === e ? D(e) : 45 === e ? A(e) : c(e)
              }
              function h(t) {
                let n = "CDATA["
                return t === n.charCodeAt(i++) ? (e.consume(t), i === n.length ? p : h) : r(t)
              }
              function p(t) {
                return null === t ? r(t) : 93 === t ? (e.consume(t), f) : tw(t) ? ((o = p), F(t)) : (e.consume(t), p)
              }
              function f(t) {
                return 93 === t ? (e.consume(t), g) : p(t)
              }
              function g(t) {
                return 62 === t ? D(t) : 93 === t ? (e.consume(t), g) : p(t)
              }
              function m(t) {
                return null === t || 62 === t ? D(t) : tw(t) ? ((o = m), F(t)) : (e.consume(t), m)
              }
              function y(t) {
                return null === t ? r(t) : 63 === t ? (e.consume(t), b) : tw(t) ? ((o = y), F(t)) : (e.consume(t), y)
              }
              function b(e) {
                return 62 === e ? D(e) : y(e)
              }
              function v(t) {
                return tp(t) ? (e.consume(t), w) : r(t)
              }
              function w(t) {
                return 45 === t || tf(t)
                  ? (e.consume(t), w)
                  : (function t(r) {
                      return tw(r) ? ((o = t), F(r)) : tx(r) ? (e.consume(r), t) : D(r)
                    })(t)
              }
              function k(t) {
                return 45 === t || tf(t) ? (e.consume(t), k) : 47 === t || 62 === t || tk(t) ? x(t) : r(t)
              }
              function x(t) {
                return 47 === t
                  ? (e.consume(t), D)
                  : 58 === t || 95 === t || tp(t)
                    ? (e.consume(t), C)
                    : tw(t)
                      ? ((o = x), F(t))
                      : tx(t)
                        ? (e.consume(t), x)
                        : D(t)
              }
              function C(t) {
                return 45 === t || 46 === t || 58 === t || 95 === t || tf(t)
                  ? (e.consume(t), C)
                  : (function t(r) {
                      return 61 === r ? (e.consume(r), I) : tw(r) ? ((o = t), F(r)) : tx(r) ? (e.consume(r), t) : x(r)
                    })(t)
              }
              function I(t) {
                return null === t || 60 === t || 61 === t || 62 === t || 96 === t
                  ? r(t)
                  : 34 === t || 39 === t
                    ? (e.consume(t), (n = t), E)
                    : tw(t)
                      ? ((o = I), F(t))
                      : tx(t)
                        ? (e.consume(t), I)
                        : (e.consume(t), B)
              }
              function E(t) {
                return t === n
                  ? (e.consume(t), (n = void 0), S)
                  : null === t
                    ? r(t)
                    : tw(t)
                      ? ((o = E), F(t))
                      : (e.consume(t), E)
              }
              function B(t) {
                return null === t || 34 === t || 39 === t || 60 === t || 61 === t || 96 === t
                  ? r(t)
                  : 47 === t || 62 === t || tk(t)
                    ? x(t)
                    : (e.consume(t), B)
              }
              function S(e) {
                return 47 === e || 62 === e || tk(e) ? x(e) : r(e)
              }
              function D(n) {
                return 62 === n ? (e.consume(n), e.exit("htmlTextData"), e.exit("htmlText"), t) : r(n)
              }
              function F(t) {
                return (e.exit("htmlTextData"), e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), T)
              }
              function T(t) {
                return tx(t)
                  ? tB(e, R, "linePrefix", s.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t)
                  : R(t)
              }
              function R(t) {
                return (e.enter("htmlTextData"), o(t))
              }
            },
          },
        ],
        91: ru,
        92: [
          {
            name: "hardBreakEscape",
            tokenize: function (e, t, r) {
              return function (t) {
                return (e.enter("hardBreakEscape"), e.consume(t), n)
              }
              function n(n) {
                return tw(n) ? (e.exit("hardBreakEscape"), t(n)) : r(n)
              }
            },
          },
          t9,
        ],
        93: rt,
        95: ra,
        96: {
          name: "codeText",
          previous: function (e) {
            return 96 !== e || "characterEscape" === this.events[this.events.length - 1][1].type
          },
          resolve: function (e) {
            let t,
              r,
              n = e.length - 4,
              i = 3
            if (
              ("lineEnding" === e[3][1].type || "space" === e[i][1].type) &&
              ("lineEnding" === e[n][1].type || "space" === e[n][1].type)
            ) {
              for (t = i; ++t < n;)
                if ("codeTextData" === e[t][1].type) {
                  ;((e[i][1].type = "codeTextPadding"), (e[n][1].type = "codeTextPadding"), (i += 2), (n -= 2))
                  break
                }
            }
            for (t = i - 1, n++; ++t <= n;)
              void 0 === r
                ? t !== n && "lineEnding" !== e[t][1].type && (r = t)
                : (t === n || "lineEnding" === e[t][1].type) &&
                  ((e[r][1].type = "codeTextData"),
                  t !== r + 2 &&
                    ((e[r][1].end = e[t - 1][1].end), e.splice(r + 2, t - r - 2), (n -= t - r - 2), (t = r + 2)),
                  (r = void 0))
            return e
          },
          tokenize: function (e, t, r) {
            let n,
              i,
              o = 0
            return function (t) {
              return (
                e.enter("codeText"),
                e.enter("codeTextSequence"),
                (function t(r) {
                  return 96 === r ? (e.consume(r), o++, t) : (e.exit("codeTextSequence"), s(r))
                })(t)
              )
            }
            function s(l) {
              return null === l
                ? r(l)
                : 32 === l
                  ? (e.enter("space"), e.consume(l), e.exit("space"), s)
                  : 96 === l
                    ? ((i = e.enter("codeTextSequence")),
                      (n = 0),
                      (function r(s) {
                        return 96 === s
                          ? (e.consume(s), n++, r)
                          : n === o
                            ? (e.exit("codeTextSequence"), e.exit("codeText"), t(s))
                            : ((i.type = "codeTextData"), a(s))
                      })(l))
                    : tw(l)
                      ? (e.enter("lineEnding"), e.consume(l), e.exit("lineEnding"), s)
                      : (e.enter("codeTextData"), a(l))
            }
            function a(t) {
              return null === t || 32 === t || 96 === t || tw(t) ? (e.exit("codeTextData"), s(t)) : (e.consume(t), a)
            }
          },
        },
      },
      rg = { null: [ra, tN] },
      rm = { null: [42, 95] },
      ry = { null: [] },
      rb = /[\0\t\n\r]/g
    function rv(e, t) {
      let r = Number.parseInt(e, t)
      return r < 9 ||
        11 === r ||
        (r > 13 && r < 32) ||
        (r > 126 && r < 160) ||
        (r > 55295 && r < 57344) ||
        (r > 64975 && r < 65008) ||
        (65535 & r) == 65535 ||
        (65535 & r) == 65534 ||
        r > 1114111
        ? "\uFFFD"
        : String.fromCodePoint(r)
    }
    let rw = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi
    function rk(e, t, r) {
      if (t) return t
      if (35 === r.charCodeAt(0)) {
        let e = r.charCodeAt(1),
          t = 120 === e || 88 === e
        return rv(r.slice(t ? 2 : 1), t ? 16 : 10)
      }
      return eJ(r) || e
    }
    function rx(e) {
      return e && "object" == typeof e
        ? "position" in e || "type" in e
          ? rI(e.position)
          : "start" in e || "end" in e
            ? rI(e)
            : "line" in e || "column" in e
              ? rC(e)
              : ""
        : ""
    }
    function rC(e) {
      return rE(e && e.line) + ":" + rE(e && e.column)
    }
    function rI(e) {
      return rC(e && e.start) + "-" + rC(e && e.end)
    }
    function rE(e) {
      return e && "number" == typeof e ? e : 1
    }
    let rB = {}.hasOwnProperty
    function rS(e) {
      return { line: e.line, column: e.column, offset: e.offset }
    }
    function rD(e, t) {
      if (e)
        throw Error(
          "Cannot close `" +
            e.type +
            "` (" +
            rx({ start: e.start, end: e.end }) +
            "): a different token (`" +
            t.type +
            "`, " +
            rx({ start: t.start, end: t.end }) +
            ") is open",
        )
      throw Error(
        "Cannot close document, a token (`" + t.type + "`, " + rx({ start: t.start, end: t.end }) + ") is still open",
      )
    }
    function rF(e, t) {
      let r = String(e)
      if ("string" != typeof t) throw TypeError("Expected character")
      let n = 0,
        i = r.indexOf(t)
      for (; -1 !== i;) (n++, (i = r.indexOf(t, i + t.length)))
      return n
    }
    let rT = function (e) {
      var t, r
      if (null == e) return r_
      if ("function" == typeof e) return rR(e)
      if ("object" == typeof e) {
        return Array.isArray(e)
          ? (function (e) {
              let t = [],
                r = -1
              for (; ++r < e.length;) t[r] = rT(e[r])
              return rR(function (...e) {
                let r = -1
                for (; ++r < t.length;) if (t[r].apply(this, e)) return !0
                return !1
              })
            })(e)
          : ((t = e),
            rR(function (e) {
              let r
              for (r in t) if (e[r] !== t[r]) return !1
              return !0
            }))
      }
      if ("string" == typeof e) {
        return (
          (r = e),
          rR(function (e) {
            return e && e.type === r
          })
        )
      }
      throw Error("Expected function, string, or object as test")
    }
    function rR(e) {
      return function (t, r, n) {
        return !!(
          (function (e) {
            return null !== e && "object" == typeof e && "type" in e
          })(t) && e.call(this, t, "number" == typeof r ? r : void 0, n || void 0)
        )
      }
    }
    function r_() {
      return !0
    }
    let rO = []
    function rN(e) {
      this.enter({ type: "link", title: null, url: "", children: [] }, e)
    }
    function rQ(e) {
      this.config.enter.autolinkProtocol.call(this, e)
    }
    function rz(e) {
      this.config.exit.autolinkProtocol.call(this, e)
    }
    function rL(e) {
      this.config.exit.data.call(this, e)
      let t = this.stack[this.stack.length - 1]
      ;(t.type, (t.url = "http://" + this.sliceSerialize(e)))
    }
    function rW(e) {
      this.config.exit.autolinkEmail.call(this, e)
    }
    function rP(e) {
      this.exit(e)
    }
    function rU(e) {
      !(function (e, t, r) {
        let n = rT((r || {}).ignore || []),
          i = (function (e) {
            let t = []
            if (!Array.isArray(e)) throw TypeError("Expected find and replace tuple or list of tuples")
            let r = !e[0] || Array.isArray(e[0]) ? e : [e],
              n = -1
            for (; ++n < r.length;) {
              var i
              let e = r[n]
              t.push([
                "string" == typeof (i = e[0])
                  ? RegExp(
                      (function (e) {
                        if ("string" != typeof e) throw TypeError("Expected a string")
                        return e.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d")
                      })(i),
                      "g",
                    )
                  : i,
                (function (e) {
                  return "function" == typeof e
                    ? e
                    : function () {
                        return e
                      }
                })(e[1]),
              ])
            }
            return t
          })(t),
          o = -1
        for (; ++o < i.length;)
          !(function (e, t, r, n) {
            let i
            "function" == typeof t && "function" != typeof r ? ((n = r), (r = t)) : (i = t)
            let o = rT(i),
              s = n ? -1 : 1
            ;(function e(i, a, l) {
              let u = i && "object" == typeof i ? i : {}
              if ("string" == typeof u.type) {
                let e = "string" == typeof u.tagName ? u.tagName : "string" == typeof u.name ? u.name : void 0
                Object.defineProperty(c, "name", {
                  value: "node (\x1b[33m" + i.type + (e ? "<" + e + ">" : "") + "\x1b[39m)",
                })
              }
              return c
              function c() {
                var u
                let c,
                  A,
                  d,
                  h = rO
                if (
                  (!t || o(i, a, l[l.length - 1] || void 0)) &&
                  !1 ===
                    (h = Array.isArray((u = r(i, l))) ? u : "number" == typeof u ? [!0, u] : null == u ? rO : [u])[0]
                )
                  return h
                if ("children" in i && i.children && i.children && "skip" !== h[0])
                  for (A = (n ? i.children.length : -1) + s, d = l.concat(i); A > -1 && A < i.children.length;) {
                    if (!1 === (c = e(i.children[A], A, d)())[0]) return c
                    A = "number" == typeof c[1] ? c[1] : A + s
                  }
                return h
              }
            })(e, void 0, [])()
          })(e, "text", s)
        function s(e, t) {
          let r,
            s = -1
          for (; ++s < t.length;) {
            let e = t[s],
              i = r ? r.children : void 0
            if (n(e, i ? i.indexOf(e) : void 0, r)) return
            r = e
          }
          if (r)
            return (function (e, t) {
              let r = t[t.length - 1],
                n = i[o][0],
                s = i[o][1],
                a = 0,
                l = r.children.indexOf(e),
                u = !1,
                c = []
              n.lastIndex = 0
              let A = n.exec(e.value)
              for (; A;) {
                let r = A.index,
                  i = { index: A.index, input: A.input, stack: [...t, e] },
                  o = s(...A, i)
                if (
                  ("string" == typeof o && (o = o.length > 0 ? { type: "text", value: o } : void 0),
                  !1 === o
                    ? (n.lastIndex = r + 1)
                    : (a !== r && c.push({ type: "text", value: e.value.slice(a, r) }),
                      Array.isArray(o) ? c.push(...o) : o && c.push(o),
                      (a = r + A[0].length),
                      (u = !0)),
                  !n.global)
                )
                  break
                A = n.exec(e.value)
              }
              return (
                u
                  ? (a < e.value.length && c.push({ type: "text", value: e.value.slice(a) }),
                    r.children.splice(l, 1, ...c))
                  : (c = [e]),
                l + c.length
              )
            })(e, t)
        }
      })(
        e,
        [
          [/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi, rG],
          [/(^|(?=[\u0000-\uFFFF])[\s\p{P}\p{S}])([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu, rZ],
        ],
        { ignore: ["link", "linkReference"] },
      )
    }
    function rG(e, t, r, n, i) {
      let o,
        s = ""
      if (!rK(i)) return !1
      if (
        (/^w/i.test(t) && ((r = t + r), (t = ""), (s = "http://")),
        (o = r.split(".")).length < 2 ||
          (o[o.length - 1] && (/_/.test(o[o.length - 1]) || !/[a-zA-Z\d]/.test(o[o.length - 1]))) ||
          (o[o.length - 2] && (/_/.test(o[o.length - 2]) || !/[a-zA-Z\d]/.test(o[o.length - 2]))))
      )
        return !1
      let a = (function (e) {
        let t = /[!"&'),.:;<>?\]}]+$/.exec(e)
        if (!t) return [e, void 0]
        e = e.slice(0, t.index)
        let r = t[0],
          n = r.indexOf(")"),
          i = rF(e, "("),
          o = rF(e, ")")
        for (; -1 !== n && i > o;) ((e += r.slice(0, n + 1)), (n = (r = r.slice(n + 1)).indexOf(")")), o++)
        return [e, r]
      })(r + n)
      if (!a[0]) return !1
      let l = { type: "link", title: null, url: s + t + a[0], children: [{ type: "text", value: t + a[0] }] }
      return a[1] ? [l, { type: "text", value: a[1] }] : l
    }
    function rZ(e, t, r, n, i) {
      if (((i.index += t.length), !rK(i, !0) || /[-\d_]$/.test(n))) return !1
      let o = {
        type: "link",
        title: null,
        url: "mailto:" + r + "@" + n,
        children: [{ type: "text", value: r + "@" + n }],
      }
      return t ? [{ type: "text", value: t }, o] : o
    }
    function rK(e, t) {
      let r = e.input.charCodeAt(e.index - 1)
      return (0 === e.index || tI(r) || tC(r)) && (!t || 47 !== r)
    }
    function rj() {
      this.buffer()
    }
    function rH(e) {
      this.enter({ type: "footnoteReference", identifier: "", label: "" }, e)
    }
    function rM() {
      this.buffer()
    }
    function rY(e) {
      this.enter({ type: "footnoteDefinition", identifier: "", label: "", children: [] }, e)
    }
    function rJ(e) {
      let t = this.resume(),
        r = this.stack[this.stack.length - 1]
      ;(r.type, (r.identifier = tq(this.sliceSerialize(e)).toLowerCase()), (r.label = t))
    }
    function rq(e) {
      this.exit(e)
    }
    function rV(e) {
      let t = this.resume(),
        r = this.stack[this.stack.length - 1]
      ;(r.type, (r.identifier = tq(this.sliceSerialize(e)).toLowerCase()), (r.label = t))
    }
    function rX(e) {
      this.exit(e)
    }
    function r$(e) {
      this.enter({ type: "delete", children: [] }, e)
    }
    function r0(e) {
      this.exit(e)
    }
    function r1(e) {
      let t = e._align
      ;(this.enter(
        {
          type: "table",
          align: t.map(function (e) {
            return "none" === e ? null : e
          }),
          children: [],
        },
        e,
      ),
        (this.data.inTable = !0))
    }
    function r2(e) {
      ;(this.exit(e), (this.data.inTable = void 0))
    }
    function r4(e) {
      this.enter({ type: "tableRow", children: [] }, e)
    }
    function r3(e) {
      this.exit(e)
    }
    function r5(e) {
      this.enter({ type: "tableCell", children: [] }, e)
    }
    function r8(e) {
      let t = this.resume()
      this.data.inTable && (t = t.replace(/\\([\\|])/g, r6))
      let r = this.stack[this.stack.length - 1]
      ;(r.type, (r.value = t), this.exit(e))
    }
    function r6(e, t) {
      return "|" === t ? t : e
    }
    function r9(e) {
      let t = this.stack[this.stack.length - 2]
      ;(t.type, (t.checked = "taskListCheckValueChecked" === e.type))
    }
    function r7(e) {
      let t = this.stack[this.stack.length - 2]
      if (t && "listItem" === t.type && "boolean" == typeof t.checked) {
        let e = this.stack[this.stack.length - 1]
        e.type
        let r = e.children[0]
        if (r && "text" === r.type) {
          let n,
            i = t.children,
            o = -1
          for (; ++o < i.length;) {
            let e = i[o]
            if ("paragraph" === e.type) {
              n = e
              break
            }
          }
          n === e &&
            ((r.value = r.value.slice(1)),
            0 === r.value.length
              ? e.children.shift()
              : e.position &&
                r.position &&
                "number" == typeof r.position.start.offset &&
                (r.position.start.column++,
                r.position.start.offset++,
                (e.position.start = Object.assign({}, r.position.start))))
        }
      }
      this.exit(e)
    }
    function ne() {
      return [
        {
          transforms: [rU],
          enter: { literalAutolink: rN, literalAutolinkEmail: rQ, literalAutolinkHttp: rQ, literalAutolinkWww: rQ },
          exit: { literalAutolink: rP, literalAutolinkEmail: rW, literalAutolinkHttp: rz, literalAutolinkWww: rL },
        },
        {
          enter: {
            gfmFootnoteCallString: rj,
            gfmFootnoteCall: rH,
            gfmFootnoteDefinitionLabelString: rM,
            gfmFootnoteDefinition: rY,
          },
          exit: {
            gfmFootnoteCallString: rJ,
            gfmFootnoteCall: rq,
            gfmFootnoteDefinitionLabelString: rV,
            gfmFootnoteDefinition: rX,
          },
        },
        { canContainEols: ["delete"], enter: { strikethrough: r$ }, exit: { strikethrough: r0 } },
        {
          enter: { table: r1, tableData: r5, tableHeader: r5, tableRow: r4 },
          exit: { codeText: r8, table: r2, tableData: r3, tableHeader: r3, tableRow: r3 },
        },
        { exit: { taskListCheckValueChecked: r9, taskListCheckValueUnchecked: r9, paragraph: r7 } },
      ]
    }
    function nt(e, t, r, n, i, o, s, a, l, u, c, A, d, h, p) {
      let f, g
      return function (t) {
        return (e.enter(n), e.enter(i), e.consume(t), e.exit(i), m)
      }
      function m(t) {
        return 35 === t
          ? ((f = s), y(t))
          : 46 === t
            ? ((f = a), y(t))
            : 58 === t || 95 === t || tp(t)
              ? (e.enter(o), e.enter(l), e.consume(t), w)
              : p && tx(t)
                ? tB(e, m, "whitespace")(t)
                : !p && tk(t)
                  ? tJ(e, m)(t)
                  : D(t)
      }
      function y(t) {
        let r = f + "Marker"
        return (e.enter(o), e.enter(f), e.enter(r), e.consume(t), e.exit(r), b)
      }
      function b(t) {
        if (
          null === t ||
          34 === t ||
          35 === t ||
          39 === t ||
          46 === t ||
          60 === t ||
          61 === t ||
          62 === t ||
          96 === t ||
          125 === t ||
          tk(t)
        )
          return r(t)
        let n = f + "Value"
        return (e.enter(n), e.consume(t), v)
      }
      function v(t) {
        if (null === t || 34 === t || 39 === t || 60 === t || 61 === t || 62 === t || 96 === t) return r(t)
        if (35 === t || 46 === t || 125 === t || tk(t)) {
          let r = f + "Value"
          return (e.exit(r), e.exit(f), e.exit(o), m(t))
        }
        return (e.consume(t), v)
      }
      function w(t) {
        return 45 === t || 46 === t || 58 === t || 95 === t || tf(t)
          ? (e.consume(t), w)
          : (e.exit(l), p && tx(t))
            ? tB(e, k, "whitespace")(t)
            : !p && tk(t)
              ? tJ(e, k)(t)
              : k(t)
      }
      function k(t) {
        return 61 === t ? (e.enter(u), e.consume(t), e.exit(u), x) : (e.exit(o), m(t))
      }
      function x(t) {
        return null === t || 60 === t || 61 === t || 62 === t || 96 === t || 125 === t || (p && tw(t))
          ? r(t)
          : 34 === t || 39 === t
            ? (e.enter(c), e.enter(d), e.consume(t), e.exit(d), (g = t), I)
            : p && tx(t)
              ? tB(e, x, "whitespace")(t)
              : !p && tk(t)
                ? tJ(e, x)(t)
                : (e.enter(A), e.enter(h), e.consume(t), (g = void 0), C)
      }
      function C(t) {
        return null === t || 34 === t || 39 === t || 60 === t || 61 === t || 62 === t || 96 === t
          ? r(t)
          : 125 === t || tk(t)
            ? (e.exit(h), e.exit(A), e.exit(o), m(t))
            : (e.consume(t), C)
      }
      function I(t) {
        return t === g ? (e.enter(d), e.consume(t), e.exit(d), e.exit(c), e.exit(o), S) : (e.enter(A), E(t))
      }
      function E(t) {
        return t === g
          ? (e.exit(A), I(t))
          : null === t
            ? r(t)
            : tw(t)
              ? p
                ? r(t)
                : tJ(e, E)(t)
              : (e.enter(h), e.consume(t), B)
      }
      function B(t) {
        return t === g || null === t || tw(t) ? (e.exit(h), E(t)) : (e.consume(t), B)
      }
      function S(e) {
        return 125 === e || tk(e) ? m(e) : D(e)
      }
      function D(o) {
        return 125 === o ? (e.enter(i), e.consume(o), e.exit(i), e.exit(n), t) : r(o)
      }
    }
    function nr(e, t, r, n, i, o, s) {
      let a,
        l = 0,
        u = 0
      return function (t) {
        return (e.enter(n), e.enter(i), e.consume(t), e.exit(i), c)
      }
      function c(r) {
        return 93 === r ? (e.enter(i), e.consume(r), e.exit(i), e.exit(n), t) : (e.enter(o), A(r))
      }
      function A(t) {
        if (93 === t && !u) return p(t)
        let r = e.enter("chunkText", { contentType: "text", previous: a })
        return (a && (a.next = r), (a = r), d(t))
      }
      function d(t) {
        return null === t || l > 999 || (91 === t && ++u > 32)
          ? r(t)
          : 93 !== t || u--
            ? tw(t)
              ? s
                ? r(t)
                : (e.consume(t), e.exit("chunkText"), A)
              : (e.consume(t), 92 === t ? h : d)
            : (e.exit("chunkText"), p(t))
      }
      function h(t) {
        return 91 === t || 92 === t || 93 === t ? (e.consume(t), l++, d) : d(t)
      }
      function p(r) {
        return (e.exit(o), e.enter(i), e.consume(r), e.exit(i), e.exit(n), t)
      }
    }
    function nn(e, t, r, n) {
      let i = this
      return function (t) {
        return tp(t) ? (e.enter(n), e.consume(t), o) : r(t)
      }
      function o(s) {
        return 45 === s || 95 === s || tf(s)
          ? (e.consume(s), o)
          : (e.exit(n), 45 === i.previous || 95 === i.previous ? r(s) : t(s))
      }
    }
    let ni = {
        tokenize: function (e, t, r) {
          let n,
            i = this,
            o = i.events[i.events.length - 1],
            s = o && "linePrefix" === o[1].type ? o[2].sliceSerialize(o[1], !0).length : 0,
            a = 0
          return function (t) {
            return (
              e.enter("directiveContainer"),
              e.enter("directiveContainerFence"),
              e.enter("directiveContainerSequence"),
              (function t(n) {
                return 58 === n
                  ? (e.consume(n), a++, t)
                  : a < 3
                    ? r(n)
                    : (e.exit("directiveContainerSequence"), nn.call(i, e, l, r, "directiveContainerName")(n))
              })(t)
            )
          }
          function l(t) {
            return 91 === t ? e.attempt(no, u, u)(t) : u(t)
          }
          function u(t) {
            return 123 === t ? e.attempt(ns, c, c)(t) : c(t)
          }
          function c(t) {
            return tB(e, A, "whitespace")(t)
          }
          function A(n) {
            return (e.exit("directiveContainerFence"), null === n)
              ? v(n)
              : tw(n)
                ? i.interrupt
                  ? t(n)
                  : e.attempt(na, d, v)(n)
                : r(n)
          }
          function d(t) {
            return null === t ? v(t) : tw(t) ? e.check(na, g, v)(t) : (e.enter("directiveContainerContent"), h(t))
          }
          function h(t) {
            return e.attempt({ tokenize: w, partial: !0 }, b, s ? tB(e, p, "linePrefix", s + 1) : p)(t)
          }
          function p(t) {
            return null === t ? b(t) : tw(t) ? e.check(na, f, b)(t) : f(t)
          }
          function f(t) {
            let r = e.enter("chunkDocument", { contentType: "document", previous: n })
            return (
              n && (n.next = r),
              (n = r),
              (function t(r) {
                if (null === r) {
                  let t = e.exit("chunkDocument")
                  return ((i.parser.lazy[t.start.line] = !1), b(r))
                }
                return tw(r) ? e.check(na, m, y)(r) : (e.consume(r), t)
              })(t)
            )
          }
          function g(t) {
            return (e.enter("directiveContainerContent"), h(t))
          }
          function m(t) {
            e.consume(t)
            let r = e.exit("chunkDocument")
            return ((i.parser.lazy[r.start.line] = !1), h)
          }
          function y(t) {
            let r = e.exit("chunkDocument")
            return ((i.parser.lazy[r.start.line] = !1), b(t))
          }
          function b(t) {
            return (e.exit("directiveContainerContent"), v(t))
          }
          function v(r) {
            return (e.exit("directiveContainer"), t(r))
          }
          function w(e, t, r) {
            let n = 0
            return tB(
              e,
              function (t) {
                return (
                  e.enter("directiveContainerFence"),
                  e.enter("directiveContainerSequence"),
                  (function t(i) {
                    return 58 === i
                      ? (e.consume(i), n++, t)
                      : n < a
                        ? r(i)
                        : (e.exit("directiveContainerSequence"), tB(e, o, "whitespace")(i))
                  })(t)
                )
              },
              "linePrefix",
              i.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4,
            )
            function o(n) {
              return null === n || tw(n) ? (e.exit("directiveContainerFence"), t(n)) : r(n)
            }
          }
        },
        concrete: !0,
      },
      no = {
        tokenize: function (e, t, r) {
          return nr(
            e,
            t,
            r,
            "directiveContainerLabel",
            "directiveContainerLabelMarker",
            "directiveContainerLabelString",
            !0,
          )
        },
        partial: !0,
      },
      ns = {
        tokenize: function (e, t, r) {
          return nt(
            e,
            t,
            r,
            "directiveContainerAttributes",
            "directiveContainerAttributesMarker",
            "directiveContainerAttribute",
            "directiveContainerAttributeId",
            "directiveContainerAttributeClass",
            "directiveContainerAttributeName",
            "directiveContainerAttributeInitializerMarker",
            "directiveContainerAttributeValueLiteral",
            "directiveContainerAttributeValue",
            "directiveContainerAttributeValueMarker",
            "directiveContainerAttributeValueData",
            !0,
          )
        },
        partial: !0,
      },
      na = {
        tokenize: function (e, t, r) {
          let n = this
          return function (t) {
            return (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), i)
          }
          function i(e) {
            return n.parser.lazy[n.now().line] ? r(e) : t(e)
          }
        },
        partial: !0,
      },
      nl = {
        tokenize: function (e, t, r) {
          let n = this
          return function (t) {
            return (e.enter("directiveLeaf"), e.enter("directiveLeafSequence"), e.consume(t), i)
          }
          function i(t) {
            return 58 === t
              ? (e.consume(t), e.exit("directiveLeafSequence"), nn.call(n, e, o, r, "directiveLeafName"))
              : r(t)
          }
          function o(t) {
            return 91 === t ? e.attempt(nu, s, s)(t) : s(t)
          }
          function s(t) {
            return 123 === t ? e.attempt(nc, a, a)(t) : a(t)
          }
          function a(t) {
            return tB(e, l, "whitespace")(t)
          }
          function l(n) {
            return null === n || tw(n) ? (e.exit("directiveLeaf"), t(n)) : r(n)
          }
        },
      },
      nu = {
        tokenize: function (e, t, r) {
          return nr(e, t, r, "directiveLeafLabel", "directiveLeafLabelMarker", "directiveLeafLabelString", !0)
        },
        partial: !0,
      },
      nc = {
        tokenize: function (e, t, r) {
          return nt(
            e,
            t,
            r,
            "directiveLeafAttributes",
            "directiveLeafAttributesMarker",
            "directiveLeafAttribute",
            "directiveLeafAttributeId",
            "directiveLeafAttributeClass",
            "directiveLeafAttributeName",
            "directiveLeafAttributeInitializerMarker",
            "directiveLeafAttributeValueLiteral",
            "directiveLeafAttributeValue",
            "directiveLeafAttributeValueMarker",
            "directiveLeafAttributeValueData",
            !0,
          )
        },
        partial: !0,
      },
      nA = {
        tokenize: function (e, t, r) {
          let n = this
          return function (t) {
            return (
              e.enter("directiveText"),
              e.enter("directiveTextMarker"),
              e.consume(t),
              e.exit("directiveTextMarker"),
              nn.call(n, e, i, r, "directiveTextName")
            )
          }
          function i(t) {
            return 58 === t ? r(t) : 91 === t ? e.attempt(nd, o, o)(t) : o(t)
          }
          function o(t) {
            return 123 === t ? e.attempt(nh, s, s)(t) : s(t)
          }
          function s(r) {
            return (e.exit("directiveText"), t(r))
          }
        },
        previous: function (e) {
          return 58 !== e || "characterEscape" === this.events[this.events.length - 1][1].type
        },
      },
      nd = {
        tokenize: function (e, t, r) {
          return nr(e, t, r, "directiveTextLabel", "directiveTextLabelMarker", "directiveTextLabelString")
        },
        partial: !0,
      },
      nh = {
        tokenize: function (e, t, r) {
          return nt(
            e,
            t,
            r,
            "directiveTextAttributes",
            "directiveTextAttributesMarker",
            "directiveTextAttribute",
            "directiveTextAttributeId",
            "directiveTextAttributeClass",
            "directiveTextAttributeName",
            "directiveTextAttributeInitializerMarker",
            "directiveTextAttributeValueLiteral",
            "directiveTextAttributeValue",
            "directiveTextAttributeValueMarker",
            "directiveTextAttributeValueData",
          )
        },
        partial: !0,
      }
    function np() {
      return { text: { 58: nA }, flow: { 58: [ni, nl] } }
    }
    let nf = {
        tokenize: function (e, t, r) {
          let n = 0
          return function t(o) {
            return (87 === o || 119 === o) && n < 3
              ? (n++, e.consume(o), t)
              : 46 === o && 3 === n
                ? (e.consume(o), i)
                : r(o)
          }
          function i(e) {
            return null === e ? r(e) : t(e)
          }
        },
        partial: !0,
      },
      ng = {
        tokenize: function (e, t, r) {
          let n, i, o
          return s
          function s(t) {
            return 46 === t || 95 === t
              ? e.check(ny, l, a)(t)
              : null === t || tk(t) || tI(t) || (45 !== t && tC(t))
                ? l(t)
                : ((o = !0), e.consume(t), s)
          }
          function a(t) {
            return (95 === t ? (n = !0) : ((i = n), (n = void 0)), e.consume(t), s)
          }
          function l(e) {
            return i || n || !o ? r(e) : t(e)
          }
        },
        partial: !0,
      },
      nm = {
        tokenize: function (e, t) {
          let r = 0,
            n = 0
          return i
          function i(s) {
            return 40 === s
              ? (r++, e.consume(s), i)
              : 41 === s && n < r
                ? o(s)
                : 33 === s ||
                    34 === s ||
                    38 === s ||
                    39 === s ||
                    41 === s ||
                    42 === s ||
                    44 === s ||
                    46 === s ||
                    58 === s ||
                    59 === s ||
                    60 === s ||
                    63 === s ||
                    93 === s ||
                    95 === s ||
                    126 === s
                  ? e.check(ny, t, o)(s)
                  : null === s || tk(s) || tI(s)
                    ? t(s)
                    : (e.consume(s), i)
          }
          function o(t) {
            return (41 === t && n++, e.consume(t), i)
          }
        },
        partial: !0,
      },
      ny = {
        tokenize: function (e, t, r) {
          return n
          function n(s) {
            return 33 === s ||
              34 === s ||
              39 === s ||
              41 === s ||
              42 === s ||
              44 === s ||
              46 === s ||
              58 === s ||
              59 === s ||
              63 === s ||
              95 === s ||
              126 === s
              ? (e.consume(s), n)
              : 38 === s
                ? (e.consume(s), o)
                : 93 === s
                  ? (e.consume(s), i)
                  : 60 === s || null === s || tk(s) || tI(s)
                    ? t(s)
                    : r(s)
          }
          function i(e) {
            return null === e || 40 === e || 91 === e || tk(e) || tI(e) ? t(e) : n(e)
          }
          function o(t) {
            return tp(t)
              ? (function t(i) {
                  return 59 === i ? (e.consume(i), n) : tp(i) ? (e.consume(i), t) : r(i)
                })(t)
              : r(t)
          }
        },
        partial: !0,
      },
      nb = {
        tokenize: function (e, t, r) {
          return function (t) {
            return (e.consume(t), n)
          }
          function n(e) {
            return tf(e) ? r(e) : t(e)
          }
        },
        partial: !0,
      },
      nv = {
        name: "wwwAutolink",
        tokenize: function (e, t, r) {
          let n = this
          return function (t) {
            return (87 !== t && 119 !== t) || !nI.call(n, n.previous) || nD(n.events)
              ? r(t)
              : (e.enter("literalAutolink"),
                e.enter("literalAutolinkWww"),
                e.check(nf, e.attempt(ng, e.attempt(nm, i), r), r)(t))
          }
          function i(r) {
            return (e.exit("literalAutolinkWww"), e.exit("literalAutolink"), t(r))
          }
        },
        previous: nI,
      },
      nw = {
        name: "protocolAutolink",
        tokenize: function (e, t, r) {
          let n = this,
            i = "",
            o = !1
          return function (t) {
            return (72 === t || 104 === t) && nE.call(n, n.previous) && !nD(n.events)
              ? (e.enter("literalAutolink"),
                e.enter("literalAutolinkHttp"),
                (i += String.fromCodePoint(t)),
                e.consume(t),
                s)
              : r(t)
          }
          function s(t) {
            if (tp(t) && i.length < 5) return ((i += String.fromCodePoint(t)), e.consume(t), s)
            if (58 === t) {
              let r = i.toLowerCase()
              if ("http" === r || "https" === r) return (e.consume(t), a)
            }
            return r(t)
          }
          function a(t) {
            return 47 === t ? ((e.consume(t), o) ? l : ((o = !0), a)) : r(t)
          }
          function l(t) {
            return null === t || tm(t) || tk(t) || tI(t) || tC(t) ? r(t) : e.attempt(ng, e.attempt(nm, u), r)(t)
          }
          function u(r) {
            return (e.exit("literalAutolinkHttp"), e.exit("literalAutolink"), t(r))
          }
        },
        previous: nE,
      },
      nk = {
        name: "emailAutolink",
        tokenize: function (e, t, r) {
          let n,
            i,
            o = this
          return function (t) {
            return !nS(t) || !nB.call(o, o.previous) || nD(o.events)
              ? r(t)
              : (e.enter("literalAutolink"),
                e.enter("literalAutolinkEmail"),
                (function t(n) {
                  return nS(n) ? (e.consume(n), t) : 64 === n ? (e.consume(n), s) : r(n)
                })(t))
          }
          function s(t) {
            return 46 === t ? e.check(nb, l, a)(t) : 45 === t || 95 === t || tf(t) ? ((i = !0), e.consume(t), s) : l(t)
          }
          function a(t) {
            return (e.consume(t), (n = !0), s)
          }
          function l(s) {
            return i && n && tp(o.previous) ? (e.exit("literalAutolinkEmail"), e.exit("literalAutolink"), t(s)) : r(s)
          }
        },
        previous: nB,
      },
      nx = {},
      nC = 48
    for (; nC < 123;) ((nx[nC] = nk), 58 == ++nC ? (nC = 65) : 91 === nC && (nC = 97))
    function nI(e) {
      return null === e || 40 === e || 42 === e || 95 === e || 91 === e || 93 === e || 126 === e || tk(e)
    }
    function nE(e) {
      return !tp(e)
    }
    function nB(e) {
      return !(47 === e || nS(e))
    }
    function nS(e) {
      return 43 === e || 45 === e || 46 === e || 95 === e || tf(e)
    }
    function nD(e) {
      let t = e.length,
        r = !1
      for (; t--;) {
        let n = e[t][1]
        if (("labelLink" === n.type || "labelImage" === n.type) && !n._balanced) {
          r = !0
          break
        }
        if (n._gfmAutolinkLiteralWalkedInto) {
          r = !1
          break
        }
      }
      return (e.length > 0 && !r && (e[e.length - 1][1]._gfmAutolinkLiteralWalkedInto = !0), r)
    }
    ;((nx[43] = nk),
      (nx[45] = nk),
      (nx[46] = nk),
      (nx[95] = nk),
      (nx[72] = [nk, nw]),
      (nx[104] = [nk, nw]),
      (nx[87] = [nk, nv]),
      (nx[119] = [nk, nv]))
    let nF = {
      tokenize: function (e, t, r) {
        let n = this
        return tB(
          e,
          function (e) {
            let i = n.events[n.events.length - 1]
            return i && "gfmFootnoteDefinitionIndent" === i[1].type && 4 === i[2].sliceSerialize(i[1], !0).length
              ? t(e)
              : r(e)
          },
          "gfmFootnoteDefinitionIndent",
          5,
        )
      },
      partial: !0,
    }
    function nT(e, t, r) {
      let n,
        i = this,
        o = i.events.length,
        s = i.parser.gfmFootnotes || (i.parser.gfmFootnotes = [])
      for (; o--;) {
        let e = i.events[o][1]
        if ("labelImage" === e.type) {
          n = e
          break
        }
        if (
          "gfmFootnoteCall" === e.type ||
          "labelLink" === e.type ||
          "label" === e.type ||
          "image" === e.type ||
          "link" === e.type
        )
          break
      }
      return function (o) {
        if (!n || !n._balanced) return r(o)
        let a = tq(i.sliceSerialize({ start: n.end, end: i.now() }))
        return 94 === a.codePointAt(0) && s.includes(a.slice(1))
          ? (e.enter("gfmFootnoteCallLabelMarker"), e.consume(o), e.exit("gfmFootnoteCallLabelMarker"), t(o))
          : r(o)
      }
    }
    function nR(e, t) {
      let r = e.length
      for (; r--;)
        if ("labelImage" === e[r][1].type && "enter" === e[r][0]) {
          e[r][1]
          break
        }
      ;((e[r + 1][1].type = "data"), (e[r + 3][1].type = "gfmFootnoteCallLabelMarker"))
      let n = {
          type: "gfmFootnoteCall",
          start: Object.assign({}, e[r + 3][1].start),
          end: Object.assign({}, e[e.length - 1][1].end),
        },
        i = {
          type: "gfmFootnoteCallMarker",
          start: Object.assign({}, e[r + 3][1].end),
          end: Object.assign({}, e[r + 3][1].end),
        }
      ;(i.end.column++, i.end.offset++, i.end._bufferIndex++)
      let o = {
          type: "gfmFootnoteCallString",
          start: Object.assign({}, i.end),
          end: Object.assign({}, e[e.length - 1][1].start),
        },
        s = {
          type: "chunkString",
          contentType: "string",
          start: Object.assign({}, o.start),
          end: Object.assign({}, o.end),
        },
        a = [
          e[r + 1],
          e[r + 2],
          ["enter", n, t],
          e[r + 3],
          e[r + 4],
          ["enter", i, t],
          ["exit", i, t],
          ["enter", o, t],
          ["enter", s, t],
          ["exit", s, t],
          ["exit", o, t],
          e[e.length - 2],
          e[e.length - 1],
          ["exit", n, t],
        ]
      return (e.splice(r, e.length - r + 1, ...a), e)
    }
    function n_(e, t, r) {
      let n,
        i = this,
        o = i.parser.gfmFootnotes || (i.parser.gfmFootnotes = []),
        s = 0
      return function (t) {
        return (
          e.enter("gfmFootnoteCall"),
          e.enter("gfmFootnoteCallLabelMarker"),
          e.consume(t),
          e.exit("gfmFootnoteCallLabelMarker"),
          a
        )
      }
      function a(t) {
        return 94 !== t
          ? r(t)
          : (e.enter("gfmFootnoteCallMarker"),
            e.consume(t),
            e.exit("gfmFootnoteCallMarker"),
            e.enter("gfmFootnoteCallString"),
            (e.enter("chunkString").contentType = "string"),
            l)
      }
      function l(a) {
        if (s > 999 || (93 === a && !n) || null === a || 91 === a || tk(a)) return r(a)
        if (93 === a) {
          e.exit("chunkString")
          let n = e.exit("gfmFootnoteCallString")
          return o.includes(tq(i.sliceSerialize(n)))
            ? (e.enter("gfmFootnoteCallLabelMarker"),
              e.consume(a),
              e.exit("gfmFootnoteCallLabelMarker"),
              e.exit("gfmFootnoteCall"),
              t)
            : r(a)
        }
        return (tk(a) || (n = !0), s++, e.consume(a), 92 === a ? u : l)
      }
      function u(t) {
        return 91 === t || 92 === t || 93 === t ? (e.consume(t), s++, l) : l(t)
      }
    }
    function nO(e, t, r) {
      let n,
        i,
        o = this,
        s = o.parser.gfmFootnotes || (o.parser.gfmFootnotes = []),
        a = 0
      return function (t) {
        return (
          (e.enter("gfmFootnoteDefinition")._container = !0),
          e.enter("gfmFootnoteDefinitionLabel"),
          e.enter("gfmFootnoteDefinitionLabelMarker"),
          e.consume(t),
          e.exit("gfmFootnoteDefinitionLabelMarker"),
          l
        )
      }
      function l(t) {
        return 94 === t
          ? (e.enter("gfmFootnoteDefinitionMarker"),
            e.consume(t),
            e.exit("gfmFootnoteDefinitionMarker"),
            e.enter("gfmFootnoteDefinitionLabelString"),
            (e.enter("chunkString").contentType = "string"),
            u)
          : r(t)
      }
      function u(t) {
        if (a > 999 || (93 === t && !i) || null === t || 91 === t || tk(t)) return r(t)
        if (93 === t) {
          e.exit("chunkString")
          let r = e.exit("gfmFootnoteDefinitionLabelString")
          return (
            (n = tq(o.sliceSerialize(r))),
            e.enter("gfmFootnoteDefinitionLabelMarker"),
            e.consume(t),
            e.exit("gfmFootnoteDefinitionLabelMarker"),
            e.exit("gfmFootnoteDefinitionLabel"),
            A
          )
        }
        return (tk(t) || (i = !0), a++, e.consume(t), 92 === t ? c : u)
      }
      function c(t) {
        return 91 === t || 92 === t || 93 === t ? (e.consume(t), a++, u) : u(t)
      }
      function A(t) {
        return 58 === t
          ? (e.enter("definitionMarker"),
            e.consume(t),
            e.exit("definitionMarker"),
            s.includes(n) || s.push(n),
            tB(e, d, "gfmFootnoteDefinitionWhitespace"))
          : r(t)
      }
      function d(e) {
        return t(e)
      }
    }
    function nN(e, t, r) {
      return e.check(tT, t, e.attempt(nF, t, r))
    }
    function nQ(e) {
      e.exit("gfmFootnoteDefinition")
    }
    class nz {
      constructor() {
        ;((this.map = []), (this.index = new Map()))
      }
      add(e, t, r) {
        !(function (e, t, r, n) {
          if (0 === r && 0 === n.length) return
          let i = e.index.get(t)
          if (i) {
            ;((i[1] += r), i[2].push(...n))
            return
          }
          let o = [t, r, n]
          ;(e.map.push(o), e.index.set(t, o))
        })(this, e, t, r)
      }
      consume(e) {
        if (
          (this.map.sort(function (e, t) {
            return e[0] - t[0]
          }),
          0 === this.map.length)
        )
          return
        let t = this.map.length,
          r = []
        for (; t > 0;)
          ((t -= 1), r.push(e.slice(this.map[t][0] + this.map[t][1]), this.map[t][2]), (e.length = this.map[t][0]))
        ;(r.push(e.slice()), (e.length = 0))
        let n = r.pop()
        for (; n;) {
          for (let t of n) e.push(t)
          n = r.pop()
        }
        ;((this.map.length = 0), this.index.clear())
      }
    }
    function nL(e, t, r) {
      let n,
        i = this,
        o = 0,
        s = 0
      return function (e) {
        let t = i.events.length - 1
        for (; t > -1;) {
          let { type: e } = i.events[t][1]
          if ("lineEnding" === e || "linePrefix" === e) t--
          else break
        }
        let n = t > -1 ? i.events[t][1].type : null,
          o = "tableHead" === n || "tableRow" === n ? y : a
        return o === y && i.parser.lazy[i.now().line] ? r(e) : o(e)
      }
      function a(t) {
        var r
        return (e.enter("tableHead"), e.enter("tableRow"), 124 === (r = t) || ((n = !0), (s += 1)), l(r))
      }
      function l(t) {
        return null === t
          ? r(t)
          : tw(t)
            ? s > 1
              ? ((s = 0),
                (i.interrupt = !0),
                e.exit("tableRow"),
                e.enter("lineEnding"),
                e.consume(t),
                e.exit("lineEnding"),
                A)
              : r(t)
            : tx(t)
              ? tB(e, l, "whitespace")(t)
              : ((s += 1), n && ((n = !1), (o += 1)), 124 === t)
                ? (e.enter("tableCellDivider"), e.consume(t), e.exit("tableCellDivider"), (n = !0), l)
                : (e.enter("data"), u(t))
      }
      function u(t) {
        return null === t || 124 === t || tk(t) ? (e.exit("data"), l(t)) : (e.consume(t), 92 === t ? c : u)
      }
      function c(t) {
        return 92 === t || 124 === t ? (e.consume(t), u) : u(t)
      }
      function A(t) {
        return ((i.interrupt = !1), i.parser.lazy[i.now().line])
          ? r(t)
          : (e.enter("tableDelimiterRow"), (n = !1), tx(t))
            ? tB(e, d, "linePrefix", i.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t)
            : d(t)
      }
      function d(t) {
        return 45 === t || 58 === t
          ? p(t)
          : 124 === t
            ? ((n = !0), e.enter("tableCellDivider"), e.consume(t), e.exit("tableCellDivider"), h)
            : r(t)
      }
      function h(t) {
        return tx(t) ? tB(e, p, "whitespace")(t) : p(t)
      }
      function p(t) {
        return 58 === t
          ? ((s += 1), (n = !0), e.enter("tableDelimiterMarker"), e.consume(t), e.exit("tableDelimiterMarker"), f)
          : 45 === t
            ? ((s += 1), f(t))
            : null === t || tw(t)
              ? m(t)
              : r(t)
      }
      function f(t) {
        return 45 === t
          ? (e.enter("tableDelimiterFiller"),
            (function t(r) {
              return 45 === r
                ? (e.consume(r), t)
                : 58 === r
                  ? ((n = !0),
                    e.exit("tableDelimiterFiller"),
                    e.enter("tableDelimiterMarker"),
                    e.consume(r),
                    e.exit("tableDelimiterMarker"),
                    g)
                  : (e.exit("tableDelimiterFiller"), g(r))
            })(t))
          : r(t)
      }
      function g(t) {
        return tx(t) ? tB(e, m, "whitespace")(t) : m(t)
      }
      function m(i) {
        if (124 === i) return d(i)
        if (null === i || tw(i)) return n && o === s ? (e.exit("tableDelimiterRow"), e.exit("tableHead"), t(i)) : r(i)
        return r(i)
      }
      function y(t) {
        return (e.enter("tableRow"), b(t))
      }
      function b(r) {
        return 124 === r
          ? (e.enter("tableCellDivider"), e.consume(r), e.exit("tableCellDivider"), b)
          : null === r || tw(r)
            ? (e.exit("tableRow"), t(r))
            : tx(r)
              ? tB(e, b, "whitespace")(r)
              : (e.enter("data"), v(r))
      }
      function v(t) {
        return null === t || 124 === t || tk(t) ? (e.exit("data"), b(t)) : (e.consume(t), 92 === t ? w : v)
      }
      function w(t) {
        return 92 === t || 124 === t ? (e.consume(t), v) : v(t)
      }
    }
    function nW(e, t) {
      let r,
        n,
        i,
        o = -1,
        s = !0,
        a = 0,
        l = [0, 0, 0, 0],
        u = [0, 0, 0, 0],
        c = !1,
        A = 0,
        d = new nz()
      for (; ++o < e.length;) {
        let h = e[o],
          p = h[1]
        "enter" === h[0]
          ? "tableHead" === p.type
            ? ((c = !1),
              0 !== A && (nU(d, t, A, r, n), (n = void 0), (A = 0)),
              (r = { type: "table", start: Object.assign({}, p.start), end: Object.assign({}, p.end) }),
              d.add(o, 0, [["enter", r, t]]))
            : "tableRow" === p.type || "tableDelimiterRow" === p.type
              ? ((s = !0),
                (i = void 0),
                (l = [0, 0, 0, 0]),
                (u = [0, o + 1, 0, 0]),
                c &&
                  ((c = !1),
                  (n = { type: "tableBody", start: Object.assign({}, p.start), end: Object.assign({}, p.end) }),
                  d.add(o, 0, [["enter", n, t]])),
                (a = "tableDelimiterRow" === p.type ? 2 : n ? 3 : 1))
              : a && ("data" === p.type || "tableDelimiterMarker" === p.type || "tableDelimiterFiller" === p.type)
                ? ((s = !1),
                  0 === u[2] &&
                    (0 !== l[1] && ((u[0] = u[1]), (i = nP(d, t, l, a, void 0, i)), (l = [0, 0, 0, 0])), (u[2] = o)))
                : "tableCellDivider" === p.type &&
                  (s
                    ? (s = !1)
                    : (0 !== l[1] && ((u[0] = u[1]), (i = nP(d, t, l, a, void 0, i))), (u = [(l = u)[1], o, 0, 0])))
          : "tableHead" === p.type
            ? ((c = !0), (A = o))
            : "tableRow" === p.type || "tableDelimiterRow" === p.type
              ? ((A = o),
                0 !== l[1] ? ((u[0] = u[1]), (i = nP(d, t, l, a, o, i))) : 0 !== u[1] && (i = nP(d, t, u, a, o, i)),
                (a = 0))
              : a &&
                ("data" === p.type || "tableDelimiterMarker" === p.type || "tableDelimiterFiller" === p.type) &&
                (u[3] = o)
      }
      for (0 !== A && nU(d, t, A, r, n), d.consume(t.events), o = -1; ++o < t.events.length;) {
        let e = t.events[o]
        "enter" === e[0] &&
          "table" === e[1].type &&
          (e[1]._align = (function (e, t) {
            let r = !1,
              n = []
            for (; t < e.length;) {
              let i = e[t]
              if (r) {
                if ("enter" === i[0])
                  "tableContent" === i[1].type && n.push("tableDelimiterMarker" === e[t + 1][1].type ? "left" : "none")
                else if ("tableContent" === i[1].type) {
                  if ("tableDelimiterMarker" === e[t - 1][1].type) {
                    let e = n.length - 1
                    n[e] = "left" === n[e] ? "center" : "right"
                  }
                } else if ("tableDelimiterRow" === i[1].type) break
              } else "enter" === i[0] && "tableDelimiterRow" === i[1].type && (r = !0)
              t += 1
            }
            return n
          })(t.events, o))
      }
      return e
    }
    function nP(e, t, r, n, i, o) {
      0 !== r[0] && ((o.end = Object.assign({}, nG(t.events, r[0]))), e.add(r[0], 0, [["exit", o, t]]))
      let s = nG(t.events, r[1])
      if (
        ((o = {
          type: 1 === n ? "tableHeader" : 2 === n ? "tableDelimiter" : "tableData",
          start: Object.assign({}, s),
          end: Object.assign({}, s),
        }),
        e.add(r[1], 0, [["enter", o, t]]),
        0 !== r[2])
      ) {
        let i = nG(t.events, r[2]),
          o = nG(t.events, r[3]),
          s = { type: "tableContent", start: Object.assign({}, i), end: Object.assign({}, o) }
        if ((e.add(r[2], 0, [["enter", s, t]]), 2 !== n)) {
          let n = t.events[r[2]],
            i = t.events[r[3]]
          if (
            ((n[1].end = Object.assign({}, i[1].end)),
            (n[1].type = "chunkText"),
            (n[1].contentType = "text"),
            r[3] > r[2] + 1)
          ) {
            let t = r[2] + 1,
              n = r[3] - r[2] - 1
            e.add(t, n, [])
          }
        }
        e.add(r[3] + 1, 0, [["exit", s, t]])
      }
      return (
        void 0 !== i && ((o.end = Object.assign({}, nG(t.events, i))), e.add(i, 0, [["exit", o, t]]), (o = void 0)),
        o
      )
    }
    function nU(e, t, r, n, i) {
      let o = [],
        s = nG(t.events, r)
      ;(i && ((i.end = Object.assign({}, s)), o.push(["exit", i, t])),
        (n.end = Object.assign({}, s)),
        o.push(["exit", n, t]),
        e.add(r + 1, 0, o))
    }
    function nG(e, t) {
      let r = e[t],
        n = "enter" === r[0] ? "start" : "end"
      return r[1][n]
    }
    let nZ = {
      name: "tasklistCheck",
      tokenize: function (e, t, r) {
        let n = this
        return function (t) {
          return null === n.previous && n._gfmTasklistFirstContentOfListItem
            ? (e.enter("taskListCheck"), e.enter("taskListCheckMarker"), e.consume(t), e.exit("taskListCheckMarker"), i)
            : r(t)
        }
        function i(t) {
          return tk(t)
            ? (e.enter("taskListCheckValueUnchecked"), e.consume(t), e.exit("taskListCheckValueUnchecked"), o)
            : 88 === t || 120 === t
              ? (e.enter("taskListCheckValueChecked"), e.consume(t), e.exit("taskListCheckValueChecked"), o)
              : r(t)
        }
        function o(t) {
          return 93 === t
            ? (e.enter("taskListCheckMarker"), e.consume(t), e.exit("taskListCheckMarker"), e.exit("taskListCheck"), s)
            : r(t)
        }
        function s(n) {
          return tw(n) ? t(n) : tx(n) ? e.check({ tokenize: nK }, t, r)(n) : r(n)
        }
      },
    }
    function nK(e, t, r) {
      return tB(
        e,
        function (e) {
          return null === e ? r(e) : t(e)
        },
        "whitespace",
      )
    }
    function nj(e) {
      let t, r
      return th([
        { text: nx },
        {
          document: { 91: { name: "gfmFootnoteDefinition", tokenize: nO, continuation: { tokenize: nN }, exit: nQ } },
          text: {
            91: { name: "gfmFootnoteCall", tokenize: n_ },
            93: { name: "gfmPotentialFootnoteCall", add: "after", tokenize: nT, resolveTo: nR },
          },
        },
        ((t = (e || {}).singleTilde),
        (r = {
          name: "strikethrough",
          tokenize: function (e, r, n) {
            let i = this.previous,
              o = this.events,
              s = 0
            return function (a) {
              return 126 === i && "characterEscape" !== o[o.length - 1][1].type
                ? n(a)
                : (e.enter("strikethroughSequenceTemporary"),
                  (function o(a) {
                    let l = rs(i)
                    if (126 === a) return s > 1 ? n(a) : (e.consume(a), s++, o)
                    if (s < 2 && !t) return n(a)
                    let u = e.exit("strikethroughSequenceTemporary"),
                      c = rs(a)
                    return ((u._open = !c || (2 === c && !!l)), (u._close = !l || (2 === l && !!c)), r(a))
                  })(a))
            }
          },
          resolveAll: function (e, t) {
            let r = -1
            for (; ++r < e.length;)
              if ("enter" === e[r][0] && "strikethroughSequenceTemporary" === e[r][1].type && e[r][1]._close) {
                let n = r
                for (; n--;)
                  if (
                    "exit" === e[n][0] &&
                    "strikethroughSequenceTemporary" === e[n][1].type &&
                    e[n][1]._open &&
                    e[r][1].end.offset - e[r][1].start.offset == e[n][1].end.offset - e[n][1].start.offset
                  ) {
                    ;((e[r][1].type = "strikethroughSequence"), (e[n][1].type = "strikethroughSequence"))
                    let i = {
                        type: "strikethrough",
                        start: Object.assign({}, e[n][1].start),
                        end: Object.assign({}, e[r][1].end),
                      },
                      o = {
                        type: "strikethroughText",
                        start: Object.assign({}, e[n][1].end),
                        end: Object.assign({}, e[r][1].start),
                      },
                      s = [
                        ["enter", i, t],
                        ["enter", e[n][1], t],
                        ["exit", e[n][1], t],
                        ["enter", o, t],
                      ],
                      a = t.parser.constructs.insideSpan.null
                    ;(a && ta(s, s.length, 0, re(a, e.slice(n + 1, r), t)),
                      ta(s, s.length, 0, [
                        ["exit", o, t],
                        ["enter", e[r][1], t],
                        ["exit", e[r][1], t],
                        ["exit", i, t],
                      ]),
                      ta(e, n - 1, r - n + 3, s),
                      (r = n + s.length - 2))
                    break
                  }
              }
            for (r = -1; ++r < e.length;) "strikethroughSequenceTemporary" === e[r][1].type && (e[r][1].type = "data")
            return e
          },
        }),
        null == t && (t = !0),
        { text: { 126: r }, insideSpan: { null: [r] }, attentionMarkers: { null: [126] } }),
        { flow: { null: { name: "table", tokenize: nL, resolveAll: nW } } },
        { text: { 91: nZ } },
      ])
    }
    var nH = Object.create,
      nM = Object.defineProperty,
      nY = Object.getOwnPropertyDescriptor,
      nJ = Object.getOwnPropertyNames,
      nq = Object.getPrototypeOf,
      nV = Object.prototype.hasOwnProperty,
      nX = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), (e = null)), t.exports)
    let n$ = new Map([
        [0, 65533],
        [128, 8364],
        [130, 8218],
        [131, 402],
        [132, 8222],
        [133, 8230],
        [134, 8224],
        [135, 8225],
        [136, 710],
        [137, 8240],
        [138, 352],
        [139, 8249],
        [140, 338],
        [142, 381],
        [145, 8216],
        [146, 8217],
        [147, 8220],
        [148, 8221],
        [149, 8226],
        [150, 8211],
        [151, 8212],
        [152, 732],
        [153, 8482],
        [154, 353],
        [155, 8250],
        [156, 339],
        [158, 382],
        [159, 376],
      ]),
      n0 = (function (e) {
        let t = atob(e),
          r = -2 & t.length,
          n = new Uint16Array(r / 2)
        for (let e = 0, i = 0; e < r; e += 2) {
          let r = t.charCodeAt(e),
            o = t.charCodeAt(e + 1)
          n[i++] = r | (o << 8)
        }
        return n
      })(
        "QR08ALkAAgH6AYsDNQR2BO0EPgXZBQEGLAbdBxMISQrvCmQLfQurDKQNLw4fD4YPpA+6D/IPAAAAAAAAAAAAAAAAKhBMEY8TmxUWF2EYLBkxGuAa3RsJHDscWR8YIC8jSCSIJcMl6ie3Ku8rEC0CLjoupS7kLgAIRU1hYmNmZ2xtbm9wcnN0dVQAWgBeAGUAaQBzAHcAfgCBAIQAhwCSAJoAoACsALMAbABpAGcAO4DGAMZAUAA7gCYAJkBjAHUAdABlADuAwQDBQHIiZXZlAAJhAAFpeW0AcgByAGMAO4DCAMJAEGRyAADgNdgE3XIAYQB2AGUAO4DAAMBA8CFoYZFj4SFjcgBhZAAAoFMqAAFncIsAjgBvAG4ABGFmAADgNdg43fAlbHlGdW5jdGlvbgCgYSBpAG4AZwA7gMUAxUAAAWNzpACoAHIAAOA12Jzc6SFnbgCgVCJpAGwAZABlADuAwwDDQG0AbAA7gMQAxEAABGFjZWZvcnN1xQDYANoA7QDxAPYA+QD8AAABY3LJAM8AayNzbGFzaAAAoBYidgHTANUAAKDnKmUAZAAAoAYjeQARZIABY3J0AOAA5QDrAGEidXNlAACgNSLuI291bGxpcwCgLCFhAJJjcgAA4DXYBd1wAGYAAOA12Dnd5SF2ZdhiYwDyAOoAbSJwZXEAAKBOIgAHSE9hY2RlZmhpbG9yc3UXARoBHwE6AVIBVQFiAWQBZgGCAakB6QHtAfIBYwB5ACdkUABZADuAqQCpQIABY3B5ACUBKAE1AfUhdGUGYWmg0iJ0KGFsRGlmZmVyZW50aWFsRAAAoEUhbCJleXMAAKAtIQACYWVpb0EBRAFKAU0B8iFvbgxhZABpAGwAO4DHAMdAcgBjAAhhbiJpbnQAAKAwIm8AdAAKYQABZG5ZAV0BaSJsbGEAuGB0I2VyRG90ALdg8gA5AWkAp2NyImNsZQAAAkRNUFRwAXQBeQF9AW8AdAAAoJkiaSJudXMAAKCWIuwhdXMAoJUiaSJtZXMAAKCXIm8AAAFjc4cBlAFrKndpc2VDb250b3VySW50ZWdyYWwAAKAyImUjQ3VybHkAAAFEUZwBpAFvJXVibGVRdW90ZQAAoB0gdSJvdGUAAKAZIAACbG5wdbABtgHNAdgBbwBuAGWgNyIAoHQqgAFnaXQAvAHBAcUB8iJ1ZW50AKBhIm4AdAAAoC8i7yV1ckludGVncmFsAKAuIgABZnLRAdMBAKACIe8iZHVjdACgECJuLnRlckNsb2Nrd2lzZUNvbnRvdXJJbnRlZ3JhbAAAoDMi7yFzcwCgLypjAHIAAOA12J7ccABDoNMiYQBwAACgTSKABURKU1phY2VmaW9zAAsCEgIVAhgCGwIsAjQCOQI9AnMCfwNvoEUh9CJyYWhkAKARKWMAeQACZGMAeQAFZGMAeQAPZIABZ3JzACECJQIoAuchZXIAoCEgcgAAoKEhaAB2AACg5CoAAWF5MAIzAvIhb24OYRRkbAB0oAciYQCUY3IAAOA12AfdAAFhZkECawIAAWNtRQJnAvIjaXRpY2FsAAJBREdUUAJUAl8CYwJjInV0ZQC0YG8AdAFZAloC2WJiJGxlQWN1dGUA3WJyImF2ZQBgYGkibGRlANxi7yFuZACgxCJmJWVyZW50aWFsRAAAoEYhcAR9AgAAAAAAAIECjgIAABoDZgAA4DXYO91EoagAhQKJAm8AdAAAoNwgcSJ1YWwAAKBQIuIhbGUAA0NETFJVVpkCqAK1Au8C/wIRA28AbgB0AG8AdQByAEkAbgB0AGUAZwByAGEA7ADEAW8AdAKvAgAAAACwAqhgbiNBcnJvdwAAoNMhAAFlb7kC0AJmAHQAgAFBUlQAwQLGAs0CciJyb3cAAKDQIekkZ2h0QXJyb3cAoNQhZQDlACsCbgBnAAABTFLWAugC5SFmdAABQVLcAuECciJyb3cAAKD4J+kkZ2h0QXJyb3cAoPon6SRnaHRBcnJvdwCg+SdpImdodAAAAUFU9gL7AnIicm93AACg0iFlAGUAAKCoInAAQQIGAwAAAAALA3Iicm93AACg0SFvJHduQXJyb3cAAKDVIWUlcnRpY2FsQmFyAACgJSJuAAADQUJMUlRhJAM2AzoDWgNxA3oDciJyb3cAAKGTIUJVLAMwA2EAcgAAoBMpcCNBcnJvdwAAoPUhciJldmUAEWPlIWZ00gJDAwAASwMAAFIDaSVnaHRWZWN0b3IAAKBQKWUkZVZlY3RvcgAAoF4p5SJjdG9yQqC9IWEAcgAAoFYpaSJnaHQA1AFiAwAAaQNlJGVWZWN0b3IAAKBfKeUiY3RvckKgwSFhAHIAAKBXKWUAZQBBoKQiciJyb3cAAKCnIXIAcgBvAPcAtAIAAWN0gwOHA3IAAOA12J/c8iFvaxBhAAhOVGFjZGZnbG1vcHFzdHV4owOlA6kDsAO/A8IDxgPNA9ID8gP9AwEEFAQeBCAEJQRHAEphSAA7gNAA0EBjAHUAdABlADuAyQDJQIABYWl5ALYDuQO+A/Ihb24aYXIAYwA7gMoAykAtZG8AdAAWYXIAAOA12AjdcgBhAHYAZQA7gMgAyEDlIm1lbnQAoAgiAAFhcNYD2QNjAHIAEmF0AHkAUwLhAwAAAADpA20lYWxsU3F1YXJlAACg+yVlJ3J5U21hbGxTcXVhcmUAAKCrJQABZ3D2A/kDbwBuABhhZgAA4DXYPN3zImlsb26VY3UAAAFhaQYEDgRsAFSgdSppImxkZQAAoEIi7CNpYnJpdW0AoMwhAAFjaRgEGwRyAACgMCFtAACgcyphAJdjbQBsADuAywDLQAABaXApBC0E8yF0cwCgAyLvJG5lbnRpYWxFAKBHIYACY2Zpb3MAPQQ/BEMEXQRyBHkAJGRyAADgNdgJ3WwibGVkAFMCTAQAAAAAVARtJWFsbFNxdWFyZQAAoPwlZSdyeVNtYWxsU3F1YXJlAACgqiVwA2UEAABpBAAAAABtBGYAAOA12D3dwSFsbACgACLyI2llcnRyZgCgMSFjAPIAcQQABkpUYWJjZGZnb3JzdIgEiwSOBJMElwSkBKcEqwStBLIE5QTqBGMAeQADZDuAPgA+QO0hbWFkoJMD3GNyImV2ZQAeYYABZWl5AJ0EoASjBOQhaWwiYXIAYwAcYRNkbwB0ACBhcgAA4DXYCt0AoNkicABmAADgNdg+3eUiYXRlcgADRUZHTFNUvwTIBM8E1QTZBOAEcSJ1YWwATKBlIuUhc3MAoNsidSRsbEVxdWFsAACgZyJyI2VhdGVyAACgoirlIXNzAKB3IuwkYW50RXF1YWwAoH4qaSJsZGUAAKBzImMAcgAA4DXYotwAoGsiAARBYWNmaW9zdfkE/QQFBQgFCwUTBSIFKwVSIkRjeQAqZAABY3QBBQQFZQBrAMdiXmDpIXJjJGFyAACgDCFsJWJlcnRTcGFjZQAAoAsh8AEYBQAAGwVmAACgDSHpJXpvbnRhbExpbmUAoAAlAAFjdCYFKAXyABIF8iFvayZhbQBwAEQBMQU5BW8AdwBuAEgAdQBtAPAAAAFxInVhbAAAoE8iAAdFSk9hY2RmZ21ub3N0dVMFVgVZBVwFYwVtBXAFcwV6BZAFtgXFBckFzQVjAHkAFWTsIWlnMmFjAHkAAWRjAHUAdABlADuAzQDNQAABaXlnBWwFcgBjADuAzgDOQBhkbwB0ADBhcgAAoBEhcgBhAHYAZQA7gMwAzEAAoREhYXB/BYsFAAFjZ4MFhQVyACphaSNuYXJ5SQAAoEghbABpAGUA8wD6AvQBlQUAAKUFZaAsIgABZ3KaBZ4F8iFhbACgKyLzI2VjdGlvbgCgwiJpI3NpYmxlAAABQ1SsBbEFbyJtbWEAAKBjIGkibWVzAACgYiCAAWdwdAC8Bb8FwwVvAG4ALmFmAADgNdhA3WEAmWNjAHIAAKAQIWkibGRlAChh6wHSBQAA1QVjAHkABmRsADuAzwDPQIACY2Zvc3UA4QXpBe0F8gX9BQABaXnlBegFcgBjADRhGWRyAADgNdgN3XAAZgAA4DXYQd3jAfcFAAD7BXIAAOA12KXc8iFjeQhk6yFjeQRkgANISmFjZm9zAAwGDwYSBhUGHQYhBiYGYwB5ACVkYwB5AAxk8CFwYZpjAAFleRkGHAbkIWlsNmEaZHIAAOA12A7dcABmAADgNdhC3WMAcgAA4DXYptyABUpUYWNlZmxtb3N0AD0GQAZDBl4GawZkB2gHcAd0B80H2gdjAHkACWQ7gDwAPECAAmNtbnByAEwGTwZSBlUGWwb1IXRlOWHiIWRhm2NnAACg6ifsI2FjZXRyZgCgEiFyAACgniGAAWFleQBkBmcGagbyIW9uPWHkIWlsO2EbZAABZnNvBjQHdAAABUFDREZSVFVWYXKABp4GpAbGBssG3AYDByEHwQIqBwABbnKEBowGZyVsZUJyYWNrZXQAAKDoJ/Ihb3cAoZAhQlKTBpcGYQByAACg5CHpJGdodEFycm93AKDGIWUjaWxpbmcAAKAII28A9QGqBgAAsgZiJWxlQnJhY2tldAAAoOYnbgDUAbcGAAC+BmUkZVZlY3RvcgAAoGEp5SJjdG9yQqDDIWEAcgAAoFkpbCJvb3IAAKAKI2kiZ2h0AAABQVbSBtcGciJyb3cAAKCUIeUiY3RvcgCgTikAAWVy4AbwBmUAAKGjIkFW5gbrBnIicm93AACgpCHlImN0b3IAoFopaSNhbmdsZQBCorIi+wYAAAAA/wZhAHIAAKDPKXEidWFsAACgtCJwAIABRFRWAAoHEQcYB+8kd25WZWN0b3IAoFEpZSRlVmVjdG9yAACgYCnlImN0b3JCoL8hYQByAACgWCnlImN0b3JCoLwhYQByAACgUilpAGcAaAB0AGEAcgByAG8A9wDMAnMAAANFRkdMU1Q/B0cHTgdUB1gHXwfxJXVhbEdyZWF0ZXIAoNoidSRsbEVxdWFsAACgZiJyI2VhdGVyAACgdiLlIXNzAKChKuwkYW50RXF1YWwAoH0qaSJsZGUAAKByInIAAOA12A/dZaDYIuYjdGFycm93AKDaIWkiZG90AD9hgAFucHcAege1B7kHZwAAAkxSbHKCB5QHmwerB+UhZnQAAUFSiAeNB3Iicm93AACg9SfpJGdodEFycm93AKD3J+kkZ2h0QXJyb3cAoPYn5SFmdAABYXLcAqEHaQBnAGgAdABhAHIAcgBvAPcA5wJpAGcAaAB0AGEAcgByAG8A9wDuAmYAAOA12EPdZQByAAABTFK/B8YHZSRmdEFycm93AACgmSHpJGdodEFycm93AKCYIYABY2h0ANMH1QfXB/IAWgYAoLAh8iFva0FhAKBqIgAEYWNlZmlvc3XpB+wH7gf/BwMICQgOCBEIcAAAoAUpeQAcZAABZGzyB/kHaSR1bVNwYWNlAACgXyBsI2ludHJmAACgMyFyAADgNdgQ3e4jdXNQbHVzAKATInAAZgAA4DXYRN1jAPIA/gecY4AESmFjZWZvc3R1ACEIJAgoCDUIgQiFCDsKQApHCmMAeQAKZGMidXRlAENhgAFhZXkALggxCDQI8iFvbkdh5CFpbEVhHWSAAWdzdwA7CGEIfQjhInRpdmWAAU1UVgBECEwIWQhlJWRpdW1TcGFjZQAAoAsgaABpAAABY25SCFMIawBTAHAAYQBjAOUASwhlAHIAeQBUAGgAaQDuAFQI9CFlZAABR0xnCHUIcgBlAGEAdABlAHIARwByAGUAYQB0AGUA8gDrBGUAcwBzAEwAZQBzAPMA2wdMImluZQAKYHIAAOA12BHdAAJCbnB0jAiRCJkInAhyImVhawAAoGAgwiZyZWFraW5nU3BhY2WgYGYAAKAVIUOq7CqzCMIIzQgAAOcIGwkAAAAAAAAtCQAAbwkAAIcJAACdCcAJGQoAADQKAAFvdbYIvAjuI2dydWVudACgYiJwIkNhcAAAoG0ibyh1YmxlVmVydGljYWxCYXIAAKAmIoABbHF4ANII1wjhCOUibWVudACgCSL1IWFsVKBgImkibGRlAADgQiI4A2kic3RzAACgBCJyI2VhdGVyAACjbyJFRkdMU1T1CPoIAgkJCQ0JFQlxInVhbAAAoHEidSRsbEVxdWFsAADgZyI4A3IjZWF0ZXIAAOBrIjgD5SFzcwCgeSLsJGFudEVxdWFsAOB+KjgDaSJsZGUAAKB1IvUhbXBEASAJJwnvI3duSHVtcADgTiI4A3EidWFsAADgTyI4A2UAAAFmczEJRgn0JFRyaWFuZ2xlQqLqIj0JAAAAAEIJYQByAADgzyk4A3EidWFsAACg7CJzAICibiJFR0xTVABRCVYJXAlhCWkJcSJ1YWwAAKBwInIjZWF0ZXIAAKB4IuUhc3MA4GoiOAPsJGFudEVxdWFsAOB9KjgDaSJsZGUAAKB0IuUic3RlZAABR0x1CX8J8iZlYXRlckdyZWF0ZXIA4KIqOAPlI3NzTGVzcwDgoSo4A/IjZWNlZGVzAKGAIkVTjwmVCXEidWFsAADgryo4A+wkYW50RXF1YWwAoOAiAAFlaaAJqQl2JmVyc2VFbGVtZW50AACgDCLnJWh0VHJpYW5nbGVCousitgkAAAAAuwlhAHIAAODQKTgDcSJ1YWwAAKDtIgABcXXDCeAJdSNhcmVTdQAAAWJwywnVCfMhZXRF4I8iOANxInVhbAAAoOIi5SJyc2V0ReCQIjgDcSJ1YWwAAKDjIoABYmNwAOYJ8AkNCvMhZXRF4IIi0iBxInVhbAAAoIgi4yJlZWRzgKGBIkVTVAD6CQAKBwpxInVhbAAA4LAqOAPsJGFudEVxdWFsAKDhImkibGRlAADgfyI4A+UicnNldEXggyLSIHEidWFsAACgiSJpImxkZQCAoUEiRUZUACIKJwouCnEidWFsAACgRCJ1JGxsRXF1YWwAAKBHImkibGRlAACgSSJlJXJ0aWNhbEJhcgAAoCQiYwByAADgNdip3GkAbABkAGUAO4DRANFAnWMAB0VhY2RmZ21vcHJzdHV2XgphCmgKcgp2CnoKgQqRCpYKqwqtCrsKyArNCuwhaWdSYWMAdQB0AGUAO4DTANNAAAFpeWwKcQpyAGMAO4DUANRAHmRiImxhYwBQYXIAAOA12BLdcgBhAHYAZQA7gNIA0kCAAWFlaQCHCooKjQpjAHIATGFnAGEAqWNjInJvbgCfY3AAZgAA4DXYRt3lI25DdXJseQABRFGeCqYKbyV1YmxlUXVvdGUAAKAcIHUib3RlAACgGCAAoFQqAAFjbLEKtQpyAADgNdiq3GEAcwBoADuA2ADYQGkAbAHACsUKZABlADuA1QDVQGUAcwAAoDcqbQBsADuA1gDWQGUAcgAAAUJQ0wrmCgABYXLXCtoKcgAAoD4gYQBjAAABZWvgCuIKAKDeI2UAdAAAoLQjYSVyZW50aGVzaXMAAKDcI4AEYWNmaGlsb3JzAP0KAwsFCwkLCwsMCxELIwtaC3IjdGlhbEQAAKACInkAH2RyAADgNdgT3WkApmOgY/Ujc01pbnVzsWAAAWlwFQsgC24AYwBhAHIAZQBwAGwAYQBuAOUACgVmAACgGSGAobsqZWlvACoLRQtJC+MiZWRlc4CheiJFU1QANAs5C0ALcSJ1YWwAAKCvKuwkYW50RXF1YWwAoHwiaSJsZGUAAKB+Im0AZQAAoDMgAAFkcE0LUQv1IWN0AKAPIm8jcnRpb24AYaA3ImwAAKAdIgABY2leC2ILcgAA4DXYq9yoYwACVWZvc2oLbwtzC3cLTwBUADuAIgAiQHIAAOA12BTdcABmAACgGiFjAHIAAOA12KzcAAZCRWFjZWZoaW9yc3WPC5MLlwupC7YL2AvbC90LhQyTDJoMowzhIXJyAKAQKUcAO4CuAK5AgAFjbnIAnQugC6ML9SF0ZVRhZwAAoOsncgB0oKAhbAAAoBYpgAFhZXkArwuyC7UL8iFvblhh5CFpbFZhIGR2oBwhZSJyc2UAAAFFVb8LzwsAAWxxwwvIC+UibWVudACgCyL1JGlsaWJyaXVtAKDLIXAmRXF1aWxpYnJpdW0AAKBvKXIAAKAcIW8AoWPnIWh0AARBQ0RGVFVWYewLCgwQDDIMNwxeDHwM9gIAAW5y8Av4C2clbGVCcmFja2V0AACg6SfyIW93AKGSIUJM/wsDDGEAcgAAoOUhZSRmdEFycm93AACgxCFlI2lsaW5nAACgCSNvAPUBFgwAAB4MYiVsZUJyYWNrZXQAAKDnJ24A1AEjDAAAKgxlJGVWZWN0b3IAAKBdKeUiY3RvckKgwiFhAHIAAKBVKWwib29yAACgCyMAAWVyOwxLDGUAAKGiIkFWQQxGDHIicm93AACgpiHlImN0b3IAoFspaSNhbmdsZQBCorMiVgwAAAAAWgxhAHIAAKDQKXEidWFsAACgtSJwAIABRFRWAGUMbAxzDO8kd25WZWN0b3IAoE8pZSRlVmVjdG9yAACgXCnlImN0b3JCoL4hYQByAACgVCnlImN0b3JCoMAhYQByAACgUykAAXB1iQyMDGYAAKAdIe4kZEltcGxpZXMAoHAp6SRnaHRhcnJvdwCg2yEAAWNongyhDHIAAKAbIQCgsSHsJGVEZWxheWVkAKD0KYAGSE9hY2ZoaW1vcXN0dQC/DMgMzAzQDOIM5gwKDQ0NFA0ZDU8NVA1YDQABQ2PDDMYMyCFjeSlkeQAoZEYiVGN5ACxkYyJ1dGUAWmEAorwqYWVpedgM2wzeDOEM8iFvbmBh5CFpbF5hcgBjAFxhIWRyAADgNdgW3e8hcnQAAkRMUlXvDPYM/QwEDW8kd25BcnJvdwAAoJMhZSRmdEFycm93AACgkCHpJGdodEFycm93AKCSIXAjQXJyb3cAAKCRIechbWGjY+EkbGxDaXJjbGUAoBgicABmAADgNdhK3XICHw0AAAAAIg10AACgGiLhIXJlgKGhJUlTVQAqDTINSg3uJXRlcnNlY3Rpb24AoJMidQAAAWJwNw1ADfMhZXRFoI8icSJ1YWwAAKCRIuUicnNldEWgkCJxInVhbAAAoJIibiJpb24AAKCUImMAcgAA4DXYrtxhAHIAAKDGIgACYmNtcF8Nag2ODZANc6DQImUAdABFoNAicSJ1YWwAAKCGIgABY2huDYkNZSJlZHMAgKF7IkVTVAB4DX0NhA1xInVhbAAAoLAq7CRhbnRFcXVhbACgfSJpImxkZQAAoH8iVABoAGEA9ADHCwCgESIAodEiZXOVDZ8NciJzZXQARaCDInEidWFsAACghyJlAHQAAKDRIoAFSFJTYWNmaGlvcnMAtQ27Db8NyA3ODdsN3w3+DRgOHQ4jDk8AUgBOADuA3gDeQMEhREUAoCIhAAFIY8MNxg1jAHkAC2R5ACZkAAFidcwNzQ0JYKRjgAFhZXkA1A3XDdoN8iFvbmRh5CFpbGJhImRyAADgNdgX3QABZWnjDe4N8gHoDQAA7Q3lImZvcmUAoDQiYQCYYwABY27yDfkNayNTcGFjZQAA4F8gCiDTInBhY2UAoAkg7CFkZYChPCJFRlQABw4MDhMOcSJ1YWwAAKBDInUkbGxFcXVhbAAAoEUiaSJsZGUAAKBIInAAZgAA4DXYS93pI3BsZURvdACg2yAAAWN0Jw4rDnIAAOA12K/c8iFva2Zh4QpFDlYOYA5qDgAAbg5yDgAAAAAAAAAAAAB5DnwOqA6zDgAADg8RDxYPGg8AAWNySA5ODnUAdABlADuA2gDaQHIAb6CfIeMhaXIAoEkpcgDjAVsOAABdDnkADmR2AGUAbGEAAWl5Yw5oDnIAYwA7gNsA20AjZGIibGFjAHBhcgAA4DXYGN1yAGEAdgBlADuA2QDZQOEhY3JqYQABZGl/Dp8OZQByAAABQlCFDpcOAAFhcokOiw5yAF9gYQBjAAABZWuRDpMOAKDfI2UAdAAAoLUjYSVyZW50aGVzaXMAAKDdI28AbgBQoMMi7CF1cwCgjiIAAWdwqw6uDm8AbgByYWYAAOA12EzdAARBREVUYWRwc78O0g7ZDuEOBQPqDvMOBw9yInJvdwDCoZEhyA4AAMwOYQByAACgEilvJHduQXJyb3cAAKDFIW8kd25BcnJvdwAAoJUhcSV1aWxpYnJpdW0AAKBuKWUAZQBBoKUiciJyb3cAAKClIW8AdwBuAGEAcgByAG8A9wAQA2UAcgAAAUxS+Q4AD2UkZnRBcnJvdwAAoJYh6SRnaHRBcnJvdwCglyFpAGyg0gNvAG4ApWPpIW5nbmFjAHIAAOA12LDcaSJsZGUAaGFtAGwAO4DcANxAgAREYmNkZWZvc3YALQ8xDzUPNw89D3IPdg97D4AP4SFzaACgqyJhAHIAAKDrKnkAEmThIXNobKCpIgCg5ioAAWVyQQ9DDwCgwSKAAWJ0eQBJD00Paw9hAHIAAKAWIGmgFiDjIWFsAAJCTFNUWA9cD18PZg9hAHIAAKAjIukhbmV8YGUkcGFyYXRvcgAAoFgnaSJsZGUAAKBAItQkaGluU3BhY2UAoAogcgAA4DXYGd1wAGYAAOA12E3dYwByAADgNdix3GQiYXNoAACgqiKAAmNlZm9zAI4PkQ+VD5kPng/pIXJjdGHkIWdlAKDAInIAAOA12BrdcABmAADgNdhO3WMAcgAA4DXYstwAAmZpb3OqD64Prw+0D3IAAOA12BvdnmNwAGYAAOA12E/dYwByAADgNdiz3IAEQUlVYWNmb3N1AMgPyw/OD9EP2A/gD+QP6Q/uD2MAeQAvZGMAeQAHZGMAeQAuZGMAdQB0AGUAO4DdAN1AAAFpedwP3w9yAGMAdmErZHIAAOA12BzdcABmAADgNdhQ3WMAcgAA4DXYtNxtAGwAeGEABEhhY2RlZm9z/g8BEAUQDRAQEB0QIBAkEGMAeQAWZGMidXRlAHlhAAFheQkQDBDyIW9ufWEXZG8AdAB7YfIBFRAAABwQbwBXAGkAZAB0AOgAVAhhAJZjcgAAoCghcABmAACgJCFjAHIAAOA12LXc4QtCEEkQTRAAAGcQbRByEAAAAAAAAAAAeRCKEJcQ8hD9EAAAGxEhETIROREAAD4RYwB1AHQAZQA7gOEA4UByImV2ZQADYYCiPiJFZGl1eQBWEFkQWxBgEGUQAOA+IjMDAKA/InIAYwA7gOIA4kB0AGUAO4C0ALRAMGRsAGkAZwA7gOYA5kByoGEgAOA12B7dcgBhAHYAZQA7gOAA4EAAAWVwfBCGEAABZnCAEIQQ8yF5bQCgNSHoAIMQaABhALFjAAFhcI0QWwAAAWNskRCTEHIAAWFnAACgPypkApwQAAAAALEQAKInImFkc3ajEKcQqRCuEG4AZAAAoFUqAKBcKmwib3BlAACgWCoAoFoqAKMgImVsbXJzersQvRDAEN0Q5RDtEACgpCllAACgICJzAGQAYaAhImEEzhDQENIQ1BDWENgQ2hDcEACgqCkAoKkpAKCqKQCgqykAoKwpAKCtKQCgrikAoK8pdAB2oB8iYgBkoL4iAKCdKQABcHTpEOwQaAAAoCIixWDhIXJyAKB8IwABZ3D1EPgQbwBuAAVhZgAA4DXYUt0Ao0giRWFlaW9wBxEJEQ0RDxESERQRAKBwKuMhaXIAoG8qAKBKImQAAKBLInMAJ2DyIW94ZaBIIvEADhFpAG4AZwA7gOUA5UCAAWN0eQAmESoRKxFyAADgNdi23CpgbQBwAGWgSCLxAPgBaQBsAGQAZQA7gOMA40BtAGwAO4DkAORAAAFjaUERRxFvAG4AaQBuAPQA6AFuAHQAAKARKgAITmFiY2RlZmlrbG5vcHJzdWQRaBGXEZ8RpxGrEdIR1hErEjASexKKEn0RThNbE3oTbwB0AACg7SoAAWNybBGJEWsAAAJjZXBzdBF4EX0RghHvIW5nAKBMInAjc2lsb24A9mNyImltZQAAoDUgaQBtAGWgPSJxAACgzSJ2AY0RkRFlAGUAAKC9ImUAZABnoAUjZQAAoAUjcgBrAHSgtSPiIXJrAKC2IwABb3mjEaYRbgDnAHcRMWTxIXVvAKAeIIACY21wcnQAtBG5Eb4RwRHFEeEhdXPloDUi5ABwInR5dgAAoLApcwDpAH0RbgBvAPUA6gCAAWFodwDLEcwRzhGyYwCgNiHlIWVuAKBsInIAAOA12B/dZwCAA2Nvc3R1dncA4xHyEQUSEhIhEiYSKRKAAWFpdQDpEesR7xHwAKMFcgBjAACg7yVwAACgwyKAAWRwdAD4EfwRABJvAHQAAKAAKuwhdXMAoAEqaSJtZXMAAKACKnECCxIAAAAADxLjIXVwAKAGKmEAcgAAoAUm8iNpYW5nbGUAAWR1GhIeEu8hd24AoL0lcAAAoLMlcCJsdXMAAKAEKmUA5QBCD+UAkg9hInJvdwAAoA0pgAFha28ANhJoEncSAAFjbjoSZRJrAIABbHN0AEESRxJNEm8jemVuZ2UAAKDrKXEAdQBhAHIA5QBcBPIjaWFuZ2xlgKG0JWRscgBYElwSYBLvIXduAKC+JeUhZnQAoMIlaSJnaHQAAKC4JWsAAKAjJLEBbRIAAHUSsgFxEgAAcxIAoJIlAKCRJTQAAKCTJWMAawAAoIglAAFlb38ShxJx4D0A5SD1IWl2AOBhIuUgdAAAoBAjAAJwdHd4kRKVEpsSnxJmAADgNdhT3XSgpSJvAG0AAKClIvQhaWUAoMgiAAZESFVWYmRobXB0dXayEsES0RLgEvcS+xIKExoTHxMjEygTNxMAAkxSbHK5ErsSvRK/EgCgVyUAoFQlAKBWJQCgUyUAolAlRFVkdckSyxLNEs8SAKBmJQCgaSUAoGQlAKBnJQACTFJsctgS2hLcEt4SAKBdJQCgWiUAoFwlAKBZJQCjUSVITFJobHLrEu0S7xLxEvMS9RIAoGwlAKBjJQCgYCUAoGslAKBiJQCgXyVvAHgAAKDJKQACTFJscgITBBMGEwgTAKBVJQCgUiUAoBAlAKAMJQCiACVEVWR1EhMUExYTGBMAoGUlAKBoJQCgLCUAoDQlaSJudXMAAKCfIuwhdXMAoJ4iaSJtZXMAAKCgIgACTFJsci8TMRMzEzUTAKBbJQCgWCUAoBglAKAUJQCjAiVITFJobHJCE0QTRhNIE0oTTBMAoGolAKBhJQCgXiUAoDwlAKAkJQCgHCUAAWV2UhNVE3YA5QD5AGIAYQByADuApgCmQAACY2Vpb2ITZhNqE24TcgAA4DXYt9xtAGkAAKBPIG0A5aA9IogRbAAAoVwAYmh0E3YTAKDFKfMhdWIAoMgnbAF+E4QTbABloCIgdAAAoCIgcAAAoU4iRWWJE4sTAKCuKvGgTyI8BeEMqRMAAN8TABQDFB8UAAAjFDQUAAAAAIUUAAAAAI0UAAAAANcU4xT3FPsUAACIFQAAlhWAAWNwcgCuE7ET1RP1IXRlB2GAoikiYWJjZHMAuxO/E8QTzhPSE24AZAAAoEQqciJjdXAAAKBJKgABYXXIE8sTcAAAoEsqcAAAoEcqbwB0AACgQCoA4CkiAP4AAWVv2RPcE3QAAKBBIO4ABAUAAmFlaXXlE+8T9RP4E/AB6hMAAO0TcwAAoE0qbwBuAA1hZABpAGwAO4DnAOdAcgBjAAlhcABzAHOgTCptAACgUCpvAHQAC2GAAWRtbgAIFA0UEhRpAGwAO4C4ALhAcCJ0eXYAAKCyKXQAAIGiADtlGBQZFKJAcgBkAG8A9ABiAXIAAOA12CDdgAFjZWkAKBQqFDIUeQBHZGMAawBtoBMn4SFyawCgEyfHY3IAAKPLJUVjZWZtcz8UQRRHFHcUfBSAFACgwykAocYCZWxGFEkUcQAAoFciZQBhAlAUAAAAAGAUciJyb3cAAAFsclYUWhTlIWZ0AKC6IWkiZ2h0AACguyGAAlJTYWNkAGgUaRRrFG8UcxSuYACgyCRzAHQAAKCbIukhcmMAoJoi4SFzaACgnSJuImludAAAoBAqaQBkAACg7yrjIWlyAKDCKfUhYnN1oGMmaQB0AACgYybsApMUmhS2FAAAwxRvAG4AZaA6APGgVCKrAG0CnxQAAAAAoxRhAHSgLABAYAChASJmbKcUqRTuABMNZQAAAW14rhSyFOUhbnQAoAEiZQDzANIB5wG6FAAAwBRkoEUibwB0AACgbSpuAPQAzAGAAWZyeQDIFMsUzhQA4DXYVN1vAOQA1wEAgakAO3MeAdMUcgAAoBchAAFhb9oU3hRyAHIAAKC1IXMAcwAAoBcnAAFjdeYU6hRyAADgNdi43AABYnDuFPIUZaDPKgCg0SploNAqAKDSKuQhb3QAoO8igANkZWxwcnZ3AAYVEBUbFSEVRBVlFYQV4SFycgABbHIMFQ4VAKA4KQCgNSlwAhYVAAAAABkVcgAAoN4iYwAAoN8i4SFycnCgtiEAoD0pgKIqImJjZG9zACsVMBU6FT4VQRVyImNhcAAAoEgqAAFhdTQVNxVwAACgRipwAACgSipvAHQAAKCNInIAAKBFKgDgKiIA/gACYWxydksVURVuFXMVcgByAG2gtyEAoDwpeQCAAWV2dwBYFWUVaRVxAHACXxUAAAAAYxVyAGUA4wAXFXUA4wAZFWUAZQAAoM4iZSJkZ2UAAKDPImUAbgA7gKQApEBlI2Fycm93AAABbHJ7FX8V5SFmdACgtiFpImdodAAAoLchZQDkAG0VAAFjaYsVkRVvAG4AaQBuAPQAkwFuAHQAAKAxImwiY3R5AACgLSOACUFIYWJjZGVmaGlqbG9yc3R1d3oAuBW7Fb8V1RXgFegV+RUKFhUWHxZUFlcWZRbFFtsW7xb7FgUXChdyAPIAtAJhAHIAAKBlKQACZ2xyc8YVyhXOFdAV5yFlcgCgICDlIXRoAKA4IfIA9QxoAHagECAAoKMiawHZFd4VYSJyb3cAAKAPKWEA4wBfAgABYXnkFecV8iFvbg9hNGQAoUYhYW/tFfQVAAFnciEC8RVyAACgyiF0InNlcQAAoHcqgAFnbG0A/xUCFgUWO4CwALBAdABhALRjcCJ0eXYAAKCxKQABaXIOFhIW8yFodACgfykA4DXYId1hAHIAAAFschsWHRYAoMMhAKDCIYACYWVnc3YAKBauAjYWOhY+Fm0AAKHEIm9zLhY0Fm4AZABzoMQi9SFpdACgZiZhIm1tYQDdY2kAbgAAoPIiAKH3AGlvQxZRFmQAZQAAgfcAO29KFksW90BuI3RpbWVzAACgxyJuAPgAUBZjAHkAUmRjAG8CXhYAAAAAYhZyAG4AAKAeI28AcAAAoA0jgAJscHR1dwBuFnEWdRaSFp4W7CFhciRgZgAA4DXYVd0AotkCZW1wc30WhBaJFo0WcQBkoFAibwB0AACgUSJpIm51cwAAoDgi7CF1cwCgFCLxInVhcmUAoKEiYgBsAGUAYgBhAHIAdwBlAGQAZwDlANcAbgCAAWFkaAClFqoWtBZyAHIAbwD3APUMbwB3AG4AYQByAHIAbwB3APMA8xVhI3Jwb29uAAABbHK8FsAWZQBmAPQAHBZpAGcAaAD0AB4WYgHJFs8WawBhAHIAbwD3AJILbwLUFgAAAADYFnIAbgAAoB8jbwBwAACgDCOAAWNvdADhFukW7BYAAXJ55RboFgDgNdi53FVkbAAAoPYp8iFvaxFhAAFkcvMW9xZvAHQAAKDxImkA5qC/JVsSAAFhaP8WAhdyAPIANQNhAPIA1wvhIm5nbGUAoKYpAAFjaQ4XEBd5AF9k5yJyYXJyAKD/JwAJRGFjZGVmZ2xtbm9wcXJzdHV4MRc4F0YXWxcyBF4XaRd5F40XrBe0F78X2RcVGCEYLRg1GEAYAAFEbzUXgRZvAPQA+BUAAWNzPBdCF3UAdABlADuA6QDpQPQhZXIAoG4qAAJhaW95TRdQF1YXWhfyIW9uG2FyAGOgViI7gOoA6kDsIW9uAKBVIk1kbwB0ABdhAAFEcmIXZhdvAHQAAKBSIgDgNdgi3XKhmipuF3QXYQB2AGUAO4DoAOhAZKCWKm8AdAAAoJgqgKGZKmlscwCAF4UXhxfuInRlcnMAoOcjAKATIWSglSpvAHQAAKCXKoABYXBzAJMXlheiF2MAcgATYXQAeQBzogUinxcAAAAAoRdlAHQAAKAFInAAMaADIDMBqRerFwCgBCAAoAUgAAFnc7AXsRdLYXAAAKACIAABZ3C4F7sXbwBuABlhZgAA4DXYVt2AAWFscwDFF8sXzxdyAHOg1SJsAACg4yl1AHMAAKBxKmkAAKG1A2x21RfYF28AbgC1Y/VjAAJjc3V24BfoF/0XEBgAAWlv5BdWF3IAYwAAoFYiaQLuFwAAAADwF+0ADQThIW50AAFnbPUX+Rd0AHIAAKCWKuUhc3MAoJUqgAFhZWkAAxgGGAoYbABzAD1gcwB0AACgXyJ2AESgYSJEAACgeCrwImFyc2wAoOUpAAFEYRkYHRhvAHQAAKBTInIAcgAAoHEpgAFjZGkAJxgqGO0XcgAAoC8hbwD0AIwCAAFhaDEYMhi3YzuA8ADwQAABbXI5GD0YbAA7gOsA60BvAACgrCCAAWNpcABGGEgYSxhsACFgcwD0ACwEAAFlb08YVxhjAHQAYQB0AGkAbwDuABoEbgBlAG4AdABpAGEAbADlADME4Ql1GAAAgRgAAIMYiBgAAAAAoRilGAAAqhgAALsYvhjRGAAA1xgnGWwAbABpAG4AZwBkAG8AdABzAGUA8QBlF3kARGRtImFsZQAAoEAmgAFpbHIAjRiRGJ0Y7CFpZwCgA/tpApcYAAAAAJoYZwAAoAD7aQBnAACgBPsA4DXYI93sIWlnAKAB++whaWcA4GYAagCAAWFsdACvGLIYthh0AACgbSZpAGcAAKAC+24AcwAAoLElbwBmAJJh8AHCGAAAxhhmAADgNdhX3QABYWvJGMwYbADsAGsEdqDUIgCg2SphI3J0aW50AACgDSoAAWFv2hgiGQABY3PeGB8ZsQPnGP0YBRkSGRUZAAAdGbID7xjyGPQY9xj5GAAA+xg7gL0AvUAAoFMhO4C8ALxAAKBVIQCgWSEAoFshswEBGQAAAxkAoFQhAKBWIbQCCxkOGQAAAAAQGTuAvgC+QACgVyEAoFwhNQAAoFghtgEZGQAAGxkAoFohAKBdITgAAKBeIWwAAKBEIHcAbgAAoCIjYwByAADgNdi73IAIRWFiY2RlZmdpamxub3JzdHYARhlKGVoZXhlmGWkZkhmWGZkZnRmgGa0ZxhnLGc8Z4BkjGmygZyIAoIwqgAFjbXAAUBlTGVgZ9SF0ZfVhbQBhAOSgswM6FgCghipyImV2ZQAfYQABaXliGWUZcgBjAB1hM2RvAHQAIWGAoWUibHFzAMYEcBl6GfGhZSLOBAAAdhlsAGEAbgD0AN8EgKF+KmNkbACBGYQZjBljAACgqSpvAHQAb6CAKmyggioAoIQqZeDbIgD+cwAAoJQqcgAA4DXYJN3noGsirATtIWVsAKA3IWMAeQBTZIChdyJFYWoApxmpGasZAKCSKgCgpSoAoKQqAAJFYWVztBm2Gb0ZwhkAoGkicABwoIoq8iFveACgiipxoIgq8aCIKrUZaQBtAACg5yJwAGYAAOA12FjdYQB2AOUAYwIAAWNp0xnWGXIAAKAKIW0AAKFzImVs3BneGQCgjioAoJAqAIM+ADtjZGxxco0E6xn0GfgZ/BkBGgABY2nvGfEZAKCnKnIAAKB6Km8AdAAAoNci0CFhcgCglSl1ImVzdAAAoHwqgAJhZGVscwAKGvQZFhrVBCAa8AEPGgAAFBpwAHIAbwD4AFkZcgAAoHgpcQAAAWxxxAQbGmwAZQBzAPMASRlpAO0A5AQAAWVuJxouGnIjdG5lcXEAAOBpIgD+xQAsGgAFQWFiY2Vma29zeUAaQxpmGmoabRqDGocalhrCGtMacgDyAMwCAAJpbG1yShpOGlAaVBpyAHMA8ABxD2YAvWBpAGwA9AASBQABZHJYGlsaYwB5AEpkAKGUIWN3YBpkGmkAcgAAoEgpAKCtIWEAcgAAoA8h6SFyYyVhgAFhbHIAcxp7Gn8a8iF0c3WgZSZpAHQAAKBlJuwhaXAAoCYg4yFvbgCguSJyAADgNdgl3XMAAAFld4wakRphInJvdwAAoCUpYSJyb3cAAKAmKYACYW1vcHIAnxqjGqcauhq+GnIAcgAAoP8h9CFodACgOyJrAAABbHKsGrMaZSRmdGFycm93AACgqSHpJGdodGFycm93AKCqIWYAAOA12Fnd4iFhcgCgFSCAAWNsdADIGswa0BpyAADgNdi93GEAcwDoAGka8iFvaydhAAFicNca2xr1IWxsAKBDIOghZW4AoBAg4Qr2GgAA/RoAAAgbExsaGwAAIRs7GwAAAAA+G2IbmRuVG6sbAACyG80b0htjAHUAdABlADuA7QDtQAChYyBpeQEbBhtyAGMAO4DuAO5AOGQAAWN4CxsNG3kANWRjAGwAO4ChAKFAAAFmcssCFhsA4DXYJt1yAGEAdgBlADuA7ADsQIChSCFpbm8AJxsyGzYbAAFpbisbLxtuAHQAAKAMKnQAAKAtIuYhaW4AoNwpdABhAACgKSHsIWlnM2GAAWFvcABDG1sbXhuAAWNndABJG0sbWRtyACthgAFlbHAAcQVRG1UbaQBuAOUAyAVhAHIA9AByBWgAMWFmAACgtyJlAGQAtWEAoggiY2ZvdGkbbRt1G3kb4SFyZQCgBSFpAG4AdKAeImkAZQAAoN0pZABvAPQAWxsAoisiY2VscIEbhRuPG5QbYQBsAACguiIAAWdyiRuNG2UAcgDzACMQ4wCCG2EicmhrAACgFyryIW9kAKA8KgACY2dwdJ8boRukG6gbeQBRZG8AbgAvYWYAAOA12FrdYQC5Y3UAZQBzAHQAO4C/AL9AAAFjabUbuRtyAADgNdi+3G4AAKIIIkVkc3bCG8QbyBvQAwCg+SJvAHQAAKD1Inag9CIAoPMiaaBiIOwhZGUpYesB1hsAANkbYwB5AFZkbAA7gO8A70AAA2NmbW9zdeYb7hvyG/Ub+hsFHAABaXnqG+0bcgBjADVhOWRyAADgNdgn3eEhdGg3YnAAZgAA4DXYW93jAf8bAAADHHIAAOA12L/c8iFjeVhk6yFjeVRkAARhY2ZnaGpvcxUcGhwiHCYcKhwtHDAcNRzwIXBhdqC6A/BjAAFleR4cIRzkIWlsN2E6ZHIAAOA12CjdciJlZW4AOGFjAHkARWRjAHkAXGRwAGYAAOA12FzdYwByAADgNdjA3IALQUJFSGFiY2RlZmdoamxtbm9wcnN0dXYAXhxtHHEcdRx5HN8cBx0dHTwd3B3tHfEdAR4EHh0eLB5FHrwewx7hHgkfPR9LH4ABYXJ0AGQcZxxpHHIA8gBvB/IAxQLhIWlsAKAbKeEhcnIAoA4pZ6BmIgCgiyphAHIAAKBiKWMJjRwAAJAcAACVHAAAAAAAAAAAAACZHJwcAACmHKgcrRwAANIc9SF0ZTph7SJwdHl2AKC0KXIAYQDuAFoG4iFkYbtjZwAAoegnZGyhHKMcAKCRKeUAiwYAoIUqdQBvADuAqwCrQHIAgKOQIWJmaGxwc3QAuhy/HMIcxBzHHMoczhxmoOQhcwAAoB8pcwAAoB0p6wCyGnAAAKCrIWwAAKA5KWkAbQAAoHMpbAAAoKIhAKGrKmFl1hzaHGkAbAAAoBkpc6CtKgDgrSoA/oABYWJyAOUc6RztHHIAcgAAoAwpcgBrAACgcicAAWFr8Rz4HGMAAAFla/Yc9xx7YFtgAAFlc/wc/hwAoIspbAAAAWR1Ax0FHQCgjykAoI0pAAJhZXV5Dh0RHRodHB3yIW9uPmEAAWRpFR0YHWkAbAA8YewAowbiAPccO2QAAmNxcnMkHScdLB05HWEAAKA2KXUAbwDyoBwgqhEAAWR1MB00HeghYXIAoGcpcyJoYXIAAKBLKWgAAKCyIQCiZCJmZ3FzRB1FB5Qdnh10AIACYWhscnQATh1WHWUdbB2NHXIicm93AHSgkCFhAOkAzxxhI3Jwb29uAAABZHVeHWId7yF3bgCgvSFwAACgvCHlJGZ0YXJyb3dzAKDHIWkiZ2h0AIABYWhzAHUdex2DHXIicm93APOglCGdBmEAcgBwAG8AbwBuAPMAzgtxAHUAaQBnAGEAcgByAG8A9wBlGugkcmVldGltZXMAoMsi8aFkIk0HAACaHWwAYQBuAPQAXgcAon0qY2Rnc6YdqR2xHbcdYwAAoKgqbwB0AG+gfypyoIEqAKCDKmXg2iIA/nMAAKCTKoACYWRlZ3MAwB3GHcod1h3ZHXAAcAByAG8A+ACmHG8AdAAAoNYicQAAAWdxzx3SHXQA8gBGB2cAdADyAHQcdADyAFMHaQDtAGMHgAFpbHIA4h3mHeod8yFodACgfClvAG8A8gDKBgDgNdgp3UWgdiIAoJEqYQH1Hf4dcgAAAWR1YB35HWygvCEAoGopbABrAACghCVjAHkAWWQAomoiYWNodAweDx4VHhkecgDyAGsdbwByAG4AZQDyAGAW4SFyZACgaylyAGkAAKD6JQABaW8hHiQe5CFvdEBh9SFzdGGgsCPjIWhlAKCwIwACRWFlczMeNR48HkEeAKBoInAAcKCJKvIhb3gAoIkqcaCHKvGghyo0HmkAbQAAoOYiAARhYm5vcHR3elIeXB5fHoUelh6mHqsetB4AAW5yVh5ZHmcAAKDsJ3IAAKD9IXIA6wCwBmcAgAFsbXIAZh52Hnse5SFmdAABYXKIB2weaQBnAGgAdABhAHIAcgBvAPcAkwfhInBzdG8AoPwnaQBnAGgAdABhAHIAcgBvAPcAmgdwI2Fycm93AAABbHKNHpEeZQBmAPQAxhxpImdodAAAoKwhgAFhZmwAnB6fHqIecgAAoIUpAOA12F3ddQBzAACgLSppIm1lcwAAoDQqYQGvHrMecwB0AACgFyLhAIoOZaHKJbkeRhLuIWdlAKDKJWEAcgBsoCgAdAAAoJMpgAJhY2htdADMHs8e1R7bHt0ecgDyAJ0GbwByAG4AZQDyANYWYQByAGSgyyEAoG0pAKAOIHIAaQAAoL8iAANhY2hpcXTrHu8e1QfzHv0eBh/xIXVvAKA5IHIAAOA12MHcbQDloXIi+h4AAPweAKCNKgCgjyoAAWJ19xwBH28AcqAYIACgGiDyIW9rQmEAhDwAO2NkaGlscXJCBhcfxh0gHyQfKB8sHzEfAAFjaRsfHR8AoKYqcgAAoHkqcgBlAOUAkx3tIWVzAKDJIuEhcnIAoHYpdSJlc3QAAKB7KgABUGk1HzkfYQByAACglillocMlAgdfEnIAAAFkdUIfRx9zImhhcgAAoEop6CFhcgCgZikAAWVuTx9WH3IjdG5lcXEAAOBoIgD+xQBUHwAHRGFjZGVmaGlsbm9wc3VuH3Ifoh+rH68ftx+7H74f5h/uH/MfBwj/HwsgxCFvdACgOiIAAmNscHJ5H30fiR+eH3IAO4CvAK9AAAFldIEfgx8AoEImZaAgJ3MAZQAAoCAnc6CmIXQAbwCAoaYhZGx1AJQfmB+cH28AdwDuAHkDZQBmAPQA6gbwAOkO6yFlcgCgriUAAW95ph+qH+0hbWEAoCkqPGThIXNoAKAUIOElc3VyZWRhbmdsZQCgISJyAADgNdgq3W8AAKAnIYABY2RuAMQfyR/bH3IAbwA7gLUAtUBhoiMi0B8AANMf1x9zAPQAKxFpAHIAAKDwKm8AdAA7gLcAt0B1AHMA4qESIh4TAADjH3WgOCIAoCoqYwHqH+0fcAAAoNsq8gB+GnAAbAB1APMACAgAAWRw9x/7H+UhbHMAoKciZgAA4DXYXt0AAWN0AyAHIHIAAOA12MLc8CFvcwCgPiJsobwDECAVIPQiaW1hcACguCJhAPAAEyAADEdMUlZhYmNkZWZnaGlqbG1vcHJzdHV2dzwgRyBmIG0geSCqILgg2iDeIBEhFSEyIUMhTSFQIZwhnyHSIQAiIyKLIrEivyIUIwABZ3RAIEMgAODZIjgD9uBrItIgBwmAAWVsdABNIF8gYiBmAHQAAAFhclMgWCByInJvdwAAoM0h6SRnaHRhcnJvdwCgziEA4NgiOAP24Goi0iBfCekkZ2h0YXJyb3cAoM8hAAFEZHEgdSDhIXNoAKCvIuEhc2gAoK4igAJiY25wdACCIIYgiSCNIKIgbABhAACgByL1IXRlRGFnAADgICLSIACiSSJFaW9wlSCYIJwgniAA4HAqOANkAADgSyI4A3MASWFyAG8A+AAyCnUAcgBhoG4mbADzoG4mmwjzAa8gAACzIHAAO4CgAKBAbQBwAOXgTiI4AyoJgAJhZW91eQDBIMogzSDWINkg8AHGIAAAyCAAoEMqbwBuAEhh5CFpbEZhbgBnAGSgRyJvAHQAAOBtKjgDcAAAoEIqPWThIXNoAKATIACjYCJBYWRxc3jpIO0g+SD+IAIhDCFyAHIAAKDXIXIAAAFocvIg9SBrAACgJClvoJch9wAGD28AdAAA4FAiOAN1AGkA9gC7CAABZWkGIQohYQByAACgKCntAN8I6SFzdPOgBCLlCHIAAOA12CvdAAJFZXN0/wgcISshLiHxoXEiIiEAABMJ8aFxIgAJAAAnIWwAYQBuAPQAEwlpAO0AGQlyoG8iAKBvIoABQWFwADghOyE/IXIA8gBeIHIAcgAAoK4hYQByAACg8ipzogsiSiEAAAAAxwtkoPwiAKD6ImMAeQBaZIADQUVhZGVzdABcIV8hYiFmIWkhkyGWIXIA8gBXIADgZiI4A3IAcgAAoJohcgAAoCUggKFwImZxcwBwIYQhjiF0AAABYXJ1IXohcgByAG8A9wBlIWkAZwBoAHQAYQByAHIAbwD3AD4h8aFwImAhAACKIWwAYQBuAPQAZwlz4H0qOAMAoG4iaQDtAG0JcqBuImkA5aDqIkUJaQDkADoKAAFwdKMhpyFmAADgNdhf3YCBrAA7aW4AriGvIcchrEBuAIChCSJFZHYAtyG6Ib8hAOD5IjgDbwB0AADg9SI4A+EB1gjEIcYhAKD3IgCg9iJpAHagDCLhAagJzyHRIQCg/iIAoP0igAFhb3IA2CHsIfEhcgCAoSYiYXN0AOAh5SHpIWwAbABlAOwAywhsAADg/SrlIADgAiI4A2wiaW50AACgFCrjoYAi9yEAAPohdQDlAJsJY+CvKjgDZaCAIvEAkwkAAkFhaXQHIgoiFyIeInIA8gBsIHIAcgAAoZshY3cRIhQiAOAzKTgDAOCdITgDZyRodGFycm93AACgmyFyAGkA5aDrIr4JgANjaGltcHF1AC8iPCJHIpwhTSJQIloigKGBImNlcgA2Iv0JOSJ1AOUABgoA4DXYw9zvIXJ0bQKdIQAAAABEImEAcgDhAOEhbQBloEEi8aBEIiYKYQDyAMsIcwB1AAABYnBWIlgi5QDUCeUA3wmAAWJjcABgInMieCKAoYQiRWVzAGci7glqIgDgxSo4A2UAdABl4IIi0iBxAPGgiCJoImMAZaCBIvEA/gmAoYUiRWVzAH8iFgqCIgDgxio4A2UAdABl4IMi0iBxAPGgiSKAIgACZ2lscpIilCKaIpwi7AAMCWwAZABlADuA8QDxQOcAWwlpI2FuZ2xlAAABbHKkIqoi5SFmdGWg6iLxAEUJaSJnaHQAZaDrIvEAvgltoL0DAKEjAGVzuCK8InIAbwAAoBYhcAAAoAcggARESGFkZ2lscnMAziLSItYi2iLeIugi7SICIw8j4SFzaACgrSLhIXJyAKAEKXAAAOBNItIg4SFzaACgrCIAAWV04iLlIgDgZSLSIADgPgDSIG4iZmluAACg3imAAUFldADzIvci+iJyAHIAAKACKQDgZCLSIHLgPADSIGkAZQAA4LQi0iAAAUF0BiMKI3IAcgAAoAMp8iFpZQDgtSLSIGkAbQAA4Dwi0iCAAUFhbgAaIx4jKiNyAHIAAKDWIXIAAAFociMjJiNrAACgIylvoJYh9wD/DuUhYXIAoCcpUxJqFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVCMAAF4jaSN/I4IjjSOeI8AUAAAAAKYjwCMAANoj3yMAAO8jHiQvJD8kRCQAAWNzVyNsFHUAdABlADuA8wDzQAABaXlhI2cjcgBjoJoiO4D0APRAPmSAAmFiaW9zAHEjdCN3I3EBeiNzAOgAdhTsIWFjUWF2AACgOCrvIWxkAKC8KewhaWdTYQABY3KFI4kjaQByAACgvykA4DXYLN1vA5QjAAAAAJYjAACcI24A22JhAHYAZQA7gPIA8kAAoMEpAAFibaEjjAphAHIAAKC1KQACYWNpdKwjryO6I70jcgDyAFkUAAFpcrMjtiNyAACgvinvIXNzAKC7KW4A5QDZCgCgwCmAAWFlaQDFI8gjyyNjAHIATWFnAGEAyWOAAWNkbgDRI9Qj1iPyIW9uv2MAoLYpdQDzAHgBcABmAADgNdhg3YABYWVsAOQj5yPrI3IAAKC3KXIAcAAAoLkpdQDzAHwBAKMoImFkaW9zdvkj/CMPJBMkFiQbJHIA8gBeFIChXSplZm0AAyQJJAwkcgBvoDQhZgAAoDQhO4CqAKpAO4C6ALpA5yFvZgCgtiJyAACgVipsIm9wZQAAoFcqAKBbKoABY2xvACMkJSQrJPIACCRhAHMAaAA7gPgA+EBsAACgmCJpAGwBMyQ4JGQAZQA7gPUA9UBlAHMAYaCXInMAAKA2Km0AbAA7gPYA9kDiIWFyAKA9I+EKXiQAAHokAAB8JJQkAACYJKkkAAAAALUkEQsAAPAkAAAAAAQleiUAAIMlcgCAoSUiYXN0AGUkbyQBCwCBtgA7bGokayS2QGwAZQDsABgDaQJ1JAAAAAB4JG0AAKDzKgCg/Sp5AD9kcgCAAmNpbXB0AIUkiCSLJJkSjyRuAHQAJWBvAGQALmBpAGwAAKAwIOUhbmsAoDEgcgAA4DXYLd2AAWltbwCdJKAkpCR2oMYD1WNtAGEA9AD+B24AZQAAoA4m9KHAA64kAAC0JGMjaGZvcmsAAKDUItZjAAFhdbgkxCRuAAABY2u9JMIkawBooA8hAKAOIfYAaRpzAACkKwBhYmNkZW1zdNMkIRPXJNsk4STjJOck6yTjIWlyAKAjKmkAcgAAoCIqAAFvdYsW3yQAoCUqAKByKm4AO4CxALFAaQBtAACgJip3AG8AAKAnKoABaXB1APUk+iT+JO4idGludACgFSpmAADgNdhh3W4AZAA7gKMAo0CApHoiRWFjZWlub3N1ABMlFSUYJRslTCVRJVklSSV1JQCgsypwAACgtyp1AOUAPwtjoK8qgKJ6ImFjZW5zACclLSU0JTYlSSVwAHAAcgBvAPgAFyV1AHIAbAB5AGUA8QA/C/EAOAuAAWFlcwA8JUElRSXwInByb3gAoLkqcQBxAACgtSppAG0AAKDoImkA7QBEC20AZQDzoDIgIguAAUVhcwBDJVclRSXwAEAlgAFkZnAATwtfJXElgAFhbHMAZSVpJW0l7CFhcgCgLiPpIW5lAKASI/UhcmYAoBMjdKAdIu8AWQvyIWVsAKCwIgABY2l9JYElcgAA4DXYxdzIY24iY3NwAACgCCAAA2Zpb3BzdZElKxuVJZolnyWkJXIAAOA12C7dcABmAADgNdhi3XIiaW1lAACgVyBjAHIAAOA12MbcgAFhZW8AqiW6JcAldAAAAWVpryW2JXIAbgBpAG8AbgDzABkFbgB0AACgFipzAHQAZaA/APEACRj0AG0LgApBQkhhYmNkZWZoaWxtbm9wcnN0dXgA4yXyJfYl+iVpJpAmpia9JtUm5ib4JlonaCdxJ3UnnietJ7EnyCfiJ+cngAFhcnQA6SXsJe4lcgDyAJkM8gD6AuEhaWwAoBwpYQByAPIA3BVhAHIAAKBkKYADY2RlbnFydAAGJhAmEyYYJiYmKyZaJgABZXUKJg0mAOA9IjEDdABlAFVhaQDjACAN7SJwdHl2AKCzKWcAgKHpJ2RlbAAgJiImJCYAoJIpAKClKeUA9wt1AG8AO4C7ALtAcgAApZIhYWJjZmhscHN0dz0mQCZFJkcmSiZMJk4mUSZVJlgmcAAAoHUpZqDlIXMAAKAgKQCgMylzAACgHinrALka8ACVHmwAAKBFKWkAbQAAoHQpbAAAoKMhAKCdIQABYWleJmImaQBsAACgGilvAG6gNiJhAGwA8wB2C4ABYWJyAG8mciZ2JnIA8gAvEnIAawAAoHMnAAFha3omgSZjAAABZWt/JoAmfWBdYAABZXOFJocmAKCMKWwAAAFkdYwmjiYAoI4pAKCQKQACYWV1eZcmmiajJqUm8iFvbllhAAFkaZ4moSZpAGwAV2HsAA8M4gCAJkBkAAJjbHFzrSawJrUmuiZhAACgNylkImhhcgAAoGkpdQBvAPKgHSCjAWgAAKCzIYABYWNnAMMm0iaUC2wAgKEcIWlwcwDLJs4migxuAOUAoAxhAHIA9ADaC3QAAKCtJYABaWxyANsm3ybjJvMhaHQAoH0pbwBvAPIANgwA4DXYL90AAWFv6ib1JnIAAAFkde8m8SYAoMEhbKDAIQCgbCl2oMED8WOAAWducwD+Jk4nUCdoAHQAAANhaGxyc3QKJxInISc1Jz0nRydyInJvdwB0oJIhYQDpAFYmYSNycG9vbgAAAWR1GiceJ28AdwDuAPAmcAAAoMAh5SFmdAABYWgnJy0ncgByAG8AdwDzAAkMYQByAHAAbwBvAG4A8wATBGklZ2h0YXJyb3dzAACgySFxAHUAaQBnAGEAcgByAG8A9wBZJugkcmVldGltZXMAoMwiZwDaYmkAbgBnAGQAbwB0AHMAZQDxABwYgAFhaG0AYCdjJ2YncgDyAAkMYQDyABMEAKAPIG8idXN0AGGgsSPjIWhlAKCxI+0haWQAoO4qAAJhYnB0fCeGJ4knmScAAW5ygCeDJ2cAAKDtJ3IAAKD+IXIA6wAcDIABYWZsAI8nkieVJ3IAAKCGKQDgNdhj3XUAcwAAoC4qaSJtZXMAAKA1KgABYXCiJ6gncgBnoCkAdAAAoJQp7yJsaW50AKASKmEAcgDyADwnAAJhY2hxuCe8J6EMwCfxIXVvAKA6IHIAAOA12MfcAAFidYAmxCdvAPKgGSCoAYABaGlyAM4n0ifWJ3IAZQDlAE0n7SFlcwCgyiJpAIChuSVlZmwAXAxjEt4n9CFyaQCgzinsInVoYXIAoGgpAKAeIWENBSgJKA0oSyhVKIYoAACLKLAoAAAAAOMo5ygAABApJCkxKW0pcSmHKaYpAACYKgAAAACxKmMidXRlAFthcQB1AO8ABR+ApHsiRWFjZWlucHN5ABwoHignKCooLygyKEEoRihJKACgtCrwASMoAAAlKACguCpvAG4AYWF1AOUAgw1koLAqaQBsAF9hcgBjAF1hgAFFYXMAOCg6KD0oAKC2KnAAAKC6KmkAbQAAoOki7yJsaW50AKATKmkA7QCIDUFkbwB0AGKixSKRFgAAAABTKACgZiqAA0FhY21zdHgAYChkKG8ocyh1KHkogihyAHIAAKDYIXIAAAFocmkoayjrAJAab6CYIfcAzAd0ADuApwCnQGkAO2D3IWFyAKApKW0AAAFpbn4ozQBuAHUA8wDOAHQAAKA2J3IA7+A12DDdIxkAAmFjb3mRKJUonSisKHIAcAAAoG8mAAFoeZkonChjAHkASWRIZHIAdABtAqUoAAAAAKgoaQDkAFsPYQByAGEA7ABsJDuArQCtQAABZ22zKLsobQBhAAChwwNmdroouijCY4CjPCJkZWdsbnByAMgozCjPKNMo1yjaKN4obwB0AACgairxoEMiCw5FoJ4qAKCgKkWgnSoAoJ8qZQAAoEYi7CF1cwCgJCrhIXJyAKByKWEAcgDyAPwMAAJhZWl07Sj8KAEpCCkAAWxz8Sj4KGwAcwBlAHQAbQDpAH8oaABwAACgMyrwImFyc2wAoOQpAAFkbFoPBSllAACgIyNloKoqc6CsKgDgrCoA/oABZmxwABUpGCkfKfQhY3lMZGKgLwBhoMQpcgAAoD8jZgAA4DXYZN1hAAABZHIoKRcDZQBzAHWgYCZpAHQAAKBgJoABY3N1ADYpRilhKQABYXU6KUApcABzoJMiAOCTIgD+cABzoJQiAOCUIgD+dQAAAWJwSylWKQChjyJlcz4NUCllAHQAZaCPIvEAPw0AoZAiZXNIDVspZQB0AGWgkCLxAEkNAKGhJWFmZilbBHIAZQFrKVwEAKChJWEAcgDyAAMNAAJjZW10dyl7KX8pgilyAADgNdjI3HQAbQDuAM4AaQDsAAYpYQByAOYAVw0AAWFyiimOKXIA5qAGJhESAAFhbpIpoylpImdodAAAAWVwmSmgKXAAcwBpAGwAbwDuANkXaADpAKAkcwCvYIACYmNtbnAArin8KY4NJSooKgCkgiJFZGVtbnByc7wpvinCKcgpzCnUKdgp3CkAoMUqbwB0AACgvSpkoIYibwB0AACgwyr1IWx0AKDBKgABRWXQKdIpAKDLKgCgiiLsIXVzAKC/KuEhcnIAoHkpgAFlaXUA4inxKfQpdAAAoYIiZW7oKewpcQDxoIYivSllAHEA8aCKItEpbQAAoMcqAAFicPgp+ikAoNUqAKDTKmMAgKJ7ImFjZW5zAAcqDSoUKhYqRihwAHAAcgBvAPgAIyh1AHIAbAB5AGUA8QCDDfEAfA2AAWFlcwAcKiIqPShwAHAAcgBvAPgAPChxAPEAOShnAACgaiYApoMiMTIzRWRlaGxtbnBzPCo/KkIqRSpHKlIqWCpjKmcqaypzKncqO4C5ALlAO4CyALJAO4CzALNAAKDGKgABb3NLKk4qdAAAoL4qdQBiAACg2CpkoIcibwB0AACgxCpzAAABb3VdKmAqbAAAoMknYgAAoNcq4SFycgCgeyn1IWx0AKDCKgABRWVvKnEqAKDMKgCgiyLsIXVzAKDAKoABZWl1AH0qjCqPKnQAAKGDImVugyqHKnEA8aCHIkYqZQBxAPGgiyJwKm0AAKDIKgABYnCTKpUqAKDUKgCg1iqAAUFhbgCdKqEqrCpyAHIAAKDZIXIAAAFocqYqqCrrAJUab6CZIfcAxQf3IWFyAKAqKWwAaQBnADuA3wDfQOELzyrZKtwq6SrsKvEqAAD1KjQrAAAAAAAAAAAAAEwrbCsAAHErvSsAAAAAAADRK3IC1CoAAAAA2CrnIWV0AKAWI8RjcgDrAOUKgAFhZXkA4SrkKucq8iFvbmVh5CFpbGNhQmRvAPQAIg5sInJlYwAAoBUjcgAA4DXYMd0AAmVpa2/7KhIrKCsuK/IBACsAAAkrZQAAATRm6g0EK28AcgDlAOsNYQBzorgDECsAAAAAEit5AG0A0WMAAWNuFislK2sAAAFhcxsrIStwAHAAcgBvAPgAFw5pAG0AAKA8InMA8AD9DQABYXMsKyEr8AAXDnIAbgA7gP4A/kDsATgrOyswG2QA5QBnAmUAcwCAgdcAO2JkAEMrRCtJK9dAYaCgInIAAKAxKgCgMCqAAWVwcwBRK1MraSvhAAkh4qKkIlsrXysAAAAAYytvAHQAAKA2I2kAcgAAoPEqb+A12GXdcgBrAACg2irhAHgociJpbWUAAKA0IIABYWlwAHYreSu3K2QA5QC+DYADYWRlbXBzdACFK6MrmiunK6wrsCuzK24iZ2xlAACitSVkbHFykCuUK5ornCvvIXduAKC/JeUhZnRloMMl8QACBwCgXCJpImdodABloLkl8QBdDG8AdAAAoOwlaSJudXMAAKA6KuwhdXMAoDkqYgAAoM0p6SFtZQCgOyrlInppdW0AoOIjgAFjaHQAwivKK80rAAFyecYrySsA4DXYydxGZGMAeQBbZPIhb2tnYQABaW/UK9creAD0ANERaCJlYWQAAAFsct4r5ytlAGYAdABhAHIAcgBvAPcAXQbpJGdodGFycm93AKCgIQAJQUhhYmNkZmdobG1vcHJzdHV3CiwNLBEsHSwnLDEsQCxLLFIsYix6LIQsjyzLLOgs7Sz/LAotcgDyAAkDYQByAACgYykAAWNyFSwbLHUAdABlADuA+gD6QPIACQ1yAOMBIywAACUseQBeZHYAZQBtYQABaXkrLDAscgBjADuA+wD7QENkgAFhYmgANyw6LD0scgDyANEO7CFhY3FhYQDyAOAOAAFpckQsSCzzIWh0AKB+KQDgNdgy3XIAYQB2AGUAO4D5APlAYQFWLF8scgAAAWxyWixcLACgvyEAoL4hbABrAACggCUAAWN0Zix2LG8CbCwAAAAAcyxyAG4AZaAcI3IAAKAcI28AcAAAoA8jcgBpAACg+CUAAWFsfiyBLGMAcgBrYTuAqACoQAABZ3CILIssbwBuAHNhZgAA4DXYZt0AA2FkaGxzdZksniynLLgsuyzFLHIAcgBvAPcACQ1vAHcAbgBhAHIAcgBvAPcA2A5hI3Jwb29uAAABbHKvLLMsZQBmAPQAWyxpAGcAaAD0AF0sdQDzAKYOaQAAocUDaGzBLMIs0mNvAG4AxWPwI2Fycm93cwCgyCGAAWNpdADRLOEs5CxvAtcsAAAAAN4scgBuAGWgHSNyAACgHSNvAHAAAKAOI24AZwBvYXIAaQAAoPklYwByAADgNdjK3IABZGlyAPMs9yz6LG8AdAAAoPAi7CFkZWlhaQBmoLUlAKC0JQABYW0DLQYtcgDyAMosbAA7gPwA/EDhIm5nbGUAoKcpgAdBQkRhY2RlZmxub3Byc3oAJy0qLTAtNC2bLZ0toS2/LcMtxy3TLdgt3C3gLfwtcgDyABADYQByAHag6CoAoOkqYQBzAOgA/gIAAW5yOC08LechcnQAoJwpgANla25wcnN0AJkpSC1NLVQtXi1iLYItYQBwAHAA4QAaHG8AdABoAGkAbgDnAKEXgAFoaXIAoSmzJFotbwBwAPQAdCVooJUh7wD4JgABaXVmLWotZwBtAOEAuygAAWJwbi14LXMjZXRuZXEAceCKIgD+AODLKgD+cyNldG5lcQBx4IsiAP4A4MwqAP4AAWhyhi2KLWUAdADhABIraSNhbmdsZQAAAWxyki2WLeUhZnQAoLIiaSJnaHQAAKCzInkAMmThIXNoAKCiIoABZWxyAKcttC24LWKiKCKuLQAAAACyLWEAcgAAoLsicQAAoFoi7CFpcACg7iIAAWJ0vC1eD2EA8gBfD3IAAOA12DPddAByAOkAlS1zAHUAAAFicM0t0C0A4IIi0iAA4IMi0iBwAGYAAOA12GfdcgBvAPAAWQt0AHIA6QCaLQABY3XkLegtcgAA4DXYy9wAAWJw7C30LW4AAAFFZXUt8S0A4IoiAP5uAAABRWV/LfktAOCLIgD+6SJnemFnAKCaKYADY2Vmb3BycwANLhAuJS4pLiMuLi40LukhcmN1YQABZGkULiEuAAFiZxguHC5hAHIAAKBfKmUAcaAnIgCgWSLlIXJwAKAYIXIAAOA12DTdcABmAADgNdho3WWgQCJhAHQA6ABqD2MAcgAA4DXYzNzjCuQRUC4AAFQuAABYLmIuAAAAAGMubS5wLnQuAAAAAIguki4AAJouJxIqEnQAcgDpAB0ScgAA4DXYNd0AAUFhWy5eLnIA8gDnAnIA8gCTB75jAAFBYWYuaS5yAPIA4AJyAPIAjAdhAPAAeh5pAHMAAKD7IoABZHB0APgReS6DLgABZmx9LoAuAOA12GnddQDzAP8RaQBtAOUABBIAAUFhiy6OLnIA8gDuAnIA8gCaBwABY3GVLgoScgAA4DXYzdwAAXB0nS6hLmwAdQDzACUScgDpACASAARhY2VmaW9zdbEuvC7ELsguzC7PLtQu2S5jAAABdXm2LrsudABlADuA/QD9QE9kAAFpecAuwy5yAGMAd2FLZG4AO4ClAKVAcgAA4DXYNt1jAHkAV2RwAGYAAOA12GrdYwByAADgNdjO3AABY23dLt8ueQBOZGwAO4D/AP9AAAVhY2RlZmhpb3N38y73Lv8uAi8MLxAvEy8YLx0vIi9jInV0ZQB6YQABYXn7Lv4u8iFvbn5hN2RvAHQAfGEAAWV0Bi8KL3QAcgDmAB8QYQC2Y3IAAOA12DfdYwB5ADZk5yJyYXJyAKDdIXAAZgAA4DXYa91jAHIAAOA12M/cAAFqbiYvKC8AoA0gagAAoAwg",
      )
    function n1(e) {
      return (n1 =
        "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
          ? function (e) {
              return typeof e
            }
          : function (e) {
              return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype
                ? "symbol"
                : typeof e
            })(e)
    }
    function n2(e, t, r) {
      var n
      return (
        ((n = (function (e, t) {
          if ("object" != n1(e) || !e) return e
          var r = e[Symbol.toPrimitive]
          if (void 0 !== r) {
            var n = r.call(e, t || "default")
            if ("object" != n1(n)) return n
            throw TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === t ? String : Number)(e)
        })(t, "string")),
        (t = "symbol" == n1(n) ? n : n + "") in e)
          ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 })
          : (e[t] = r),
        e
      )
    }
    function n4(e) {
      return e >= T.ZERO && e <= T.NINE
    }
    ;(((v = F || (F = {}))[(v.VALUE_LENGTH = 49152)] = "VALUE_LENGTH"),
      (v[(v.FLAG13 = 8192)] = "FLAG13"),
      (v[(v.BRANCH_LENGTH = 8064)] = "BRANCH_LENGTH"),
      (v[(v.JUMP_TABLE = 127)] = "JUMP_TABLE"),
      ((w = T || (T = {}))[(w.NUM = 35)] = "NUM"),
      (w[(w.SEMI = 59)] = "SEMI"),
      (w[(w.EQUALS = 61)] = "EQUALS"),
      (w[(w.ZERO = 48)] = "ZERO"),
      (w[(w.NINE = 57)] = "NINE"),
      (w[(w.LOWER_A = 97)] = "LOWER_A"),
      (w[(w.LOWER_F = 102)] = "LOWER_F"),
      (w[(w.LOWER_X = 120)] = "LOWER_X"),
      (w[(w.LOWER_Z = 122)] = "LOWER_Z"),
      (w[(w.UPPER_A = 65)] = "UPPER_A"),
      (w[(w.UPPER_F = 70)] = "UPPER_F"),
      (w[(w.UPPER_Z = 90)] = "UPPER_Z"),
      ((k = R || (R = {}))[(k.EntityStart = 0)] = "EntityStart"),
      (k[(k.NumericStart = 1)] = "NumericStart"),
      (k[(k.NumericDecimal = 2)] = "NumericDecimal"),
      (k[(k.NumericHex = 3)] = "NumericHex"),
      (k[(k.NamedEntity = 4)] = "NamedEntity"),
      ((x = _ || (_ = {}))[(x.Legacy = 0)] = "Legacy"),
      (x[(x.Strict = 1)] = "Strict"),
      (x[(x.Attribute = 2)] = "Attribute"))
    let n3 =
      ((o = ""),
      (s = new (class {
        constructor(e, t, r) {
          ;(n2(this, "decodeTree", void 0),
            n2(this, "emitCodePoint", void 0),
            n2(this, "errors", void 0),
            n2(this, "state", R.EntityStart),
            n2(this, "consumed", 1),
            n2(this, "result", 0),
            n2(this, "treeIndex", 0),
            n2(this, "excess", 1),
            n2(this, "decodeMode", _.Strict),
            n2(this, "runConsumed", 0),
            (this.decodeTree = e),
            (this.emitCodePoint = t),
            (this.errors = r))
        }
        startEntity(e) {
          ;((this.decodeMode = e),
            (this.state = R.EntityStart),
            (this.result = 0),
            (this.treeIndex = 0),
            (this.excess = 1),
            (this.consumed = 1),
            (this.runConsumed = 0))
        }
        write(e, t) {
          switch (this.state) {
            case R.EntityStart:
              if (e.charCodeAt(t) === T.NUM)
                return ((this.state = R.NumericStart), (this.consumed += 1), this.stateNumericStart(e, t + 1))
              return ((this.state = R.NamedEntity), this.stateNamedEntity(e, t))
            case R.NumericStart:
              return this.stateNumericStart(e, t)
            case R.NumericDecimal:
              return this.stateNumericDecimal(e, t)
            case R.NumericHex:
              return this.stateNumericHex(e, t)
            case R.NamedEntity:
              return this.stateNamedEntity(e, t)
          }
        }
        stateNumericStart(e, t) {
          return t >= e.length
            ? -1
            : (32 | e.charCodeAt(t)) === T.LOWER_X
              ? ((this.state = R.NumericHex), (this.consumed += 1), this.stateNumericHex(e, t + 1))
              : ((this.state = R.NumericDecimal), this.stateNumericDecimal(e, t))
        }
        stateNumericHex(e, t) {
          for (; t < e.length;) {
            var r
            let n = e.charCodeAt(t)
            if (!n4(n) && (!((r = n) >= T.UPPER_A) || !(r <= T.UPPER_F)) && (!(r >= T.LOWER_A) || !(r <= T.LOWER_F)))
              return this.emitNumericEntity(n, 3)
            {
              let e = n <= T.NINE ? n - T.ZERO : (32 | n) - T.LOWER_A + 10
              ;((this.result = 16 * this.result + e), this.consumed++, t++)
            }
          }
          return -1
        }
        stateNumericDecimal(e, t) {
          for (; t < e.length;) {
            let r = e.charCodeAt(t)
            if (!n4(r)) return this.emitNumericEntity(r, 2)
            ;((this.result = 10 * this.result + (r - T.ZERO)), this.consumed++, t++)
          }
          return -1
        }
        emitNumericEntity(e, t) {
          var r, n, i
          if (this.consumed <= t)
            return (null == (r = this.errors) || r.absenceOfDigitsInNumericCharacterReference(this.consumed), 0)
          if (e === T.SEMI) this.consumed += 1
          else if (this.decodeMode === _.Strict) return 0
          return (
            this.emitCodePoint(
              ((n = this.result) >= 55296 && n <= 57343) || n > 1114111 ? 65533 : null != (i = n$.get(n)) ? i : n,
              this.consumed,
            ),
            this.errors &&
              (e !== T.SEMI && this.errors.missingSemicolonAfterCharacterReference(),
              this.errors.validateNumericCharacterReference(this.result)),
            this.consumed
          )
        }
        stateNamedEntity(e, t) {
          let { decodeTree: r } = this,
            n = r[this.treeIndex],
            i = (n & F.VALUE_LENGTH) >> 14
          for (; t < e.length;) {
            if (0 === i && (n & F.FLAG13) != 0) {
              let o = (n & F.BRANCH_LENGTH) >> 7
              if (0 === this.runConsumed) {
                let r = n & F.JUMP_TABLE
                if (e.charCodeAt(t) !== r) return 0 === this.result ? 0 : this.emitNotTerminatedNamedEntity()
                ;(t++, this.excess++, this.runConsumed++)
              }
              for (; this.runConsumed < o;) {
                if (t >= e.length) return -1
                let n = this.runConsumed - 1,
                  i = r[this.treeIndex + 1 + (n >> 1)],
                  o = n % 2 == 0 ? 255 & i : (i >> 8) & 255
                if (e.charCodeAt(t) !== o)
                  return ((this.runConsumed = 0), 0 === this.result ? 0 : this.emitNotTerminatedNamedEntity())
                ;(t++, this.excess++, this.runConsumed++)
              }
              ;((this.runConsumed = 0),
                (this.treeIndex += 1 + (o >> 1)),
                (i = ((n = r[this.treeIndex]) & F.VALUE_LENGTH) >> 14))
            }
            if (t >= e.length) break
            let o = e.charCodeAt(t)
            if (o === T.SEMI && 0 !== i && (n & F.FLAG13) != 0)
              return this.emitNamedEntityData(this.treeIndex, i, this.consumed + this.excess)
            if (
              ((this.treeIndex = (function (e, t, r, n) {
                let i = (t & F.BRANCH_LENGTH) >> 7,
                  o = t & F.JUMP_TABLE
                if (0 === i) return 0 !== o && n === o ? r : -1
                if (o) {
                  let t = n - o
                  return t < 0 || t >= i ? -1 : e[r + t] - 1
                }
                let s = (i + 1) >> 1,
                  a = 0,
                  l = i - 1
                for (; a <= l;) {
                  let t = (a + l) >>> 1,
                    i = (e[r + (t >> 1)] >> ((1 & t) * 8)) & 255
                  if (i < n) a = t + 1
                  else {
                    if (!(i > n)) return e[r + s + t]
                    l = t - 1
                  }
                }
                return -1
              })(r, n, this.treeIndex + Math.max(1, i), o)),
              this.treeIndex < 0)
            )
              return 0 === this.result ||
                (this.decodeMode === _.Attribute &&
                  (0 === i ||
                    (function (e) {
                      var t
                      return (
                        e === T.EQUALS ||
                        ((t = e) >= T.UPPER_A && t <= T.UPPER_Z) ||
                        (t >= T.LOWER_A && t <= T.LOWER_Z) ||
                        n4(t)
                      )
                    })(o)))
                ? 0
                : this.emitNotTerminatedNamedEntity()
            if (0 != (i = ((n = r[this.treeIndex]) & F.VALUE_LENGTH) >> 14)) {
              if (o === T.SEMI) return this.emitNamedEntityData(this.treeIndex, i, this.consumed + this.excess)
              this.decodeMode !== _.Strict &&
                (n & F.FLAG13) == 0 &&
                ((this.result = this.treeIndex), (this.consumed += this.excess), (this.excess = 0))
            }
            ;(t++, this.excess++)
          }
          return -1
        }
        emitNotTerminatedNamedEntity() {
          var e
          let { result: t, decodeTree: r } = this,
            n = (r[t] & F.VALUE_LENGTH) >> 14
          return (
            this.emitNamedEntityData(t, n, this.consumed),
            null == (e = this.errors) || e.missingSemicolonAfterCharacterReference(),
            this.consumed
          )
        }
        emitNamedEntityData(e, t, r) {
          let { decodeTree: n } = this
          return (
            this.emitCodePoint(1 === t ? n[e] & ~(F.VALUE_LENGTH | F.FLAG13) : n[e + 1], r),
            3 === t && this.emitCodePoint(n[e + 2], r),
            r
          )
        }
        end() {
          switch (this.state) {
            case R.NamedEntity:
              return 0 !== this.result && (this.decodeMode !== _.Attribute || this.result === this.treeIndex)
                ? this.emitNotTerminatedNamedEntity()
                : 0
            case R.NumericDecimal:
              return this.emitNumericEntity(0, 2)
            case R.NumericHex:
              return this.emitNumericEntity(0, 3)
            case R.NumericStart:
              var e
              return (null == (e = this.errors) || e.absenceOfDigitsInNumericCharacterReference(this.consumed), 0)
            case R.EntityStart:
              return 0
          }
        }
      })(n0, (e) => (o += String.fromCodePoint(e)))),
      function (e, t) {
        let r = 0,
          n = 0
        for (; (n = e.indexOf("&", n)) >= 0;) {
          ;((o += e.slice(r, n)), s.startEntity(t))
          let i = s.write(e, n + 1)
          if (i < 0) {
            r = n + s.end()
            break
          }
          ;((r = n + i), (n = 0 === i ? r + 1 : r))
        }
        let i = o + e.slice(r)
        return ((o = ""), i)
      })
    function n5(e, t = _.Legacy) {
      return n3(e, t)
    }
    let n8 = new Map([
        [34, "&quot;"],
        [38, "&amp;"],
        [39, "&apos;"],
        [60, "&lt;"],
        [62, "&gt;"],
      ]),
      n6 =
        "function" == typeof String.prototype.codePointAt
          ? (e, t) => e.codePointAt(t)
          : (e, t) =>
              (64512 & e.charCodeAt(t)) == 55296
                ? (e.charCodeAt(t) - 55296) * 1024 + e.charCodeAt(t + 1) - 56320 + 65536
                : e.charCodeAt(t)
    function n9(e) {
      let t,
        r = 0,
        { length: n } = e
      for (let i = 0; i < n; i++) {
        let n = e.charCodeAt(i)
        if (n < 128 && (((0x500000c4 >>> n) & 1) == 0 || n >= 64 || n < 32)) continue
        if ((void 0 === t ? (t = e.substring(0, i)) : r !== i && (t += e.substring(r, i)), n < 64)) {
          ;((t += n8.get(n)), (r = i + 1))
          continue
        }
        let o = n6(e, i)
        ;((t += `&#x${o.toString(16)};`), o !== n && i++, (r = i + 1))
      }
      return void 0 === t ? e : (r < n && (t += e.substr(r)), t)
    }
    function n7(e, t) {
      return function (r) {
        let n,
          i = 0,
          o = ""
        for (; (n = e.exec(r));)
          (i !== n.index && (o += r.substring(i, n.index)), (o += t.get(n[0].charCodeAt(0))), (i = n.index + 1))
        return o + r.substring(i)
      }
    }
    let ie = n7(/["&'<>]/g, n8),
      it = n7(
        /["&\u00A0]/g,
        new Map([
          [34, "&quot;"],
          [38, "&amp;"],
          [160, "&nbsp;"],
        ]),
      ),
      ir = n7(
        /[&<>\u00A0]/g,
        new Map([
          [38, "&amp;"],
          [60, "&lt;"],
          [62, "&gt;"],
          [160, "&nbsp;"],
        ]),
      ),
      ii = (function (e) {
        let t = new Map(),
          r = e.length,
          n = 0,
          i = -1
        function o() {
          let t = n
          for (; n < r;) {
            let t = e.charAt(n)
            if ((t < "0" || t > "9") && (t < "a" || t > "z")) break
            n++
          }
          return n === t ? 0 : Number.parseInt(e.slice(t, n), 36)
        }
        function s() {
          if ("&" !== e[n]) throw Error(`Child entry missing value near index ${n}`)
          let t = n,
            r = e.indexOf(";", n + 1)
          if (-1 === r) throw Error(`Unterminated entity starting at index ${t}`)
          return e.slice(t, (n = r + 1))
        }
        for (; n < r;) {
          let a,
            l = o(),
            u = -1 === i ? l : i + l + 1
          if (("&" === e[n] && (a = s()), "{" === e[n])) {
            n++
            let i = o(),
              l = i,
              c = s()
            if ("{" === e[n]) throw Error("Unexpected nested '{' beyond depth 2")
            if ("}" === e[n]) (t.set(u, { value: a, next: l, nextValue: c }), n++)
            else {
              let A = new Map([[l, c]]),
                d = l
              for (; n < r && "}" !== e[n];) {
                l = d + (i = o()) + 1
                let t = s()
                if ("{" === e[n]) throw Error("Unexpected nested '{' beyond depth 2")
                ;(A.set(l, t), (d = l))
              }
              if ("}" !== e[n]) throw Error("Unterminated child block")
              ;(n++, t.set(u, { value: a, next: A }))
            }
          } else if (void 0 === a) throw Error(`Malformed encode trie: missing value at index ${n}`)
          else t.set(u, a)
          i = u
        }
        return t
      })(
        "9&Tab;&NewLine;m&excl;&quot;&num;&dollar;&percnt;&amp;&apos;&lpar;&rpar;&ast;&plus;&comma;1&period;&sol;a&colon;&semi;&lt;{6he&nvlt;}&equals;{6hx&bne;}&gt;{6he&nvgt;}&quest;&commat;q&lbrack;&bsol;&rbrack;&Hat;&lowbar;&DiacriticalGrave;5{2y&fjlig;}k&lbrace;&verbar;&rbrace;y&nbsp;&iexcl;&cent;&pound;&curren;&yen;&brvbar;&sect;&die;&copy;&ordf;&laquo;&not;&shy;&circledR;&macr;&deg;&PlusMinus;&sup2;&sup3;&acute;&micro;&para;&centerdot;&cedil;&sup1;&ordm;&raquo;&frac14;&frac12;&frac34;&iquest;&Agrave;&Aacute;&Acirc;&Atilde;&Auml;&angst;&AElig;&Ccedil;&Egrave;&Eacute;&Ecirc;&Euml;&Igrave;&Iacute;&Icirc;&Iuml;&ETH;&Ntilde;&Ograve;&Oacute;&Ocirc;&Otilde;&Ouml;&times;&Oslash;&Ugrave;&Uacute;&Ucirc;&Uuml;&Yacute;&THORN;&szlig;&agrave;&aacute;&acirc;&atilde;&auml;&aring;&aelig;&ccedil;&egrave;&eacute;&ecirc;&euml;&igrave;&iacute;&icirc;&iuml;&eth;&ntilde;&ograve;&oacute;&ocirc;&otilde;&ouml;&div;&oslash;&ugrave;&uacute;&ucirc;&uuml;&yacute;&thorn;&yuml;&Amacr;&amacr;&Abreve;&abreve;&Aogon;&aogon;&Cacute;&cacute;&Ccirc;&ccirc;&Cdot;&cdot;&Ccaron;&ccaron;&Dcaron;&dcaron;&Dstrok;&dstrok;&Emacr;&emacr;2&Edot;&edot;&Eogon;&eogon;&Ecaron;&ecaron;&Gcirc;&gcirc;&Gbreve;&gbreve;&Gdot;&gdot;&Gcedil;1&Hcirc;&hcirc;&Hstrok;&hstrok;&Itilde;&itilde;&Imacr;&imacr;2&Iogon;&iogon;&Idot;&imath;&IJlig;&ijlig;&Jcirc;&jcirc;&Kcedil;&kcedil;&kgreen;&Lacute;&lacute;&Lcedil;&lcedil;&Lcaron;&lcaron;&Lmidot;&lmidot;&Lstrok;&lstrok;&Nacute;&nacute;&Ncedil;&ncedil;&Ncaron;&ncaron;&napos;&ENG;&eng;&Omacr;&omacr;2&Odblac;&odblac;&OElig;&oelig;&Racute;&racute;&Rcedil;&rcedil;&Rcaron;&rcaron;&Sacute;&sacute;&Scirc;&scirc;&Scedil;&scedil;&Scaron;&scaron;&Tcedil;&tcedil;&Tcaron;&tcaron;&Tstrok;&tstrok;&Utilde;&utilde;&Umacr;&umacr;&Ubreve;&ubreve;&Uring;&uring;&Udblac;&udblac;&Uogon;&uogon;&Wcirc;&wcirc;&Ycirc;&ycirc;&Yuml;&Zacute;&zacute;&Zdot;&zdot;&Zcaron;&zcaron;j&fnof;y&imped;1r&gacute;1t&jmath;3y&circ;&caron;g&breve;&DiacriticalDot;&ring;&ogon;&DiacriticalTilde;&dblac;1f&DownBreve;3j&Alpha;&Beta;&Gamma;&Delta;&Epsilon;&Zeta;&Eta;&Theta;&Iota;&Kappa;&Lambda;&Mu;&Nu;&Xi;&Omicron;&Pi;&Rho;1&Sigma;&Tau;&Upsilon;&Phi;&Chi;&Psi;&ohm;7&alpha;&beta;&gamma;&delta;&epsi;&zeta;&eta;&theta;&iota;&kappa;&lambda;&mu;&nu;&xi;&omicron;&pi;&rho;&sigmaf;&sigma;&tau;&upsi;&phi;&chi;&psi;&omega;7&thetasym;&Upsi;2&phiv;&piv;5&Gammad;&digamma;i&kappav;&rhov;3&epsiv;&backepsilon;a&IOcy;&DJcy;&GJcy;&Jukcy;&DScy;&Iukcy;&YIcy;&Jsercy;&LJcy;&NJcy;&TSHcy;&KJcy;1&Ubrcy;&DZcy;&Acy;&Bcy;&Vcy;&Gcy;&Dcy;&IEcy;&ZHcy;&Zcy;&Icy;&Jcy;&Kcy;&Lcy;&Mcy;&Ncy;&Ocy;&Pcy;&Rcy;&Scy;&Tcy;&Ucy;&Fcy;&KHcy;&TScy;&CHcy;&SHcy;&SHCHcy;&HARDcy;&Ycy;&SOFTcy;&Ecy;&YUcy;&YAcy;&acy;&bcy;&vcy;&gcy;&dcy;&iecy;&zhcy;&zcy;&icy;&jcy;&kcy;&lcy;&mcy;&ncy;&ocy;&pcy;&rcy;&scy;&tcy;&ucy;&fcy;&khcy;&tscy;&chcy;&shcy;&shchcy;&hardcy;&ycy;&softcy;&ecy;&yucy;&yacy;1&iocy;&djcy;&gjcy;&jukcy;&dscy;&iukcy;&yicy;&jsercy;&ljcy;&njcy;&tshcy;&kjcy;1&ubrcy;&dzcy;5gi&ensp;&emsp;&emsp13;&emsp14;1&numsp;&puncsp;&ThinSpace;&hairsp;&NegativeMediumSpace;&zwnj;&zwj;&lrm;&rlm;&dash;2&ndash;&mdash;&horbar;&Verbar;1&lsquo;&CloseCurlyQuote;&lsquor;1&ldquo;&CloseCurlyDoubleQuote;&bdquo;1&dagger;&Dagger;&bull;2&nldr;&hellip;9&permil;&pertenk;&prime;&Prime;&tprime;&backprime;3&lsaquo;&rsaquo;3&oline;2&caret;1&hybull;&frasl;a&bsemi;7&qprime;7&MediumSpace;{6bu&ThickSpace;}&NoBreak;&af;&InvisibleTimes;&ic;20&euro;1a&tdot;&DotDot;11&complexes;2&incare;4&gscr;&hamilt;&Hfr;&Hopf;&planckh;&hbar;&imagline;&Ifr;&lagran;&ell;1&naturals;&numero;&copysr;&weierp;&Popf;&Qopf;&realine;&real;&reals;&rx;3&trade;1&integers;2&mho;&zeetrf;&iiota;2&bernou;&Cayleys;1&escr;&Escr;&Fouriertrf;1&Mellintrf;&order;&alefsym;&beth;&gimel;&daleth;c&CapitalDifferentialD;&dd;&ee;&ii;a&frac13;&frac23;&frac15;&frac25;&frac35;&frac45;&frac16;&frac56;&frac18;&frac38;&frac58;&frac78;1d&larr;&ShortUpArrow;&rarr;&darr;&harr;&updownarrow;&nwarr;&nearr;&LowerRightArrow;&LowerLeftArrow;&nlarr;&nrarr;1&rarrw;{mw&nrarrw;}&Larr;&Uarr;&Rarr;&Darr;&larrtl;&rarrtl;&LeftTeeArrow;&mapstoup;&map;&DownTeeArrow;1&hookleftarrow;&hookrightarrow;&larrlp;&looparrowright;&harrw;&nharr;1&lsh;&rsh;&ldsh;&rdsh;1&crarr;&cularr;&curarr;2&circlearrowleft;&circlearrowright;&leftharpoonup;&DownLeftVector;&RightUpVector;&LeftUpVector;&rharu;&DownRightVector;&dharr;&dharl;&RightArrowLeftArrow;&udarr;&LeftArrowRightArrow;&leftleftarrows;&upuparrows;&rightrightarrows;&ddarr;&leftrightharpoons;&Equilibrium;&nlArr;&nhArr;&nrArr;&DoubleLeftArrow;&DoubleUpArrow;&DoubleRightArrow;&dArr;&DoubleLeftRightArrow;&DoubleUpDownArrow;&nwArr;&neArr;&seArr;&swArr;&lAarr;&rAarr;1&zigrarr;6&larrb;&rarrb;f&DownArrowUpArrow;7&loarr;&roarr;&hoarr;&forall;&comp;&part;{mw&npart;}&exist;&nexist;&empty;1&Del;&Element;&NotElement;1&ni;&notni;2&prod;&coprod;&sum;&minus;&MinusPlus;&dotplus;1&Backslash;&lowast;&compfn;1&radic;2&prop;&infin;&angrt;&ang;{6he&nang;}&angmsd;&angsph;&mid;&nmid;&DoubleVerticalBar;&NotDoubleVerticalBar;&and;&or;&cap;{1e68&caps;}&cup;{1e68&cups;}&int;&Int;&iiint;&conint;&Conint;&Cconint;&cwint;&ClockwiseContourIntegral;&awconint;&there4;&becaus;&ratio;&Colon;&dotminus;1&mDDot;&homtht;&sim;{6he&nvsim;}&backsim;{mp&race;}&ac;{mr&acE;}&acd;&VerticalTilde;&NotTilde;&eqsim;{mw&nesim;}&sime;&NotTildeEqual;&cong;&simne;&ncong;&ap;&nap;&ape;&apid;{mw&napid;}&backcong;&asympeq;{6he&nvap;}&bump;{mw&nbump;}&bumpe;{mw&nbumpe;}&doteq;{mw&nedot;}&doteqdot;&efDot;&erDot;&Assign;&ecolon;&ecir;&circeq;1&wedgeq;&veeeq;1&triangleq;2&equest;&ne;&Congruent;{6hx&bnequiv;}&nequiv;1&le;{6he&nvle;}&ge;{6he&nvge;}&lE;{mw&nlE;}&gE;{mw&ngE;}&lnE;{1e68&lvertneqq;}&gnE;{1e68&gvertneqq;}&ll;{mw&nLtv;5uh&nLt;}&gg;{mw&nGtv;5uh&nGt;}&between;&NotCupCap;&nless;&ngt;&nle;&nge;&lesssim;&GreaterTilde;&nlsim;&ngsim;&LessGreater;&gl;&NotLessGreater;&NotGreaterLess;&pr;&sc;&prcue;&sccue;&PrecedesTilde;&scsim;{mw&NotSucceedsTilde;}&NotPrecedes;&NotSucceeds;&sub;{6he&NotSubset;}&sup;{6he&NotSuperset;}&nsub;&nsup;&sube;&supe;&NotSubsetEqual;&NotSupersetEqual;&subne;{1e68&varsubsetneq;}&supne;{1e68&varsupsetneq;}1&cupdot;&UnionPlus;&sqsub;{mw&NotSquareSubset;}&sqsup;{mw&NotSquareSuperset;}&sqsube;&sqsupe;&sqcap;{1e68&sqcaps;}&sqcup;{1e68&sqcups;}&CirclePlus;&CircleMinus;&CircleTimes;&osol;&CircleDot;&circledcirc;&circledast;1&circleddash;&boxplus;&boxminus;&boxtimes;&dotsquare;&RightTee;&dashv;&DownTee;&bot;1&models;&DoubleRightTee;&Vdash;&Vvdash;&VDash;&nvdash;&nvDash;&nVdash;&nVDash;&prurel;1&LeftTriangle;&RightTriangle;&LeftTriangleEqual;{6he&nvltrie;}&RightTriangleEqual;{6he&nvrtrie;}&origof;&imof;&multimap;&hercon;&intcal;&veebar;1&barvee;&angrtvb;&lrtri;&bigwedge;&bigvee;&bigcap;&bigcup;&diam;&sdot;&sstarf;&divideontimes;&bowtie;&ltimes;&rtimes;&leftthreetimes;&rightthreetimes;&backsimeq;&curlyvee;&curlywedge;&Sub;&Sup;&Cap;&Cup;&fork;&epar;&lessdot;&gtdot;&Ll;{mw&nLl;}&Gg;{mw&nGg;}&leg;{1e68&lesg;}&gel;{1e68&gesl;}2&cuepr;&cuesc;&NotPrecedesSlantEqual;&NotSucceedsSlantEqual;&NotSquareSubsetEqual;&NotSquareSupersetEqual;2&lnsim;&gnsim;&precnsim;&scnsim;&nltri;&NotRightTriangle;&nltrie;&NotRightTriangleEqual;&vellip;&ctdot;&utdot;&dtdot;&disin;&isinsv;&isins;&isindot;{mw&notindot;}&notinvc;&notinvb;1&isinE;{mw&notinE;}&nisd;&xnis;&nis;&notnivc;&notnivb;6&barwed;&Barwed;1&lceil;&rceil;&LeftFloor;&rfloor;&drcrop;&dlcrop;&urcrop;&ulcrop;&bnot;1&profline;&profsurf;1&telrec;&target;5&ulcorn;&urcorn;&dlcorn;&drcorn;2&frown;&smile;9&cylcty;&profalar;7&topbot;6&ovbar;1&solbar;1o&angzarr;1f&lmoustache;&rmoustache;2&OverBracket;&bbrk;&bbrktbrk;11&OverParenthesis;&UnderParenthesis;&OverBrace;&UnderBrace;2&trpezium;4&elinters;1n&blank;4k&circledS;1j&boxh;1&boxv;9&boxdr;3&boxdl;3&boxur;3&boxul;3&boxvr;7&boxvl;7&boxhd;7&boxhu;7&boxvh;j&boxH;&boxV;&boxdR;&boxDr;&boxDR;&boxdL;&boxDl;&boxDL;&boxuR;&boxUr;&boxUR;&boxuL;&boxUl;&boxUL;&boxvR;&boxVr;&boxVR;&boxvL;&boxVl;&boxVL;&boxHd;&boxhD;&boxHD;&boxHu;&boxhU;&boxHU;&boxvH;&boxVh;&boxVH;j&uhblk;3&lhblk;3&block;8&blk14;&blk12;&blk34;d&square;8&blacksquare;&EmptyVerySmallSquare;1&rect;&marker;2&fltns;1&bigtriangleup;&blacktriangle;&triangle;2&blacktriangleright;&rtri;3&bigtriangledown;&blacktriangledown;&dtri;2&blacktriangleleft;&ltri;6&loz;&cir;w&tridot;2&bigcirc;8&ultri;&urtri;&lltri;&EmptySmallSquare;&FilledSmallSquare;8&bigstar;&star;7&phone;1d&female;1&male;t&spades;2&clubs;1&hearts;&diamondsuit;3&sung;2&flat;&natural;&sharp;4j&check;3&cross;8&malt;l&sext;x&VerticalSeparator;p&lbbrk;&rbbrk;2c&bsolhsub;&suphsol;s&LeftDoubleBracket;&RightDoubleBracket;&lang;&rang;&Lang;&Rang;&loang;&roang;7&longleftarrow;&longrightarrow;&longleftrightarrow;&DoubleLongLeftArrow;&DoubleLongRightArrow;&DoubleLongLeftRightArrow;1&longmapsto;2&dzigrarr;76&nvlArr;&nvrArr;&nvHarr;&Map;6&lbarr;&bkarow;&lBarr;&dbkarow;&drbkarow;&DDotrahd;&UpArrowBar;&DownArrowBar;2&Rarrtl;2&latail;&ratail;&lAtail;&rAtail;&larrfs;&rarrfs;&larrbfs;&rarrbfs;2&nwarhk;&nearhk;&hksearow;&hkswarow;&nwnear;&nesear;&seswar;&swnwar;8&rarrc;{mw&nrarrc;}1&cudarrr;&ldca;&rdca;&cudarrl;&larrpl;2&curarrm;&cularrp;7&rarrpl;2&harrcir;&Uarrocir;&lurdshar;&ldrushar;2&LeftRightVector;&RightUpDownVector;&DownLeftRightVector;&LeftUpDownVector;&LeftVectorBar;&RightVectorBar;&RightUpVectorBar;&RightDownVectorBar;&DownLeftVectorBar;&DownRightVectorBar;&LeftUpVectorBar;&LeftDownVectorBar;&LeftTeeVector;&RightTeeVector;&RightUpTeeVector;&RightDownTeeVector;&DownLeftTeeVector;&DownRightTeeVector;&LeftUpTeeVector;&LeftDownTeeVector;&lHar;&uHar;&rHar;&dHar;&luruhar;&ldrdhar;&ruluhar;&rdldhar;&lharul;&llhard;&rharul;&lrhard;&udhar;&duhar;&RoundImplies;&erarr;&simrarr;&larrsim;&rarrsim;&rarrap;&ltlarr;1&gtrarr;&subrarr;1&suplarr;&lfisht;&rfisht;&ufisht;&dfisht;5&lopar;&ropar;4&lbrke;&rbrke;&lbrkslu;&rbrksld;&lbrksld;&rbrkslu;&langd;&rangd;&lparlt;&rpargt;&gtlPar;&ltrPar;3&vzigzag;1&vangrt;&angrtvbd;6&ange;&range;&dwangle;&uwangle;&angmsdaa;&angmsdab;&angmsdac;&angmsdad;&angmsdae;&angmsdaf;&angmsdag;&angmsdah;&bemptyv;&demptyv;&cemptyv;&raemptyv;&laemptyv;&ohbar;&omid;&opar;1&operp;1&olcross;&odsold;1&olcir;&ofcir;&olt;&ogt;&cirscir;&cirE;&solb;&bsolb;3&boxbox;3&trisb;&rtriltri;&LeftTriangleBar;{mw&NotLeftTriangleBar;}&RightTriangleBar;{mw&NotRightTriangleBar;}b&iinfin;&infintie;&nvinfin;4&eparsl;&smeparsl;&eqvparsl;5&blacklozenge;8&RuleDelayed;1&dsol;9&bigodot;&bigoplus;&bigotimes;1&biguplus;1&bigsqcup;5&iiiint;&fpartint;2&cirfnint;&awint;&rppolint;&scpolint;&npolint;&pointint;&quatint;&intlarhk;a&pluscir;&plusacir;&simplus;&plusdu;&plussim;&plustwo;1&mcomma;&minusdu;2&loplus;&roplus;&Cross;&timesd;&timesbar;1&smashp;&lotimes;&rotimes;&otimesas;&Otimes;&odiv;&triplus;&triminus;&tritime;&intprod;2&amalg;&capdot;1&ncup;&ncap;&capand;&cupor;&cupcap;&capcup;&cupbrcap;&capbrcup;&cupcup;&capcap;&ccups;&ccaps;2&ccupssm;2&And;&Or;&andand;&oror;&orslope;&andslope;1&andv;&orv;&andd;&ord;1&wedbar;6&sdote;3&simdot;2&congdot;{mw&ncongdot;}&easter;&apacir;&apE;{mw&napE;}&eplus;&pluse;&Esim;&Colone;&Equal;1&ddotseq;&equivDD;&ltcir;&gtcir;&ltquest;&gtquest;&leqslant;{mw&nleqslant;}&geqslant;{mw&ngeqslant;}&lesdot;&gesdot;&lesdoto;&gesdoto;&lesdotor;&gesdotol;&lap;&gap;&lne;&gne;&lnap;&gnap;&lEg;&gEl;&lsime;&gsime;&lsimg;&gsiml;&lgE;&glE;&lesges;&gesles;&els;&egs;&elsdot;&egsdot;&el;&eg;2&siml;&simg;&simlE;&simgE;&LessLess;{mw&NotNestedLessLess;}&GreaterGreater;{mw&NotNestedGreaterGreater;}1&glj;&gla;&ltcc;&gtcc;&lescc;&gescc;&smt;&lat;&smte;{1e68&smtes;}&late;{1e68&lates;}&bumpE;&PrecedesEqual;{mw&NotPrecedesEqual;}&sce;{mw&NotSucceedsEqual;}2&prE;&scE;&precneqq;&scnE;&prap;&scap;&precnapprox;&scnap;&Pr;&Sc;&subdot;&supdot;&subplus;&supplus;&submult;&supmult;&subedot;&supedot;&subE;{mw&nsubE;}&supE;{mw&nsupE;}&subsim;&supsim;2&subnE;{1e68&varsubsetneqq;}&supnE;{1e68&varsupsetneqq;}2&csub;&csup;&csube;&csupe;&subsup;&supsub;&subsub;&supsup;&suphsub;&supdsub;&forkv;&topfork;&mlcp;8&Dashv;1&Vdashl;&Barv;&vBar;&vBarv;1&Vbar;&Not;&bNot;&rnmid;&cirmid;&midcir;&topcir;&nhpar;&parsim;9&parsl;{6hx&nparsl;}y7r{17ks&Ascr;1&Cscr;&Dscr;2&Gscr;2&Jscr;&Kscr;2&Nscr;&Oscr;&Pscr;&Qscr;1&Sscr;&Tscr;&Uscr;&Vscr;&Wscr;&Xscr;&Yscr;&Zscr;&ascr;&bscr;&cscr;&dscr;1&fscr;1&hscr;&iscr;&jscr;&kscr;&lscr;&mscr;&nscr;1&pscr;&qscr;&rscr;&sscr;&tscr;&uscr;&vscr;&wscr;&xscr;&yscr;&zscr;1g&Afr;&Bfr;1&Dfr;&Efr;&Ffr;&Gfr;2&Jfr;&Kfr;&Lfr;&Mfr;&Nfr;&Ofr;&Pfr;&Qfr;1&Sfr;&Tfr;&Ufr;&Vfr;&Wfr;&Xfr;&Yfr;1&afr;&bfr;&cfr;&dfr;&efr;&ffr;&gfr;&hfr;&ifr;&jfr;&kfr;&lfr;&mfr;&nfr;&ofr;&pfr;&qfr;&rfr;&sfr;&tfr;&ufr;&vfr;&wfr;&xfr;&yfr;&zfr;&Aopf;&Bopf;1&Dopf;&Eopf;&Fopf;&Gopf;1&Iopf;&Jopf;&Kopf;&Lopf;&Mopf;1&Oopf;3&Sopf;&Topf;&Uopf;&Vopf;&Wopf;&Xopf;&Yopf;1&aopf;&bopf;&copf;&dopf;&eopf;&fopf;&gopf;&hopf;&iopf;&jopf;&kopf;&lopf;&mopf;&nopf;&oopf;&popf;&qopf;&ropf;&sopf;&topf;&uopf;&vopf;&wopf;&xopf;&yopf;&zopf;}6ve&fflig;&filig;&fllig;&ffilig;&ffllig;",
      ),
      io = new Uint32Array([5632, 0xfc00fffe, 0xf8000001, 0x38000001]),
      is = new Uint32Array([0, 0x500000c4, 0, 0])
    function ia(e, t) {
      let r,
        n = 0,
        { length: i } = t
      for (let o = 0; o < i; o++) {
        let s = t.charCodeAt(o)
        if (s < 128 && !((e[s >>> 5] >>> s) & 1)) continue
        void 0 === r ? (r = t.substring(0, o)) : n !== o && (r += t.substring(n, o))
        let a = ii.get(s)
        if ("object" == typeof a) {
          if (o + 1 < i) {
            let e = t.charCodeAt(o + 1),
              i = "number" == typeof a.next ? (a.next === e ? a.nextValue : void 0) : a.next.get(e)
            if (void 0 !== i) {
              ;((r += i), (n = ++o + 1))
              continue
            }
          }
          a = a.value
        }
        if (void 0 === a) {
          let e = n6(t, o)
          ;((r += `&#x${e.toString(16)};`), e !== s && o++, (n = o + 1))
        } else ((r += a), (n = o + 1))
      }
      return void 0 === r ? t : (n < i && (r += t.substr(n)), r)
    }
    function il(e, t = O.XML) {
      let { mode: r = N.Extensive, level: n = O.XML } = "number" == typeof t ? { level: t } : t
      switch (r) {
        case N.UTF8:
          return ie(e)
        case N.Attribute:
          return it(e)
        case N.Text:
          return ir(e)
        case N.ASCII:
          return n === O.HTML ? ia(is, e) : n9(e)
        case N.Extensive:
        default:
          return n === O.HTML ? ia(io, e) : n9(e)
      }
    }
    ;(((C = O || (O = {}))[(C.XML = 0)] = "XML"),
      (C[(C.HTML = 1)] = "HTML"),
      ((I = N || (N = {}))[(I.UTF8 = 0)] = "UTF8"),
      (I[(I.ASCII = 1)] = "ASCII"),
      (I[(I.Extensive = 2)] = "Extensive"),
      (I[(I.Attribute = 3)] = "Attribute"),
      (I[(I.Text = 4)] = "Text"))
    var iu = class {
        constructor(e = null, t) {
          ;((this.parentNode = e),
            (this.childNodes = []),
            Object.defineProperty(this, "range", {
              enumerable: !1,
              writable: !0,
              configurable: !0,
              value: null != t ? t : [-1, -1],
            }))
        }
        remove() {
          if (this.parentNode) {
            let e = this.parentNode.childNodes
            ;((this.parentNode.childNodes = e.filter((e) => this !== e)), (this.parentNode = null))
          }
          return this
        }
        get innerText() {
          return this.rawText
        }
        get textContent() {
          return n5(this.rawText)
        }
        set textContent(e) {
          this.rawText = il(e)
        }
      },
      ic =
        (((E = ic || {})[(E.ELEMENT_NODE = 1)] = "ELEMENT_NODE"),
        (E[(E.TEXT_NODE = 3)] = "TEXT_NODE"),
        (E[(E.COMMENT_NODE = 8)] = "COMMENT_NODE"),
        E),
      iA = class e extends iu {
        clone() {
          return new e(this.rawText, null, void 0, this.rawTagName)
        }
        constructor(e, t = null, r, n = "!--") {
          ;(super(t, r), (this.rawText = e), (this.rawTagName = n), (this.nodeType = 8))
        }
        get text() {
          return this.rawText
        }
        toString() {
          return `\x3c!--${this.rawText}--\x3e`
        }
      }
    ;(((B = Q || (Q = {})).Root = "root"),
      (B.Text = "text"),
      (B.Directive = "directive"),
      (B.Comment = "comment"),
      (B.Script = "script"),
      (B.Style = "style"),
      (B.Tag = "tag"),
      (B.CDATA = "cdata"),
      (B.Doctype = "doctype"))
    let id = Q.Root,
      ih = Q.Text,
      ip = Q.Directive,
      ig = Q.Comment,
      im = Q.Script,
      iy = Q.Style,
      ib = Q.Tag,
      iv = Q.CDATA,
      iw = Q.Doctype
    function ik(e, t) {
      var r = Object.keys(e)
      if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e)
        ;(t &&
          (n = n.filter(function (t) {
            return Object.getOwnPropertyDescriptor(e, t).enumerable
          })),
          r.push.apply(r, n))
      }
      return r
    }
    function ix(e) {
      for (var t = 1; t < arguments.length; t++) {
        var r = null != arguments[t] ? arguments[t] : {}
        t % 2
          ? ik(Object(r), !0).forEach(function (t) {
              n2(e, t, r[t])
            })
          : Object.getOwnPropertyDescriptors
            ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
            : ik(Object(r)).forEach(function (t) {
                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
              })
      }
      return e
    }
    function iC(e) {
      return e.type === Q.Tag || e.type === Q.Script || e.type === Q.Style
    }
    function iI(e) {
      return e.type === Q.CDATA
    }
    function iE(e) {
      return e.type === Q.Text
    }
    function iB(e) {
      return e.type === Q.Comment
    }
    function iS(e) {
      return e.type === Q.Root
    }
    function iD(e) {
      return Object.prototype.hasOwnProperty.call(e, "children")
    }
    let iF = /["&'<>$\x80-\uFFFF]/g,
      iT = new Map([
        [34, "&quot;"],
        [38, "&amp;"],
        [39, "&apos;"],
        [60, "&lt;"],
        [62, "&gt;"],
      ]),
      iR =
        null != String.prototype.codePointAt
          ? (e, t) => e.codePointAt(t)
          : (e, t) =>
              (64512 & e.charCodeAt(t)) == 55296
                ? (e.charCodeAt(t) - 55296) * 1024 + e.charCodeAt(t + 1) - 56320 + 65536
                : e.charCodeAt(t)
    function i_(e) {
      let t,
        r = "",
        n = 0
      for (; null !== (t = iF.exec(e));) {
        let i = t.index,
          o = e.charCodeAt(i),
          s = iT.get(o)
        void 0 !== s
          ? ((r += e.substring(n, i) + s), (n = i + 1))
          : ((r += `${e.substring(n, i)}&#x${iR(e, i).toString(16)};`),
            (n = iF.lastIndex += Number((64512 & o) == 55296)))
      }
      return r + e.substr(n)
    }
    function iO(e, t) {
      return function (r) {
        let n,
          i = 0,
          o = ""
        for (; (n = e.exec(r));)
          (i !== n.index && (o += r.substring(i, n.index)), (o += t.get(n[0].charCodeAt(0))), (i = n.index + 1))
        return o + r.substring(i)
      }
    }
    let iN = iO(
        /["&\u00A0]/g,
        new Map([
          [34, "&quot;"],
          [38, "&amp;"],
          [160, "&nbsp;"],
        ]),
      ),
      iQ = iO(
        /[&<>\u00A0]/g,
        new Map([
          [38, "&amp;"],
          [60, "&lt;"],
          [62, "&gt;"],
          [160, "&nbsp;"],
        ]),
      ),
      iz = new Map(
        [
          "altGlyph",
          "altGlyphDef",
          "altGlyphItem",
          "animateColor",
          "animateMotion",
          "animateTransform",
          "clipPath",
          "feBlend",
          "feColorMatrix",
          "feComponentTransfer",
          "feComposite",
          "feConvolveMatrix",
          "feDiffuseLighting",
          "feDisplacementMap",
          "feDistantLight",
          "feDropShadow",
          "feFlood",
          "feFuncA",
          "feFuncB",
          "feFuncG",
          "feFuncR",
          "feGaussianBlur",
          "feImage",
          "feMerge",
          "feMergeNode",
          "feMorphology",
          "feOffset",
          "fePointLight",
          "feSpecularLighting",
          "feSpotLight",
          "feTile",
          "feTurbulence",
          "foreignObject",
          "glyphRef",
          "linearGradient",
          "radialGradient",
          "textPath",
        ].map((e) => [e.toLowerCase(), e]),
      ),
      iL = new Map(
        [
          "definitionURL",
          "attributeName",
          "attributeType",
          "baseFrequency",
          "baseProfile",
          "calcMode",
          "clipPathUnits",
          "diffuseConstant",
          "edgeMode",
          "filterUnits",
          "glyphRef",
          "gradientTransform",
          "gradientUnits",
          "kernelMatrix",
          "kernelUnitLength",
          "keyPoints",
          "keySplines",
          "keyTimes",
          "lengthAdjust",
          "limitingConeAngle",
          "markerHeight",
          "markerUnits",
          "markerWidth",
          "maskContentUnits",
          "maskUnits",
          "numOctaves",
          "pathLength",
          "patternContentUnits",
          "patternTransform",
          "patternUnits",
          "pointsAtX",
          "pointsAtY",
          "pointsAtZ",
          "preserveAlpha",
          "preserveAspectRatio",
          "primitiveUnits",
          "refX",
          "refY",
          "repeatCount",
          "repeatDur",
          "requiredExtensions",
          "requiredFeatures",
          "specularConstant",
          "specularExponent",
          "spreadMethod",
          "startOffset",
          "stdDeviation",
          "stitchTiles",
          "surfaceScale",
          "systemLanguage",
          "tableValues",
          "targetX",
          "targetY",
          "textLength",
          "viewBox",
          "viewTarget",
          "xChannelSelector",
          "yChannelSelector",
          "zoomAndPan",
        ].map((e) => [e.toLowerCase(), e]),
      ),
      iW = new Set(["style", "script", "xmp", "iframe", "noembed", "noframes", "plaintext", "noscript"])
    function iP(e) {
      return e.replace(/"/g, "&quot;")
    }
    let iU = new Set([
      "area",
      "base",
      "basefont",
      "br",
      "col",
      "command",
      "embed",
      "frame",
      "hr",
      "img",
      "input",
      "isindex",
      "keygen",
      "link",
      "meta",
      "param",
      "source",
      "track",
      "wbr",
    ])
    function iG(e, t = {}) {
      let r = "length" in e ? e : [e],
        n = ""
      for (let e = 0; e < r.length; e++)
        n += (function (e, t) {
          var r, n, i
          switch (e.type) {
            case id:
              return iG(e.children, t)
            case iw:
            case ip:
              return ((r = e), `<${r.data}>`)
            case ig:
              return ((n = e), `\x3c!--${n.data}--\x3e`)
            case iv:
              return ((i = e), `<![CDATA[${i.children[0].data}]]>`)
            case im:
            case iy:
            case ib:
              return (function (e, t) {
                var r
                ;("foreign" === t.xmlMode &&
                  ((e.name = null != (r = iz.get(e.name)) ? r : e.name),
                  e.parent && iZ.has(e.parent.name) && (t = ix(ix({}, t), {}, { xmlMode: !1 }))),
                  !t.xmlMode && iK.has(e.name) && (t = ix(ix({}, t), {}, { xmlMode: "foreign" })))
                let n = `<${e.name}`,
                  i = (function (e, t) {
                    var r
                    if (!e) return
                    let n =
                      (null != (r = t.encodeEntities) ? r : t.decodeEntities) === !1
                        ? iP
                        : t.xmlMode || "utf8" !== t.encodeEntities
                          ? i_
                          : iN
                    return Object.keys(e)
                      .map((r) => {
                        var i, o
                        let s = null != (i = e[r]) ? i : ""
                        return ("foreign" === t.xmlMode && (r = null != (o = iL.get(r)) ? o : r),
                        t.emptyAttrs || t.xmlMode || "" !== s)
                          ? `${r}="${n(s)}"`
                          : r
                      })
                      .join(" ")
                  })(e.attribs, t)
                return (
                  i && (n += ` ${i}`),
                  0 === e.children.length &&
                  (t.xmlMode ? !1 !== t.selfClosingTags : t.selfClosingTags && iU.has(e.name))
                    ? (t.xmlMode || (n += " "), (n += "/>"))
                    : ((n += ">"),
                      e.children.length > 0 && (n += iG(e.children, t)),
                      (t.xmlMode || !iU.has(e.name)) && (n += `</${e.name}>`)),
                  n
                )
              })(e, t)
            case ih:
              return (function (e, t) {
                var r
                let n = e.data || ""
                return (
                  (null != (r = t.encodeEntities) ? r : t.decodeEntities) === !1 ||
                    (!t.xmlMode && e.parent && iW.has(e.parent.name)) ||
                    (n = t.xmlMode || "utf8" !== t.encodeEntities ? i_(n) : iQ(n)),
                  n
                )
              })(e, t)
          }
        })(r[e], t)
      return n
    }
    let iZ = new Set(["mi", "mo", "mn", "ms", "mtext", "annotation-xml", "foreignObject", "desc", "title"]),
      iK = new Set(["svg", "math"])
    function ij(e, t) {
      return iG(e, t)
    }
    function iH(e, t) {
      return iD(e) ? e.children.map((e) => iG(e, t)).join("") : ""
    }
    function iM(e) {
      return Array.isArray(e) ? e.map(iM).join("") : iD(e) && !iB(e) ? iM(e.children) : iE(e) ? e.data : ""
    }
    function iY(e) {
      return iD(e) ? e.children : []
    }
    function iJ(e) {
      return e.parent || null
    }
    function iq(e) {
      let t = iJ(e)
      if (null != t) return iY(t)
      let r = [e],
        { prev: n, next: i } = e
      for (; null != n;) (r.unshift(n), ({ prev: n } = n))
      for (; null != i;) (r.push(i), ({ next: i } = i))
      return r
    }
    function iV(e, t) {
      var r
      return null == (r = e.attribs) ? void 0 : r[t]
    }
    function iX(e, t) {
      return null != e.attribs && Object.prototype.hasOwnProperty.call(e.attribs, t) && null != e.attribs[t]
    }
    function i$(e) {
      return e.name
    }
    function i0(e) {
      let { next: t } = e
      for (; null !== t && !iC(t);) ({ next: t } = t)
      return t
    }
    function i1(e) {
      let { prev: t } = e
      for (; null !== t && !iC(t);) ({ prev: t } = t)
      return t
    }
    function i2(e) {
      if ((e.prev && (e.prev.next = e.next), e.next && (e.next.prev = e.prev), e.parent)) {
        let t = e.parent.children,
          r = t.lastIndexOf(e)
        r >= 0 && t.splice(r, 1)
      }
      ;((e.next = null), (e.prev = null), (e.parent = null))
    }
    function i4(e, t) {
      let r = (t.prev = e.prev)
      r && (r.next = t)
      let n = (t.next = e.next)
      n && (n.prev = t)
      let i = (t.parent = e.parent)
      if (i) {
        let r = i.children
        ;((r[r.lastIndexOf(e)] = t), (e.parent = null))
      }
    }
    function i3(e, t) {
      if ((i2(t), (t.next = null), (t.parent = e), e.children.push(t) > 1)) {
        let r = e.children[e.children.length - 2]
        ;((r.next = t), (t.prev = r))
      } else t.prev = null
    }
    function i5(e, t) {
      i2(t)
      let { parent: r } = e,
        n = e.next
      if (((t.next = n), (t.prev = e), (e.next = t), (t.parent = r), n)) {
        if (((n.prev = t), r)) {
          let e = r.children
          e.splice(e.lastIndexOf(n), 0, t)
        }
      } else r && r.children.push(t)
    }
    function i8(e, t) {
      if ((i2(t), (t.parent = e), (t.prev = null), 1 !== e.children.unshift(t))) {
        let r = e.children[1]
        ;((r.prev = t), (t.next = r))
      } else t.next = null
    }
    function i6(e, t) {
      i2(t)
      let { parent: r } = e
      if (r) {
        let n = r.children
        n.splice(n.indexOf(e), 0, t)
      }
      ;(e.prev && (e.prev.next = t), (t.parent = r), (t.prev = e.prev), (t.next = e), (e.prev = t))
    }
    function i9(e, t, r = !0, n = 1 / 0) {
      return i7(e, Array.isArray(t) ? t : [t], r, n)
    }
    function i7(e, t, r, n) {
      let i = [],
        o = [Array.isArray(t) ? t : [t]],
        s = [0]
      for (;;) {
        if (s[0] >= o[0].length) {
          if (1 === s.length) return i
          ;(o.shift(), s.shift())
          continue
        }
        let t = o[0][s[0]++]
        if (e(t) && (i.push(t), --n <= 0)) return i
        r && iD(t) && t.children.length > 0 && (s.unshift(0), o.unshift(t.children))
      }
    }
    function oe(e, t) {
      return t.find(e)
    }
    function ot(e, t, r = !0) {
      let n = Array.isArray(t) ? t : [t]
      for (let t = 0; t < n.length; t++) {
        let i = n[t]
        if (iC(i) && e(i)) return i
        if (r && iD(i) && i.children.length > 0) {
          let t = ot(e, i.children, !0)
          if (t) return t
        }
      }
      return null
    }
    function or(e, t) {
      let r = [],
        n = [Array.isArray(t) ? t : [t]],
        i = [0]
      for (;;) {
        if (i[0] >= n[0].length) {
          if (1 === n.length) return r
          ;(n.shift(), i.shift())
          continue
        }
        let t = n[0][i[0]++]
        ;(iC(t) && e(t) && r.push(t), iD(t) && t.children.length > 0 && (i.unshift(0), n.unshift(t.children)))
      }
    }
    let on = {
      tag_name: (e) =>
        "function" == typeof e ? (t) => iC(t) && e(t.name) : "*" === e ? iC : (t) => iC(t) && t.name === e,
      tag_type: (e) => ("function" == typeof e ? (t) => e(t.type) : (t) => t.type === e),
      tag_contains: (e) => ("function" == typeof e ? (t) => iE(t) && e(t.data) : (t) => iE(t) && t.data === e),
    }
    function oi(e, t) {
      return "function" == typeof t ? (r) => iC(r) && t(r.attribs[e]) : (r) => iC(r) && r.attribs[e] === t
    }
    function oo(e, t) {
      return (r) => e(r) || t(r)
    }
    function os(e) {
      let t = Object.keys(e).map((t) => {
        let r = e[t]
        return Object.prototype.hasOwnProperty.call(on, t) ? on[t](r) : oi(t, r)
      })
      return 0 === t.length ? null : t.reduce(oo)
    }
    function oa(e, t) {
      let r = os(e)
      return !r || r(t)
    }
    function ol(e, t, r, n = 1 / 0) {
      let i = os(e)
      return i ? i9(i, t, r, n) : []
    }
    function ou(e, t, r = !0) {
      return (Array.isArray(t) || (t = [t]), ot(oi("id", e), t, r))
    }
    function oc(e, t, r = !0, n = 1 / 0) {
      return i9(on.tag_name(e), t, r, n)
    }
    function oA(e, t, r = !0, n = 1 / 0) {
      return i9(oi("class", e), t, r, n)
    }
    function od(e, t, r = !0, n = 1 / 0) {
      return i9(on.tag_type(e), t, r, n)
    }
    function oh(e) {
      let t = e.length
      for (; --t >= 0;) {
        let r = e[t]
        if (t > 0 && e.lastIndexOf(r, t - 1) >= 0) {
          e.splice(t, 1)
          continue
        }
        for (let n = r.parent; n; n = n.parent)
          if (e.includes(n)) {
            e.splice(t, 1)
            break
          }
      }
      return e
    }
    function op(e, t) {
      let r = [],
        n = []
      if (e === t) return 0
      let i = iD(e) ? e : e.parent
      for (; i;) (r.unshift(i), (i = i.parent))
      for (i = iD(t) ? t : t.parent; i;) (n.unshift(i), (i = i.parent))
      let o = Math.min(r.length, n.length),
        s = 0
      for (; s < o && r[s] === n[s];) s++
      if (0 === s) return z.DISCONNECTED
      let a = r[s - 1],
        l = a.children,
        u = r[s],
        c = n[s]
      return l.indexOf(u) > l.indexOf(c)
        ? a === t
          ? z.FOLLOWING | z.CONTAINED_BY
          : z.FOLLOWING
        : a === e
          ? z.PRECEDING | z.CONTAINS
          : z.PRECEDING
    }
    function of(e) {
      return (
        (e = e.filter((e, t, r) => !r.includes(e, t + 1))).sort((e, t) => {
          let r = op(e, t)
          return r & z.PRECEDING ? -1 : r & z.FOLLOWING ? 1 : 0
        }),
        e
      )
    }
    function og(e) {
      var t, r, n, i
      let o,
        s,
        a,
        l,
        u,
        c,
        A,
        d = ov(ox, e)
      return d
        ? "feed" === d.name
          ? ((s = {
              type: "atom",
              items: oc("entry", (o = d.children)).map((e) => {
                var t
                let { children: r } = e,
                  n = { media: ob(r) }
                ;(ok(n, "id", "id", r), ok(n, "title", "title", r))
                let i = null == (t = ov("link", r)) ? void 0 : t.attribs.href
                i && (n.link = i)
                let o = ow("summary", r) || ow("content", r)
                o && (n.description = o)
                let s = ow("updated", r)
                return (s && (n.pubDate = new Date(s)), n)
              }),
            }),
            ok(s, "id", "id", o),
            ok(s, "title", "title", o),
            (a = null == (t = ov("link", o)) ? void 0 : t.attribs.href) && (s.link = a),
            ok(s, "description", "subtitle", o),
            (l = ow("updated", o)) && (s.updated = new Date(l)),
            ok(s, "author", "email", o, !0),
            s)
          : ((u = null != (i = null == (n = ov("channel", (r = d).children)) ? void 0 : n.children) ? i : []),
            (c = {
              type: r.name.substr(0, 3),
              id: "",
              items: oc("item", r.children).map((e) => {
                let { children: t } = e,
                  r = { media: ob(t) }
                ;(ok(r, "id", "guid", t),
                  ok(r, "title", "title", t),
                  ok(r, "link", "link", t),
                  ok(r, "description", "description", t))
                let n = ow("pubDate", t) || ow("dc:date", t)
                return (n && (r.pubDate = new Date(n)), r)
              }),
            }),
            ok(c, "title", "title", u),
            ok(c, "link", "link", u),
            ok(c, "description", "description", u),
            (A = ow("lastBuildDate", u)) && (c.updated = new Date(A)),
            ok(c, "author", "managingEditor", u, !0),
            c)
        : null
    }
    ;(((S = z || (z = {}))[(S.DISCONNECTED = 1)] = "DISCONNECTED"),
      (S[(S.PRECEDING = 2)] = "PRECEDING"),
      (S[(S.FOLLOWING = 4)] = "FOLLOWING"),
      (S[(S.CONTAINS = 8)] = "CONTAINS"),
      (S[(S.CONTAINED_BY = 16)] = "CONTAINED_BY"))
    let om = ["url", "type", "lang"],
      oy = ["fileSize", "bitrate", "framerate", "samplingrate", "channels", "duration", "height", "width"]
    function ob(e) {
      return oc("media:content", e).map((e) => {
        let { attribs: t } = e,
          r = { medium: t.medium, isDefault: !!t.isDefault }
        for (let e of om) t[e] && (r[e] = t[e])
        for (let e of oy) t[e] && (r[e] = parseInt(t[e], 10))
        return (t.expression && (r.expression = t.expression), r)
      })
    }
    function ov(e, t) {
      return oc(e, t, !0, 1)[0]
    }
    function ow(e, t, r = !1) {
      return iM(oc(e, t, r, 1)).trim()
    }
    function ok(e, t, r, n, i = !1) {
      let o = ow(r, n, i)
      o && (e[t] = o)
    }
    function ox(e) {
      return "rss" === e || "feed" === e || "rdf:RDF" === e
    }
    var oC = ((e) => {
        let t = {}
        for (var r in e) nM(t, r, { get: e[r], enumerable: !0 })
        return (nM(t, Symbol.toStringTag, { value: "Module" }), t)
      })({
        DocumentPosition: () => z,
        append: () => i5,
        appendChild: () => i3,
        compareDocumentPosition: () => op,
        existsOne: () =>
          function e(t, r) {
            return (Array.isArray(r) ? r : [r]).some((r) => (iC(r) && t(r)) || (iD(r) && e(t, r.children)))
          },
        filter: () => i9,
        find: () => i7,
        findAll: () => or,
        findOne: () => ot,
        findOneChild: () => oe,
        getAttributeValue: () => iV,
        getChildren: () => iY,
        getElementById: () => ou,
        getElements: () => ol,
        getElementsByClassName: () => oA,
        getElementsByTagName: () => oc,
        getElementsByTagType: () => od,
        getFeed: () => og,
        getInnerHTML: () => iH,
        getName: () => i$,
        getOuterHTML: () => ij,
        getParent: () => iJ,
        getSiblings: () => iq,
        getText: () =>
          function e(t) {
            return Array.isArray(t)
              ? t.map(e).join("")
              : iC(t)
                ? "br" === t.name
                  ? "\n"
                  : e(t.children)
                : iI(t)
                  ? e(t.children)
                  : iE(t)
                    ? t.data
                    : ""
          },
        hasAttrib: () => iX,
        hasChildren: () => iD,
        innerText: () =>
          function e(t) {
            return Array.isArray(t)
              ? t.map(e).join("")
              : iD(t) && (t.type === Q.Tag || iI(t))
                ? e(t.children)
                : iE(t)
                  ? t.data
                  : ""
          },
        isCDATA: () => iI,
        isComment: () => iB,
        isDocument: () => iS,
        isTag: () => iC,
        isText: () => iE,
        nextElementSibling: () => i0,
        prepend: () => i6,
        prependChild: () => i8,
        prevElementSibling: () => i1,
        removeElement: () => i2,
        removeSubsets: () => oh,
        replaceElement: () => i4,
        testElement: () => oa,
        textContent: () => iM,
        uniqueSort: () => of,
      }),
      oI = nX((e, t) => {
        t.exports = {
          trueFunc: function () {
            return !0
          },
          falseFunc: function () {
            return !1
          },
        }
      }),
      oE = nX((e) => {
        var t, r
        ;(Object.defineProperty(e, "__esModule", { value: !0 }),
          (e.AttributeAction = e.IgnoreCaseMode = e.SelectorType = void 0),
          ((t = e.SelectorType || (e.SelectorType = {})).Attribute = "attribute"),
          (t.Pseudo = "pseudo"),
          (t.PseudoElement = "pseudo-element"),
          (t.Tag = "tag"),
          (t.Universal = "universal"),
          (t.Adjacent = "adjacent"),
          (t.Child = "child"),
          (t.Descendant = "descendant"),
          (t.Parent = "parent"),
          (t.Sibling = "sibling"),
          (t.ColumnCombinator = "column-combinator"),
          (e.IgnoreCaseMode = { Unknown: null, QuirksMode: "quirks", IgnoreCase: !0, CaseSensitive: !1 }),
          ((r = e.AttributeAction || (e.AttributeAction = {})).Any = "any"),
          (r.Element = "element"),
          (r.End = "end"),
          (r.Equals = "equals"),
          (r.Exists = "exists"),
          (r.Hyphen = "hyphen"),
          (r.Not = "not"),
          (r.Start = "start"))
      }),
      oB = nX((e) => {
        ;(Object.defineProperty(e, "__esModule", { value: !0 }), (e.parse = e.isTraversal = void 0))
        var t = oE(),
          r = /^[^\\#]?(?:\\(?:[\da-f]{1,6}\s?|.)|[\w\-\u00b0-\uFFFF])+/,
          n = /\\([\da-f]{1,6}\s?|(\s)|.)/gi,
          i = new Map([
            [126, t.AttributeAction.Element],
            [94, t.AttributeAction.Start],
            [36, t.AttributeAction.End],
            [42, t.AttributeAction.Any],
            [33, t.AttributeAction.Not],
            [124, t.AttributeAction.Hyphen],
          ]),
          o = new Set(["has", "not", "matches", "is", "where", "host", "host-context"])
        function s(e) {
          switch (e.type) {
            case t.SelectorType.Adjacent:
            case t.SelectorType.Child:
            case t.SelectorType.Descendant:
            case t.SelectorType.Parent:
            case t.SelectorType.Sibling:
            case t.SelectorType.ColumnCombinator:
              return !0
            default:
              return !1
          }
        }
        e.isTraversal = s
        var a = new Set(["contains", "icontains"])
        function l(e, t, r) {
          var n = parseInt(t, 16) - 65536
          return n != n || r
            ? t
            : n < 0
              ? String.fromCharCode(n + 65536)
              : String.fromCharCode((n >> 10) | 55296, (1023 & n) | 56320)
        }
        function u(e) {
          return e.replace(n, l)
        }
        function c(e) {
          return 39 === e || 34 === e
        }
        function A(e) {
          return 32 === e || 9 === e || 10 === e || 12 === e || 13 === e
        }
        e.parse = function (e) {
          var n = [],
            l = (function e(n, l, d) {
              var h = []
              function p(e) {
                var t = l.slice(d + e).match(r)
                if (!t) throw Error("Expected name, found ".concat(l.slice(d)))
                var n = t[0]
                return ((d += e + n.length), u(n))
              }
              function f(e) {
                for (d += e; d < l.length && A(l.charCodeAt(d));) d++
              }
              function g() {
                for (var e = (d += 1), t = 1; t > 0 && d < l.length; d++)
                  40 !== l.charCodeAt(d) || m(d) ? 41 === l.charCodeAt(d) && !m(d) && t-- : t++
                if (t) throw Error("Parenthesis not matched")
                return u(l.slice(e, d - 1))
              }
              function m(e) {
                for (var t = 0; 92 === l.charCodeAt(--e);) t++
                return (1 & t) == 1
              }
              function y() {
                if (h.length > 0 && s(h[h.length - 1])) throw Error("Did not expect successive traversals.")
              }
              function b(e) {
                if (h.length > 0 && h[h.length - 1].type === t.SelectorType.Descendant) {
                  h[h.length - 1].type = e
                  return
                }
                ;(y(), h.push({ type: e }))
              }
              function v(e, r) {
                h.push({
                  type: t.SelectorType.Attribute,
                  name: e,
                  action: r,
                  value: p(1),
                  namespace: null,
                  ignoreCase: "quirks",
                })
              }
              function w() {
                if ((h.length && h[h.length - 1].type === t.SelectorType.Descendant && h.pop(), 0 === h.length))
                  throw Error("Empty sub-selector")
                n.push(h)
              }
              if ((f(0), l.length === d)) return d
              e: for (; d < l.length;) {
                var k = l.charCodeAt(d)
                switch (k) {
                  case 32:
                  case 9:
                  case 10:
                  case 12:
                  case 13:
                    ;((0 === h.length || h[0].type !== t.SelectorType.Descendant) &&
                      (y(), h.push({ type: t.SelectorType.Descendant })),
                      f(1))
                    break
                  case 62:
                    ;(b(t.SelectorType.Child), f(1))
                    break
                  case 60:
                    ;(b(t.SelectorType.Parent), f(1))
                    break
                  case 126:
                    ;(b(t.SelectorType.Sibling), f(1))
                    break
                  case 43:
                    ;(b(t.SelectorType.Adjacent), f(1))
                    break
                  case 46:
                    v("class", t.AttributeAction.Element)
                    break
                  case 35:
                    v("id", t.AttributeAction.Equals)
                    break
                  case 91:
                    f(1)
                    var x = void 0,
                      C = null
                    ;(124 === l.charCodeAt(d)
                      ? (x = p(1))
                      : l.startsWith("*|", d)
                        ? ((C = "*"), (x = p(2)))
                        : ((x = p(0)), 124 === l.charCodeAt(d) && 61 !== l.charCodeAt(d + 1) && ((C = x), (x = p(1)))),
                      f(0))
                    var I = t.AttributeAction.Exists,
                      E = i.get(l.charCodeAt(d))
                    if (E) {
                      if (((I = E), 61 !== l.charCodeAt(d + 1))) throw Error("Expected `=`")
                      f(2)
                    } else 61 === l.charCodeAt(d) && ((I = t.AttributeAction.Equals), f(1))
                    var B = "",
                      S = null
                    if ("exists" !== I) {
                      if (c(l.charCodeAt(d))) {
                        for (var D = l.charCodeAt(d), F = d + 1; F < l.length && (l.charCodeAt(F) !== D || m(F));)
                          F += 1
                        if (l.charCodeAt(F) !== D) throw Error("Attribute value didn't end")
                        ;((B = u(l.slice(d + 1, F))), (d = F + 1))
                      } else {
                        for (var T = d; d < l.length && ((!A(l.charCodeAt(d)) && 93 !== l.charCodeAt(d)) || m(d));)
                          d += 1
                        B = u(l.slice(T, d))
                      }
                      f(0)
                      var R = 32 | l.charCodeAt(d)
                      115 === R ? ((S = !1), f(1)) : 105 === R && ((S = !0), f(1))
                    }
                    if (93 !== l.charCodeAt(d)) throw Error("Attribute selector didn't terminate")
                    d += 1
                    var _ = {
                      type: t.SelectorType.Attribute,
                      name: x,
                      action: I,
                      value: B,
                      namespace: C,
                      ignoreCase: S,
                    }
                    h.push(_)
                    break
                  case 58:
                    if (58 === l.charCodeAt(d + 1)) {
                      h.push({
                        type: t.SelectorType.PseudoElement,
                        name: p(2).toLowerCase(),
                        data: 40 === l.charCodeAt(d) ? g() : null,
                      })
                      continue
                    }
                    var O = p(1).toLowerCase(),
                      N = null
                    if (40 === l.charCodeAt(d))
                      if (o.has(O)) {
                        if (c(l.charCodeAt(d + 1))) throw Error("Pseudo-selector ".concat(O, " cannot be quoted"))
                        if (((d = e((N = []), l, d + 1)), 41 !== l.charCodeAt(d)))
                          throw Error("Missing closing parenthesis in :".concat(O, " (").concat(l, ")"))
                        d += 1
                      } else {
                        if (((N = g()), a.has(O))) {
                          var Q = N.charCodeAt(0)
                          Q === N.charCodeAt(N.length - 1) && c(Q) && (N = N.slice(1, -1))
                        }
                        N = u(N)
                      }
                    h.push({ type: t.SelectorType.Pseudo, name: O, data: N })
                    break
                  case 44:
                    ;(w(), (h = []), f(1))
                    break
                  default:
                    if (l.startsWith("/*", d)) {
                      var z = l.indexOf("*/", d + 2)
                      if (z < 0) throw Error("Comment was not terminated")
                      ;((d = z + 2), 0 === h.length && f(0))
                      break
                    }
                    var C = null,
                      L = void 0
                    if (42 === k) ((d += 1), (L = "*"))
                    else if (124 === k) {
                      if (((L = ""), 124 === l.charCodeAt(d + 1))) {
                        ;(b(t.SelectorType.ColumnCombinator), f(2))
                        break
                      }
                    } else if (r.test(l.slice(d))) L = p(0)
                    else break e
                    ;(124 === l.charCodeAt(d) &&
                      124 !== l.charCodeAt(d + 1) &&
                      ((C = L), 42 === l.charCodeAt(d + 1) ? ((L = "*"), (d += 2)) : (L = p(1))),
                      h.push(
                        "*" === L
                          ? { type: t.SelectorType.Universal, namespace: C }
                          : { type: t.SelectorType.Tag, name: L, namespace: C },
                      ))
                }
              }
              return (w(), d)
            })(n, "".concat(e), 0)
          if (l < e.length) throw Error("Unmatched selector: ".concat(e.slice(l)))
          return n
        }
      }),
      oS = nX((e) => {
        var t =
          (e && e.__spreadArray) ||
          function (e, t, r) {
            if (r || 2 == arguments.length)
              for (var n, i = 0, o = t.length; i < o; i++)
                (!n && i in t) || (n || (n = Array.prototype.slice.call(t, 0, i)), (n[i] = t[i]))
            return e.concat(n || Array.prototype.slice.call(t))
          }
        ;(Object.defineProperty(e, "__esModule", { value: !0 }), (e.stringify = void 0))
        var r = oE(),
          n = ["\\", '"'],
          i = t(t([], n, !0), ["(", ")"], !1),
          o = new Set(
            n.map(function (e) {
              return e.charCodeAt(0)
            }),
          ),
          s = new Set(
            i.map(function (e) {
              return e.charCodeAt(0)
            }),
          ),
          a = new Set(
            t(t([], i, !0), ["~", "^", "$", "*", "+", "!", "|", ":", "[", "]", " ", "."], !1).map(function (e) {
              return e.charCodeAt(0)
            }),
          )
        function l(e) {
          return e
            .map(function (e) {
              return e.map(u).join("")
            })
            .join(", ")
        }
        function u(e, t, n) {
          switch (e.type) {
            case r.SelectorType.Child:
              return 0 === t ? "> " : " > "
            case r.SelectorType.Parent:
              return 0 === t ? "< " : " < "
            case r.SelectorType.Sibling:
              return 0 === t ? "~ " : " ~ "
            case r.SelectorType.Adjacent:
              return 0 === t ? "+ " : " + "
            case r.SelectorType.Descendant:
              return " "
            case r.SelectorType.ColumnCombinator:
              return 0 === t ? "|| " : " || "
            case r.SelectorType.Universal:
              return "*" === e.namespace && t + 1 < n.length && "name" in n[t + 1] ? "" : "".concat(A(e.namespace), "*")
            case r.SelectorType.Tag:
              return c(e)
            case r.SelectorType.PseudoElement:
              return "::".concat(d(e.name, a)).concat(null === e.data ? "" : "(".concat(d(e.data, s), ")"))
            case r.SelectorType.Pseudo:
              return ":"
                .concat(d(e.name, a))
                .concat(null === e.data ? "" : "(".concat("string" == typeof e.data ? d(e.data, s) : l(e.data), ")"))
            case r.SelectorType.Attribute:
              if ("id" === e.name && e.action === r.AttributeAction.Equals && "quirks" === e.ignoreCase && !e.namespace)
                return "#".concat(d(e.value, a))
              if (
                "class" === e.name &&
                e.action === r.AttributeAction.Element &&
                "quirks" === e.ignoreCase &&
                !e.namespace
              )
                return ".".concat(d(e.value, a))
              var i = c(e)
              if (e.action === r.AttributeAction.Exists) return "[".concat(i, "]")
              return "["
                .concat(i)
                .concat(
                  (function (e) {
                    switch (e) {
                      case r.AttributeAction.Equals:
                        return ""
                      case r.AttributeAction.Element:
                        return "~"
                      case r.AttributeAction.Start:
                        return "^"
                      case r.AttributeAction.End:
                        return "$"
                      case r.AttributeAction.Any:
                        return "*"
                      case r.AttributeAction.Not:
                        return "!"
                      case r.AttributeAction.Hyphen:
                        return "|"
                      case r.AttributeAction.Exists:
                        throw Error("Shouldn't be here")
                    }
                  })(e.action),
                  '="',
                )
                .concat(d(e.value, o), '"')
                .concat(null === e.ignoreCase ? "" : e.ignoreCase ? " i" : " s", "]")
          }
        }
        function c(e) {
          return "".concat(A(e.namespace)).concat(d(e.name, a))
        }
        function A(e) {
          return null !== e ? "".concat("*" === e ? "*" : d(e, a), "|") : ""
        }
        function d(e, t) {
          for (var r = 0, n = "", i = 0; i < e.length; i++)
            t.has(e.charCodeAt(i)) && ((n += "".concat(e.slice(r, i), "\\").concat(e.charAt(i))), (r = i + 1))
          return n.length > 0 ? n + e.slice(r) : e
        }
        e.stringify = l
      }),
      oD = nX((e) => {
        var t =
            (e && e.__createBinding) ||
            (Object.create
              ? function (e, t, r, n) {
                  void 0 === n && (n = r)
                  var i = Object.getOwnPropertyDescriptor(t, r)
                  ;((!i || ("get" in i ? !t.__esModule : i.writable || i.configurable)) &&
                    (i = {
                      enumerable: !0,
                      get: function () {
                        return t[r]
                      },
                    }),
                    Object.defineProperty(e, n, i))
                }
              : function (e, t, r, n) {
                  ;(void 0 === n && (n = r), (e[n] = t[r]))
                }),
          r =
            (e && e.__exportStar) ||
            function (e, r) {
              for (var n in e) "default" === n || Object.prototype.hasOwnProperty.call(r, n) || t(r, e, n)
            }
        ;(Object.defineProperty(e, "__esModule", { value: !0 }),
          (e.stringify = e.parse = e.isTraversal = void 0),
          r(oE(), e))
        var n = oB()
        ;(Object.defineProperty(e, "isTraversal", {
          enumerable: !0,
          get: function () {
            return n.isTraversal
          },
        }),
          Object.defineProperty(e, "parse", {
            enumerable: !0,
            get: function () {
              return n.parse
            },
          }))
        var i = oS()
        Object.defineProperty(e, "stringify", {
          enumerable: !0,
          get: function () {
            return i.stringify
          },
        })
      }),
      oF = ((e, t, r) => {
        if ((t && "object" == typeof t) || "function" == typeof t)
          for (var n, i = nJ(t), o = 0, s = i.length; o < s; o++)
            ((n = i[o]),
              nV.call(e, n) ||
                void 0 === n ||
                nM(e, n, { get: ((e) => t[e]).bind(null, n), enumerable: !(r = nY(t, n)) || r.enumerable }))
        return e
      })(nM(null != (a = oI()) ? nH(nq(a)) : {}, "default", { value: a, enumerable: !0 }), a),
      oT = oD()
    let oR = new Map([
      [oT.SelectorType.Universal, 50],
      [oT.SelectorType.Tag, 30],
      [oT.SelectorType.Attribute, 1],
      [oT.SelectorType.Pseudo, 0],
    ])
    function o_(e) {
      return !oR.has(e.type)
    }
    let oO = new Map([
      [oT.AttributeAction.Exists, 10],
      [oT.AttributeAction.Equals, 8],
      [oT.AttributeAction.Not, 7],
      [oT.AttributeAction.Start, 6],
      [oT.AttributeAction.End, 6],
      [oT.AttributeAction.Any, 5],
    ])
    function oN(e) {
      let t = e.map(oQ)
      for (let r = 1; r < e.length; r++) {
        let n = t[r]
        if (!(n < 0))
          for (let i = r - 1; i >= 0 && n < t[i]; i--) {
            let r = e[i + 1]
            ;((e[i + 1] = e[i]), (e[i] = r), (t[i + 1] = t[i]), (t[i] = n))
          }
      }
    }
    function oQ(e) {
      var t, r
      let n = null != (t = oR.get(e.type)) ? t : -1
      return (
        e.type === oT.SelectorType.Attribute
          ? ((n = null != (r = oO.get(e.action)) ? r : 4),
            e.action === oT.AttributeAction.Equals && "id" === e.name && (n = 9),
            e.ignoreCase && (n >>= 1))
          : e.type === oT.SelectorType.Pseudo &&
            (e.data
              ? "has" === e.name || "contains" === e.name
                ? (n = 0)
                : Array.isArray(e.data)
                  ? (n = Math.min(...e.data.map((e) => Math.min(...e.map(oQ))))) < 0 && (n = 0)
                  : (n = 2)
              : (n = 3)),
        n
      )
    }
    let oz = /[-[\]{}()*+?.,\\^$|#\s]/g
    function oL(e) {
      return e.replace(oz, "\\$&")
    }
    let oW = new Set([
      "accept",
      "accept-charset",
      "align",
      "alink",
      "axis",
      "bgcolor",
      "charset",
      "checked",
      "clear",
      "codetype",
      "color",
      "compact",
      "declare",
      "defer",
      "dir",
      "direction",
      "disabled",
      "enctype",
      "face",
      "frame",
      "hreflang",
      "http-equiv",
      "lang",
      "language",
      "link",
      "media",
      "method",
      "multiple",
      "nohref",
      "noresize",
      "noshade",
      "nowrap",
      "readonly",
      "rel",
      "rev",
      "rules",
      "scope",
      "scrolling",
      "selected",
      "shape",
      "target",
      "text",
      "type",
      "valign",
      "valuetype",
      "vlink",
    ])
    function oP(e, t) {
      return "boolean" == typeof e.ignoreCase
        ? e.ignoreCase
        : "quirks" === e.ignoreCase
          ? !!t.quirksMode
          : !t.xmlMode && oW.has(e.name)
    }
    let oU = {
        equals(e, t, r) {
          let { adapter: n } = r,
            { name: i } = t,
            { value: o } = t
          return oP(t, r)
            ? ((o = o.toLowerCase()),
              (t) => {
                let r = n.getAttributeValue(t, i)
                return null != r && r.length === o.length && r.toLowerCase() === o && e(t)
              })
            : (t) => n.getAttributeValue(t, i) === o && e(t)
        },
        hyphen(e, t, r) {
          let { adapter: n } = r,
            { name: i } = t,
            { value: o } = t,
            s = o.length
          return oP(t, r)
            ? ((o = o.toLowerCase()),
              function (t) {
                let r = n.getAttributeValue(t, i)
                return (
                  null != r && (r.length === s || "-" === r.charAt(s)) && r.substr(0, s).toLowerCase() === o && e(t)
                )
              })
            : function (t) {
                let r = n.getAttributeValue(t, i)
                return null != r && (r.length === s || "-" === r.charAt(s)) && r.substr(0, s) === o && e(t)
              }
        },
        element(e, t, r) {
          let { adapter: n } = r,
            { name: i, value: o } = t
          if (/\s/.test(o)) return oF.default.falseFunc
          let s = RegExp(`(?:^|\\s)${oL(o)}(?:$|\\s)`, oP(t, r) ? "i" : "")
          return function (t) {
            let r = n.getAttributeValue(t, i)
            return null != r && r.length >= o.length && s.test(r) && e(t)
          }
        },
        exists:
          (e, { name: t }, { adapter: r }) =>
          (n) =>
            r.hasAttrib(n, t) && e(n),
        start(e, t, r) {
          let { adapter: n } = r,
            { name: i } = t,
            { value: o } = t,
            s = o.length
          return 0 === s
            ? oF.default.falseFunc
            : oP(t, r)
              ? ((o = o.toLowerCase()),
                (t) => {
                  let r = n.getAttributeValue(t, i)
                  return null != r && r.length >= s && r.substr(0, s).toLowerCase() === o && e(t)
                })
              : (t) => {
                  var r
                  return !!(null == (r = n.getAttributeValue(t, i)) ? void 0 : r.startsWith(o)) && e(t)
                }
        },
        end(e, t, r) {
          let { adapter: n } = r,
            { name: i } = t,
            { value: o } = t,
            s = -o.length
          return 0 === s
            ? oF.default.falseFunc
            : oP(t, r)
              ? ((o = o.toLowerCase()),
                (t) => {
                  var r
                  return (null == (r = n.getAttributeValue(t, i)) ? void 0 : r.substr(s).toLowerCase()) === o && e(t)
                })
              : (t) => {
                  var r
                  return !!(null == (r = n.getAttributeValue(t, i)) ? void 0 : r.endsWith(o)) && e(t)
                }
        },
        any(e, t, r) {
          let { adapter: n } = r,
            { name: i, value: o } = t
          if ("" === o) return oF.default.falseFunc
          if (oP(t, r)) {
            let t = RegExp(oL(o), "i")
            return function (r) {
              let s = n.getAttributeValue(r, i)
              return null != s && s.length >= o.length && t.test(s) && e(r)
            }
          }
          return (t) => {
            var r
            return !!(null == (r = n.getAttributeValue(t, i)) ? void 0 : r.includes(o)) && e(t)
          }
        },
        not(e, t, r) {
          let { adapter: n } = r,
            { name: i } = t,
            { value: o } = t
          return "" === o
            ? (t) => !!n.getAttributeValue(t, i) && e(t)
            : oP(t, r)
              ? ((o = o.toLowerCase()),
                (t) => {
                  let r = n.getAttributeValue(t, i)
                  return (null == r || r.length !== o.length || r.toLowerCase() !== o) && e(t)
                })
              : (t) => n.getAttributeValue(t, i) !== o && e(t)
        },
      },
      oG = new Set([9, 10, 12, 13, 32])
    function oZ(e) {
      return (function (e) {
        let t = e[0],
          r = e[1] - 1
        if (r < 0 && t <= 0) return oF.default.falseFunc
        if (-1 === t) return (e) => e <= r
        if (0 === t) return (e) => e === r
        if (1 === t) return r < 0 ? oF.default.trueFunc : (e) => e >= r
        let n = Math.abs(t),
          i = ((r % n) + n) % n
        return t > 1 ? (e) => e >= r && e % n === i : (e) => e <= r && e % n === i
      })(
        (function (e) {
          if ("even" === (e = e.trim().toLowerCase())) return [2, 0]
          if ("odd" === e) return [2, 1]
          let t = 0,
            r = 0,
            n = o(),
            i = s()
          if (
            (t < e.length &&
              "n" === e.charAt(t) &&
              (t++, (r = n * (null != i ? i : 1)), a(), t < e.length ? ((n = o()), a(), (i = s())) : (n = i = 0)),
            null === i || t < e.length)
          )
            throw Error(`n-th rule couldn't be parsed ('${e}')`)
          return [r, n * i]
          function o() {
            return "-" === e.charAt(t) ? (t++, -1) : ("+" === e.charAt(t) && t++, 1)
          }
          function s() {
            let r = t,
              n = 0
            for (; t < e.length && e.charCodeAt(t) >= 48 && 57 >= e.charCodeAt(t);)
              ((n = 10 * n + (e.charCodeAt(t) - 48)), t++)
            return t === r ? null : n
          }
          function a() {
            for (; t < e.length && oG.has(e.charCodeAt(t));) t++
          }
        })(e),
      )
    }
    function oK(e, t) {
      return (r) => {
        let n = t.getParent(r)
        return null != n && t.isTag(n) && e(r)
      }
    }
    let oj = {
      contains: (e, t, { adapter: r }) =>
        function (n) {
          return e(n) && r.getText(n).includes(t)
        },
      icontains(e, t, { adapter: r }) {
        let n = t.toLowerCase()
        return function (t) {
          return e(t) && r.getText(t).toLowerCase().includes(n)
        }
      },
      "nth-child"(e, t, { adapter: r, equals: n }) {
        let i = oZ(t)
        return i === oF.default.falseFunc
          ? oF.default.falseFunc
          : i === oF.default.trueFunc
            ? oK(e, r)
            : function (t) {
                let o = r.getSiblings(t),
                  s = 0
                for (let e = 0; e < o.length && !n(t, o[e]); e++) r.isTag(o[e]) && s++
                return i(s) && e(t)
              }
      },
      "nth-last-child"(e, t, { adapter: r, equals: n }) {
        let i = oZ(t)
        return i === oF.default.falseFunc
          ? oF.default.falseFunc
          : i === oF.default.trueFunc
            ? oK(e, r)
            : function (t) {
                let o = r.getSiblings(t),
                  s = 0
                for (let e = o.length - 1; e >= 0 && !n(t, o[e]); e--) r.isTag(o[e]) && s++
                return i(s) && e(t)
              }
      },
      "nth-of-type"(e, t, { adapter: r, equals: n }) {
        let i = oZ(t)
        return i === oF.default.falseFunc
          ? oF.default.falseFunc
          : i === oF.default.trueFunc
            ? oK(e, r)
            : function (t) {
                let o = r.getSiblings(t),
                  s = 0
                for (let e = 0; e < o.length; e++) {
                  let i = o[e]
                  if (n(t, i)) break
                  r.isTag(i) && r.getName(i) === r.getName(t) && s++
                }
                return i(s) && e(t)
              }
      },
      "nth-last-of-type"(e, t, { adapter: r, equals: n }) {
        let i = oZ(t)
        return i === oF.default.falseFunc
          ? oF.default.falseFunc
          : i === oF.default.trueFunc
            ? oK(e, r)
            : function (t) {
                let o = r.getSiblings(t),
                  s = 0
                for (let e = o.length - 1; e >= 0; e--) {
                  let i = o[e]
                  if (n(t, i)) break
                  r.isTag(i) && r.getName(i) === r.getName(t) && s++
                }
                return i(s) && e(t)
              }
      },
      root:
        (e, t, { adapter: r }) =>
        (t) => {
          let n = r.getParent(t)
          return (null == n || !r.isTag(n)) && e(t)
        },
      scope(e, t, r, n) {
        let { equals: i } = r
        return n && 0 !== n.length
          ? 1 === n.length
            ? (t) => i(n[0], t) && e(t)
            : (t) => n.includes(t) && e(t)
          : oj.root(e, t, r)
      },
      hover: oH("isHovered"),
      visited: oH("isVisited"),
      active: oH("isActive"),
    }
    function oH(e) {
      return function (t, r, { adapter: n }) {
        let i = n[e]
        return "function" != typeof i
          ? oF.default.falseFunc
          : function (e) {
              return i(e) && t(e)
            }
      }
    }
    let oM = {
      empty: (e, { adapter: t }) => !t.getChildren(e).some((e) => t.isTag(e) || "" !== t.getText(e)),
      "first-child"(e, { adapter: t, equals: r }) {
        if (t.prevElementSibling) return null == t.prevElementSibling(e)
        let n = t.getSiblings(e).find((e) => t.isTag(e))
        return null != n && r(e, n)
      },
      "last-child"(e, { adapter: t, equals: r }) {
        let n = t.getSiblings(e)
        for (let i = n.length - 1; i >= 0; i--) {
          if (r(e, n[i])) return !0
          if (t.isTag(n[i])) break
        }
        return !1
      },
      "first-of-type"(e, { adapter: t, equals: r }) {
        let n = t.getSiblings(e),
          i = t.getName(e)
        for (let o = 0; o < n.length; o++) {
          let s = n[o]
          if (r(e, s)) return !0
          if (t.isTag(s) && t.getName(s) === i) break
        }
        return !1
      },
      "last-of-type"(e, { adapter: t, equals: r }) {
        let n = t.getSiblings(e),
          i = t.getName(e)
        for (let o = n.length - 1; o >= 0; o--) {
          let s = n[o]
          if (r(e, s)) return !0
          if (t.isTag(s) && t.getName(s) === i) break
        }
        return !1
      },
      "only-of-type"(e, { adapter: t, equals: r }) {
        let n = t.getName(e)
        return t.getSiblings(e).every((i) => r(e, i) || !t.isTag(i) || t.getName(i) !== n)
      },
      "only-child": (e, { adapter: t, equals: r }) => t.getSiblings(e).every((n) => r(e, n) || !t.isTag(n)),
    }
    function oY(e, t, r, n) {
      if (null === r) {
        if (e.length > n) throw Error(`Pseudo-class :${t} requires an argument`)
      } else if (e.length === n) throw Error(`Pseudo-class :${t} doesn't have any arguments`)
    }
    let oJ = {
        "any-link": ":is(a, area, link)[href]",
        link: ":any-link:not(:visited)",
        disabled: `:is(
        :is(button, input, select, textarea, optgroup, option)[disabled],
        optgroup[disabled] > option,
        fieldset[disabled]:not(fieldset[disabled] legend:first-of-type *)
    )`,
        enabled: ":not(:disabled)",
        checked: ":is(:is(input[type=radio], input[type=checkbox])[checked], option:selected)",
        required: ":is(input, select, textarea)[required]",
        optional: ":is(input, select, textarea):not([required])",
        selected: "option:is([selected], select:not([multiple]):not(:has(> option[selected])) > :first-of-type)",
        checkbox: "[type=checkbox]",
        file: "[type=file]",
        password: "[type=password]",
        radio: "[type=radio]",
        reset: "[type=reset]",
        image: "[type=image]",
        submit: "[type=submit]",
        parent: ":not(:empty)",
        header: ":is(h1, h2, h3, h4, h5, h6)",
        button: ":is(button, input[type=button])",
        input: ":is(input, textarea, select, button)",
        text: "input:is(:not([type!='']), [type=text])",
      },
      oq = {}
    function oV(e, t) {
      return e === oF.default.falseFunc ? oF.default.falseFunc : (r) => t.isTag(r) && e(r)
    }
    function oX(e, t) {
      let r = t.getSiblings(e)
      if (r.length <= 1) return []
      let n = r.indexOf(e)
      return n < 0 || n === r.length - 1 ? [] : r.slice(n + 1).filter(t.isTag)
    }
    function o$(e) {
      return {
        xmlMode: !!e.xmlMode,
        lowerCaseAttributeNames: !!e.lowerCaseAttributeNames,
        lowerCaseTags: !!e.lowerCaseTags,
        quirksMode: !!e.quirksMode,
        cacheResults: !!e.cacheResults,
        pseudos: e.pseudos,
        adapter: e.adapter,
        equals: e.equals,
      }
    }
    let o0 = (e, t, r, n, i) => {
        let o = i(t, o$(r), n)
        return o === oF.default.trueFunc ? e : o === oF.default.falseFunc ? oF.default.falseFunc : (t) => o(t) && e(t)
      },
      o1 = {
        is: o0,
        matches: o0,
        where: o0,
        not(e, t, r, n, i) {
          let o = i(t, o$(r), n)
          return o === oF.default.falseFunc
            ? e
            : o === oF.default.trueFunc
              ? oF.default.falseFunc
              : (t) => !o(t) && e(t)
        },
        has(e, t, r, n, i) {
          let { adapter: o } = r,
            s = o$(r)
          s.relativeSelector = !0
          let a = t.some((e) => e.some(o_)) ? [oq] : void 0,
            l = i(t, s, a)
          if (l === oF.default.falseFunc) return oF.default.falseFunc
          let u = oV(l, o)
          if (a && l !== oF.default.trueFunc) {
            let { shouldTestNextSiblings: t = !1 } = l
            return (r) => {
              if (!e(r)) return !1
              a[0] = r
              let n = o.getChildren(r),
                i = t ? [...n, ...oX(r, o)] : n
              return o.existsOne(u, i)
            }
          }
          return (t) => e(t) && o.existsOne(u, o.getChildren(t))
        },
      }
    function o2(e, t) {
      let r = t.getParent(e)
      return r && t.isTag(r) ? r : null
    }
    function o4(e, t, r) {
      return (function e(t, r, n) {
        var i
        t.forEach(oN)
        let o = Array.isArray((n = null != (i = r.context) ? i : n)),
          s = n && (Array.isArray(n) ? n : [n])
        if (!1 !== r.relativeSelector)
          !(function (e, { adapter: t }, r) {
            let n = !!(null == r
              ? void 0
              : r.every((e) => {
                  let r = t.isTag(e) && t.getParent(e)
                  return e === oq || (r && t.isTag(r))
                }))
            for (let t of e) {
              if (t.length > 0 && o_(t[0]) && t[0].type !== oT.SelectorType.Descendant);
              else {
                if (!n || t.some(o3)) continue
                t.unshift(o5)
              }
              t.unshift(o6)
            }
          })(t, r, s)
        else if (t.some((e) => e.length > 0 && o_(e[0])))
          throw Error("Relative selectors are not allowed when the `relativeSelector` option is disabled")
        let a = !1,
          l = t
            .map((t) => {
              var n, i, l, u
              if (t.length >= 2) {
                let [e, r] = t
                e.type !== oT.SelectorType.Pseudo ||
                  "scope" !== e.name ||
                  (o && r.type === oT.SelectorType.Descendant
                    ? (t[1] = o8)
                    : (r.type === oT.SelectorType.Adjacent || r.type === oT.SelectorType.Sibling) && (a = !0))
              }
              return (
                (n = t),
                (i = r),
                (l = s),
                n.reduce(
                  (t, r) =>
                    t === oF.default.falseFunc
                      ? oF.default.falseFunc
                      : (function (e, t, r, n, i) {
                          let { adapter: o, equals: s } = r
                          switch (t.type) {
                            case oT.SelectorType.PseudoElement:
                              throw Error("Pseudo-elements are not supported by css-select")
                            case oT.SelectorType.ColumnCombinator:
                              throw Error("Column combinators are not yet supported by css-select")
                            case oT.SelectorType.Attribute:
                              if (null != t.namespace)
                                throw Error("Namespaced attributes are not yet supported by css-select")
                              return (
                                (!r.xmlMode || r.lowerCaseAttributeNames) && (t.name = t.name.toLowerCase()),
                                oU[t.action](e, t, r)
                              )
                            case oT.SelectorType.Pseudo:
                              return (function (e, t, r, n, i) {
                                var o
                                let { name: s, data: a } = t
                                if (Array.isArray(a)) {
                                  if (!(s in o1)) throw Error(`Unknown pseudo-class :${s}(${a})`)
                                  return o1[s](e, a, r, n, i)
                                }
                                let l = null == (o = r.pseudos) ? void 0 : o[s],
                                  u = "string" == typeof l ? l : oJ[s]
                                if ("string" == typeof u) {
                                  if (null != a) throw Error(`Pseudo ${s} doesn't have any arguments`)
                                  let t = (0, oT.parse)(u)
                                  return o1.is(e, t, r, n, i)
                                }
                                if ("function" == typeof l) return (oY(l, s, a, 1), (t) => l(t, a) && e(t))
                                if (s in oj) return oj[s](e, a, r, n)
                                if (s in oM) {
                                  let t = oM[s]
                                  return (oY(t, s, a, 2), (n) => t(n, r, a) && e(n))
                                }
                                throw Error(`Unknown pseudo-class :${s}`)
                              })(e, t, r, n, i)
                            case oT.SelectorType.Tag: {
                              if (null != t.namespace)
                                throw Error("Namespaced tag names are not yet supported by css-select")
                              let { name: n } = t
                              return (
                                (!r.xmlMode || r.lowerCaseTags) && (n = n.toLowerCase()),
                                function (t) {
                                  return o.getName(t) === n && e(t)
                                }
                              )
                            }
                            case oT.SelectorType.Descendant: {
                              if (!1 === r.cacheResults || "u" < typeof WeakSet)
                                return function (t) {
                                  let r = t
                                  for (; (r = o2(r, o));) if (e(r)) return !0
                                  return !1
                                }
                              let t = new WeakSet()
                              return function (r) {
                                let n = r
                                for (; (n = o2(n, o));)
                                  if (!t.has(n)) {
                                    if (o.isTag(n) && e(n)) return !0
                                    t.add(n)
                                  }
                                return !1
                              }
                            }
                            case "_flexibleDescendant":
                              return function (t) {
                                let r = t
                                do if (e(r)) return !0
                                while ((r = o2(r, o)))
                                return !1
                              }
                            case oT.SelectorType.Parent:
                              return function (t) {
                                return o.getChildren(t).some((t) => o.isTag(t) && e(t))
                              }
                            case oT.SelectorType.Child:
                              return function (t) {
                                let r = o.getParent(t)
                                return null != r && o.isTag(r) && e(r)
                              }
                            case oT.SelectorType.Sibling:
                              return function (t) {
                                let r = o.getSiblings(t)
                                for (let n = 0; n < r.length; n++) {
                                  let i = r[n]
                                  if (s(t, i)) break
                                  if (o.isTag(i) && e(i)) return !0
                                }
                                return !1
                              }
                            case oT.SelectorType.Adjacent:
                              if (o.prevElementSibling)
                                return function (t) {
                                  let r = o.prevElementSibling(t)
                                  return null != r && e(r)
                                }
                              return function (t) {
                                let r,
                                  n = o.getSiblings(t)
                                for (let e = 0; e < n.length; e++) {
                                  let i = n[e]
                                  if (s(t, i)) break
                                  o.isTag(i) && (r = i)
                                }
                                return !!r && e(r)
                              }
                            case oT.SelectorType.Universal:
                              if (null != t.namespace && "*" !== t.namespace)
                                throw Error("Namespaced universal selectors are not yet supported by css-select")
                              return e
                          }
                        })(t, r, i, l, e),
                  null != (u = i.rootFunc) ? u : oF.default.trueFunc,
                )
              )
            })
            .reduce(o9, oF.default.falseFunc)
        return ((l.shouldTestNextSiblings = a), l)
      })("string" == typeof e ? (0, oT.parse)(e) : e, t, r)
    }
    function o3(e) {
      return (
        e.type === oT.SelectorType.Pseudo &&
        ("scope" === e.name || (Array.isArray(e.data) && e.data.some((e) => e.some(o3))))
      )
    }
    let o5 = { type: oT.SelectorType.Descendant },
      o8 = { type: "_flexibleDescendant" },
      o6 = { type: oT.SelectorType.Pseudo, name: "scope", data: null }
    function o9(e, t) {
      return t === oF.default.falseFunc || e === oF.default.trueFunc
        ? e
        : e === oF.default.falseFunc || t === oF.default.trueFunc
          ? t
          : function (r) {
              return e(r) || t(r)
            }
    }
    let o7 = (e, t) => e === t,
      se = { adapter: oC, equals: o7 }
    function st(e) {
      var t, r
      let n = null != e ? e : se
      return (
        null != n.adapter || (n.adapter = oC),
        null != n.equals || (n.equals = null != (r = null == (t = n.adapter) ? void 0 : t.equals) ? r : o7),
        n
      )
    }
    function sr(e) {
      return function (t, r, n) {
        let i = st(n)
        "function" != typeof t && (t = o4(t, i, r))
        let o = (function (e, t, r = !1) {
          return (
            r &&
              (e = (function (e, t) {
                let r = Array.isArray(e) ? e.slice(0) : [e],
                  n = r.length
                for (let e = 0; e < n; e++) {
                  let n = oX(r[e], t)
                  r.push(...n)
                }
                return r
              })(e, t)),
            Array.isArray(e) ? t.removeSubsets(e) : t.getChildren(e)
          )
        })(r, i.adapter, t.shouldTestNextSiblings)
        return e(t, o, i)
      }
    }
    let sn = sr((e, t, r) => (e !== oF.default.falseFunc && t && 0 !== t.length ? r.adapter.findAll(e, t) : [])),
      si = sr((e, t, r) => (e !== oF.default.falseFunc && t && 0 !== t.length ? r.adapter.findOne(e, t) : null))
    function so(e) {
      return e[e.length - 1]
    }
    function ss(e) {
      return e && 1 === e.nodeType
    }
    function sa(e, t) {
      return ss(e) ? e.getAttribute(t) : void 0
    }
    function sl(e) {
      return e && e.childNodes
    }
    function su(e) {
      return e ? e.parentNode : null
    }
    let sc = {
      isTag: ss,
      getAttributeValue: sa,
      getName: function (e) {
        return ((e && e.rawTagName) || "").toLowerCase()
      },
      getChildren: sl,
      getParent: su,
      getText: function (e) {
        return e.text
      },
      removeSubsets: function (e) {
        let t,
          r,
          n,
          i = e.length
        for (; --i > -1;) {
          for (t = r = e[i], e[i] = null, n = !0; r;) {
            if (e.indexOf(r) > -1) {
              ;((n = !1), e.splice(i, 1))
              break
            }
            r = su(r)
          }
          n && (e[i] = t)
        }
        return e
      },
      existsOne: function e(t, r) {
        return r.some((r) => !!ss(r) && (t(r) || e(t, sl(r))))
      },
      getSiblings: function (e) {
        let t = su(e)
        return t ? sl(t) : []
      },
      hasAttrib: function (e, t) {
        return void 0 !== sa(e, t)
      },
      findOne: function e(t, r) {
        let n = null
        for (let i = 0, o = null == r ? void 0 : r.length; i < o && !n; i++) {
          let o = r[i]
          if (t(o)) n = o
          else {
            let r = sl(o)
            r && r.length > 0 && (n = e(t, r))
          }
        }
        return n
      },
      findAll: function (e, t) {
        let r = [],
          n = []
        for (let e = t.length - 1; e >= 0; e--) n.push(t[e])
        for (; n.length > 0;) {
          let t = n.pop()
          if (!ss(t)) continue
          e(t) && r.push(t)
          let i = sl(t)
          if (i) for (let e = i.length - 1; e >= 0; e--) n.push(i[e])
        }
        return r
      },
    }
    var sA = class {
        constructor(e = !1, t) {
          ;((this.addClosingSlash = e),
            Array.isArray(t)
              ? (this.voidTags = t.reduce((e, t) => e.add(t.toLowerCase()).add(t.toUpperCase()).add(t), new Set()))
              : (this.voidTags = [
                  "area",
                  "base",
                  "br",
                  "col",
                  "embed",
                  "hr",
                  "img",
                  "input",
                  "link",
                  "meta",
                  "param",
                  "source",
                  "track",
                  "wbr",
                ].reduce((e, t) => e.add(t.toLowerCase()).add(t.toUpperCase()).add(t), new Set())))
        }
        formatNode(e, t, r) {
          let n = this.addClosingSlash,
            i = n && t && !t.endsWith(" ") ? " " : "",
            o = n ? `${i}/` : ""
          return this.isVoidElement(e.toLowerCase()) ? `<${e}${t}${o}>` : `<${e}${t}>${r}</${e}>`
        }
        isVoidElement(e) {
          return this.voidTags.has(e)
        }
      },
      sd = class e extends iu {
        clone() {
          return new e(this._rawText, null)
        }
        constructor(e, t = null, r) {
          ;(super(t, r), (this.nodeType = 3), (this.rawTagName = ""), (this._rawText = e))
        }
        get rawText() {
          return this._rawText
        }
        set rawText(e) {
          ;((this._rawText = e), (this._trimmedRawText = void 0), (this._trimmedText = void 0))
        }
        get trimmedRawText() {
          return (void 0 !== this._trimmedRawText || (this._trimmedRawText = sh(this.rawText)), this._trimmedRawText)
        }
        get trimmedText() {
          return (void 0 !== this._trimmedText || (this._trimmedText = sh(this.text)), this._trimmedText)
        }
        get text() {
          return n5(this.rawText)
        }
        get isWhitespace() {
          return /^(\s|&nbsp;)*$/.test(this.rawText)
        }
        toString() {
          return this.rawText
        }
      }
    function sh(e) {
      let t,
        r,
        n = 0
      for (; n >= 0 && n < e.length;)
        (/\S/.test(e[n]) && (void 0 === t ? ((t = n), (n = e.length)) : ((r = n), (n = void 0))),
          void 0 === t ? n++ : n--)
      ;(void 0 === t && (t = 0), void 0 === r && (r = e.length - 1))
      let i = t > 0 && /[^\S\r\n]/.test(e[t - 1]),
        o = r < e.length - 1 && /[^\S\r\n]/.test(e[r + 1])
      return (i ? " " : "") + e.slice(t, r + 1) + (o ? " " : "")
    }
    function sp(e) {
      return n3(e, _.Attribute)
    }
    let sf = new Set()
    !(function (...e) {
      let t = (e) => {
        for (let t = 0; t < e.length; t++) {
          let r = e[t]
          ;(sf.add(r), sf.add(r.toUpperCase()))
        }
      }
      for (let r of e) t(r)
    })(
      ["h1", "h2", "h3", "h4", "h5", "h6", "header", "hgroup"],
      ["details", "dialog", "dd", "div", "dt"],
      ["fieldset", "figcaption", "figure", "footer", "form"],
      ["table", "td", "tr"],
      ["address", "article", "aside", "blockquote", "br", "hr", "li", "main", "nav", "ol", "p", "pre", "section", "ul"],
    )
    var sg = class {
        _validate(e) {
          if (/\s/.test(e))
            throw Error(
              `DOMException in DOMTokenList.add: The token '${e}' contains HTML space characters, which are not valid in tokens.`,
            )
        }
        constructor(e = [], t = () => null) {
          ;((this._set = new Set(e)), (this._afterUpdate = t))
        }
        add(e) {
          ;(this._validate(e), this._set.add(e), this._afterUpdate(this))
        }
        replace(e, t) {
          ;(this._validate(t), this._set.delete(e), this._set.add(t), this._afterUpdate(this))
        }
        remove(e) {
          this._set.delete(e) && this._afterUpdate(this)
        }
        toggle(e) {
          ;(this._validate(e), this._set.has(e) ? this._set.delete(e) : this._set.add(e), this._afterUpdate(this))
        }
        contains(e) {
          return this._set.has(e)
        }
        get length() {
          return this._set.size
        }
        values() {
          return this._set.values()
        }
        get value() {
          return Array.from(this._set.values())
        }
        toString() {
          return Array.from(this._set.values()).join(" ")
        }
      },
      sm = class e extends iu {
        quoteAttribute(e) {
          return null == e ? "null" : `"${e.replace(/"/g, "&quot;")}"`
        }
        constructor(e, t, r = "", n = null, i, o = new sA(), s = {}) {
          if (
            (super(n, i),
            (this.rawAttrs = r),
            (this.voidTag = o),
            (this.nodeType = 1),
            (this.rawTagName = e),
            (this.rawAttrs = r || ""),
            (this._id = t.id || ""),
            (this.childNodes = []),
            (this._parseOptions = s),
            (this.classList = new sg(t.class ? t.class.split(/\s+/) : [], (e) =>
              this.setAttribute("class", e.toString()),
            )),
            t.id && !r && (this.rawAttrs = `id="${t.id}"`),
            t.class && !r)
          ) {
            let e = `class="${this.classList.toString()}"`
            this.rawAttrs ? (this.rawAttrs += ` ${e}`) : (this.rawAttrs = e)
          }
        }
        removeChild(e) {
          return ((this.childNodes = this.childNodes.filter((t) => t !== e)), this)
        }
        exchangeChild(e, t) {
          let r = this.childNodes
          return ((this.childNodes = r.map((r) => (r === e ? t : r))), this)
        }
        get tagName() {
          return this.rawTagName ? this.rawTagName.toUpperCase() : this.rawTagName
        }
        set tagName(e) {
          this.rawTagName = e.toLowerCase()
        }
        get localName() {
          return this.rawTagName.toLowerCase()
        }
        get isVoidElement() {
          return this.voidTag.isVoidElement(this.localName)
        }
        get id() {
          return this._id
        }
        set id(e) {
          this.setAttribute("id", e)
        }
        get rawText() {
          return /^br$/i.test(this.rawTagName) ? "\n" : this.childNodes.reduce((e, t) => (e += t.rawText), "")
        }
        get textContent() {
          return n5(this.rawText)
        }
        set textContent(e) {
          let t = [new sd(il(e), this)]
          this.childNodes = t
        }
        get text() {
          return n5(this.rawText)
        }
        get structuredText() {
          let e = [],
            t = [e]
          return (
            !(function r(n) {
              if (1 === n.nodeType)
                sf.has(n.rawTagName)
                  ? (e.length > 0 && t.push((e = [])), n.childNodes.forEach(r), e.length > 0 && t.push((e = [])))
                  : n.childNodes.forEach(r)
              else if (3 === n.nodeType)
                if (n.isWhitespace) e.length > 0 && (e.prependWhitespace = !0)
                else {
                  let t = n.trimmedText
                  ;(e.prependWhitespace && ((t = ` ${t}`), (e.prependWhitespace = !1)), e.push(t))
                }
            })(this),
            t
              .map((e) =>
                e
                  .join("")
                  .replace(/\s{2,}/g, " ")
                  .trim(),
              )
              .join("\n")
              .replace(/\s+$/, "")
          )
        }
        toString() {
          return this.serialize([this])
        }
        get innerHTML() {
          return this.serialize(this.childNodes)
        }
        serialize(t) {
          let r = [],
            n = [...t].reverse()
          for (; n.length > 0;) {
            let t = n.pop()
            if ("string" == typeof t) r.push(t)
            else if (t instanceof e) {
              let e = t.rawTagName
              if (e) {
                let i = t.rawAttrs ? ` ${t.rawAttrs}` : ""
                if (t.voidTag.isVoidElement(e.toLowerCase())) {
                  r.push(t.voidTag.formatNode(e, i, ""))
                  continue
                }
                ;(r.push(`<${e}${i}>`), n.push(`</${e}>`))
              }
              for (let e = t.childNodes.length - 1; e >= 0; e--) n.push(t.childNodes[e])
            } else r.push(t.toString())
          }
          return r.join("")
        }
        set innerHTML(e) {
          let t = sB(e, this._parseOptions),
            r = t.childNodes.length ? t.childNodes : [new sd(e, this)]
          ;(sF(r, this), sF(this.childNodes, null), (this.childNodes = r))
        }
        set_content(e, t = {}) {
          if (e instanceof iu) e = [e]
          else if ("string" == typeof e) {
            t = ix(ix({}, this._parseOptions), t)
            let r = sB(e, t)
            e = r.childNodes.length ? r.childNodes : [new sd(r.innerHTML, this)]
          }
          return (sF(this.childNodes, null), sF(e, this), (this.childNodes = e), this)
        }
        replaceWith(...e) {
          let t = this.parentNode,
            r = e
              .map((e) => {
                if (e instanceof iu) return [e]
                if ("string" == typeof e) {
                  let t = sB(e, this._parseOptions)
                  return t.childNodes.length ? t.childNodes : [new sd(e, this)]
                }
                return []
              })
              .flat(),
            n = t.childNodes.findIndex((e) => e === this)
          return (
            sF([this], null),
            (t.childNodes = [...t.childNodes.slice(0, n), ...sF(r, t), ...t.childNodes.slice(n + 1)]),
            this
          )
        }
        get outerHTML() {
          return this.toString()
        }
        trimRight(e) {
          for (let t = 0; t < this.childNodes.length; t++) {
            let r = this.childNodes[t]
            if (1 === r.nodeType) r.trimRight(e)
            else {
              let n = r.rawText.search(e)
              n > -1 && ((r.rawText = r.rawText.substr(0, n)), (this.childNodes.length = t + 1))
            }
          }
          return this
        }
        get structure() {
          let e = [],
            t = 0
          function r(r) {
            e.push("  ".repeat(t) + r)
          }
          return (
            !(function e(n) {
              let i = n._id ? `#${n._id}` : "",
                o = n.classList.length ? `.${n.classList.value.join(".")}` : ""
              ;(r(`${n.rawTagName}${i}${o}`),
                t++,
                n.childNodes.forEach((t) => {
                  1 === t.nodeType ? e(t) : 3 !== t.nodeType || t.isWhitespace || r("#text")
                }),
                t--)
            })(this),
            e.join("\n")
          )
        }
        removeWhitespace() {
          let e = 0
          ;(this.childNodes.forEach((t) => {
            if (3 === t.nodeType) {
              if (t.isWhitespace) return
              t.rawText = t.trimmedRawText
            } else 1 === t.nodeType && t.removeWhitespace()
            this.childNodes[e++] = t
          }),
            (this.childNodes.length = e))
          let t = Object.keys(this.rawAttributes)
            .map((e) => {
              let t = this.quoteAttribute(this.rawAttributes[e])
              return "null" === t || '""' === t ? e : `${e}=${t}`
            })
            .join(" ")
          return ((this.rawAttrs = t), delete this._rawAttrs, this)
        }
        querySelectorAll(e) {
          return sn(e, this, { xmlMode: !0, adapter: sc })
        }
        querySelector(e) {
          return si(e, this, { xmlMode: !0, adapter: sc })
        }
        matches(e) {
          let t
          return (
            (t = st({ xmlMode: !0, adapter: sc })),
            ("function" == typeof e ? e : oV(o4(e, t, void 0), t.adapter))(this)
          )
        }
        getElementsByTagName(e) {
          let t = e.toUpperCase(),
            r = [],
            n = [],
            i = this,
            o = 0
          for (; void 0 !== o;) {
            let s
            do s = i.childNodes[o++]
            while (o < i.childNodes.length && void 0 === s)
            if (void 0 === s) {
              ;((i = i.parentNode), (o = n.pop()))
              continue
            }
            1 === s.nodeType &&
              (("*" === e || s.tagName === t) && r.push(s), s.childNodes.length > 0 && (n.push(o), (i = s), (o = 0)))
          }
          return r
        }
        getElementById(e) {
          let t = [],
            r = this,
            n = 0
          for (; void 0 !== n;) {
            let i
            do i = r.childNodes[n++]
            while (n < r.childNodes.length && void 0 === i)
            if (void 0 === i) {
              ;((r = r.parentNode), (n = t.pop()))
              continue
            }
            if (1 === i.nodeType) {
              if (i._id === e) return i
              i.childNodes.length > 0 && (t.push(n), (r = i), (n = 0))
            }
          }
          return null
        }
        closest(e) {
          let t = new Map(),
            r = this,
            n = null
          for (; r;) (t.set(r, n), (n = r), (r = r.parentNode))
          for (r = this; r;) {
            let n = si(e, r, {
              xmlMode: !0,
              adapter: ix(
                ix({}, sc),
                {},
                {
                  getChildren(e) {
                    let r = t.get(e)
                    return r && [r]
                  },
                  getSiblings: (e) => [e],
                  findOne: function e(r, n) {
                    let i = null
                    for (let o = 0, s = n.length; o < s && !i; o++) {
                      let s = n[o]
                      if (r(s)) i = s
                      else {
                        let n = t.get(s)
                        n && (i = e(r, [n]))
                      }
                    }
                    return i
                  },
                  findAll: () => [],
                },
              ),
            })
            if (n) return n
            r = r.parentNode
          }
          return null
        }
        appendChild(e) {
          return (this.append(e), e)
        }
        get attrs() {
          if (this._attrs) return this._attrs
          this._attrs = {}
          let e = this.rawAttributes
          for (let t in e) {
            let r = e[t] || ""
            this._attrs[t.toLowerCase()] = sp(r)
          }
          return this._attrs
        }
        get attributes() {
          let e = {},
            t = this.rawAttributes
          for (let r in t) e[r] = sp(t[r] || "")
          return e
        }
        get rawAttributes() {
          if (this._rawAttrs) return this._rawAttrs
          let e = {}
          if (this.rawAttrs) {
            let t,
              r = /([_a-zA-Z()[\]#@$.?:][a-zA-Z0-9-._:()[\]#]*)(?:\s*=\s*((?:'[^']*')|(?:"[^"]*")|\S+))?/g
            for (; (t = r.exec(this.rawAttrs));) {
              let r = t[1]
              if ("__proto__" === r) continue
              let n = t[2] || null
              ;(n && ("'" === n[0] || '"' === n[0]) && (n = n.slice(1, n.length - 1)), (e[r] = e[r] || n))
            }
          }
          return ((this._rawAttrs = e), e)
        }
        removeAttribute(e) {
          let t = this.rawAttributes
          return (
            delete t[e],
            this._attrs && delete this._attrs[e],
            (this.rawAttrs = Object.keys(t)
              .map((e) => {
                let r = this.quoteAttribute(t[e])
                return "null" === r || '""' === r ? e : `${e}=${r}`
              })
              .join(" ")),
            "id" === e && (this._id = ""),
            this
          )
        }
        hasAttribute(e) {
          return e.toLowerCase() in this.attrs
        }
        getAttribute(e) {
          return this.attrs[e.toLowerCase()]
        }
        setAttribute(e, t) {
          if (arguments.length < 2) throw Error("Failed to execute 'setAttribute' on 'Element'")
          let r = e.toLowerCase(),
            n = this.rawAttributes
          for (let t in n)
            if (t.toLowerCase() === r) {
              e = t
              break
            }
          return (
            (n[e] = String(t)),
            this._attrs && (this._attrs[r] = sp(n[e])),
            (this.rawAttrs = Object.keys(n)
              .map((e) => {
                let t = this.quoteAttribute(n[e])
                return "null" === t || '""' === t ? e : `${e}=${t}`
              })
              .join(" ")),
            "id" === e && (this._id = t),
            this
          )
        }
        setAttributes(e) {
          return (
            this._attrs && delete this._attrs,
            this._rawAttrs && delete this._rawAttrs,
            (this.rawAttrs = Object.keys(e)
              .map((t) => {
                let r = e[t]
                return "null" === r || '""' === r ? t : `${t}=${this.quoteAttribute(String(r))}`
              })
              .join(" ")),
            "id" in e && (this._id = e.id),
            this
          )
        }
        insertAdjacentHTML(e, t) {
          if (arguments.length < 2) throw Error("2 arguments required")
          let r = sB(t, this._parseOptions)
          if ("afterend" === e) this.after(...r.childNodes)
          else if ("afterbegin" === e) this.prepend(...r.childNodes)
          else if ("beforeend" === e) this.append(...r.childNodes)
          else if ("beforebegin" === e) this.before(...r.childNodes)
          else
            throw Error(
              `The value provided ('${e}') is not one of 'beforebegin', 'afterbegin', 'beforeend', or 'afterend'`,
            )
          return this
        }
        prepend(...e) {
          let t = sD(e)
          ;(sF(t, this), this.childNodes.unshift(...t))
        }
        append(...e) {
          let t = sD(e)
          ;(sF(t, this), this.childNodes.push(...t))
        }
        before(...e) {
          let t = sD(e),
            r = this.parentNode.childNodes
          ;(sF(t, this.parentNode), r.splice(r.indexOf(this), 0, ...t))
        }
        after(...e) {
          let t = sD(e),
            r = this.parentNode.childNodes
          ;(sF(t, this.parentNode), r.splice(r.indexOf(this) + 1, 0, ...t))
        }
        get nextSibling() {
          if (this.parentNode) {
            let e = this.parentNode.childNodes,
              t = 0
            for (; t < e.length;) if (this === e[t++]) return e[t] || null
            return null
          }
        }
        get nextElementSibling() {
          if (this.parentNode) {
            let t = this.parentNode.childNodes,
              r = 0,
              n = !1
            for (; r < t.length;) {
              let i = t[r++]
              if (n) {
                if (i instanceof e) return i || null
              } else this === i && (n = !0)
            }
            return null
          }
        }
        get previousSibling() {
          if (this.parentNode) {
            let e = this.parentNode.childNodes,
              t = e.length
            for (; t > 0;) if (this === e[--t]) return e[t - 1] || null
            return null
          }
        }
        get previousElementSibling() {
          if (this.parentNode) {
            let t = this.parentNode.childNodes,
              r = t.length,
              n = !1
            for (; r > 0;) {
              let i = t[--r]
              if (n) {
                if (i instanceof e) return i || null
              } else this === i && (n = !0)
            }
            return null
          }
        }
        get children() {
          let t = []
          for (let r of this.childNodes) r instanceof e && t.push(r)
          return t
        }
        get firstChild() {
          return this.childNodes[0]
        }
        get firstElementChild() {
          return this.children[0]
        }
        get lastChild() {
          return so(this.childNodes)
        }
        get lastElementChild() {
          return this.children[this.children.length - 1]
        }
        get childElementCount() {
          return this.children.length
        }
        get classNames() {
          return this.classList.toString()
        }
        clone() {
          return sB(this.toString(), this._parseOptions).firstChild
        }
      }
    let sy =
        /<\x21--[\s\S]*?--\x3e|<(\/?)([a-zA-Z][-.:0-9_a-zA-Z@\xB7\xC0-\xD6\xD8-\xF6\u00F8-\u03A1\u03A3-\u03D9\u03DB-\u03EF\u03F7-\u03FF\u0400-\u04FF\u0500-\u052F\u1D00-\u1D2B\u1D6B-\u1D77\u1D79-\u1D9A\u1E00-\u1E9B\u1F00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2126\u212A-\u212B\u2132\u214E\u2160-\u2188\u2C60-\u2C7F\uA722-\uA787\uA78B-\uA78E\uA790-\uA7AD\uA7B0-\uA7B7\uA7F7-\uA7FF\uAB30-\uAB5A\uAB5C-\uAB5F\uAB64-\uAB65\uFB00-\uFB06\uFB13-\uFB17\uFF21-\uFF3A\uFF41-\uFF5A\x37F-\u1FFF\u200C-\u200D\u203F-\u2040\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]*)((?:\s+[^>]*?(?:(?:'[^']*')|(?:"[^"]*"))?)*)\s*(\/?)>/gu,
      sb =
        /<\x21--[\s\S]*?--\x3e|<!\[CDATA\[[\s\S]*?\]\]>|<(\/?)([a-zA-Z][-.:0-9_a-zA-Z@\xB7\xC0-\xD6\xD8-\xF6\u00F8-\u03A1\u03A3-\u03D9\u03DB-\u03EF\u03F7-\u03FF\u0400-\u04FF\u0500-\u052F\u1D00-\u1D2B\u1D6B-\u1D77\u1D79-\u1D9A\u1E00-\u1E9B\u1F00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2126\u212A-\u212B\u2132\u214E\u2160-\u2188\u2C60-\u2C7F\uA722-\uA787\uA78B-\uA78E\uA790-\uA7AD\uA7B0-\uA7B7\uA7F7-\uA7FF\uAB30-\uAB5A\uAB5C-\uAB5F\uAB64-\uAB65\uFB00-\uFB06\uFB13-\uFB17\uFF21-\uFF3A\uFF41-\uFF5A\x37F-\u1FFF\u200C-\u200D\u203F-\u2040\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]*)((?:\s+[^>]*?(?:(?:'[^']*')|(?:"[^"]*"))?)*)\s*(\/?)>/gu,
      sv = /(?:^|\s)[^\s"'<>=\/]+\s*=\s*[^\s"'<>`]+$/,
      sw = /(?:^|\s)(id|class)\s*=\s*((?:'[^']*')|(?:"[^"]*")|\S+)/gi,
      sk = {
        li: { li: !0, LI: !0 },
        LI: { li: !0, LI: !0 },
        p: { p: !0, div: !0, P: !0, DIV: !0 },
        P: { p: !0, div: !0, P: !0, DIV: !0 },
        b: { div: !0, DIV: !0 },
        B: { div: !0, DIV: !0 },
        td: { td: !0, th: !0, tr: !0, tbody: !0, tfoot: !0, TD: !0, TH: !0, TR: !0, TBODY: !0, TFOOT: !0 },
        TD: { td: !0, th: !0, tr: !0, tbody: !0, tfoot: !0, TD: !0, TH: !0, TR: !0, TBODY: !0, TFOOT: !0 },
        th: { td: !0, th: !0, tr: !0, tbody: !0, tfoot: !0, TD: !0, TH: !0, TR: !0, TBODY: !0, TFOOT: !0 },
        TH: { td: !0, th: !0, tr: !0, tbody: !0, tfoot: !0, TD: !0, TH: !0, TR: !0, TBODY: !0, TFOOT: !0 },
        tr: { tr: !0, tbody: !0, tfoot: !0, TR: !0, TBODY: !0, TFOOT: !0 },
        TR: { tr: !0, tbody: !0, tfoot: !0, TR: !0, TBODY: !0, TFOOT: !0 },
        thead: { tbody: !0, tfoot: !0, TBODY: !0, TFOOT: !0 },
        THEAD: { tbody: !0, tfoot: !0, TBODY: !0, TFOOT: !0 },
        tbody: { tbody: !0, tfoot: !0, TBODY: !0, TFOOT: !0 },
        TBODY: { tbody: !0, tfoot: !0, TBODY: !0, TFOOT: !0 },
        h1: { h1: !0, H1: !0 },
        H1: { h1: !0, H1: !0 },
        h2: { h2: !0, H2: !0 },
        H2: { h2: !0, H2: !0 },
        h3: { h3: !0, H3: !0 },
        H3: { h3: !0, H3: !0 },
        h4: { h4: !0, H4: !0 },
        H4: { h4: !0, H4: !0 },
        h5: { h5: !0, H5: !0 },
        H5: { h5: !0, H5: !0 },
        h6: { h6: !0, H6: !0 },
        H6: { h6: !0, H6: !0 },
        dt: { dt: !0, dd: !0, DT: !0, DD: !0 },
        DT: { dt: !0, dd: !0, DT: !0, DD: !0 },
        dd: { dt: !0, dd: !0, DT: !0, DD: !0 },
        DD: { dt: !0, dd: !0, DT: !0, DD: !0 },
      },
      sx = {
        li: { ul: !0, ol: !0, UL: !0, OL: !0 },
        LI: { ul: !0, ol: !0, UL: !0, OL: !0 },
        a: { div: !0, DIV: !0 },
        A: { div: !0, DIV: !0 },
        b: { div: !0, DIV: !0 },
        B: { div: !0, DIV: !0 },
        i: { div: !0, DIV: !0 },
        I: { div: !0, DIV: !0 },
        p: { div: !0, DIV: !0 },
        P: { div: !0, DIV: !0 },
        td: { tr: !0, table: !0, thead: !0, tbody: !0, tfoot: !0, TR: !0, TABLE: !0, THEAD: !0, TBODY: !0, TFOOT: !0 },
        TD: { tr: !0, table: !0, thead: !0, tbody: !0, tfoot: !0, TR: !0, TABLE: !0, THEAD: !0, TBODY: !0, TFOOT: !0 },
        th: { tr: !0, table: !0, thead: !0, tbody: !0, tfoot: !0, TR: !0, TABLE: !0, THEAD: !0, TBODY: !0, TFOOT: !0 },
        TH: { tr: !0, table: !0, thead: !0, tbody: !0, tfoot: !0, TR: !0, TABLE: !0, THEAD: !0, TBODY: !0, TFOOT: !0 },
        tr: { table: !0, thead: !0, tbody: !0, tfoot: !0, TABLE: !0, THEAD: !0, TBODY: !0, TFOOT: !0 },
        TR: { table: !0, thead: !0, tbody: !0, tfoot: !0, TABLE: !0, THEAD: !0, TBODY: !0, TFOOT: !0 },
        tbody: { table: !0, TABLE: !0 },
        TBODY: { table: !0, TABLE: !0 },
        tfoot: { table: !0, TABLE: !0 },
        TFOOT: { table: !0, TABLE: !0 },
        dt: { dl: !0, body: !0, html: !0, DL: !0, BODY: !0, HTML: !0 },
        DT: { dl: !0, body: !0, html: !0, DL: !0, BODY: !0, HTML: !0 },
        dd: { dl: !0, body: !0, html: !0, DL: !0, BODY: !0, HTML: !0 },
        DD: { dl: !0, body: !0, html: !0, DL: !0, BODY: !0, HTML: !0 },
      },
      sC = { p: { a: !0, audio: !0, del: !0, ins: !0, map: !0, noscript: !0, video: !0 } },
      sI = "documentfragmentcontainer"
    function sE(e, t = {}) {
      var r, n, i
      let o,
        s,
        a = new sA(
          null == t || null == (r = t.voidTag) ? void 0 : r.closingSlash,
          null == t || null == (n = t.voidTag) ? void 0 : n.tags,
        ),
        l = e.includes("<![CDATA["),
        u = l ? sb : sy,
        c = t.blockTextElements || { script: !0, noscript: !0, style: !0, pre: !0 },
        A = Object.keys(c),
        d = A.map((e) => RegExp(`^${e}$`, "i")),
        h = A.filter((e) => !!c[e]).map((e) => RegExp(`^${e}$`, "i")),
        p = (e, t) => [e - k, t - k],
        f = new sm(null, {}, "", null, [0, e.length], a, t),
        g = f,
        m = [f],
        y = -1,
        { lowerCaseTagName: b, fixNestedATags: v } = t,
        w = (e = `<${sI}>${e}</${sI}>`).length - 28,
        k = 27
      for (u.lastIndex = 0; (o = u.exec(e));) {
        let { 0: r, 1: n, 2: c, 3: A, 4: f } = o,
          k = r.length,
          x = u.lastIndex - k,
          C = u.lastIndex
        if ((f && !n && sv.test(A) && !a.isVoidElement(c) && ((A += f), (f = "")), y > -1 && y + k < C)) {
          let t = e.substring(y, x)
          g.appendChild(new sd(t, null, p(y, x)))
        }
        if (((y = u.lastIndex), l && r.startsWith("<![CDATA["))) {
          g.appendChild(new sd(r, null, p(x, C)))
          continue
        }
        if (c !== sI) {
          if ("!" === r[1]) {
            if (t.comment) {
              let t = e.substring(x + 4, C - 3)
              g.appendChild(new iA(t, null, p(x, C)))
            }
            continue
          }
          if ((b && (c = c.toLowerCase()), !n)) {
            let r = {}
            for (let e; (e = sw.exec(A));) {
              let { 1: t, 2: n } = e,
                i = "'" === n[0] || '"' === n[0]
              r[t.toLowerCase()] = i ? n.slice(1, n.length - 1) : n
            }
            if (!f && !t.preserveTagNesting)
              for (; null == (i = sk[g.rawTagName]) ? void 0 : i[c];) (m.pop(), (g = so(m)))
            v && ("a" === c || "A" === c) && (void 0 !== s && (m.splice(s), (g = so(m))), (s = m.length))
            let o = u.lastIndex,
              l = o - k
            if (
              ((g = g.appendChild(new sm(c, r, A.slice(1), null, p(l, o), a, t))),
              m.push(g),
              (function (e) {
                return d.some((t) => t.test(e))
              })(c))
            ) {
              let t = `</${c}>`,
                r = b ? e.toLocaleLowerCase().indexOf(t, u.lastIndex) : e.indexOf(t, u.lastIndex),
                i = -1 === r ? w : r
              if (
                (function (e) {
                  return h.some((t) => t.test(e))
                })(c)
              ) {
                let t = e.substring(o, i)
                t.length > 0 && /\S/.test(t) && g.appendChild(new sd(t, null, p(o, i)))
              }
              ;-1 === r ? (y = u.lastIndex = e.length + 1) : ((y = u.lastIndex = r + t.length), (n = "/"))
            }
          }
          if (n || f || a.isVoidElement(c))
            for (;;) {
              if ((null != s && ("a" === c || "A" === c) && (s = void 0), g.rawTagName === c)) {
                ;((g.range[1] = p(-1, Math.max(y, C))[1]), m.pop(), (g = so(m)))
                break
              }
              {
                let e = g.tagName
                if (sx[e] && sx[e][c]) {
                  ;(m.pop(), (g = so(m)))
                  continue
                }
                let r = g.rawTagName ? g.rawTagName.toLowerCase() : ""
                if (sC[r]) {
                  let e = c.toLowerCase()
                  if (m.length > 1) {
                    let t = m[m.length - 2]
                    if (t && t.rawTagName && t.rawTagName.toLowerCase() === e && !sC[r][e]) {
                      ;((g.range[1] = p(-1, Math.max(y, C))[1]), m.pop(), (g = so(m)))
                      continue
                    }
                  }
                }
                if (!0 === t.closeAllByClosing) {
                  let e
                  for (e = m.length - 2; e >= 0 && m[e].rawTagName !== c; e--);
                  if (e >= 0) {
                    for (; m.length > e;) ((g.range[1] = p(-1, Math.max(y, C))[1]), m.pop(), (g = so(m)))
                    continue
                  }
                }
                break
              }
            }
        }
      }
      return m
    }
    function sB(e, t = {}) {
      let r = sE(e, t),
        [n] = r
      for (; r.length > 1;) {
        let e = r.pop(),
          n = so(r)
        e.parentNode &&
          e.parentNode.parentNode &&
          (e.parentNode === n && e.tagName === n.tagName
            ? !0 !== t.parseNoneClosedTags && (n.removeChild(e), sS(e, n.parentNode), r.pop())
            : !0 !== t.parseNoneClosedTags && (n.removeChild(e), sS(e, n)))
      }
      return n
    }
    function sS(e, t) {
      let r = e.childNodes
      for (let n of ((e.childNodes = []), r)) ((n.parentNode = null), t.appendChild(n))
    }
    function sD(e) {
      return e.map((e) => ("string" == typeof e ? new sd(e) : (e.remove(), e)))
    }
    function sF(e, t) {
      return e.map((e) => ((e.parentNode = t), e))
    }
    function sT(e, t = {}) {
      return sB(e, t)
    }
    ;((sT.parse = sB),
      (sT.HTMLElement = sm),
      (sT.CommentNode = iA),
      (sT.valid = function (e, t = {}) {
        return 1 === sE(e, t).length
      }),
      (sT.Node = iu),
      (sT.TextNode = sd),
      (sT.NodeType = ic))
    let sR = /^(?:[a-zA-Z0-9 .,!?'"()/_-]|: |[^\p{ASCII}\s\p{Cc}\p{Co}])+$/u
    function s_(e) {
      return (
        sR.test(e) && !/(?:^|[^a-z0-9])_|_(?![a-z0-9])/i.test(e) && !e.startsWith("-") && !/^\d+[.)](?: |$)/.test(e)
      )
    }
    let sO = /^<\/?(?:b|code|del|em|i|kbd|mark|s|span|strong|sub|sup|u)\s*\/?>$/i,
      sN = /^(?:<\x21--(?:(?!--\x3e)[\s\S])*--\x3e\s*)+$/,
      sQ = /(^|[^:])::([A-Za-z][A-Za-z0-9_-]*)(?=[[{])/g,
      sz = { script: /<\/\s*script\s*>/i, style: /<\/\s*style\s*>/i },
      sL = /<\s*(script|style)\b[^>]*>/i,
      sW = new Set(["root", "blockquote", "list", "listItem", "table", "tableRow", "tableCell", "containerDirective"]),
      sP = {
        extensions: [
          (function () {
            let e = nj(),
              t = e.text
            if (null == t) return e
            let r = new WeakMap()
            for (let [e, n] of Object.entries(t)) {
              if (null == n) continue
              let i = Array.isArray(n) ? n : [n]
              t[e] = i.map((e) => {
                if (!e.name?.endsWith("Autolink")) return e
                let t = e.previous
                return {
                  ...e,
                  previous(e) {
                    if (null != t && !t.call(this, e)) return !1
                    let n = r.get(this.events)
                    if (null != n && this.events[n.index]?.[1] === n.token && !n.token._balanced) return !1
                    for (let e = this.events.length - 1; e >= 0; e -= 1) {
                      let t = this.events[e][1]
                      if (("labelLink" === t.type || "labelImage" === t.type) && !t._balanced)
                        return (r.set(this.events, { index: e, token: t }), !1)
                      if ("_gfmAutolinkLiteralWalkedInto" in t && !0 === t._gfmAutolinkLiteralWalkedInto) break
                    }
                    return !0
                  },
                }
              })
            }
            return e
          })(),
          np(),
        ],
        mdastExtensions: [ne(), eX()],
      }
    function sU(e) {
      var t, r
      let n,
        i,
        o,
        s,
        a = (function (e) {
          if (!e.includes("::")) return e
          let t = [],
            r = null
          for (let n of e.split("\n")) {
            let e = null != r
            ;((r = (function (e, t) {
              let r = /^ {0,3}(`{3,}|~{3,})(.*)\r?$/.exec(t)
              if (!r) return e
              let [, n, i] = r
              return e ? (n.startsWith(e) && !i.trim() ? null : e) : "`" === n[0] && i.includes("`") ? null : n
            })(r, n)),
              t.push(e || null != r ? n : n.replace(sQ, "$1:$2")))
          }
          return t.join("\n")
        })(e.replaceAll(/\uE200[^\uE201]*\uE201/g, "")).trim()
      return (
        a.includes("\n") ? a.split("\n").every((e) => "" === e || (!e.startsWith(" ") && s_(e))) : "" === a || s_(a)
      )
        ? a.replace(/[ \n]+/g, " ")
        : (function e(t) {
            if ("html" === t.type) {
              if (sO.test(t.value) || sN.test(t.value.trim())) return ""
              let e = sT(t.value)
              for (let t of [...e.querySelectorAll("script"), ...e.querySelectorAll("style")]) t.remove()
              return e.structuredText
            }
            if (
              "textDirective" === t.type &&
              t.position?.start.offset != null &&
              t.position.end.offset === t.position.start.offset + t.name.length + 1
            )
              return `:${t.name}`
            if ("children" in t) {
              let r = [],
                n = null
              for (let i of t.children) {
                if (null != n) {
                  "html" === i.type && sz[n].test(i.value) && (n = null)
                  continue
                }
                ;("html" === i.type &&
                  (n = (function (e) {
                    let t = sL.exec(e),
                      r = t?.[0],
                      n = t?.[1]
                    return ("script" !== n && "style" !== n) || null == r || r.endsWith("/>") || sz[n].test(e)
                      ? null
                      : n
                  })(i.value)),
                  null == n && r.push("text" === i.type ? i.value : e(i)))
              }
              return r.join(sW.has(t.type) ? " " : "")
            }
            return "break" === t.type ? " " : ti(t)
          })(
            ((t = sP) && "object" == typeof t && ((r = t), (t = void 0)),
            (function (e) {
              let t = {
                transforms: [],
                canContainEols: ["emphasis", "fragment", "heading", "paragraph", "strong"],
                enter: {
                  autolink: n(m),
                  autolinkProtocol: u,
                  autolinkEmail: u,
                  atxHeading: n(p),
                  blockQuote: n(function () {
                    return { type: "blockquote", children: [] }
                  }),
                  characterEscape: u,
                  characterReference: u,
                  codeFenced: n(h),
                  codeFencedFenceInfo: i,
                  codeFencedFenceMeta: i,
                  codeIndented: n(h, i),
                  codeText: n(function () {
                    return { type: "inlineCode", value: "" }
                  }, i),
                  codeTextData: u,
                  data: u,
                  codeFlowValue: u,
                  definition: n(function () {
                    return { type: "definition", identifier: "", label: null, title: null, url: "" }
                  }),
                  definitionDestinationString: i,
                  definitionLabelString: i,
                  definitionTitleString: i,
                  emphasis: n(function () {
                    return { type: "emphasis", children: [] }
                  }),
                  hardBreakEscape: n(f),
                  hardBreakTrailing: n(f),
                  htmlFlow: n(g, i),
                  htmlFlowData: u,
                  htmlText: n(g, i),
                  htmlTextData: u,
                  image: n(function () {
                    return { type: "image", title: null, url: "", alt: null }
                  }),
                  label: i,
                  link: n(m),
                  listItem: n(function (e) {
                    return { type: "listItem", spread: e._spread, checked: null, children: [] }
                  }),
                  listItemValue: function (e) {
                    this.data.expectingFirstListItemValue &&
                      ((this.stack[this.stack.length - 2].start = Number.parseInt(this.sliceSerialize(e), 10)),
                      (this.data.expectingFirstListItemValue = void 0))
                  },
                  listOrdered: n(y, function () {
                    this.data.expectingFirstListItemValue = !0
                  }),
                  listUnordered: n(y),
                  paragraph: n(function () {
                    return { type: "paragraph", children: [] }
                  }),
                  reference: function () {
                    this.data.referenceType = "collapsed"
                  },
                  referenceString: i,
                  resourceDestinationString: i,
                  resourceTitleString: i,
                  setextHeading: n(p),
                  strong: n(function () {
                    return { type: "strong", children: [] }
                  }),
                  thematicBreak: n(function () {
                    return { type: "thematicBreak" }
                  }),
                },
                exit: {
                  atxHeading: s(),
                  atxHeadingSequence: function (e) {
                    let t = this.stack[this.stack.length - 1]
                    t.depth || (t.depth = this.sliceSerialize(e).length)
                  },
                  autolink: s(),
                  autolinkEmail: function (e) {
                    ;(c.call(this, e), (this.stack[this.stack.length - 1].url = "mailto:" + this.sliceSerialize(e)))
                  },
                  autolinkProtocol: function (e) {
                    ;(c.call(this, e), (this.stack[this.stack.length - 1].url = this.sliceSerialize(e)))
                  },
                  blockQuote: s(),
                  characterEscapeValue: c,
                  characterReferenceMarkerHexadecimal: d,
                  characterReferenceMarkerNumeric: d,
                  characterReferenceValue: function (e) {
                    let t,
                      r = this.sliceSerialize(e),
                      n = this.data.characterReferenceType
                    n
                      ? ((t = rv(r, "characterReferenceMarkerNumeric" === n ? 10 : 16)),
                        (this.data.characterReferenceType = void 0))
                      : (t = eJ(r))
                    let i = this.stack[this.stack.length - 1]
                    i.value += t
                  },
                  characterReference: function (e) {
                    this.stack.pop().position.end = rS(e.end)
                  },
                  codeFenced: s(function () {
                    let e = this.resume()
                    ;((this.stack[this.stack.length - 1].value = e.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, "")),
                      (this.data.flowCodeInside = void 0))
                  }),
                  codeFencedFence: function () {
                    this.data.flowCodeInside || (this.buffer(), (this.data.flowCodeInside = !0))
                  },
                  codeFencedFenceInfo: function () {
                    let e = this.resume()
                    this.stack[this.stack.length - 1].lang = e
                  },
                  codeFencedFenceMeta: function () {
                    let e = this.resume()
                    this.stack[this.stack.length - 1].meta = e
                  },
                  codeFlowValue: c,
                  codeIndented: s(function () {
                    let e = this.resume()
                    this.stack[this.stack.length - 1].value = e.replace(/(\r?\n|\r)$/g, "")
                  }),
                  codeText: s(function () {
                    let e = this.resume()
                    this.stack[this.stack.length - 1].value = e
                  }),
                  codeTextData: c,
                  data: c,
                  definition: s(),
                  definitionDestinationString: function () {
                    let e = this.resume()
                    this.stack[this.stack.length - 1].url = e
                  },
                  definitionLabelString: function (e) {
                    let t = this.resume(),
                      r = this.stack[this.stack.length - 1]
                    ;((r.label = t), (r.identifier = tq(this.sliceSerialize(e)).toLowerCase()))
                  },
                  definitionTitleString: function () {
                    let e = this.resume()
                    this.stack[this.stack.length - 1].title = e
                  },
                  emphasis: s(),
                  hardBreakEscape: s(A),
                  hardBreakTrailing: s(A),
                  htmlFlow: s(function () {
                    let e = this.resume()
                    this.stack[this.stack.length - 1].value = e
                  }),
                  htmlFlowData: c,
                  htmlText: s(function () {
                    let e = this.resume()
                    this.stack[this.stack.length - 1].value = e
                  }),
                  htmlTextData: c,
                  image: s(function () {
                    let e = this.stack[this.stack.length - 1]
                    if (this.data.inReference) {
                      let t = this.data.referenceType || "shortcut"
                      ;((e.type += "Reference"), (e.referenceType = t), delete e.url, delete e.title)
                    } else (delete e.identifier, delete e.label)
                    this.data.referenceType = void 0
                  }),
                  label: function () {
                    let e = this.stack[this.stack.length - 1],
                      t = this.resume(),
                      r = this.stack[this.stack.length - 1]
                    ;((this.data.inReference = !0), "link" === r.type ? (r.children = e.children) : (r.alt = t))
                  },
                  labelText: function (e) {
                    let t = this.sliceSerialize(e),
                      r = this.stack[this.stack.length - 2]
                    ;((r.label = t.replace(rw, rk)), (r.identifier = tq(t).toLowerCase()))
                  },
                  lineEnding: function (e) {
                    let r = this.stack[this.stack.length - 1]
                    if (this.data.atHardBreak) {
                      ;((r.children[r.children.length - 1].position.end = rS(e.end)), (this.data.atHardBreak = void 0))
                      return
                    }
                    !this.data.setextHeadingSlurpLineEnding &&
                      t.canContainEols.includes(r.type) &&
                      (u.call(this, e), c.call(this, e))
                  },
                  link: s(function () {
                    let e = this.stack[this.stack.length - 1]
                    if (this.data.inReference) {
                      let t = this.data.referenceType || "shortcut"
                      ;((e.type += "Reference"), (e.referenceType = t), delete e.url, delete e.title)
                    } else (delete e.identifier, delete e.label)
                    this.data.referenceType = void 0
                  }),
                  listItem: s(),
                  listOrdered: s(),
                  listUnordered: s(),
                  paragraph: s(),
                  referenceString: function (e) {
                    let t = this.resume(),
                      r = this.stack[this.stack.length - 1]
                    ;((r.label = t),
                      (r.identifier = tq(this.sliceSerialize(e)).toLowerCase()),
                      (this.data.referenceType = "full"))
                  },
                  resourceDestinationString: function () {
                    let e = this.resume()
                    this.stack[this.stack.length - 1].url = e
                  },
                  resourceTitleString: function () {
                    let e = this.resume()
                    this.stack[this.stack.length - 1].title = e
                  },
                  resource: function () {
                    this.data.inReference = void 0
                  },
                  setextHeading: s(function () {
                    this.data.setextHeadingSlurpLineEnding = void 0
                  }),
                  setextHeadingLineSequence: function (e) {
                    this.stack[this.stack.length - 1].depth = 61 === this.sliceSerialize(e).codePointAt(0) ? 1 : 2
                  },
                  setextHeadingText: function () {
                    this.data.setextHeadingSlurpLineEnding = !0
                  },
                  strong: s(),
                  thematicBreak: s(),
                },
              }
              !(function e(t, r) {
                let n = -1
                for (; ++n < r.length;) {
                  let i = r[n]
                  Array.isArray(i)
                    ? e(t, i)
                    : (function (e, t) {
                        let r
                        for (r in t)
                          if (rB.call(t, r))
                            switch (r) {
                              case "canContainEols": {
                                let n = t[r]
                                n && e[r].push(...n)
                                break
                              }
                              case "transforms": {
                                let n = t[r]
                                n && e[r].push(...n)
                                break
                              }
                              case "enter":
                              case "exit": {
                                let n = t[r]
                                n && Object.assign(e[r], n)
                              }
                            }
                      })(t, i)
                }
              })(t, (e || {}).mdastExtensions || [])
              let r = {}
              return function (e) {
                let n = { type: "root", children: [] },
                  s = { stack: [n], tokenStack: [], config: t, enter: o, exit: a, buffer: i, resume: l, data: r },
                  u = [],
                  c = -1
                for (; ++c < e.length;)
                  ("listOrdered" === e[c][1].type || "listUnordered" === e[c][1].type) &&
                    ("enter" === e[c][0]
                      ? u.push(c)
                      : (c = (function (e, t, r) {
                          let n,
                            i,
                            o,
                            s,
                            a = t - 1,
                            l = -1,
                            u = !1
                          for (; ++a <= r;) {
                            let t = e[a]
                            switch (t[1].type) {
                              case "listUnordered":
                              case "listOrdered":
                              case "blockQuote":
                                ;("enter" === t[0] ? l++ : l--, (s = void 0))
                                break
                              case "lineEndingBlank":
                                "enter" === t[0] && (!n || s || l || o || (o = a), (s = void 0))
                                break
                              case "linePrefix":
                              case "listItemValue":
                              case "listItemMarker":
                              case "listItemPrefix":
                              case "listItemPrefixWhitespace":
                                break
                              default:
                                s = void 0
                            }
                            if (
                              (!l && "enter" === t[0] && "listItemPrefix" === t[1].type) ||
                              (-1 === l &&
                                "exit" === t[0] &&
                                ("listUnordered" === t[1].type || "listOrdered" === t[1].type))
                            ) {
                              if (n) {
                                let s = a
                                for (i = void 0; s--;) {
                                  let t = e[s]
                                  if ("lineEnding" === t[1].type || "lineEndingBlank" === t[1].type) {
                                    if ("exit" === t[0]) continue
                                    ;(i && ((e[i][1].type = "lineEndingBlank"), (u = !0)),
                                      (t[1].type = "lineEnding"),
                                      (i = s))
                                  } else if (
                                    "linePrefix" === t[1].type ||
                                    "blockQuotePrefix" === t[1].type ||
                                    "blockQuotePrefixWhitespace" === t[1].type ||
                                    "blockQuoteMarker" === t[1].type ||
                                    "listItemIndent" === t[1].type
                                  );
                                  else break
                                }
                                ;(o && (!i || o < i) && (n._spread = !0),
                                  (n.end = Object.assign({}, i ? e[i][1].start : t[1].end)),
                                  e.splice(i || a, 0, ["exit", n, t[2]]),
                                  a++,
                                  r++)
                              }
                              if ("listItemPrefix" === t[1].type) {
                                let i = {
                                  type: "listItem",
                                  _spread: !1,
                                  start: Object.assign({}, t[1].start),
                                  end: void 0,
                                }
                                ;((n = i), e.splice(a, 0, ["enter", i, t[2]]), a++, r++, (o = void 0), (s = !0))
                              }
                            }
                          }
                          return ((e[t][1]._spread = u), r)
                        })(e, u.pop(), c)))
                for (c = -1; ++c < e.length;) {
                  let r = t[e[c][0]]
                  rB.call(r, e[c][1].type) &&
                    r[e[c][1].type].call(Object.assign({ sliceSerialize: e[c][2].sliceSerialize }, s), e[c][1])
                }
                if (s.tokenStack.length > 0) {
                  let e = s.tokenStack[s.tokenStack.length - 1]
                  ;(e[1] || rD).call(s, void 0, e[0])
                }
                for (
                  n.position = {
                    start: rS(e.length > 0 ? e[0][1].start : { line: 1, column: 1, offset: 0 }),
                    end: rS(e.length > 0 ? e[e.length - 2][1].end : { line: 1, column: 1, offset: 0 }),
                  },
                    c = -1;
                  ++c < t.transforms.length;
                )
                  n = t.transforms[c](n) || n
                return n
              }
              function n(e, t) {
                return function (r) {
                  ;(o.call(this, e(r), r), t && t.call(this, r))
                }
              }
              function i() {
                this.stack.push({ type: "fragment", children: [] })
              }
              function o(e, t, r) {
                ;(this.stack[this.stack.length - 1].children.push(e),
                  this.stack.push(e),
                  this.tokenStack.push([t, r || void 0]),
                  (e.position = { start: rS(t.start), end: void 0 }))
              }
              function s(e) {
                return function (t) {
                  ;(e && e.call(this, t), a.call(this, t))
                }
              }
              function a(e, t) {
                let r = this.stack.pop(),
                  n = this.tokenStack.pop()
                if (n) n[0].type !== e.type && (t ? t.call(this, e, n[0]) : (n[1] || rD).call(this, e, n[0]))
                else
                  throw Error(
                    "Cannot close `" + e.type + "` (" + rx({ start: e.start, end: e.end }) + "): it\u2019s not open",
                  )
                r.position.end = rS(e.end)
              }
              function l() {
                return ti(this.stack.pop())
              }
              function u(e) {
                let t = this.stack[this.stack.length - 1].children,
                  r = t[t.length - 1]
                ;((r && "text" === r.type) ||
                  (((r = { type: "text", value: "" }).position = { start: rS(e.start), end: void 0 }), t.push(r)),
                  this.stack.push(r))
              }
              function c(e) {
                let t = this.stack.pop()
                ;((t.value += this.sliceSerialize(e)), (t.position.end = rS(e.end)))
              }
              function A() {
                this.data.atHardBreak = !0
              }
              function d(e) {
                this.data.characterReferenceType = e.type
              }
              function h() {
                return { type: "code", lang: null, meta: null, value: "" }
              }
              function p() {
                return { type: "heading", depth: 0, children: [] }
              }
              function f() {
                return { type: "break" }
              }
              function g() {
                return { type: "html", value: "" }
              }
              function m() {
                return { type: "link", title: null, url: "", children: [] }
              }
              function y(e) {
                return { type: "list", ordered: "listOrdered" === e.type, start: null, spread: e._spread, children: [] }
              }
            })(r)(
              (function (e) {
                for (; !tA(e););
                return e
              })(
                (function (e) {
                  let t = {
                    constructs: th([P, ...((e || {}).extensions || [])]),
                    content: r(tS),
                    defined: [],
                    document: r(tD),
                    flow: r(tO),
                    lazy: {},
                    string: r(tQ),
                    text: r(tz),
                  }
                  return t
                  function r(e) {
                    return function (r) {
                      return (function (e, t, r) {
                        let n = {
                            _bufferIndex: -1,
                            _index: 0,
                            line: (r && r.line) || 1,
                            column: (r && r.column) || 1,
                            offset: (r && r.offset) || 0,
                          },
                          i = {},
                          o = [],
                          s = [],
                          a = [],
                          l = {
                            attempt: p(function (e, t) {
                              f(e, t.from)
                            }),
                            check: p(h),
                            consume: function (e) {
                              ;(tw(e)
                                ? (n.line++, (n.column = 1), (n.offset += -3 === e ? 2 : 1), g())
                                : -1 !== e && (n.column++, n.offset++),
                                n._bufferIndex < 0
                                  ? n._index++
                                  : (n._bufferIndex++,
                                    n._bufferIndex === s[n._index].length && ((n._bufferIndex = -1), n._index++)),
                                (u.previous = e))
                            },
                            enter: function (e, t) {
                              let r = t || {}
                              return ((r.type = e), (r.start = d()), u.events.push(["enter", r, u]), a.push(r), r)
                            },
                            exit: function (e) {
                              let t = a.pop()
                              return ((t.end = d()), u.events.push(["exit", t, u]), t)
                            },
                            interrupt: p(h, { interrupt: !0 }),
                          },
                          u = {
                            code: null,
                            containerState: {},
                            defineSkip: function (e) {
                              ;((i[e.line] = e.column), g())
                            },
                            events: [],
                            now: d,
                            parser: e,
                            previous: null,
                            sliceSerialize: function (e, t) {
                              return (function (e, t) {
                                let r,
                                  n = -1,
                                  i = []
                                for (; ++n < e.length;) {
                                  let o,
                                    s = e[n]
                                  if ("string" == typeof s) o = s
                                  else
                                    switch (s) {
                                      case -5:
                                        o = "\r"
                                        break
                                      case -4:
                                        o = "\n"
                                        break
                                      case -3:
                                        o = "\r\n"
                                        break
                                      case -2:
                                        o = t ? " " : "	"
                                        break
                                      case -1:
                                        if (!t && r) continue
                                        o = " "
                                        break
                                      default:
                                        o = String.fromCharCode(s)
                                    }
                                  ;((r = -2 === s), i.push(o))
                                }
                                return i.join("")
                              })(A(e), t)
                            },
                            sliceStream: A,
                            write: function (e) {
                              return ((s = tl(s, e)),
                              (function () {
                                let e
                                for (; n._index < s.length;) {
                                  let r = s[n._index]
                                  if ("string" == typeof r)
                                    for (
                                      e = n._index, n._bufferIndex < 0 && (n._bufferIndex = 0);
                                      n._index === e && n._bufferIndex < r.length;
                                    ) {
                                      var t
                                      ;((t = r.charCodeAt(n._bufferIndex)), (c = c(t)))
                                    }
                                  else c = c(r)
                                }
                              })(),
                              null !== s[s.length - 1])
                                ? []
                                : (f(t, 0), (u.events = re(o, u.events, u)), u.events)
                            },
                          },
                          c = t.tokenize.call(u, l)
                        return (t.resolveAll && o.push(t), u)
                        function A(e) {
                          return (function (e, t) {
                            let r,
                              n = t.start._index,
                              i = t.start._bufferIndex,
                              o = t.end._index,
                              s = t.end._bufferIndex
                            if (n === o) r = [e[n].slice(i, s)]
                            else {
                              if (((r = e.slice(n, o)), i > -1)) {
                                let e = r[0]
                                "string" == typeof e ? (r[0] = e.slice(i)) : r.shift()
                              }
                              s > 0 && r.push(e[o].slice(0, s))
                            }
                            return r
                          })(s, e)
                        }
                        function d() {
                          let { _bufferIndex: e, _index: t, line: r, column: i, offset: o } = n
                          return { _bufferIndex: e, _index: t, line: r, column: i, offset: o }
                        }
                        function h(e, t) {
                          t.restore()
                        }
                        function p(e, t) {
                          return function (r, i, o) {
                            var s
                            let c, A, h, p
                            return Array.isArray(r)
                              ? f(r)
                              : "tokenize" in r
                                ? f([r])
                                : ((s = r),
                                  function (e) {
                                    let t = null !== e && s[e],
                                      r = null !== e && s.null
                                    return f([
                                      ...(Array.isArray(t) ? t : t ? [t] : []),
                                      ...(Array.isArray(r) ? r : r ? [r] : []),
                                    ])(e)
                                  })
                            function f(e) {
                              return ((c = e), (A = 0), 0 === e.length) ? o : m(e[A])
                            }
                            function m(e) {
                              return function (r) {
                                let i, o, s, c, A
                                return ((i = d()),
                                (o = u.previous),
                                (s = u.currentConstruct),
                                (c = u.events.length),
                                (A = Array.from(a)),
                                (p = {
                                  from: c,
                                  restore: function () {
                                    ;((n = i),
                                      (u.previous = o),
                                      (u.currentConstruct = s),
                                      (u.events.length = c),
                                      (a = A),
                                      g())
                                  },
                                }),
                                (h = e),
                                e.partial || (u.currentConstruct = e),
                                e.name && u.parser.constructs.disable.null.includes(e.name))
                                  ? b(r)
                                  : e.tokenize.call(t ? Object.assign(Object.create(u), t) : u, l, y, b)(r)
                              }
                            }
                            function y(t) {
                              return (e(h, p), i)
                            }
                            function b(e) {
                              return (p.restore(), ++A < c.length) ? m(c[A]) : o
                            }
                          }
                        }
                        function f(e, t) {
                          ;(e.resolveAll && !o.includes(e) && o.push(e),
                            e.resolve && ta(u.events, t, u.events.length - t, e.resolve(u.events.slice(t), u)),
                            e.resolveTo && (u.events = e.resolveTo(u.events, u)))
                        }
                        function g() {
                          n.line in i && n.column < 2 && ((n.column = i[n.line]), (n.offset += i[n.line] - 1))
                        }
                      })(t, e, r)
                    }
                  }
                })(r)
                  .document()
                  .write(
                    ((i = 1),
                    (o = ""),
                    (s = !0),
                    function (e, t, r) {
                      let a,
                        l,
                        u,
                        c,
                        A,
                        d = []
                      for (
                        e = o + ("string" == typeof e ? e.toString() : new TextDecoder(t || void 0).decode(e)),
                          u = 0,
                          o = "",
                          s && (65279 === e.charCodeAt(0) && u++, (s = void 0));
                        u < e.length;
                      ) {
                        if (
                          ((rb.lastIndex = u),
                          (c = (a = rb.exec(e)) && void 0 !== a.index ? a.index : e.length),
                          (A = e.charCodeAt(c)),
                          !a)
                        ) {
                          o = e.slice(u)
                          break
                        }
                        if (10 === A && u === c && n) (d.push(-3), (n = void 0))
                        else
                          switch (
                            (n && (d.push(-5), (n = void 0)), u < c && (d.push(e.slice(u, c)), (i += c - u)), A)
                          ) {
                            case 0:
                              ;(d.push(65533), i++)
                              break
                            case 9:
                              for (l = 4 * Math.ceil(i / 4), d.push(-2); i++ < l;) d.push(-1)
                              break
                            case 10:
                              ;(d.push(-4), (i = 1))
                              break
                            default:
                              ;((n = !0), (i = 1))
                          }
                        u = c + 1
                      }
                      return (r && (n && d.push(-5), o && d.push(o), d.push(null)), d)
                    })(a, t, !0),
                  ),
              ),
            )),
          )
            .replace(/\s+/g, " ")
            .trim()
    }
    function sG(e) {
      let t = Object.values(e).filter((e) => "number" == typeof e)
      return Object.entries(e)
        .filter(([e, r]) => -1 === t.indexOf(+e))
        .map(([e, t]) => t)
    }
    function sZ(e, t = "|") {
      return e.map((e) => s7(e)).join(t)
    }
    function sK(e, t) {
      return "bigint" == typeof t ? t.toString() : t
    }
    class sj {
      constructor(e) {
        ;((this._getter = e), (this._value = void 0))
      }
      get value() {
        let e = this._getter
        return (void 0 !== e && ((this._value = e()), (this._getter = void 0)), this._value)
      }
    }
    function sH(e) {
      let t = +!!e.startsWith("^"),
        r = e.endsWith("$") ? e.length - 1 : e.length
      return e.slice(t, r)
    }
    function sM(e, t, r) {
      Object.defineProperty(e, t, { value: r, writable: !0, enumerable: !0, configurable: !0 })
    }
    function sY(e) {
      let t = Object.getOwnPropertyDescriptor(e, "shape")
      return t?.get ? t.get.raw : t?.value
    }
    function sJ(e) {
      return sY(e._zod.def) ?? e._zod.def.shape
    }
    function sq(e, t, r) {
      Object.defineProperty(e, t, {
        get() {
          let e = r()
          return (sM(this, t, e), e)
        },
        enumerable: !0,
        configurable: !0,
      })
    }
    function sV(e, t, r) {
      t in e ? sM(e, t, r) : (e[t] = r)
    }
    function sX(e, t, r, n) {
      let i = sJ(t)
      for (let o of r) {
        let r = Object.getOwnPropertyDescriptor(i, o)
        r.enumerable &&
          (r.get
            ? sq(e, o, () => {
                let e = t._zod.def.shape[o]
                return n ? n(e, o) : e
              })
            : sV(e, o, n ? n(r.value, o) : r.value))
      }
    }
    function s$(...e) {
      let t = {}
      for (let r of e) Object.assign(t, Object.getOwnPropertyDescriptors(r))
      return Object.defineProperties({}, t)
    }
    let s0 = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {}
    function s1(e) {
      return "object" == typeof e && null !== e && !Array.isArray(e)
    }
    let s2 = new sj(() => {
      if (aI.jitless || ("u" > typeof navigator && navigator?.userAgent?.includes("Cloudflare"))) return !1
      try {
        return (Function(""), !0)
      } catch (e) {
        return !1
      }
    })
    function s4(e) {
      if (!1 === s1(e)) return !1
      let t = e.constructor
      if (void 0 === t || "function" != typeof t) return !0
      let r = t.prototype
      return !1 !== s1(r) && !1 !== Object.prototype.hasOwnProperty.call(r, "isPrototypeOf")
    }
    function s3(e) {
      return s4(e)
        ? { ...e }
        : Array.isArray(e)
          ? [...e]
          : e instanceof Map
            ? new Map(e)
            : e instanceof Set
              ? new Set(e)
              : e
    }
    let s5 = new Set(["string", "number", "symbol"])
    function s8(e) {
      return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }
    function s6(e, t, r) {
      let n = new e._zod.constr(t ?? e._zod.def)
      return ((!t || r?.parent) && (n._zod.parent = e), n)
    }
    function s9(e) {
      if (!e) return {}
      if ("string" == typeof e) return { error: () => e }
      if (e?.message !== void 0) {
        if (e?.error !== void 0) throw Error("Cannot specify both `message` and `error` params")
        e.error = e.message
      }
      return (delete e.message, "string" == typeof e.error) ? { ...e, error: () => e.error } : e
    }
    function s7(e) {
      return "bigint" == typeof e ? e.toString() + "n" : "string" == typeof e ? `"${e}"` : `${e}`
    }
    let ae = {
        safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
        int32: [-0x80000000, 0x7fffffff],
        uint32: [0, 0xffffffff],
        float32: [-34028234663852886e22, 34028234663852886e22],
        float64: [-Number.MAX_VALUE, Number.MAX_VALUE],
      },
      at = {
        int64: [BigInt("-9223372036854775808"), BigInt("9223372036854775807")],
        uint64: [BigInt(0), BigInt("18446744073709551615")],
      }
    function ar(e, t) {
      let r = sJ(e),
        n = []
      for (let e of Reflect.ownKeys(t)) {
        if (!Object.getOwnPropertyDescriptor(r, e)?.enumerable) throw Error(`Unrecognized key: "${String(e)}"`)
        t[e] && n.push(e)
      }
      return n
    }
    function an(e, t) {
      let r = {}
      sX(r, e, Reflect.ownKeys(sJ(e)))
      for (let e of Reflect.ownKeys(t)) {
        let n = Object.getOwnPropertyDescriptor(t, e)
        n.enumerable && (n.get ? sq(r, e, () => t[e]) : sV(r, e, n.value))
      }
      return r
    }
    function ai(e, t, r, n = "partial") {
      let i = t._zod.def.checks
      if (i && i.length > 0) throw Error(`.${n}() cannot be used on object schemas containing refinements`)
      let o = r ? new Set(ar(t, r)) : void 0,
        s = {}
      return (
        sX(
          s,
          t,
          Reflect.ownKeys(sJ(t)),
          e && ((t, r) => (o && !o.has(r) ? t : new e({ type: "optional", innerType: t }))),
        ),
        s6(t, s$(t._zod.def, { shape: s, checks: [] }))
      )
    }
    function ao(e, t = 0) {
      if (!0 === e.aborted) return !0
      for (let r = t; r < e.issues.length; r++) if (e.issues[r]?.continue !== !0) return !0
      return !1
    }
    function as(e, t) {
      return t.map((t) => (t.path ?? (t.path = []), t.path.unshift(e), t))
    }
    function aa(e) {
      return "string" == typeof e ? e : e?.message
    }
    function al(e) {
      let t = []
      for (let r of e ?? []) {
        let e = r._zod.def
        if (!/_(length|size)$|_equals$/.test(e.check)) break
        let n = e.maximum ?? e.length ?? e.size
        n >= 0 && t.push([n, r])
      }
      return t
    }
    function au(e, t, r) {
      var n
      for (let i = t; i < e.length; i++) (n = e[i]).schema ?? (n.schema = r)
    }
    function ac(e, t, r) {
      let n = e.inst?._zod?.traits
      n?.has("$ZodType") && (n.has("$ZodCheck") ? (e.schema ?? (e.schema = e.inst)) : (e.schema = e.inst))
      let i = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0,
        o = e.message
          ? e.message
          : (aa(e.inst?._zod.def?.error?.(e)) ??
            aa(i?.(e)) ??
            aa(t?.error?.(e)) ??
            aa(r.customError?.(e)) ??
            aa(r.localeError?.(e)) ??
            "Invalid input"),
        s = {}
      for (let t of Object.keys(e))
        "inst" !== t && "schema" !== t && "continue" !== t && "input" !== t && "__proto__" !== t && (s[t] = e[t])
      return (s.path ?? (s.path = []), (s.message = o), t?.reportInput && (s.input = e.input), s)
    }
    let aA = /[\uD800-\uDBFF]/
    function ad(e) {
      let t = e.length
      if (!aA.test(e)) return t
      let r = t
      for (let n = 0; n < t - 1; n++)
        (64512 & e.charCodeAt(n)) == 55296 && (64512 & e.charCodeAt(n + 1)) == 56320 && (r--, n++)
      return r
    }
    function ah(e) {
      return Array.isArray(e) ? "array" : "string" == typeof e ? "string" : "unknown"
    }
    function ap(...e) {
      let [t, r, n] = e
      return "string" == typeof t ? { message: t, code: "custom", input: r, inst: n } : { ...t }
    }
    function af(e, t, r, n = !0) {
      return (Object.defineProperty(e, t, { configurable: !0, writable: !0, enumerable: n, value: r }), r)
    }
    function ag(e, t) {
      for (let r in e) {
        let n = e[r]
        Object.defineProperty(t, r, {
          configurable: !0,
          enumerable: !0,
          get() {
            return af(this, r, n(this))
          },
          set(e) {
            af(this, r, e)
          },
        })
      }
      return t
    }
    let am = !1,
      ay = {
        configurable: !0,
        get() {
          am = !0
        },
      }
    function ab(e, r, n) {
      let i = Object.getPrototypeOf(e._zod)
      if (r in i && t !== e._zod) {
        t = void 0
        return
      }
      ;((t = e._zod),
        Object.defineProperty(i, r, {
          configurable: !0,
          get() {
            Object.defineProperty(this, r, ay)
            let e = am
            am = !1
            try {
              let t = n(this)
              return (
                am ? delete this[r] : Object.defineProperty(this, r, { configurable: !0, writable: !0, value: t }),
                (am = am || e),
                t
              )
            } catch (t) {
              throw (delete this[r], (am = am || e), t)
            }
          },
          set(e) {
            Object.defineProperty(this, r, { configurable: !0, writable: !0, value: e })
          },
        }))
    }
    let av = { value: void 0, enumerable: !1 },
      aw = "captureStackTrace" in Error ? Error : null
    function ak(e, t, r, n) {
      function i(e) {
        ;((this.def = e), (this.constr = u), (this.traits = new Set()))
      }
      i.prototype = {}
      let o = r && new WeakSet()
      function s(n, s) {
        if (n._zod) {
          if (n._zod.traits.has(e)) return
        } else {
          av.value = new i(s)
          try {
            Object.defineProperty(n, "_zod", av)
          } finally {
            av.value = void 0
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
                        return this == null ? r : af(this, t, r.bind(this))
                      },
                      set(e) {
                        af(this, t, e)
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
              let t = aw
              if (t) {
                let r = t.stackTraceLimit
                if ("number" == typeof r) {
                  try {
                    t.stackTraceLimit = 0
                  } catch {
                    return ((aw = null), new e())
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
    class ax extends Error {
      constructor() {
        super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")
      }
    }
    class aC extends Error {
      constructor(e) {
        ;(super(`Encountered unidirectional transform during encode: ${e}`), (this.name = "ZodEncodeError"))
      }
    }
    ;(L = globalThis).__zod_globalConfig ?? (L.__zod_globalConfig = {})
    let aI = globalThis.__zod_globalConfig
    function aE(e) {
      return (e && Object.assign(aI, e), aI)
    }
    class aB extends Error {
      constructor() {
        ;(super("Cannot parse a reference cycle that closes through a transform"), (this.name = "ZodCyclicError"))
      }
    }
    let aS = "~memo",
      aD = []
    function aF(e) {
      return null !== e && "object" == typeof e
    }
    function aT(e) {
      return e.map((e) => (e.path ? { ...e, path: e.path.slice() } : { ...e }))
    }
    let aR = new WeakMap(),
      a_ = [],
      aO = {
        alloc(e, t, r) {
          let n = i
          if (!n) return r
          i = void 0
          let o = { value: r, issues: null }
          return (n.set(t.value, o), a_.push(o), r)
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
                    ((n = r), (i = e.value), void 0 !== (o = n[aS]?.backEdges) && aF(i) && o.has(i))
                  )
                    throw new aB()
                  return t(e, r)
                }
              ;((e._zod.parse = r), e._zod.run === t && (e._zod.run = r))
            }))
        },
        attach(e) {
          var t
          let r,
            n,
            o,
            s = !1
          ;((t = e._zod).deferred ?? (t.deferred = []),
            e._zod.deferred.push(() => {
              let t = e._zod.parse,
                a = (l, u) => {
                  let c
                  if (void 0 === r) {
                    let n = (function e(t, r, n) {
                      var i, o
                      let s = aR.get(t)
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
                          let t = sY(c)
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
                      return (r.delete(t), (i = t), 1 !== (o = a) && aR.set(i, 2 === o), o)
                    })(e, new Set(), !1)
                    if (0 === n) return ((e._zod.parse = t), e._zod.run === a && (e._zod.run = t), t(l, u))
                    2 === n || s ? (r = !0) : (s = !0)
                  }
                  let A = l.value
                  if (!aF(A)) return t(l, u)
                  let d = u[aS]
                  if ((d || ((d = { buckets: new WeakMap(), backEdges: void 0 }), (u[aS] = d)), n === u)) c = o
                  else {
                    var h
                    let t
                    ;((t = (h = d).buckets.get(e)) || ((t = new WeakMap()), h.buckets.set(e, t)),
                      (c = t),
                      (n = u),
                      (o = c))
                  }
                  let p = c.get(A)
                  if (p)
                    return (
                      (l.value = p.value),
                      p.issues
                        ? p.issues.length && l.issues.push(...aT(p.issues))
                        : ((l.memo = !0), d.backEdges ?? (d.backEdges = new WeakSet()), d.backEdges.add(p.value)),
                      l
                    )
                  i = c
                  let f = a_.length,
                    g = t(l, u)
                  i = void 0
                  let m = a_.length > f ? a_.pop() : void 0
                  return g instanceof Promise
                    ? g.then((e) => (m && (m.issues = e.issues.length ? aT(e.issues) : aD), e))
                    : (m && (m.issues = g.issues.length ? aT(g.issues) : aD), g)
                }
              ;((e._zod.parse = a), e._zod.run === t && (e._zod.run = a))
            }))
        },
      },
      aN = /^[cC][0-9a-z]{6,}$/,
      aQ = /^[0-9a-z]+$/,
      az = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
      aL = /^[0-9a-vA-V]{20}$/,
      aW = /^[A-Za-z0-9]{27}$/,
      aP = /^[a-zA-Z0-9_-]{21}$/,
      aU = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
      aG = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      aZ = (e) =>
        e
          ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`)
          : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      aK = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
      aj =
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      aH =
        /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
      aM =
        /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
      aY =
        /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
      aJ = /^https?$/,
      aq = /^\+[1-9]\d{6,14}$/,
      aV =
        "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))",
      aX = RegExp(`^${aV}$`)
    function a$(e) {
      let t = "(?:[01]\\d|2[0-3]):[0-5]\\d"
      return "number" == typeof e.precision
        ? -1 === e.precision
          ? `${t}`
          : 0 === e.precision
            ? `${t}:[0-5]\\d`
            : `${t}:[0-5]\\d\\.\\d{${e.precision}}`
        : e.seconds
          ? `${t}:[0-5]\\d(?:\\.\\d+)?`
          : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`
    }
    let a0 = /^[\s\S]{0,}$/,
      a1 = /^-?\d+(?:\.\d+)?$/,
      a2 = /^[^A-Z]*$/,
      a4 = /^[^a-z]*$/,
      a3 = ak("$ZodCheck", (e, t) => {
        var r
        ;(e._zod ?? (e._zod = {}), (e._zod.def = t), (r = e._zod).onattach ?? (r.onattach = []))
      }),
      a5 = (e) => {
        let t = e.value
        return null != t && void 0 !== t.length
      },
      a8 = { number: "number", bigint: "bigint", object: "date" },
      a6 = ak("$ZodCheckLessThan", (e, t) => {
        a3.init(e, t)
        let r = a8[typeof t.value]
        e._zod.check = (n) => {
          ;(t.inclusive ? n.value <= t.value : n.value < t.value) ||
            n.issues.push({
              origin: a8[typeof n.value] ?? r,
              code: "too_big",
              maximum: "object" == typeof t.value ? t.value.getTime() : t.value,
              input: n.value,
              inclusive: t.inclusive,
              inst: e,
              continue: !t.abort,
            })
        }
      }),
      a9 = ak("$ZodCheckGreaterThan", (e, t) => {
        a3.init(e, t)
        let r = a8[typeof t.value]
        e._zod.check = (n) => {
          ;(t.inclusive ? n.value >= t.value : n.value > t.value) ||
            n.issues.push({
              origin: a8[typeof n.value] ?? r,
              code: "too_small",
              minimum: "object" == typeof t.value ? t.value.getTime() : t.value,
              input: n.value,
              inclusive: t.inclusive,
              inst: e,
              continue: !t.abort,
            })
        }
      }),
      a7 = ak("$ZodCheckMultipleOf", (e, t) => {
        ;(a3.init(e, t),
          (e._zod.check = (r) => {
            let n, i, o
            if (typeof r.value != typeof t.value) throw Error("Cannot mix number and bigint in multiple_of check.")
            ;("bigint" == typeof r.value
              ? t.value !== BigInt(0) && r.value % t.value === BigInt(0)
              : 0 ==
                ((i = Math.round((n = r.value / t.value))),
                (o = 4 * Number.EPSILON * Math.max(Math.abs(n), 1)),
                Math.abs(n - i) < o ? 0 : n - i)) ||
              r.issues.push({
                origin: typeof r.value,
                code: "not_multiple_of",
                divisor: t.value,
                input: r.value,
                inst: e,
                continue: !t.abort,
              })
          }))
      }),
      le = ak("$ZodCheckNumberFormat", (e, t) => {
        ;(a3.init(e, t), (t.format = t.format || "float64"))
        let r = t.format?.includes("int"),
          n = r ? "int" : "number",
          [i, o] = ae[t.format]
        e._zod.check = (s) => {
          let a = s.value
          if (r) {
            if (!Number.isInteger(a))
              return void s.issues.push({
                expected: n,
                format: t.format,
                code: "invalid_type",
                continue: !1,
                input: a,
                inst: e,
              })
            if (!Number.isSafeInteger(a))
              return void (a > 0
                ? s.issues.push({
                    input: a,
                    code: "too_big",
                    maximum: Number.MAX_SAFE_INTEGER,
                    note: "Integers must be within the safe integer range.",
                    inst: e,
                    origin: n,
                    inclusive: !0,
                    continue: !t.abort,
                  })
                : s.issues.push({
                    input: a,
                    code: "too_small",
                    minimum: Number.MIN_SAFE_INTEGER,
                    note: "Integers must be within the safe integer range.",
                    inst: e,
                    origin: n,
                    inclusive: !0,
                    continue: !t.abort,
                  }))
          }
          ;(a < i &&
            s.issues.push({
              origin: "number",
              input: a,
              code: "too_small",
              minimum: i,
              inclusive: !0,
              inst: e,
              continue: !t.abort,
            }),
            a > o &&
              s.issues.push({
                origin: "number",
                input: a,
                code: "too_big",
                maximum: o,
                inclusive: !0,
                inst: e,
                continue: !t.abort,
              }))
        }
      }),
      lt = ak("$ZodCheckMaxLength", (e, t) => {
        var r
        ;(a3.init(e, t),
          (r = e._zod.def).when ?? (r.when = a5),
          (e._zod.check = (r) => {
            let n = r.value,
              i = n.length
            if (("string" == typeof n && i > t.maximum ? ad(n) : i) <= t.maximum) return
            let o = ah(n)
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
      lr = ak("$ZodCheckMinLength", (e, t) => {
        var r
        ;(a3.init(e, t),
          (r = e._zod.def).when ?? (r.when = a5),
          (e._zod.check = (r) => {
            let n = r.value,
              i = n.length
            if (("string" == typeof n && i >= t.minimum && i < 2 * t.minimum ? ad(n) : i) >= t.minimum) return
            let o = ah(n)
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
      ln = ak("$ZodCheckLengthEquals", (e, t) => {
        var r
        ;(a3.init(e, t),
          (r = e._zod.def).when ?? (r.when = a5),
          (e._zod.check = (r) => {
            let n = r.value,
              i = n.length,
              o = "string" == typeof n && i >= t.length && i <= 2 * t.length ? ad(n) : i
            if (o === t.length) return
            let s = ah(n),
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
      li = ak("$ZodCheckStringFormat", (e, t) => {
        var r, n
        ;(a3.init(e, t),
          t.pattern
            ? ((r = e._zod).check ??
              (r.check = (r) => {
                ;((t.pattern.lastIndex = 0),
                  t.pattern.test(r.value) ||
                    r.issues.push({
                      origin: "string",
                      code: "invalid_format",
                      format: t.format,
                      input: r.value,
                      ...(t.pattern ? { pattern: t.pattern.toString() } : {}),
                      inst: e,
                      continue: !t.abort,
                    }))
              }))
            : ((n = e._zod).check ?? (n.check = () => {})))
      }),
      lo = ak("$ZodCheckRegex", (e, t) => {
        ;(li.init(e, t),
          (e._zod.check = (r) => {
            ;((t.pattern.lastIndex = 0),
              t.pattern.test(r.value) ||
                r.issues.push({
                  origin: "string",
                  code: "invalid_format",
                  format: "regex",
                  input: r.value,
                  pattern: t.pattern.toString(),
                  inst: e,
                  continue: !t.abort,
                }))
          }))
      }),
      ls = ak("$ZodCheckLowerCase", (e, t) => {
        ;(t.pattern ?? (t.pattern = a2), li.init(e, t))
      }),
      la = ak("$ZodCheckUpperCase", (e, t) => {
        ;(t.pattern ?? (t.pattern = a4), li.init(e, t))
      }),
      ll = ak("$ZodCheckIncludes", (e, t) => {
        a3.init(e, t)
        let r = s8(t.includes),
          n = new RegExp("number" == typeof t.position ? `^.{${t.position},}${r}` : r)
        ;((t.pattern = n),
          (e._zod.check = (r) => {
            r.value.includes(t.includes, t.position) ||
              r.issues.push({
                origin: "string",
                code: "invalid_format",
                format: "includes",
                includes: t.includes,
                input: r.value,
                inst: e,
                continue: !t.abort,
              })
          }))
      }),
      lu = ak("$ZodCheckStartsWith", (e, t) => {
        a3.init(e, t)
        let r = RegExp(`^${s8(t.prefix)}.*`)
        ;(t.pattern ?? (t.pattern = r),
          (e._zod.check = (r) => {
            r.value.startsWith(t.prefix) ||
              r.issues.push({
                origin: "string",
                code: "invalid_format",
                format: "starts_with",
                prefix: t.prefix,
                input: r.value,
                inst: e,
                continue: !t.abort,
              })
          }))
      }),
      lc = ak("$ZodCheckEndsWith", (e, t) => {
        a3.init(e, t)
        let r = RegExp(`.*${s8(t.suffix)}$`)
        ;(t.pattern ?? (t.pattern = r),
          (e._zod.check = (r) => {
            r.value.endsWith(t.suffix) ||
              r.issues.push({
                origin: "string",
                code: "invalid_format",
                format: "ends_with",
                suffix: t.suffix,
                input: r.value,
                inst: e,
                continue: !t.abort,
              })
          }))
      }),
      lA = ak("$ZodCheckOverwrite", (e, t) => {
        ;(a3.init(e, t),
          (e._zod.check = (e) => {
            e.value = t.tx(e.value)
          }))
      })
    class ld {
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
    let lh = { major: 4, minor: 6, patch: 7 },
      lp = ak(
        "$ZodType",
        (e, t) => {
          var r
          ;(e ?? (e = {}), (e._zod.def = t), (e._zod.bag = e._zod.bag || {}), (e._zod.version = lh))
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
                let o = ao(t)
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
                  if (a instanceof Promise && n?.async === !1) throw new ax()
                  if (i || a instanceof Promise)
                    i = (i ?? Promise.resolve()).then(async () => {
                      ;(await a, t.issues.length !== r && (au(t.issues, r, e), o || (o = ao(t, r))))
                    })
                  else {
                    if (t.issues.length === r) continue
                    ;(au(t.issues, r, e), o || (o = ao(t, r)))
                  }
                }
                return i ? i.then(() => t) : t
              },
              r = (r, n, o) => {
                if (ao(r)) return ((r.aborted = !0), r)
                let s = t(n, i, o)
                if (s instanceof Promise) {
                  if (!1 === o.async) throw new ax()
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
                if (!1 === o.async) throw new ax()
                return s.then((e) => t(e, i, o))
              }
              return t(s, i, o)
            }
          }
        },
        {
          get "~standard"() {
            return af(this, "~standard", lg(this), !1)
          },
          set "~standard"(e) {
            af(this, "~standard", e)
          },
        },
      ),
      lf = (e, t) => (e.issues.length ? { issues: e.issues.map((e) => ac(e, t, aE())) } : { value: e.value })
    function lg(e) {
      return {
        validate: (t) => {
          let r = { async: !1 }
          try {
            let n = e._zod.run({ value: t, issues: [] }, r)
            if (!(n instanceof Promise)) return lf(n, r)
          } catch (e) {}
          return (async function (e, t) {
            let r = { async: !0 }
            return lf(await e._zod.run({ value: t, issues: [] }, r), r)
          })(e, t)
        },
        vendor: "zod",
        version: 1,
      }
    }
    let lm = ak("$ZodString", (e, t) => {
        ;(lp.init(e, t),
          (e._zod.pattern = t.pattern ?? a0),
          (e._zod.parse = (r, n) => {
            if (t.coerce)
              try {
                r.value = String(r.value)
              } catch (e) {}
            return (
              "string" == typeof r.value ||
                r.issues.push({ expected: "string", code: "invalid_type", input: r.value, inst: e }),
              r
            )
          }))
      }),
      ly = ak("$ZodStringFormat", (e, t) => {
        ;(li.init(e, t), lm.init(e, t))
      }),
      lb = ak("$ZodGUID", (e, t) => {
        ;(t.pattern ?? (t.pattern = aG), ly.init(e, t))
      }),
      lv = ak("$ZodUUID", (e, t) => {
        if (t.version) {
          let e = { v1: 1, v2: 2, v3: 3, v4: 4, v5: 5, v6: 6, v7: 7, v8: 8 }[t.version]
          if (void 0 === e) throw Error(`Invalid UUID version: "${t.version}"`)
          t.pattern ?? (t.pattern = aZ(e))
        } else t.pattern ?? (t.pattern = aZ())
        ly.init(e, t)
      }),
      lw = ak("$ZodEmail", (e, t) => {
        ;(t.pattern ?? (t.pattern = aK), ly.init(e, t))
      })
    function lk(e) {
      try {
        if ("u" > typeof URL && "function" == typeof URL.canParse) return URL.canParse(e)
        return (new URL(e), !0)
      } catch {
        return !1
      }
    }
    let lx = /[\t\n\r]/g
    function lC(e) {
      return e.replace(lx, "")
    }
    let lI = ak("$ZodURL", (e, t) => {
        ;(ly.init(e, t),
          (e._zod.check = (r) => {
            try {
              var n, i
              let o = r.value.trim(),
                s =
                  "normalize" in t || "hostname" in t || "protocol" in t
                    ? (function (e, t) {
                        if (!t.normalize && t.protocol?.source === aJ.source && !/^https?:\/\//i.test(e)) return 1
                        try {
                          if ("u" > typeof URL) {
                            let t = URL
                            if ("function" == typeof t.parse) return t.parse(e) ?? 2
                          }
                          return new URL(e)
                        } catch {
                          return 2
                        }
                      })(o, t)
                    : lk(o) || 2
              if (1 === s)
                return void r.issues.push({
                  code: "invalid_format",
                  format: "url",
                  note: "Invalid URL format",
                  input: r.value,
                  inst: e,
                  continue: !t.abort,
                })
              if (2 === s)
                return void r.issues.push({
                  code: "invalid_format",
                  format: "url",
                  input: r.value,
                  inst: e,
                  continue: !t.abort,
                })
              if (!0 === s) {
                r.value = lC(o)
                return
              }
              ;(t.hostname &&
                (((n = t.hostname).lastIndex = 0), !n.test(s.hostname)) &&
                r.issues.push({
                  code: "invalid_format",
                  format: "url",
                  note: "Invalid hostname",
                  pattern: t.hostname.source,
                  input: r.value,
                  inst: e,
                  continue: !t.abort,
                }),
                t.protocol &&
                  (((i = t.protocol).lastIndex = 0),
                  !i.test(s.protocol.endsWith(":") ? s.protocol.slice(0, -1) : s.protocol)) &&
                  r.issues.push({
                    code: "invalid_format",
                    format: "url",
                    note: "Invalid protocol",
                    pattern: t.protocol.source,
                    input: r.value,
                    inst: e,
                    continue: !t.abort,
                  }),
                (r.value = t.normalize ? s.href : lC(o)))
              return
            } catch (n) {
              r.issues.push({ code: "invalid_format", format: "url", input: r.value, inst: e, continue: !t.abort })
            }
          }))
      }),
      lE = ak("$ZodEmoji", (e, t) => {
        ;(t.pattern ??
          (t.pattern = RegExp(
            "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$",
            "u",
          )),
          ly.init(e, t))
      }),
      lB = ak("$ZodNanoID", (e, t) => {
        var r
        if (void 0 !== t.length && (!Number.isInteger(t.length) || t.length < 1))
          throw Error(`Invalid nanoid length: ${t.length}`)
        ;(t.pattern ?? (t.pattern = void 0 === t.length ? aP : ((r = t.length), RegExp(`^[a-zA-Z0-9_-]{${r}}$`))),
          ly.init(e, t))
      }),
      lS = ak("$ZodCUID", (e, t) => {
        ;(t.pattern ?? (t.pattern = aN), ly.init(e, t))
      }),
      lD = ak("$ZodCUID2", (e, t) => {
        ;(t.pattern ?? (t.pattern = aQ), ly.init(e, t))
      }),
      lF = ak("$ZodULID", (e, t) => {
        ;(t.pattern ?? (t.pattern = az), ly.init(e, t))
      }),
      lT = ak("$ZodXID", (e, t) => {
        ;(t.pattern ?? (t.pattern = aL), ly.init(e, t))
      }),
      lR = ak("$ZodKSUID", (e, t) => {
        ;(t.pattern ?? (t.pattern = aW), ly.init(e, t))
      }),
      l_ = ak("$ZodISODateTime", (e, t) => {
        let r, n, i
        ;(t.pattern ??
          ((r = ["Z"]),
          t.offset && r.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)"),
          (n = `${a$({ precision: t.precision, seconds: !0 })}(?:${r.join("|")})`),
          (i = t.local ? `${n}|${a$({ precision: t.precision })}` : n),
          (t.pattern = RegExp(`^${aV}T(?:${i})$`))),
          ly.init(e, t))
      }),
      lO = ak("$ZodISODate", (e, t) => {
        ;(t.pattern ?? (t.pattern = aX), ly.init(e, t))
      }),
      lN = ak("$ZodISOTime", (e, t) => {
        ;(t.pattern ?? (t.pattern = RegExp(`^${a$(t)}$`)), ly.init(e, t))
      }),
      lQ = ak("$ZodISODuration", (e, t) => {
        ;(t.pattern ?? (t.pattern = aU), ly.init(e, t))
      }),
      lz = ak("$ZodIPv4", (e, t) => {
        ;(t.pattern ?? (t.pattern = aj), ly.init(e, t))
      }),
      lL = /^[0-9a-fA-F:.]+$/
    function lW(e) {
      return !!lL.test(e) && lk(`http://[${e}]`)
    }
    let lP = ak("$ZodIPv6", (e, t) => {
        ;(t.pattern ?? (t.pattern = aH),
          ly.init(e, t),
          (e._zod.check = (r) => {
            lW(r.value) ||
              r.issues.push({ code: "invalid_format", format: "ipv6", input: r.value, inst: e, continue: !t.abort })
          }))
      }),
      lU = ak("$ZodCIDRv4", (e, t) => {
        ;(t.pattern ?? (t.pattern = aM), ly.init(e, t))
      }),
      lG = ak("$ZodCIDRv6", (e, t) => {
        ;(t.pattern ?? (t.pattern = aY),
          ly.init(e, t),
          (e._zod.check = (r) => {
            !(function (e) {
              let t = e.split("/")
              if (2 !== t.length) return !1
              let [r, n] = t
              if (!n) return !1
              let i = Number(n)
              return `${i}` === n && !(i < 0) && !(i > 128) && lW(r)
            })(r.value) &&
              r.issues.push({ code: "invalid_format", format: "cidrv6", input: r.value, inst: e, continue: !t.abort })
          }))
      })
    function lZ(e) {
      if ("" === e) return !0
      if (/\s/.test(e) || e.length % 4 != 0) return !1
      try {
        return (atob(e), !0)
      } catch {
        return !1
      }
    }
    let lK = /^[0-9a-zA-Z+/]*={0,2}$/,
      lj = ak("$ZodBase64", (e, t) => {
        ;(t.pattern ?? (t.pattern = lK),
          ly.init(e, t),
          (e._zod.check = (r) => {
            lZ(r.value) ||
              r.issues.push({ code: "invalid_format", format: "base64", input: r.value, inst: e, continue: !t.abort })
          }))
      }),
      lH = /^[A-Za-z0-9_-]*$/,
      lM = ak("$ZodBase64URL", (e, t) => {
        ;(t.pattern ?? (t.pattern = lH),
          ly.init(e, t),
          (e._zod.check = (r) => {
            !(function (e) {
              if (!lH.test(e)) return !1
              let t = e.replace(/[-_]/g, (e) => ("-" === e ? "+" : "/"))
              return lZ(t.padEnd(4 * Math.ceil(t.length / 4), "="))
            })(r.value) &&
              r.issues.push({
                code: "invalid_format",
                format: "base64url",
                input: r.value,
                inst: e,
                continue: !t.abort,
              })
          }))
      }),
      lY = ak("$ZodE164", (e, t) => {
        ;(t.pattern ?? (t.pattern = aq), ly.init(e, t))
      }),
      lJ = ak("$ZodJWT", (e, t) => {
        ;(ly.init(e, t),
          (e._zod.check = (r) => {
            !(function (e, t = null) {
              try {
                let r = e.split(".")
                if (3 !== r.length) return !1
                let [n] = r
                if (!n) return !1
                let i = JSON.parse(atob(n))
                if (("typ" in i && i?.typ !== "JWT") || !i.alg || (t && (!("alg" in i) || i.alg !== t))) return !1
                return !0
              } catch {
                return !1
              }
            })(r.value, t.alg) &&
              r.issues.push({ code: "invalid_format", format: "jwt", input: r.value, inst: e, continue: !t.abort })
          }))
      }),
      lq = ak("$ZodNumber", (e, t) => {
        ;(lp.init(e, t),
          (e._zod.pattern = a1),
          (e._zod.parse = (r, n) => {
            if (t.coerce)
              try {
                r.value = Number(r.value)
              } catch (e) {}
            let i = r.value
            if ("number" == typeof i && !Number.isNaN(i) && Number.isFinite(i)) return r
            let o = "number" == typeof i ? (Number.isNaN(i) ? "NaN" : Number.isFinite(i) ? void 0 : String(i)) : void 0
            return (
              r.issues.push({
                expected: "number",
                code: "invalid_type",
                input: i,
                inst: e,
                ...(o ? { received: o } : {}),
              }),
              r
            )
          }))
      }),
      lV = ak("$ZodNumberFormat", (e, t) => {
        ;(le.init(e, t), lq.init(e, t))
      }),
      lX = ak("$ZodUnknown", (e, t) => {
        ;(lp.init(e, t), (e._zod.parse = (e) => e))
      }),
      l$ = ak("$ZodNever", (e, t) => {
        ;(lp.init(e, t),
          (e._zod.parse = (t, r) => (
            t.issues.push({ expected: "never", code: "invalid_type", input: t.value, inst: e }),
            t
          )))
      }),
      l0 = (e) => (Array.isArray(e) ? e.length : -1)
    function l1(e, t, r) {
      ;(e.issues.length && t.issues.push(...as(r, e.issues)), (t.value[r] = e.value))
    }
    let l2 = ak("$ZodArray", (e, t) => {
      lp.init(e, t)
      let r = aI.memoizer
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
            if (l instanceof Promise) s.push(l.then((t) => l1(t, n, e)))
            else if ((l1(l, n, e), a && 0 !== l.issues.length && ao(l))) break
          }
          return s.length ? Promise.all(s).then(() => n) : n
        }),
        (function (e, t) {
          let r = al(e._zod.def.checks)
          if (!r.length) return
          let n = Math.min(...r.map((e) => e[0])),
            i = e._zod.parse
          e._zod.parse = (r, o) => {
            let s = t(r.value)
            if (s > n && !o?.skipChecks && o?.direction !== "backward") {
              for (let [t, n] of al(e._zod.def.checks))
                if (s > t && n._zod.def.when(r)) {
                  let t = r.issues.length
                  return (n._zod.check(r), (r.issues[t].continue = !1), au(r.issues, t, e), r)
                }
            }
            return i(r, o)
          }
        })(e, l0))
    })
    function l4(e, t, r, n, i, o) {
      let s = r in n,
        a = "optional" === o
      if (s || !a || "optional" !== i) {
        if (e.issues.length) {
          if (void 0 !== i && a && !s) return
          t.issues.push(...as(r, e.issues))
        }
        if (!s && void 0 === i) {
          e.issues.length || t.issues.push({ code: "invalid_type", expected: "nonoptional", input: void 0, path: [r] })
          return
        }
        void 0 === e.value ? (s || ("defaulted" === i && !a)) && (t.value[r] = void 0) : (t.value[r] = e.value)
      }
    }
    let l3 = []
    function l5(e) {
      var t
      let r = Object.keys(e.shape),
        n = Object.getOwnPropertySymbols(e.shape),
        i = n.length ? n : l3,
        o = i.length ? [...r, ...i] : r
      for (let t of o)
        if (!e.shape?.[t]?._zod?.traits?.has("$ZodType"))
          throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`)
      let s = Object.keys((t = e.shape)).filter((e) => void 0 !== t[e]._zod.optin && "optional" === t[e]._zod.optout)
      return { ...e, allKeys: o, symbolKeys: i, keySet: new Set(r), numKeys: r.length, optionalKeys: new Set(s) }
    }
    function l8(e, t, r, n, i, o, s) {
      let a = [],
        l = i.keySet,
        u = i.catchall._zod,
        c = u.def.type,
        A = u.optin,
        d = u.optout,
        h = 0
      for (let i in t) {
        if (s && r.issues.length !== h) {
          if (ao(r, h)) break
          h = r.issues.length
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
        o instanceof Promise ? e.push(o.then((e) => l4(e, r, i, t, A, d))) : l4(o, r, i, t, A, d)
      }
      return (a.length && r.issues.push({ code: "unrecognized_keys", keys: a, input: t, inst: o, continue: !0 }),
      e.length)
        ? Promise.all(e).then(() => r)
        : r
    }
    let l6 = ak("$ZodObject", (e, t) => {
        let r
        lp.init(e, t)
        let n = Object.getOwnPropertyDescriptor(t, "shape"),
          i = n?.get ? n.get.raw : (t.shape ?? {})
        if (i) {
          let e = () => {
            let r = { ...i }
            return (Object.defineProperty(t, "shape", { value: r }), (e.raw = r), r)
          }
          ;((e.raw = i), Object.defineProperty(t, "shape", { get: e }))
        }
        let o = new sj(() => l5(t))
        ab(e, "propValues", (e) => {
          let t = e.def.shape,
            r = {}
          for (let e in t) {
            let n = t[e]._zod
            if (n.values) {
              for (let t of (Object.prototype.hasOwnProperty.call(r, e) || sM(r, e, new Set()), n.values)) r[e].add(t)
              void 0 !== n.optin && r[e].add(void 0)
            }
          }
          return r
        })
        let s = t.catchall,
          a = aI.memoizer
        ;(a?.attach(e),
          (e._zod.parse = (t, n) => {
            r ?? (r = o.value)
            let i = t.value
            if (!s1(i)) return (t.issues.push({ expected: "object", code: "invalid_type", input: i, inst: e }), t)
            t.value = a ? a.alloc(e, t, {}, n) : {}
            let l = [],
              u = r.shape,
              c = n?.abortEarly,
              A = t.issues.length
            for (let e of r.allKeys) {
              if (c && t.issues.length !== A) {
                if (ao(t, A)) break
                A = t.issues.length
              }
              if ("__proto__" === e) continue
              let r = u[e],
                o = r._zod.optin,
                s = r._zod.optout,
                a = r._zod.run({ value: i[e], issues: [] }, n)
              a instanceof Promise ? l.push(a.then((r) => l4(r, t, e, i, o, s))) : l4(a, t, e, i, o, s)
            }
            return s ? l8(l, i, t, n, o.value, e, !0 === c) : l.length ? Promise.all(l).then(() => t) : t
          }))
      }),
      l9 = ak("$ZodObjectJIT", (e, t) => {
        let r, n
        l6.init(e, t)
        let i = e._zod.parse,
          o = new sj(() => l5(t)),
          s = aI.memoizer,
          a = !aI.jitless,
          l = a && s2.value,
          u = t.catchall
        e._zod.parse = (c, A) => {
          n ?? (n = o.value)
          let d = c.value
          return s1(d)
            ? a && l && A?.async === !1 && !0 !== A.jitless
              ? (r ||
                  (r = ((t) => {
                    let r = o.value,
                      n = r.symbolKeys,
                      i = new ld(["payload", "ctx"], { shape: t, inst: e, memo: s, syms: n }),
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
                        A = c?._zod?.optin,
                        d = void 0 !== A,
                        h = c?._zod?.optout === "optional"
                      if ((i.write(`const ${r} = ${a(o)};`), d && h)) {
                        let e = "optional" === A ? `${r}_present` : `${r}.value !== undefined || ${r}_present`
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
                        d
                          ? (i.write(`
        if (${r}.issues.length) {${l(r, o)}
        }
      `),
                            "defaulted" === A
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
                (c = r(c, A)),
                u)
                ? l8([], d, c, A, n, e, A?.abortEarly === !0)
                : c
              : i(c, A)
            : (c.issues.push({ expected: "object", code: "invalid_type", input: d, inst: e }), c)
        }
      })
    function l7(e, t, r, n) {
      for (let r of e) if (0 === r.issues.length) return ((t.value = r.value), t)
      let i = e.filter((e) => !ao(e))
      return 1 === i.length
        ? ((t.value = i[0].value), i[0])
        : (t.issues.push({
            code: "invalid_union",
            input: t.value,
            inst: r,
            errors: e.map((e) => e.issues.map((e) => ac(e, n, aE()))),
          }),
          t)
    }
    let ue = ak("$ZodUnion", (e, t) => {
        ;(lp.init(e, t),
          ab(e, "optin", (e) =>
            e.def.options.some((e) => "defaulted" === e._zod.optin)
              ? "defaulted"
              : e.def.options.some((e) => void 0 !== e._zod.optin)
                ? "optional"
                : void 0,
          ),
          ab(e, "optout", (e) => (e.def.options.some((e) => "optional" === e._zod.optout) ? "optional" : void 0)),
          ab(e, "values", (e) => {
            if (e.def.options.every((e) => e._zod.values))
              return new Set(e.def.options.flatMap((e) => Array.from(e._zod.values)))
          }),
          ab(e, "pattern", (e) => {
            if (e.def.options.every((e) => e._zod.pattern)) {
              let t = e.def.options.map((e) => e._zod.pattern)
              return RegExp(`^(${t.map((e) => sH(e.source)).join("|")})$`)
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
          return o ? Promise.all(s).then((t) => l7(t, n, e, i)) : l7(s, n, e, i)
        }
      }),
      ut = ak("$ZodIntersection", (e, t) => {
        ;(lp.init(e, t),
          (e._zod.parse = (e, r) => {
            let n = e.value,
              i = t.left._zod.run({ value: n, issues: [] }, r),
              o = t.right._zod.run({ value: n, issues: [] }, r)
            return i instanceof Promise || o instanceof Promise
              ? Promise.all([i, o]).then(([t, r]) => ur(e, t, r))
              : ur(e, i, o)
          }))
      })
    function ur(e, t, r) {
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
        if (s4(t) && s4(r)) {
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
        if (ao(e)) return e
        throw Error(`Unmergable intersection. Error path: ${JSON.stringify(l.mergeErrorPath)}`)
      }
      return ((e.value = l.data), e)
    }
    let un = ak("$ZodTuple", (e, t) => {
      lp.init(e, t)
      let r = t.items,
        n = aI.memoizer
      ;(n?.attach(e),
        (e._zod.parse = (i, o) => {
          let s = i.value
          if (!Array.isArray(s))
            return (i.issues.push({ input: s, inst: e, expected: "tuple", code: "invalid_type" }), i)
          i.value = n ? n.alloc(e, i, [], o) : []
          let a = [],
            l = ui(r, "optin"),
            u = ui(r, "optout")
          if (!t.rest) {
            if (s.length < l)
              return (
                i.issues.push({ code: "too_small", minimum: l, inclusive: !0, input: s, inst: e, origin: "array" }),
                i
              )
            s.length > r.length &&
              i.issues.push({ code: "too_big", maximum: r.length, inclusive: !0, input: s, inst: e, origin: "array" })
          }
          let c = Array(r.length),
            A = t.rest ? o?.abortEarly : void 0,
            d = !1
          for (let e = 0; e < r.length; e++) {
            let t = r[e]._zod.run({ value: s[e], issues: [] }, o)
            t instanceof Promise
              ? a.push(
                  t.then((t) => {
                    c[e] = t
                  }),
                )
              : ((c[e] = t), A && !d && t.issues.length && (d = ao(t)))
          }
          if (t.rest && !d) {
            let e = r.length - 1,
              n = s.slice(r.length),
              l = i.issues.length
            for (let r of n) {
              if (A && i.issues.length !== l) {
                if (ao(i, l)) break
                l = i.issues.length
              }
              e++
              let n = t.rest._zod.run({ value: r, issues: [] }, o)
              n instanceof Promise ? a.push(n.then((t) => uo(t, i, e))) : uo(n, i, e)
            }
          }
          return a.length ? Promise.all(a).then(() => us(c, i, r, s, u)) : us(c, i, r, s, u)
        }))
    })
    function ui(e, t) {
      for (let r = e.length - 1; r >= 0; r--)
        if (!("optin" === t ? void 0 !== e[r]._zod.optin : "optional" === e[r]._zod.optout)) return r + 1
      return 0
    }
    function uo(e, t, r) {
      ;(e.issues.length && t.issues.push(...as(r, e.issues)), (t.value[r] = e.value))
    }
    function us(e, t, r, n, i) {
      for (let o = 0; o < r.length; o++) {
        let s = e[o],
          a = o < n.length
        if (!a && o >= i && "optional" === r[o]._zod.optin) {
          t.value.length = o
          break
        }
        if (s.issues.length) {
          if (!a && o >= i) {
            t.value.length = o
            break
          }
          t.issues.push(...as(o, s.issues))
        }
        t.value[o] = s.value
      }
      for (let e = t.value.length - 1; e >= n.length && "optional" === r[e]._zod.optout && void 0 === t.value[e]; e--)
        t.value.length = e
      return t
    }
    let ua = ak("$ZodEnum", (e, t) => {
        lp.init(e, t)
        let r = sG(t.entries),
          n = new Set(r)
        ;((e._zod.values = n),
          ab(e, "pattern", (e) => {
            let t = sG(e.def.entries).filter((e) => s5.has(typeof e))
            return new RegExp(t.length ? `^(${t.map((e) => s8(e.toString())).join("|")})$` : "^[^\\s\\S]$")
          }),
          (e._zod.parse = (t, i) => {
            let o = t.value
            return (n.has(o) || t.issues.push({ code: "invalid_value", values: r, input: o, inst: e }), t)
          }))
      }),
      ul = ak("$ZodTransform", (e, t) => {
        ;(lp.init(e, t),
          (e._zod.optin = "optional"),
          aI.memoizer?.guard(e),
          (e._zod.parse = (r, n) => {
            if ("backward" === n.direction) throw new aC(e.constructor.name)
            let i = t.transform(r.value, r)
            if (n.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((e) => ((r.value = e), r))
            if (i instanceof Promise) throw new ax()
            return ((r.value = i), r)
          }))
      })
    function uu(e, t) {
      return ((e.value = t.issues.length ? void 0 : t.value), e)
    }
    let uc = ak("$ZodOptional", (e, t) => {
        ;(lp.init(e, t),
          ab(e, "optin", (e) => ("defaulted" === e.def.innerType._zod.optin ? "defaulted" : "optional")),
          (e._zod.optout = "optional"),
          ab(e, "values", (e) => {
            let t = e.def.innerType._zod.values
            return t ? new Set([...t, void 0]) : void 0
          }),
          ab(e, "pattern", (e) => {
            let t = e.def.innerType._zod.pattern
            return t ? RegExp(`^(${sH(t.source)})?$`) : void 0
          }),
          (e._zod.parse = (e, r) => {
            if (void 0 === e.value) {
              if ("defaulted" !== t.innerType._zod.optin) return e
              let n = t.innerType._zod.run({ value: e.value, issues: [] }, r)
              return n instanceof Promise ? n.then((t) => uu(e, t)) : uu(e, n)
            }
            return t.innerType._zod.run(e, r)
          }))
      }),
      uA = ak("$ZodExactOptional", (e, t) => {
        ;(uc.init(e, t),
          ab(e, "values", (e) => e.def.innerType._zod.values),
          ab(e, "pattern", (e) => e.def.innerType._zod.pattern),
          (e._zod.parse = (e, r) => t.innerType._zod.run(e, r)))
      }),
      ud = ak("$ZodNullable", (e, t) => {
        ;(lp.init(e, t),
          ab(e, "optin", (e) => e.def.innerType._zod.optin),
          ab(e, "optout", (e) => e.def.innerType._zod.optout),
          ab(e, "pattern", (e) => {
            let t = e.def.innerType._zod.pattern
            return t ? RegExp(`^(${sH(t.source)}|null)$`) : void 0
          }),
          ab(e, "values", (e) =>
            e.def.innerType._zod.values ? new Set([...e.def.innerType._zod.values, null]) : void 0,
          ),
          (e._zod.parse = (e, r) => (null === e.value ? e : t.innerType._zod.run(e, r))))
      }),
      uh = ak("$ZodDefault", (e, t) => {
        ;(lp.init(e, t),
          (e._zod.optin = "defaulted"),
          ab(e, "values", (e) => e.def.innerType._zod.values),
          (e._zod.parse = (e, r) => {
            if ("backward" === r.direction) return t.innerType._zod.run(e, r)
            if (void 0 === e.value) return ((e.value = t.defaultValue), e)
            let n = t.innerType._zod.run(e, r)
            return n instanceof Promise ? n.then((e) => up(e, t)) : up(n, t)
          }))
      })
    function up(e, t) {
      return (void 0 === e.value && (e.value = t.defaultValue), e)
    }
    let uf = ak("$ZodPrefault", (e, t) => {
        ;(lp.init(e, t),
          (e._zod.optin = "defaulted"),
          ab(e, "values", (e) => e.def.innerType._zod.values),
          (e._zod.parse = (e, r) => (
            "backward" === r.direction || (void 0 === e.value && (e.value = t.defaultValue)),
            t.innerType._zod.run(e, r)
          )))
      }),
      ug = ak("$ZodNonOptional", (e, t) => {
        ;(lp.init(e, t),
          ab(e, "values", (e) => {
            let t = e.def.innerType._zod.values
            return t ? new Set([...t].filter((e) => void 0 !== e)) : void 0
          }),
          (e._zod.parse = (r, n) => {
            let i = t.innerType._zod.run(r, n)
            return i instanceof Promise ? i.then((t) => um(t, e)) : um(i, e)
          }))
      })
    function um(e, t) {
      return (
        e.issues.length ||
          void 0 !== e.value ||
          e.issues.push({ code: "invalid_type", expected: "nonoptional", input: e.value, inst: t }),
        e
      )
    }
    function uy(e, t, r, n) {
      return (
        t.issues.length
          ? (e.value = r.catchValue({
              ...t,
              value: e.value,
              error: { issues: t.issues.map((e) => ac(e, n, aE())) },
              input: e.value,
            }))
          : ((e.value = t.value), t.memo && (e.memo = !0)),
        e
      )
    }
    let ub = ak("$ZodCatch", (e, t) => {
        ;(lp.init(e, t),
          ab(e, "optin", (e) => ("defaulted" === e.def.innerType._zod.optin ? "defaulted" : "optional")),
          ab(e, "optout", (e) => e.def.innerType._zod.optout),
          ab(e, "values", (e) => e.def.innerType._zod.values),
          (e._zod.parse = (e, r) => {
            if ("backward" === r.direction) return t.innerType._zod.run(e, r)
            let n = t.innerType._zod.run({ value: e.value, issues: [] }, r)
            return n instanceof Promise ? n.then((n) => uy(e, n, t, r)) : uy(e, n, t, r)
          }))
      }),
      uv = ak("$ZodPipe", (e, t) => {
        ;(lp.init(e, t),
          ab(e, "values", (e) => e.def.in._zod.values),
          ab(e, "optin", (e) => e.def.in._zod.optin),
          ab(e, "optout", (e) => e.def.out._zod.optout),
          ab(e, "propValues", (e) => e.def.in._zod.propValues),
          (e._zod.parse = (e, r) => {
            if ("backward" === r.direction) {
              let n = t.out._zod.run(e, r)
              return n instanceof Promise ? n.then((e) => uw(e, t.in, r)) : uw(n, t.in, r)
            }
            let n = t.in._zod.run(e, r)
            return n instanceof Promise ? n.then((e) => uw(e, t.out, r)) : uw(n, t.out, r)
          }))
      })
    function uw(e, t, r) {
      return e.issues.some((e) => "unrecognized_keys" !== e.code)
        ? ((e.aborted = !0), e)
        : t._zod.run({ value: e.value, issues: e.issues }, r)
    }
    let uk = ak("$ZodReadonly", (e, t) => {
      ;(lp.init(e, t),
        ab(e, "propValues", (e) => e.def.innerType._zod.propValues),
        ab(e, "values", (e) => e.def.innerType._zod.values),
        ab(e, "optin", (e) => e.def.innerType?._zod?.optin),
        ab(e, "optout", (e) => e.def.innerType?._zod?.optout),
        (e._zod.parse = (e, r) => {
          if ("backward" === r.direction) return t.innerType._zod.run(e, r)
          let n = t.innerType._zod.run(e, r)
          return n instanceof Promise ? n.then(ux) : ux(n)
        }))
    })
    function ux(e) {
      return (e.memo || (e.value = Object.freeze(e.value)), e)
    }
    let uC = ak("$ZodCustom", (e, t) => {
      ;(a3.init(e, t),
        lp.init(e, t),
        (e._zod.parse = (e, t) => e),
        (e._zod.check = (r) => {
          let n = r.value,
            i = t.fn(n)
          if (i instanceof Promise) return i.then((t) => uI(t, r, n, e))
          uI(i, r, n, e)
        }))
    })
    function uI(e, t, r, n) {
      if (!e) {
        let e = { code: "custom", input: r, inst: n, path: [...(n._zod.def.path ?? [])], continue: !n._zod.def.abort }
        ;(n._zod.def.params && (e.params = n._zod.def.params), t.issues.push(ap(e)))
      }
    }
    ;(W = globalThis).__zod_globalRegistry ??
      (W.__zod_globalRegistry = new (class e {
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
    let uE = globalThis.__zod_globalRegistry
    function uB(e) {
      return (e.checks && (e.checks = [...e.checks]), e)
    }
    function uS(e, t) {
      return new a6({ check: "less_than", ...s9(t), value: e, inclusive: !1 })
    }
    function uD(e, t) {
      return new a6({ check: "less_than", ...s9(t), value: e, inclusive: !0 })
    }
    function uF(e, t) {
      return new a9({ check: "greater_than", ...s9(t), value: e, inclusive: !1 })
    }
    function uT(e, t) {
      return new a9({ check: "greater_than", ...s9(t), value: e, inclusive: !0 })
    }
    function uR(e, t) {
      return new a7({ check: "multiple_of", ...s9(t), value: e })
    }
    function u_(e, t) {
      return new lt({ check: "max_length", ...s9(t), maximum: e })
    }
    function uO(e, t) {
      return new lr({ check: "min_length", ...s9(t), minimum: e })
    }
    function uN(e, t) {
      return new ln({ check: "length_equals", ...s9(t), length: e })
    }
    function uQ(e) {
      return new lA({ check: "overwrite", tx: e })
    }
    function uz(e, ...t) {
      for (let r of t)
        for (let t of Reflect.ownKeys(r)) Object.prototype.propertyIsEnumerable.call(r, t) && sM(e, t, r[t])
      return e
    }
    function uL(e) {
      let t = e?.target ?? "draft-2020-12"
      return (
        "draft-4" === t && (t = "draft-04"),
        "draft-7" === t && (t = "draft-07"),
        {
          processors: e.processors ?? {},
          metadataRegistry: e?.metadata ?? uE,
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
    function uW(e, t, r, n, i) {
      let o =
        "function" == typeof t.unrepresentable
          ? t.unrepresentable({ zodSchema: e, path: n.path, message: i })
          : t.unrepresentable
      if ("any" === o) return !1
      if (void 0 === o || "throw" === o) throw Error(i)
      return (Object.assign(r, o), !0)
    }
    function uP(e, t, r = { path: [], schemaPath: [] }) {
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
        o && (s.ref || (s.ref = o), uP(o, t, n), (t.seen.get(o).isParent = !0))
      }
      let l = t.metadataRegistry.get(e)
      return (
        l && uz(s.schema, l),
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
    function uU(e) {
      return e.replace(/~/g, "~0").replace(/\//g, "~1")
    }
    function uG(e, t) {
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
              return ((t[1].defId = o), { defId: o, ref: `${i("__shared")}#/${n}/${uU(o)}` })
            }
            let i = `#/${n}/`
            if (t[1] === r && !t[1].schema.id) return { ref: "#" }
            let o = t[1].schema.id ?? `__schema${e.counter++}`
            return { defId: o, ref: i + uU(o) }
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
    let uZ = new Set(["type", "properties", "required", "additionalProperties"]),
      uK = ["oneOf", "anyOf"]
    function uj(e) {
      let t = e.additionalProperties
      return void 0 === t || !1 === t || "object" != typeof t || null === t ? null : Object.keys(t).length ? t : null
    }
    function uH(e) {
      let t = []
      for (let r of e) {
        if ("object" != typeof r || "object" !== r.type) return null
        for (let e in r) if (!uZ.has(e)) return null
        t.push(r)
      }
      let r = {},
        n = new Set()
      for (let e of t) {
        for (let n in e.properties) {
          if (Object.prototype.hasOwnProperty.call(r, n)) continue
          let e = []
          for (let r of t) {
            let t = r.properties?.[n] ?? uj(r)
            null != t && (e.some((e) => JSON.stringify(e) === JSON.stringify(t)) || e.push(t))
          }
          sM(r, n, 1 === e.length ? e[0] : (uH(e) ?? { allOf: e }))
        }
        for (let t of e.required ?? []) n.add(t)
      }
      let i = { type: "object", properties: r }
      if ((n.size && (i.required = [...n]), t.every((e) => !1 === e.additionalProperties))) i.additionalProperties = !1
      else {
        let e = []
        for (let r of t) {
          let t = uj(r)
          t && !e.some((e) => JSON.stringify(e) === JSON.stringify(t)) && e.push(t)
        }
        1 === e.length ? (i.additionalProperties = e[0]) : e.length > 1 && (i.additionalProperties = { allOf: e })
      }
      return i
    }
    function uM(e, t) {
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
              : uz(i, a),
            uz(i, o),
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
                for (let t of uZ) if (t in e) return
                let r = t.filter((e) => uK.some((t) => Array.isArray(e[t]))),
                  n = null
                if (r.length) {
                  let e = r[0],
                    i = uK.find((t) => Array.isArray(e[t]))
                  if (1 !== Object.keys(e).length) return
                  let o = t.filter((t) => t !== e),
                    s = e[i].map((e) => uH([...o, e]))
                  if (s.some((e) => !e)) return
                  n = { [i]: s }
                } else n = uH(t)
                n && (delete e.allOf, uz(e, n))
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
      uz(i, r.defId ? r.schema : (r.def ?? r.schema))
      let o = e.metadataRegistry.get(t)?.id
      void 0 !== o && i.id === o && delete i.id
      let s = e.external?.defs ?? {}
      if (!e.external || e.sharedEmitDoneFor !== e.external)
        for (let t of e.seen.entries()) {
          let e = t[1]
          e.def && e.defId && (e.def.id === e.defId && delete e.def.id, sM(s, e.defId, e.def))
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
              jsonSchema: { input: uY(t, "input", e.processors), output: uY(t, "output", e.processors) },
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
    let uY =
        (e, t, r = {}) =>
        (n) => {
          let { libraryOptions: i, target: o } = n ?? {},
            s = uL({ ...(i ?? {}), target: o, io: t, processors: r })
          return (uP(e, s), uG(s, e), uM(s, e))
        },
      uJ = (e, t, r) => {
        ;(void 0 === e[t] || r > e[t]) && (e[t] = r)
      },
      uq = (e, t, r) => {
        ;(void 0 === e[t] || r < e[t]) && (e[t] = r)
      },
      uV = (e, t) => {
        ;(uJ(e, "minimum", t), uq(e, "maximum", t))
      },
      uX = (e, t) => {
        ;(e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t))
      },
      u$ = (e, t) => {
        ;(e.patterns ?? (e.patterns = new Set()), e.patterns.add(t))
      },
      u0 = (e, t) => {
        e.mime = e.mime ? e.mime.filter((e) => t.includes(e)) : [...t]
      },
      u1 = (e, t) => {
        ;((e.format = t), t.includes("int") && (e.isInt = !0))
      },
      u2 = (e, t) => uJ(e, "minimum", t.minimum),
      u4 = (e, t) => uq(e, "maximum", t.maximum),
      u3 = (e) => (t, r) => {
        u1(t, r.format)
        let [n, i] = e[r.format]
        ;(uJ(t, "minimum", n), uq(t, "maximum", i))
      },
      u5 = {
        greater_than: (e, t) => uJ(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
        less_than: (e, t) => uq(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
        multiple_of: (e, t) => uX(e, t.value),
        number_format: u3(ae),
        bigint_format: u3(at),
        min_length: u2,
        max_length: u4,
        length_equals: (e, t) => uV(e, t.length),
        min_size: u2,
        max_size: u4,
        size_equals: (e, t) => uV(e, t.size),
        string_format: (e, t) => {
          ;(u1(e, t.format),
            t.pattern && u$(e, t.pattern),
            ("base64" === t.format || "base64url" === t.format) && (e.contentEncoding = t.format),
            (t.local || -1 === t.precision) && (e.laxFormat = !0))
        },
        mime_type: (e, t) => u0(e, t.mime),
      }
    function u8(e) {
      let t = {},
        r = e._zod.def
      for (let n of e._zod.traits.has("$ZodCheck") ? [e, ...(r.checks ?? [])] : (r.checks ?? []))
        u5[n._zod.def.check]?.(t, n._zod.def)
      let n = e._zod.bag
      for (let e of (void 0 !== n.minimum && uJ(t, "minimum", n.minimum),
      void 0 !== n.exclusiveMinimum && uJ(t, "exclusiveMinimum", n.exclusiveMinimum),
      void 0 !== n.maximum && uq(t, "maximum", n.maximum),
      void 0 !== n.exclusiveMaximum && uq(t, "exclusiveMaximum", n.exclusiveMaximum),
      void 0 !== n.multipleOf && uX(t, n.multipleOf),
      void 0 !== n.format && (t.format ?? (t.format = n.format), n.format.includes("int") && (t.isInt = !0)),
      n.mime && u0(t, n.mime),
      n.patterns ?? []))
        u$(t, e)
      return t
    }
    let u6 = { guid: "uuid", url: "uri", datetime: "date-time", json_string: "json-string", regex: "" },
      u9 = new Map([
        [lK, /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/],
        [lH, /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/],
      ]),
      u7 = (e) => u9.get(e) ?? e
    function ce(e) {
      let t = e._zod.def
      return "pipe" === t.type && t.in._zod.traits.has("$ZodTransform")
        ? ce(t.out)
        : "catch" === t.type
          ? ce(t.innerType)
          : e._zod.optin
    }
    new WeakMap()
    let ct = Symbol()
    function cr(e, t, r, n, i) {
      let o = !1,
        s = JSON.stringify(e, (e, t) => ("bigint" != typeof t ? t : ((o = !0), null)))
      return o ? (uW(t, r, n, i, "BigInt defaults cannot be represented in JSON Schema"), ct) : JSON.parse(s)
    }
    let cn = (e, t, r, n) => {
        let i = e._zod.def
        ;(uP(i.innerType, t, n), (t.seen.get(e).ref = i.innerType))
      },
      ci = {
        get: function () {
          let e = this._zod
          return (e.message ?? (e.message = JSON.stringify(e.def, sK, 2)), e.message)
        },
        set: function (e) {
          this._zod.message = e
        },
        enumerable: !0,
        configurable: !0,
      },
      co = { value: void 0, enumerable: !1 },
      cs = new WeakSet([Object.prototype, Error.prototype]),
      ca = (e, t) => {
        ;((e.name = "$ZodError"),
          (co.value = t),
          Object.defineProperty(e, "issues", co),
          (co.value = void 0),
          Object.defineProperty(e, "message", ci))
        let r = Object.getPrototypeOf(e)
        cs.has(r) ||
          (cs.add(r),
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
      cl = ak("$ZodError", ca)
    function cu(e, t) {
      return { callee: t?.callee ?? e, Err: t?.Err }
    }
    ak("$ZodError", ca, void 0, { Parent: Error })
    let cc = (e) => {
        let t = (r, n, i, o) => {
          let s = i ? { ...i, async: !1 } : { async: !1 },
            a = r._zod.run({ value: n, issues: [] }, s)
          if (a instanceof Promise) throw new ax()
          if (a.issues.length) {
            let r = new (o?.Err ?? e)(a.issues.map((e) => ac(e, s, aE())))
            throw (s0(r, o?.callee ?? t), r)
          }
          return a.value
        }
        return t
      },
      cA = (e) => {
        let t = async (r, n, i, o) => {
          let s = i ? { ...i, async: !0 } : { async: !0 },
            a = r._zod.run({ value: n, issues: [] }, s)
          if ((a instanceof Promise && (a = await a), a.issues.length)) {
            let r = new (o?.Err ?? e)(a.issues.map((e) => ac(e, s, aE())))
            throw (s0(r, o?.callee ?? t), r)
          }
          return a.value
        }
        return t
      },
      cd = (e) => (t, r, n) => {
        let i = n ? { ...n, async: !1 } : { async: !1 },
          o = t._zod.run({ value: r, issues: [] }, i)
        if (o instanceof Promise) throw new ax()
        return o.issues.length ? ch(e, o.issues, i) : { success: !0, data: o.value }
      }
    function ch(e, t, r) {
      let n
      return {
        success: !1,
        get error() {
          return (n || ((n = new e(t.map((e) => ac(e, r, aE())))), (t = void 0), (r = void 0)), n)
        },
        set error(e) {
          ;((n = e), (t = void 0), (r = void 0))
        },
      }
    }
    let cp = (e) => async (t, r, n) => {
        let i = n ? { ...n, async: !0 } : { async: !0 },
          o = t._zod.run({ value: r, issues: [] }, i)
        return (
          o instanceof Promise && (o = await o),
          o.issues.length ? ch(e, o.issues, i) : { success: !0, data: o.value }
        )
      },
      cf = Symbol.for("zod.compile.invalid"),
      cg = Symbol.for("zod.compile.fallback"),
      cm = new WeakSet([Object.prototype, Error.prototype])
    function cy(e, t, r) {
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
    let cb = ak(
        "ZodError",
        (e, t) => {
          ;(cl.init(e, t), (e.name = "ZodError"))
          let r = Object.getPrototypeOf(e)
          cm.has(r) ||
            (cm.add(r),
            cy(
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
            cy(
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
                          ? Object.defineProperty(r, i, { value: o(), writable: !0, enumerable: !0, configurable: !0 })
                          : (r[i] = o())),
                      r[i]).push(t(s))
                    } else n.push(t(s))
                  return { formErrors: n, fieldErrors: r }
                })(e, t),
            ),
            cy(r, "addIssue", (e) => (t) => {
              ;(e.issues.push(t), (e.message = JSON.stringify(e.issues, sK, 2)))
            }),
            cy(r, "addIssues", (e) => (t) => {
              ;(e.issues.push(...t), (e.message = JSON.stringify(e.issues, sK, 2)))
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
      cv = cc(cb),
      cw = cA(cb),
      ck = cd(cb),
      cx = cp(cb),
      cC =
        ((l = cc(cb)),
        (u = (e, t, r, n) => l(e, t, r ? { ...r, direction: "backward" } : { direction: "backward" }, cu(u, n)))),
      cI = ((c = cc(cb)), (A = (e, t, r, n) => c(e, t, r, cu(A, n)))),
      cE =
        ((d = cA(cb)),
        (h = async (e, t, r, n) => {
          let i = r ? { ...r, direction: "backward" } : { direction: "backward" }
          return await d(e, t, i, cu(h, n))
        })),
      cB = ((p = cA(cb)), (f = async (e, t, r, n) => await p(e, t, r, cu(f, n)))),
      cS = (e, t, r) => {
        let n = r ? { ...r, direction: "backward" } : { direction: "backward" }
        return cd(cb)(e, t, n)
      },
      cD = (e, t, r) => cd(cb)(e, t, r),
      cF = async (e, t, r) => {
        let n = r ? { ...r, direction: "backward" } : { direction: "backward" }
        return cp(cb)(e, t, n)
      },
      cT = async (e, t, r) => cp(cb)(e, t, r)
    function cR() {
      aI.memoizer || aE({ memoizer: aO })
    }
    let c_ = ak(
        "ZodType",
        (e, t) => (
          aI.localeError ||
            aE({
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
                      if (1 === r.values.length) return `Invalid input: expected ${s7(r.values[0])}`
                      return `Invalid option: expected one of ${sZ(r.values, "|")}`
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
                      return `Unrecognized key${r.keys.length > 1 ? "s" : ""}: ${sZ(r.keys, ", ")}`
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
          lp.init(e, t),
          (e.def = t),
          (e.type = t.type),
          e
        ),
        {
          check(...e) {
            let t = this.def
            return this.clone(
              s$(t, {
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
            return s6(this, e, t)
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
                return new AB({ type: "custom", check: "custom", fn: e, ...s9(t) })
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
                        ? t.issues.push(ap(e, t.value, n._zod.def))
                        : (e.fatal && (e.continue = !1),
                          e.code ?? (e.code = "custom"),
                          "input" in e || (e.input = t.value),
                          e.inst ?? (e.inst = n),
                          e.continue ?? (e.continue = !n._zod.def.abort),
                          t.issues.push(ap(e)))
                    }),
                    e(t.value, t)
                  )),
                  ((i = new a3({ check: "custom", ...s9(t) }))._zod.check = r),
                  (n = i)
                )
              })(e, t),
            )
          },
          overwrite(e) {
            return this.check(uQ(e))
          },
          optional() {
            return Ag(this)
          },
          exactOptional() {
            var e
            return ((e = this), new Am({ type: "optional", innerType: e }))
          },
          nullable() {
            return Ab(this)
          },
          nullish() {
            return Ag(Ab(this))
          },
          nonoptional(e) {
            var t
            return ((t = this), new Ak({ type: "nonoptional", innerType: t, ...s9(e) }))
          },
          array() {
            return As(this)
          },
          or(e) {
            return new Au({ type: "union", options: [this, e], ...s9(void 0) })
          },
          and(e) {
            var t
            return ((t = this), new Ac({ type: "intersection", left: t, right: e }))
          },
          transform(e) {
            return AI(this, new Ap({ type: "transform", transform: e }))
          },
          default(e) {
            var t, r
            return (
              (t = this),
              (r = e),
              new Av({
                type: "default",
                innerType: t,
                get defaultValue() {
                  return "function" == typeof r ? r() : s3(r)
                },
              })
            )
          },
          prefault(e) {
            var t, r
            return (
              (t = this),
              (r = e),
              new Aw({
                type: "prefault",
                innerType: t,
                get defaultValue() {
                  return "function" == typeof r ? r() : s3(r)
                },
              })
            )
          },
          catch(e) {
            return (function (e, t) {
              let r
              return new Ax({
                type: "catch",
                innerType: e,
                catchValue: "function" == typeof t ? t : (((r = () => t)["~constantCatch"] = !0), r),
              })
            })(this, e)
          },
          pipe(e) {
            return AI(this, e)
          },
          readonly() {
            var e
            return ((e = this), new AE({ type: "readonly", innerType: e }))
          },
          describe(e) {
            let t = this.clone()
            return (uE.add(t, { description: e }), t)
          },
          meta(...e) {
            if (0 === e.length) return uE.get(this)
            let t = this.clone()
            return (uE.add(t, e[0]), t)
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
            return af(
              this,
              "~standard",
              { ...lg(this), jsonSchema: { input: uY(this, "input"), output: uY(this, "output") } },
              !1,
            )
          },
          set "~standard"(e) {
            af(this, "~standard", e)
          },
          parse: function e(t, r) {
            return cv(this, t, r, { callee: e })
          },
          parseAsync: async function e(t, r) {
            return await cw(this, t, r, { callee: e })
          },
          safeParse(e, t) {
            return ck(this, e, t)
          },
          async safeParseAsync(e, t) {
            return cx(this, e, t)
          },
          get spa() {
            return this?.safeParseAsync
          },
          set spa(e) {
            af(this, "spa", e)
          },
          validate(e, t) {
            let r = this._zod.bag.validator
            if (void 0 !== r) {
              if (r(e) !== cf) return !0
              if (!0 === r.definite && void 0 === t) return !1
            }
            return (function (e, t, r) {
              let n,
                i = r ? { ...r, async: !1, abortEarly: !0 } : { async: !1, abortEarly: !0 },
                o = e._zod.bag.fallbackRun
              if (
                (o
                  ? ((i[cg] = !0), (n = o({ value: t, issues: [] }, i)))
                  : (n = e._zod.run({ value: t, issues: [] }, i)),
                n instanceof Promise)
              )
                throw new ax()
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
            return cC(this, t, r, { callee: e })
          },
          decode: function e(t, r) {
            return cI(this, t, r, { callee: e })
          },
          encodeAsync: async function e(t, r) {
            return await cE(this, t, r, { callee: e })
          },
          decodeAsync: async function e(t, r) {
            return await cB(this, t, r, { callee: e })
          },
          safeEncode(e, t) {
            return cS(this, e, t)
          },
          safeDecode(e, t) {
            return cD(this, e, t)
          },
          async safeEncodeAsync(e, t) {
            return cF(this, e, t)
          },
          async safeDecodeAsync(e, t) {
            return cT(this, e, t)
          },
          toJSONSchema(e) {
            return (
              (e, t = {}) =>
              (r) => {
                let n = uL({ ...r, processors: t })
                return (uP(e, n), uG(n, e), uM(n, e))
              }
            )(
              this,
              {},
            )(e)
          },
          get description() {
            return uE.get(this)?.description
          },
          get _def() {
            return this._zod.def
          },
        },
      ),
      cO = ak(
        "_ZodString",
        (e, t) => {
          ;(lm.init(e, t),
            c_.init(e, t),
            (e._zod.processJSONSchema = (t, r, n) =>
              ((e, t, r) => {
                r.type = "string"
                let { minimum: n, maximum: i, format: o, patterns: s, contentEncoding: a, laxFormat: l } = u8(e)
                if (
                  ("number" == typeof n && (r.minLength = n),
                  "number" == typeof i && (r.maxLength = i),
                  o &&
                    ((r.format = u6[o] ?? o),
                    "" === r.format && delete r.format,
                    ("time" === o || l) && delete r.format),
                  a && (r.contentEncoding = a),
                  s && s.size > 0)
                ) {
                  let e = [...s].map(u7)
                  1 === e.length
                    ? (r.pattern = e[0].source)
                    : e.length > 1 &&
                      (r.allOf = [
                        ...e.map((e) => ({
                          ...("draft-07" === t.target || "draft-04" === t.target || "openapi-3.0" === t.target
                            ? { type: "string" }
                            : {}),
                          pattern: e.source,
                        })),
                      ])
                }
              })(e, t, r)))
        },
        ag(
          {
            format: (e) => u8(e).format ?? null,
            minLength: (e) => u8(e).minimum ?? null,
            maxLength: (e) => u8(e).maximum ?? null,
          },
          {
            regex(...e) {
              return this.check(
                (function (e, t) {
                  return new lo({ check: "string_format", format: "regex", ...s9(t), pattern: e })
                })(...e),
              )
            },
            includes(...e) {
              return this.check(
                (function (e, t) {
                  return new ll({ check: "string_format", format: "includes", ...s9(t), includes: e })
                })(...e),
              )
            },
            startsWith(...e) {
              return this.check(
                (function (e, t) {
                  return new lu({ check: "string_format", format: "starts_with", ...s9(t), prefix: e })
                })(...e),
              )
            },
            endsWith(...e) {
              return this.check(
                (function (e, t) {
                  return new lc({ check: "string_format", format: "ends_with", ...s9(t), suffix: e })
                })(...e),
              )
            },
            min(...e) {
              return this.check(uO(...e))
            },
            max(...e) {
              return this.check(u_(...e))
            },
            length(...e) {
              return this.check(uN(...e))
            },
            nonempty(...e) {
              return this.check(uO(1, ...e))
            },
            lowercase(e) {
              return this.check(new ls({ check: "string_format", format: "lowercase", ...s9(e) }))
            },
            uppercase(e) {
              return this.check(new la({ check: "string_format", format: "uppercase", ...s9(e) }))
            },
            trim() {
              return this.check(uQ((e) => e.trim()))
            },
            normalize(...e) {
              return this.check(
                (function (e) {
                  return uQ((t) => t.normalize(e))
                })(...e),
              )
            },
            toLowerCase() {
              return this.check(uQ((e) => e.toLowerCase()))
            },
            toUpperCase() {
              return this.check(uQ((e) => e.toUpperCase()))
            },
            slugify() {
              return this.check(
                uQ((e) =>
                  e
                    .toLowerCase()
                    .trim()
                    .replace(/[^\w\s-]/g, "")
                    .replace(/[\s_-]+/g, "-")
                    .replace(/^-+|-+$/g, ""),
                ),
              )
            },
          },
        ),
      ),
      cN = ak(
        "ZodString",
        (e, t) => {
          ;(lm.init(e, t), cO.init(e, t))
        },
        {
          email(e) {
            return this.check(new cG({ type: "string", format: "email", check: "string_format", abort: !1, ...s9(e) }))
          },
          url(e) {
            return this.check(new cj({ type: "string", format: "url", check: "string_format", abort: !1, ...s9(e) }))
          },
          jwt(e) {
            return this.check(new c8({ type: "string", format: "jwt", check: "string_format", abort: !1, ...s9(e) }))
          },
          emoji(e) {
            return this.check(new cH({ type: "string", format: "emoji", check: "string_format", abort: !1, ...s9(e) }))
          },
          guid(e) {
            return this.check(new cZ({ type: "string", format: "guid", check: "string_format", abort: !1, ...s9(e) }))
          },
          uuid(e) {
            return this.check(new cK({ type: "string", format: "uuid", check: "string_format", abort: !1, ...s9(e) }))
          },
          uuidv4(e) {
            return this.check(
              new cK({ type: "string", format: "uuid", check: "string_format", abort: !1, version: "v4", ...s9(e) }),
            )
          },
          uuidv6(e) {
            return this.check(
              new cK({ type: "string", format: "uuid", check: "string_format", abort: !1, version: "v6", ...s9(e) }),
            )
          },
          uuidv7(e) {
            return this.check(
              new cK({ type: "string", format: "uuid", check: "string_format", abort: !1, version: "v7", ...s9(e) }),
            )
          },
          nanoid(e) {
            return this.check(new cM({ type: "string", format: "nanoid", check: "string_format", abort: !1, ...s9(e) }))
          },
          cuid(e) {
            return this.check(new cY({ type: "string", format: "cuid", check: "string_format", abort: !1, ...s9(e) }))
          },
          cuid2(e) {
            return this.check(new cJ({ type: "string", format: "cuid2", check: "string_format", abort: !1, ...s9(e) }))
          },
          ulid(e) {
            return this.check(new cq({ type: "string", format: "ulid", check: "string_format", abort: !1, ...s9(e) }))
          },
          base64(e) {
            return this.check(new c4({ type: "string", format: "base64", check: "string_format", abort: !1, ...s9(e) }))
          },
          base64url(e) {
            return this.check(
              new c3({ type: "string", format: "base64url", check: "string_format", abort: !1, ...s9(e) }),
            )
          },
          xid(e) {
            return this.check(new cV({ type: "string", format: "xid", check: "string_format", abort: !1, ...s9(e) }))
          },
          ksuid(e) {
            return this.check(new cX({ type: "string", format: "ksuid", check: "string_format", abort: !1, ...s9(e) }))
          },
          ipv4(e) {
            return this.check(new c$({ type: "string", format: "ipv4", check: "string_format", abort: !1, ...s9(e) }))
          },
          ipv6(e) {
            return this.check(new c0({ type: "string", format: "ipv6", check: "string_format", abort: !1, ...s9(e) }))
          },
          cidrv4(e) {
            return this.check(new c1({ type: "string", format: "cidrv4", check: "string_format", abort: !1, ...s9(e) }))
          },
          cidrv6(e) {
            return this.check(new c2({ type: "string", format: "cidrv6", check: "string_format", abort: !1, ...s9(e) }))
          },
          e164(e) {
            return this.check(new c5({ type: "string", format: "e164", check: "string_format", abort: !1, ...s9(e) }))
          },
          datetime(e) {
            return this.check(
              new cL({
                type: "string",
                format: "datetime",
                check: "string_format",
                offset: !1,
                local: !1,
                precision: null,
                ...s9(e),
              }),
            )
          },
          date(e) {
            return this.check(new cW({ type: "string", format: "date", check: "string_format", ...s9(e) }))
          },
          time(e) {
            return this.check(
              new cP({ type: "string", format: "time", check: "string_format", precision: null, ...s9(e) }),
            )
          },
          duration(e) {
            return this.check(new cU({ type: "string", format: "duration", check: "string_format", ...s9(e) }))
          },
        },
      )
    function cQ(e) {
      return new cN(uB({ type: "string", ...s9(e) }))
    }
    let cz = ak("ZodStringFormat", (e, t) => {
        ;(ly.init(e, t), cO.init(e, t))
      }),
      cL = ak("ZodISODateTime", (e, t) => {
        ;(l_.init(e, t), cz.init(e, t))
      }),
      cW = ak("ZodISODate", (e, t) => {
        ;(lO.init(e, t), cz.init(e, t))
      }),
      cP = ak("ZodISOTime", (e, t) => {
        ;(lN.init(e, t), cz.init(e, t))
      }),
      cU = ak("ZodISODuration", (e, t) => {
        ;(lQ.init(e, t), cz.init(e, t))
      }),
      cG = ak("ZodEmail", (e, t) => {
        ;(lw.init(e, t), cz.init(e, t))
      }),
      cZ = ak("ZodGUID", (e, t) => {
        ;(lb.init(e, t), cz.init(e, t))
      }),
      cK = ak("ZodUUID", (e, t) => {
        ;(lv.init(e, t), cz.init(e, t))
      }),
      cj = ak("ZodURL", (e, t) => {
        ;(lI.init(e, t), cz.init(e, t))
      }),
      cH = ak("ZodEmoji", (e, t) => {
        ;(lE.init(e, t), cz.init(e, t))
      }),
      cM = ak("ZodNanoID", (e, t) => {
        ;(lB.init(e, t), cz.init(e, t))
      }),
      cY = ak("ZodCUID", (e, t) => {
        ;(lS.init(e, t), cz.init(e, t))
      }),
      cJ = ak("ZodCUID2", (e, t) => {
        ;(lD.init(e, t), cz.init(e, t))
      }),
      cq = ak("ZodULID", (e, t) => {
        ;(lF.init(e, t), cz.init(e, t))
      }),
      cV = ak("ZodXID", (e, t) => {
        ;(lT.init(e, t), cz.init(e, t))
      }),
      cX = ak("ZodKSUID", (e, t) => {
        ;(lR.init(e, t), cz.init(e, t))
      }),
      c$ = ak("ZodIPv4", (e, t) => {
        ;(lz.init(e, t), cz.init(e, t))
      }),
      c0 = ak("ZodIPv6", (e, t) => {
        ;(lP.init(e, t), cz.init(e, t))
      }),
      c1 = ak("ZodCIDRv4", (e, t) => {
        ;(lU.init(e, t), cz.init(e, t))
      }),
      c2 = ak("ZodCIDRv6", (e, t) => {
        ;(lG.init(e, t), cz.init(e, t))
      }),
      c4 = ak("ZodBase64", (e, t) => {
        ;(lj.init(e, t), cz.init(e, t))
      }),
      c3 = ak("ZodBase64URL", (e, t) => {
        ;(lM.init(e, t), cz.init(e, t))
      }),
      c5 = ak("ZodE164", (e, t) => {
        ;(lY.init(e, t), cz.init(e, t))
      }),
      c8 = ak("ZodJWT", (e, t) => {
        ;(lJ.init(e, t), cz.init(e, t))
      }),
      c6 = ak(
        "ZodNumber",
        (e, t) => {
          ;(lq.init(e, t),
            c_.init(e, t),
            (e._zod.processJSONSchema = (t, r, n) =>
              ((e, t, r, n) => {
                let {
                  minimum: i,
                  maximum: o,
                  multipleOf: s,
                  exclusiveMaximum: a,
                  exclusiveMinimum: l,
                  isInt: u,
                } = u8(e)
                r.type = u ? "integer" : "number"
                let c = "number" == typeof l && l >= (i ?? -1 / 0),
                  A = "number" == typeof a && a <= (o ?? 1 / 0),
                  d = "draft-04" === t.target || "openapi-3.0" === t.target
                if (
                  (c
                    ? d
                      ? ((r.minimum = l), (r.exclusiveMinimum = !0))
                      : (r.exclusiveMinimum = l)
                    : "number" == typeof i && (r.minimum = i),
                  A
                    ? d
                      ? ((r.maximum = a), (r.exclusiveMaximum = !0))
                      : (r.exclusiveMaximum = a)
                    : "number" == typeof o && (r.maximum = o),
                  s)
                ) {
                  let i = new Set()
                  for (let o of s)
                    Number.isFinite(o) && 0 !== o
                      ? i.add(Math.abs(o))
                      : uW(e, t, r, n, `A multipleOf divisor of ${o} cannot be represented in JSON Schema`)
                  let [o, ...a] = i
                  ;(void 0 !== o && (r.multipleOf = o),
                    a.length && (r.allOf = [...(r.allOf ?? []), ...a.map((e) => ({ multipleOf: e }))]))
                }
              })(e, t, r, n)),
            (e.isFinite = !0))
        },
        ag(
          {
            minValue: (e) => {
              let { minimum: t, exclusiveMinimum: r } = u8(e)
              return Math.max(t ?? -1 / 0, r ?? -1 / 0)
            },
            maxValue: (e) => {
              let { maximum: t, exclusiveMaximum: r } = u8(e)
              return Math.min(t ?? 1 / 0, r ?? 1 / 0)
            },
            isInt: (e) => {
              let { isInt: t, multipleOf: r } = u8(e)
              return !!t || !!r?.some(Number.isSafeInteger)
            },
            format: (e) => u8(e).format ?? null,
          },
          {
            gt(e, t) {
              return this.check(uF(e, t))
            },
            gte(e, t) {
              return this.check(uT(e, t))
            },
            min(e, t) {
              return this.check(uT(e, t))
            },
            lt(e, t) {
              return this.check(uS(e, t))
            },
            lte(e, t) {
              return this.check(uD(e, t))
            },
            max(e, t) {
              return this.check(uD(e, t))
            },
            int(e) {
              return this.check(Ae(e))
            },
            safe(e) {
              return this.check(Ae(e))
            },
            positive(e) {
              return this.check(uF(0, e))
            },
            nonnegative(e) {
              return this.check(uT(0, e))
            },
            negative(e) {
              return this.check(uS(0, e))
            },
            nonpositive(e) {
              return this.check(uD(0, e))
            },
            multipleOf(e, t) {
              return this.check(uR(e, t))
            },
            step(e, t) {
              return this.check(uR(e, t))
            },
            finite() {
              return this
            },
          },
        ),
      )
    function c9(e) {
      return new c6(uB({ type: "number", checks: [], ...s9(e) }))
    }
    let c7 = ak("ZodNumberFormat", (e, t) => {
      ;(lV.init(e, t), c6.init(e, t))
    })
    function Ae(e) {
      return new c7({ type: "number", check: "number_format", abort: !1, format: "safeint", ...s9(e) })
    }
    let At = ak("ZodUnknown", (e, t) => {
      ;(lX.init(e, t), c_.init(e, t), (e._zod.processJSONSchema = (e, t, r) => void 0))
    })
    function Ar() {
      return new At({ type: "unknown" })
    }
    let An = ak("ZodNever", (e, t) => {
      ;(l$.init(e, t),
        c_.init(e, t),
        (e._zod.processJSONSchema = (e, t, r) => {
          t.not = {}
        }))
    })
    function Ai(e) {
      return new An({ type: "never", ...s9(e) })
    }
    let Ao = ak(
      "ZodArray",
      (e, t) => {
        ;(cR(),
          l2.init(e, t),
          c_.init(e, t),
          (e._zod.processJSONSchema = (t, r, n) =>
            ((e, t, r, n) => {
              let i = e._zod.def,
                { minimum: o, maximum: s } = u8(e)
              ;("number" == typeof o && (r.minItems = o),
                "number" == typeof s && (r.maxItems = s),
                (r.type = "array"),
                (r.items = uP(i.element, t, { ...n, path: [...n.path, "items"] })))
            })(e, t, r, n)),
          (e.element = t.element))
      },
      {
        min(e, t) {
          return this.check(uO(e, t))
        },
        nonempty(e) {
          return this.check(uO(1, e))
        },
        max(e, t) {
          return this.check(u_(e, t))
        },
        length(e, t) {
          return this.check(uN(e, t))
        },
        unwrap() {
          return this.element
        },
      },
    )
    function As(e, t) {
      return new Ao({ type: "array", element: e, ...s9(t) })
    }
    let Aa = ak(
      "ZodObject",
      (e, t) => {
        var r
        let n, i
        ;(cR(),
          l9.init(e, t),
          c_.init(e, t),
          (e._zod.processJSONSchema = (t, r, n) =>
            ((e, t, r, n) => {
              let i = e._zod.def,
                o = i.shape
              if (
                Object.getOwnPropertySymbols(o).length &&
                uW(e, t, r, n, "Symbol keys cannot be represented in JSON Schema")
              )
                return
              for (let e in ((r.type = "object"), (r.properties = {}), o))
                sM(r.properties, e, uP(o[e], t, { ...n, path: [...n.path, "properties", e] }))
              let s = []
              for (let e of Object.keys(o)) {
                let r = i.shape[e]
                ;("input" === t.io ? void 0 === ce(r) : void 0 === r._zod.optout) && s.push(e)
              }
              ;(s.length > 0 && (r.required = s),
                i.catchall?._zod.def.type === "never"
                  ? (r.additionalProperties = !1)
                  : i.catchall
                    ? i.catchall &&
                      (r.additionalProperties = uP(i.catchall, t, { ...n, path: [...n.path, "additionalProperties"] }))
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
          return Ah(Object.keys(this._zod.def.shape))
        },
        catchall(e) {
          return this.clone(s$(this._zod.def, { catchall: e }))
        },
        passthrough() {
          return this.clone(s$(this._zod.def, { catchall: Ar() }))
        },
        loose() {
          return this.clone(s$(this._zod.def, { catchall: Ar() }))
        },
        strict() {
          return this.clone(s$(this._zod.def, { catchall: Ai() }))
        },
        strip() {
          return this.clone(s$(this._zod.def, { catchall: void 0 }))
        },
        extend(e) {
          if (!s4(e)) throw Error("Invalid input to extend: expected a plain object")
          let t = this._zod.def.checks
          if (t && t.length > 0) {
            let t = sJ(this)
            for (let r of Reflect.ownKeys(e))
              if (void 0 !== Object.getOwnPropertyDescriptor(t, r))
                throw Error(
                  "Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.",
                )
          }
          return s6(this, s$(this._zod.def, { shape: an(this, e) }))
        },
        safeExtend(e) {
          if (!s4(e)) throw Error("Invalid input to safeExtend: expected a plain object")
          return s6(this, s$(this._zod.def, { shape: an(this, e) }))
        },
        merge(e) {
          if (!e?._zod?.def)
            throw Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.")
          if (this._zod.def.checks?.length)
            throw Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.")
          let t = {}
          return (
            sX(t, this, Reflect.ownKeys(sJ(this))),
            sX(t, e, Reflect.ownKeys(sJ(e))),
            s6(
              this,
              s$(this._zod.def, {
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
            return (sX(i, e, ar(e, t)), s6(e, s$(r, { shape: i, checks: [] })))
          })(this, e)
        },
        omit(e) {
          return (function (e, t) {
            let r = e._zod.def,
              n = r.checks
            if (n && n.length > 0) throw Error(".omit() cannot be used on object schemas containing refinements")
            let i = new Set(ar(e, t)),
              o = {}
            return (
              sX(
                o,
                e,
                Reflect.ownKeys(sJ(e)).filter((e) => !i.has(e)),
              ),
              s6(e, s$(r, { shape: o, checks: [] }))
            )
          })(this, e)
        },
        partial(...e) {
          return ai(Af, this, e[0])
        },
        exactPartial(...e) {
          return ai(Am, this, e[0], "exactPartial")
        },
        required(...e) {
          var t
          let r, n
          return (
            (r = (t = e[0]) ? new Set(ar(this, t)) : void 0),
            sX((n = {}), this, Reflect.ownKeys(sJ(this)), (e, t) =>
              r && !r.has(t) ? e : new Ak({ type: "nonoptional", innerType: e }),
            ),
            s6(this, s$(this._zod.def, { shape: n }))
          )
        },
      },
    )
    function Al(e, t) {
      return new Aa({ type: "object", shape: e ?? {}, ...s9(t) })
    }
    let Au = ak("ZodUnion", (e, t) => {
        ;(ue.init(e, t),
          c_.init(e, t),
          (e._zod.processJSONSchema = (t, r, n) => {
            let i, o, s
            ;((o = !1 === (i = e._zod.def).inclusive),
              (s = i.options.map((e, r) => uP(e, t, { ...n, path: [...n.path, o ? "oneOf" : "anyOf", r] }))),
              o ? (r.oneOf = s) : (r.anyOf = s))
          }),
          (e.options = t.options))
      }),
      Ac = ak("ZodIntersection", (e, t) => {
        ;(ut.init(e, t),
          c_.init(e, t),
          (e._zod.processJSONSchema = (t, r, n) => {
            let i, o, s, a, l
            ;((o = uP((i = e._zod.def).left, t, { ...n, path: [...n.path, "allOf", 0] })),
              (s = uP(i.right, t, { ...n, path: [...n.path, "allOf", 1] })),
              (r.allOf = l =
                [
                  ...((a = (e) => "allOf" in e && 1 === Object.keys(e).length)(o) ? o.allOf : [o]),
                  ...(a(s) ? s.allOf : [s]),
                ]),
              t.intersections.push(l))
          }))
      }),
      AA = ak(
        "ZodTuple",
        (e, t) => {
          ;(cR(),
            un.init(e, t),
            c_.init(e, t),
            (e._zod.processJSONSchema = (t, r, n) =>
              ((e, t, r, n) => {
                let i = e._zod.def
                r.type = "array"
                let o = "draft-2020-12" === t.target ? "prefixItems" : "items",
                  s = "draft-2020-12" === t.target || "openapi-3.0" === t.target ? "items" : "additionalItems",
                  a = i.items.map((e, r) => uP(e, t, { ...n, path: [...n.path, o, r] })),
                  l = i.rest
                    ? uP(i.rest, t, {
                        ...n,
                        path: [...n.path, s, ...("openapi-3.0" === t.target ? [i.items.length] : [])],
                      })
                    : null,
                  u = i.items.length
                for (; u > 0;) {
                  let e = i.items[u - 1]
                  if (!("input" === t.io ? void 0 !== ce(e) : "optional" === e._zod.optout)) break
                  u--
                }
                let c = i.items.length,
                  A = !i.rest
                ;("draft-2020-12" === t.target
                  ? ((r.prefixItems = a), A ? (r.items = !1) : l && (r.items = l))
                  : "openapi-3.0" === t.target
                    ? ((r.items = { anyOf: a }), l && r.items.anyOf.push(l))
                    : ((r.items = a), A ? (r.additionalItems = !1) : l && (r.additionalItems = l)),
                  u > 0 && (r.minItems = u),
                  A && (r.maxItems = c))
                let { minimum: d, maximum: h } = u8(e)
                ;("number" == typeof d && (r.minItems = d), "number" == typeof h && (r.maxItems = h))
              })(e, t, r, n)))
        },
        {
          rest(e) {
            return this.clone({ ...this._zod.def, rest: e })
          },
          partial() {
            let e = this._zod.def
            if (e.checks?.length) throw Error(".partial() cannot be used on tuple schemas containing refinements")
            return this.clone({ ...e, items: e.items.map((e) => new Af({ type: "optional", innerType: e })) })
          },
        },
      ),
      Ad = ak("ZodEnum", (e, t) => {
        ;(ua.init(e, t),
          c_.init(e, t),
          (e._zod.processJSONSchema = (t, r, n) =>
            ((e, t) => {
              let r = sG(e._zod.def.entries)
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
          return new Ad({ ...t, checks: [], ...s9(n), entries: i })
        }),
          (e.exclude = (e, n) => {
            let i = { ...t.entries }
            for (let t of e)
              if (r.has(t)) delete i[t]
              else throw Error(`Key ${t} not found in enum`)
            return new Ad({ ...t, checks: [], ...s9(n), entries: i })
          }))
      })
    function Ah(e, t) {
      return new Ad({
        type: "enum",
        entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e,
        ...s9(t),
      })
    }
    let Ap = ak("ZodTransform", (e, t) => {
        ;(cR(),
          ul.init(e, t),
          c_.init(e, t),
          (e._zod.processJSONSchema = (t, r, n) => {
            uW(e, t, r, n, "Transforms cannot be represented in JSON Schema")
          }),
          (e._zod.parse = (r, n) => {
            if ("backward" === n.direction) throw new aC(e.constructor.name)
            r.addIssue = (n) => {
              "string" == typeof n
                ? r.issues.push(ap(n, r.value, t))
                : (n.fatal && (n.continue = !1),
                  n.code ?? (n.code = "custom"),
                  "input" in n || (n.input = r.value),
                  n.inst ?? (n.inst = e),
                  r.issues.push(ap(n)))
            }
            let i = t.transform(r.value, r)
            return i instanceof Promise ? i.then((e) => ((r.value = e), r)) : ((r.value = i), r)
          }))
      }),
      Af = ak("ZodOptional", (e, t) => {
        ;(uc.init(e, t),
          c_.init(e, t),
          (e._zod.processJSONSchema = (t, r, n) => cn(e, t, r, n)),
          (e.unwrap = () => e._zod.def.innerType))
      })
    function Ag(e) {
      return new Af({ type: "optional", innerType: e })
    }
    let Am = ak("ZodExactOptional", (e, t) => {
        ;(uA.init(e, t),
          c_.init(e, t),
          (e._zod.processJSONSchema = (t, r, n) => cn(e, t, r, n)),
          (e.unwrap = () => e._zod.def.innerType))
      }),
      Ay = ak("ZodNullable", (e, t) => {
        ;(ud.init(e, t),
          c_.init(e, t),
          (e._zod.processJSONSchema = (t, r, n) => {
            let i, o, s
            ;((o = uP((i = e._zod.def).innerType, t, n)),
              (s = t.seen.get(e)),
              "openapi-3.0" === t.target
                ? ((s.ref = i.innerType), (r.nullable = !0))
                : (r.anyOf = [o, { type: "null" }]))
          }),
          (e.unwrap = () => e._zod.def.innerType))
      })
    function Ab(e) {
      return new Ay({ type: "nullable", innerType: e })
    }
    let Av = ak("ZodDefault", (e, t) => {
        ;(uh.init(e, t),
          c_.init(e, t),
          (e._zod.processJSONSchema = (t, r, n) => {
            let i, o
            ;(uP((i = e._zod.def).innerType, t, n),
              (t.seen.get(e).ref = i.innerType),
              (o = cr(i.defaultValue, e, t, r, n)) !== ct && (r.default = o))
          }),
          (e.unwrap = () => e._zod.def.innerType),
          (e.removeDefault = e.unwrap))
      }),
      Aw = ak("ZodPrefault", (e, t) => {
        ;(uf.init(e, t),
          c_.init(e, t),
          (e._zod.processJSONSchema = (t, r, n) =>
            ((e, t, r, n) => {
              let i = e._zod.def
              if ((uP(i.innerType, t, n), (t.seen.get(e).ref = i.innerType), "input" !== t.io)) return
              let o = cr(i.defaultValue, e, t, r, n)
              o !== ct && (r._prefault = o)
            })(e, t, r, n)),
          (e.unwrap = () => e._zod.def.innerType))
      }),
      Ak = ak("ZodNonOptional", (e, t) => {
        ;(ug.init(e, t),
          c_.init(e, t),
          (e._zod.processJSONSchema = (t, r, n) => {
            let i
            ;(uP((i = e._zod.def).innerType, t, n), (t.seen.get(e).ref = i.innerType))
          }),
          (e.unwrap = () => e._zod.def.innerType))
      }),
      Ax = ak("ZodCatch", (e, t) => {
        ;(ub.init(e, t),
          c_.init(e, t),
          (e._zod.processJSONSchema = (t, r, n) =>
            ((e, t, r, n) => {
              let i,
                o = e._zod.def
              ;(uP(o.innerType, t, n), (t.seen.get(e).ref = o.innerType))
              try {
                i = o.catchValue(void 0)
              } catch {
                uW(e, t, r, n, "Dynamic catch values are not supported in JSON Schema")
                return
              }
              r.default = i
            })(e, t, r, n)),
          (e.unwrap = () => e._zod.def.innerType),
          (e.removeCatch = e.unwrap))
      }),
      AC = ak("ZodPipe", (e, t) => {
        ;(uv.init(e, t),
          c_.init(e, t),
          (e._zod.processJSONSchema = (t, r, n) => {
            let i, o, s
            ;((o = (i = e._zod.def).in._zod.traits.has("$ZodTransform")),
              uP((s = "input" === t.io ? (o ? i.out : i.in) : i.out), t, n),
              (t.seen.get(e).ref = s))
          }),
          (e.in = t.in),
          (e.out = t.out))
      })
    function AI(e, t) {
      return new AC({ type: "pipe", in: e, out: t })
    }
    let AE = ak("ZodReadonly", (e, t) => {
        ;(uk.init(e, t),
          c_.init(e, t),
          (e._zod.processJSONSchema = (t, r, n) => {
            let i
            ;(uP((i = e._zod.def).innerType, t, n), (t.seen.get(e).ref = i.innerType), (r.readOnly = !0))
          }),
          (e.unwrap = () => e._zod.def.innerType))
      }),
      AB = ak("ZodCustom", (e, t) => {
        ;(uC.init(e, t),
          c_.init(e, t),
          (e._zod.processJSONSchema = (t, r, n) => {
            uW(e, t, r, n, "Custom types cannot be represented in JSON Schema")
          }))
      })
    ;(new Aa({
      type: "object",
      shape: { message: cQ().trim().min(1).describe("The concise question or update to send to the user.") },
      catchall: Ai(),
      ...s9(void 0),
    }),
      Object.values({
        cli: "cli",
        vscode: "vscode",
        exec: "exec",
        appServer: "appServer",
        subAgent: "subAgent",
        subAgentReview: "subAgentReview",
        subAgentCompact: "subAgentCompact",
        subAgentThreadSpawn: "subAgentThreadSpawn",
        subAgentOther: "subAgentOther",
        unknown: "unknown",
      }))
    let AS =
        /^<codex_delegation>\s*<source_thread_id>([^<]*)<\/source_thread_id>\s*(?:<source_orbit_id>([^<]*)<\/source_orbit_id>\s*)?<input>([\s\S]*)<\/input>\s*<\/codex_delegation>$/,
      AD =
        /^<codex_delegation_content version="1">\s*<source_orbit_id>([^<]*)<\/source_orbit_id>\s*<task>([^<]*)<\/task>\s*<\/codex_delegation_content>$/
    function AF(e) {
      return e.replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&")
    }
    ;((function () {
      let e = nj().text
      if (null == e) return
      let t = new WeakMap()
      for (let [r, n] of Object.entries(e)) {
        if (null == n) continue
        let i = Array.isArray(n) ? n : [n]
        e[r] = i.map((e) => {
          if (!e.name?.endsWith("Autolink")) return e
          let r = e.previous
          return {
            ...e,
            previous(e) {
              if (null != r && !r.call(this, e)) return !1
              let n = t.get(this.events)
              if (null != n && this.events[n.index]?.[1] === n.token && !n.token._balanced) return !1
              for (let e = this.events.length - 1; e >= 0; e -= 1) {
                let r = this.events[e][1]
                if (("labelLink" === r.type || "labelImage" === r.type) && !r._balanced)
                  return (t.set(this.events, { index: e, token: r }), !1)
                if ("_gfmAutolinkLiteralWalkedInto" in r && !0 === r._gfmAutolinkLiteralWalkedInto) break
              }
              return !0
            },
          }
        })
      }
    })(),
      np(),
      ne(),
      eX())
    let AT = "<page-comment-context>\n",
      AR = "\n</page-comment-context>\n",
      A_ = `## My request:
`,
      AO = /## My request(?: for Codex)?:/g,
      AN = "</codex_multi_user_message>"
    function AQ(e, t) {
      let r = RegExp(`<${t}>([\\s\\S]*?)<\\/${t}>`, "i").exec(e)?.[1]
      return null == r
        ? null
        : r
            .replaceAll("&lt;", "<")
            .replaceAll("&gt;", ">")
            .replaceAll("&quot;", '"')
            .replaceAll("&apos;", "'")
            .replaceAll("&amp;", "&")
    }
    let Az = Ah(["cli", "vscode", "exec", "appServer", "chatgpt", "custom", "unknown"]),
      AL = As(((D = [cQ(), c9()]), new AA({ type: "tuple", items: D, rest: null, ...s9(void 0) }))),
      AW = Al({
        cursor: cQ()
          .regex(/^[1-9][0-9]*$/)
          .nullable(),
        phase: Ah(["scan", "reconcile-head"]),
        headWatermark: c9().nullable(),
        headAnchors: AL,
        lastAnchors: AL,
        overlapAnchors: AL,
      }),
      AP =
        (Al({
          attempt: Al({ mode: Ah(["full", "incremental"]), observationSequence: c9().int().nonnegative() }),
          progress: AW,
        }),
        Al({
          host_id: cQ().min(1),
          thread_id: cQ().min(1),
          display_title: Ar(),
          source_created_at: c9(),
          source_updated_at: c9(),
          source_recency_at: c9(),
          cwd: cQ().nullable().catch(null),
          source_kind: Az.catch("unknown"),
          source_detail: cQ().nullable().catch(null),
          thread_source: cQ().nullable().catch(null),
          model_provider: cQ().nullable().catch(null),
          git_branch: cQ().nullable().catch(null),
          project_id: cQ().nullable().catch(null),
          conversation_origin: cQ().nullable().catch(null),
          trial_conversation_type: cQ().nullable().catch(null),
          chatgpt_async_status: c9().int().nullable().catch(null),
        })),
      AU = c9().int().catch(0)
    function AG(e, t, r) {
      return e ? { displayTitle: e } : { displayTitle: AZ(t) ?? AZ(r) ?? r, isPlaceholderTitle: !0 }
    }
    function AZ(e) {
      let t = e.replace(/\s+/g, " ").trim()
      return 0 === t.length ? null : t.length <= 80 ? t : `${t.slice(0, 79).trimEnd()}\u{2026}`
    }
    ;(Al({
      watermark_updated_at: c9().nullable().catch(null),
      last_full_reconciled_at: c9().nullable().catch(null),
      initial_build_complete: AU,
    }),
      Symbol.dispose,
      Symbol.dispose)
    class AK extends eP {
      projectEntries(e, t) {
        return e.map((e) =>
          (function (e, t = "local") {
            var r
            if (
              e.ephemeral ||
              "chatgpt_hidden" === e.threadSource ||
              null != e.parentThreadId ||
              "ambient_suggestions" === e.threadSource ||
              "pull_request_fix_automation" === e.threadSource
            )
              return null
            let n =
              "string" == typeof (r = e.source)
                ? { kind: r, detail: null }
                : "custom" in r && "string" == typeof r.custom
                  ? { kind: "custom", detail: r.custom }
                  : null
            if (null == n || "exec" === n.kind || !Number.isFinite(e.updatedAt)) return null
            let i = Number.isFinite(e.createdAt) ? e.createdAt : e.updatedAt
            return {
              hostId: t,
              threadId: e.id,
              ...(function ({ name: e, preview: t, cwd: r, id: n }) {
                let i = sU(e ?? "")
                return (
                  0 === i.length &&
                    (i = sU(
                      (function (e) {
                        let t,
                          r =
                            (function (e) {
                              let t = /^\[from: ([^\]\r\n]+)\](?:\r?\n|$)/.exec(e)
                              if (null != t) {
                                let r
                                try {
                                  r = decodeURIComponent(t[1])
                                } catch {
                                  return null
                                }
                                return {
                                  message: e.slice(t[0].length),
                                  sender: { accountUserId: r, email: r, name: r, profilePictureUrl: null },
                                }
                              }
                              let r = e.lastIndexOf("<codex_multi_user_message>"),
                                n = e.indexOf(AN, r)
                              if (r < 0 || n < 0) return null
                              let i = n + AN.length,
                                o = e.slice(r, i),
                                s = AQ(o, "account_user_id"),
                                a = AQ(o, "name"),
                                l = AQ(o, "email"),
                                u = AQ(o, "profile_picture_url"),
                                c = AQ(o, "body")
                              return null == s || null == a || null == l || null == u || null == c
                                ? null
                                : {
                                    message: `${e.slice(0, r)}${c}${e.slice(i)}`,
                                    sender: { accountUserId: s, email: l, name: a, profilePictureUrl: u || null },
                                  }
                            })(e)?.message ?? e
                        r.trimStart().startsWith("<codex_delegation>") &&
                          (r =
                            (function (e) {
                              let t = AS.exec(e.trim())
                              if (null == t) return null
                              let r = AF(t[1].trim()),
                                n = t[2],
                                i = t[3],
                                o = AD.exec(i.trim())
                              if (null != o)
                                return null != n
                                  ? null
                                  : { sourceThreadId: r, sourceOrbitId: AF(o[1].trim()), input: AF(o[2]) }
                              if (i.includes("<")) return null
                              let s = null == n ? void 0 : AF(n.trim())
                              return { sourceThreadId: r, ...(s ? { sourceOrbitId: s } : {}), input: AF(i.trim()) }
                            })(r)?.input ?? "")
                        var n = r
                        let i =
                          null ==
                          (t = (function (e) {
                            let t = 0
                            if (!e.startsWith(AT)) {
                              if ("#" !== e[0] && "\n" !== e[0]) return null
                              let r = `
${A_}`,
                                n = e.indexOf(r)
                              if (((t = n + r.length), -1 === n || !e.startsWith(AT, t))) return null
                            }
                            let r = e.indexOf(AR, t + AT.length)
                            if (-1 === r) return null
                            let n = r + AR.length
                            if (
                              ("\n" === e[n] && n++,
                              e.startsWith(
                                `# Selected text:

## Selection 1`,
                                n,
                              ))
                            ) {
                              let t = e.indexOf(
                                `
${A_}`,
                                n,
                              )
                              if (-1 === t) return null
                              n = t + 1
                            }
                            return e.startsWith(A_, n) ? n + A_.length : null
                          })(n))
                            ? null
                            : n.slice(t)
                        if (null != i) return i.trim()
                        let o = n.split(AO)
                        return o.length <= 1 ? n : o[o.length - 1].trim()
                      })(t ?? ""),
                    )),
                  AG(AZ(i), r, n)
                )
              })(e),
              sourceCreatedAt: i,
              sourceUpdatedAt: e.updatedAt,
              sourceRecencyAt: null != e.recencyAt && Number.isFinite(e.recencyAt) ? e.recencyAt : e.updatedAt,
              cwd: e.cwd,
              sourceKind: n.kind,
              sourceDetail: n.detail,
              threadSource: e.threadSource,
              modelProvider: e.modelProvider,
              gitBranch: e.gitInfo?.branch ?? null,
            }
          })(e, t),
        )
      }
    }
    if (!(U.workerData instanceof U.MessagePort)) throw Error("Missing thread catalog entry worker port")
    ;((y = U.workerData), (b = new AK()), (m = new eT((g = new eR(y, void 0)), b, void 0)), m.getRemoteMain())
  })(),
    (module.exports = n))
})()
//# sourceMappingURL=thread-catalog-entry-worker.js.map
