var Ue = Object.defineProperty;
var ye = (o) => {
  throw TypeError(o);
};
var We = (o, r, e) => r in o ? Ue(o, r, { enumerable: !0, configurable: !0, writable: !0, value: e }) : o[r] = e;
var ve = (o, r, e) => We(o, typeof r != "symbol" ? r + "" : r, e), ne = (o, r, e) => r.has(o) || ye("Cannot " + e);
var St = (o, r, e) => (ne(o, r, "read from private field"), e ? e.call(o) : r.get(o)), oe = (o, r, e) => r.has(o) ? ye("Cannot add the same private member more than once") : r instanceof WeakSet ? r.add(o) : r.set(o, e), Kt = (o, r, e, t) => (ne(o, r, "write to private field"), t ? t.call(o, e) : r.set(o, e), e), ie = (o, r, e) => (ne(o, r, "access private method"), e);
import { ipcMain as ke, dialog as Be, app as Ht, BrowserWindow as Re } from "electron";
import { fileURLToPath as Ae } from "node:url";
import Dt from "node:path";
import Qe from "fs";
import Ke from "stream";
var Je = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Ye(o) {
  return o && o.__esModule && Object.prototype.hasOwnProperty.call(o, "default") ? o.default : o;
}
function te(o) {
  if (o.__esModule) return o;
  var r = o.default;
  if (typeof r == "function") {
    var e = function t() {
      return this instanceof t ? Reflect.construct(r, arguments, this.constructor) : r.apply(this, arguments);
    };
    e.prototype = r.prototype;
  } else e = {};
  return Object.defineProperty(e, "__esModule", { value: !0 }), Object.keys(o).forEach(function(t) {
    var s = Object.getOwnPropertyDescriptor(o, t);
    Object.defineProperty(e, t, s.get ? s : {
      enumerable: !0,
      get: function() {
        return o[t];
      }
    });
  }), e;
}
var je = { exports: {} };
/* @license
Papa Parse
v5.5.3
https://github.com/mholt/PapaParse
License: MIT
*/
(function(o, r) {
  (function(e, t) {
    o.exports = t();
  })(Je, function e() {
    var t = /* @__PURE__ */ function() {
      return typeof self < "u" ? self : typeof window < "u" ? window : typeof t < "u" ? t : {};
    }();
    function s() {
      var g = t.URL || t.webkitURL || null, m = e.toString();
      return h.BLOB_URL || (h.BLOB_URL = g.createObjectURL(new Blob(["var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ", "(", m, ")();"], { type: "text/javascript" })));
    }
    var n = !t.document && !!t.postMessage, i = t.IS_PAPA_WORKER || !1, l = {}, u = 0, h = {};
    if (h.parse = a, h.unparse = d, h.RECORD_SEP = "", h.UNIT_SEP = "", h.BYTE_ORDER_MARK = "\uFEFF", h.BAD_DELIMITERS = ["\r", `
`, '"', h.BYTE_ORDER_MARK], h.WORKERS_SUPPORTED = !n && !!t.Worker, h.NODE_STREAM_INPUT = 1, h.LocalChunkSize = 1024 * 1024 * 10, h.RemoteChunkSize = 1024 * 1024 * 5, h.DefaultDelimiter = ",", h.Parser = V, h.ParserHandle = C, h.NetworkStreamer = w, h.FileStreamer = v, h.StringStreamer = j, h.ReadableStreamStreamer = f, typeof PAPA_BROWSER_CONTEXT > "u" && (h.DuplexStreamStreamer = E), t.jQuery) {
      var c = t.jQuery;
      c.fn.parse = function(g) {
        var m = g.config || {}, M = [];
        return this.each(function(I) {
          var D = c(this).prop("tagName").toUpperCase() === "INPUT" && c(this).attr("type").toLowerCase() === "file" && t.FileReader;
          if (!D || !this.files || this.files.length === 0)
            return !0;
          for (var W = 0; W < this.files.length; W++)
            M.push({
              file: this.files[W],
              inputElem: this,
              instanceConfig: c.extend({}, m)
            });
        }), R(), this;
        function R() {
          if (M.length === 0) {
            S(g.complete) && g.complete();
            return;
          }
          var I = M[0];
          if (S(g.before)) {
            var D = g.before(I.file, I.inputElem);
            if (typeof D == "object")
              if (D.action === "abort") {
                T("AbortError", I.file, I.inputElem, D.reason);
                return;
              } else if (D.action === "skip") {
                L();
                return;
              } else typeof D.config == "object" && (I.instanceConfig = c.extend(I.instanceConfig, D.config));
            else if (D === "skip") {
              L();
              return;
            }
          }
          var W = I.instanceConfig.complete;
          I.instanceConfig.complete = function(q) {
            S(W) && W(q, I.file, I.inputElem), L();
          }, h.parse(I.file, I.instanceConfig);
        }
        function T(I, D, W, q) {
          S(g.error) && g.error({ name: I }, D, W, q);
        }
        function L() {
          M.splice(0, 1), R();
        }
      };
    }
    i && (t.onmessage = p);
    function a(g, m) {
      m = m || {};
      var M = m.dynamicTyping || !1;
      if (S(M) && (m.dynamicTypingFunction = M, M = {}), m.dynamicTyping = M, m.transform = S(m.transform) ? m.transform : !1, m.worker && h.WORKERS_SUPPORTED) {
        var R = H();
        R.userStep = m.step, R.userChunk = m.chunk, R.userComplete = m.complete, R.userError = m.error, m.step = S(m.step), m.chunk = S(m.chunk), m.complete = S(m.complete), m.error = S(m.error), delete m.worker, R.postMessage({
          input: g,
          config: m,
          workerId: R.id
        });
        return;
      }
      var T = null;
      if (g === h.NODE_STREAM_INPUT && typeof PAPA_BROWSER_CONTEXT > "u")
        return T = new E(m), T.getStream();
      return typeof g == "string" ? (g = L(g), m.download ? T = new w(m) : T = new j(m)) : g.readable === !0 && S(g.read) && S(g.on) ? T = new f(m) : (t.File && g instanceof File || g instanceof Object) && (T = new v(m)), T.stream(g);
      function L(I) {
        return I.charCodeAt(0) === 65279 ? I.slice(1) : I;
      }
    }
    function d(g, m) {
      var M = !1, R = !0, T = ",", L = `\r
`, I = '"', D = I + I, W = !1, q = null, A = !1;
      Z();
      var N = new RegExp(x(I), "g");
      if (typeof g == "string" && (g = JSON.parse(g)), Array.isArray(g)) {
        if (!g.length || Array.isArray(g[0]))
          return O(null, g, W);
        if (typeof g[0] == "object")
          return O(q || Object.keys(g[0]), g, W);
      } else if (typeof g == "object")
        return typeof g.data == "string" && (g.data = JSON.parse(g.data)), Array.isArray(g.data) && (g.fields || (g.fields = g.meta && g.meta.fields || q), g.fields || (g.fields = Array.isArray(g.data[0]) ? g.fields : typeof g.data[0] == "object" ? Object.keys(g.data[0]) : []), !Array.isArray(g.data[0]) && typeof g.data[0] != "object" && (g.data = [g.data])), O(g.fields || [], g.data || [], W);
      throw new Error("Unable to serialize unrecognized input");
      function Z() {
        if (typeof m == "object") {
          if (typeof m.delimiter == "string" && !h.BAD_DELIMITERS.filter(function(J) {
            return m.delimiter.indexOf(J) !== -1;
          }).length && (T = m.delimiter), (typeof m.quotes == "boolean" || typeof m.quotes == "function" || Array.isArray(m.quotes)) && (M = m.quotes), (typeof m.skipEmptyLines == "boolean" || typeof m.skipEmptyLines == "string") && (W = m.skipEmptyLines), typeof m.newline == "string" && (L = m.newline), typeof m.quoteChar == "string" && (I = m.quoteChar), typeof m.header == "boolean" && (R = m.header), Array.isArray(m.columns)) {
            if (m.columns.length === 0) throw new Error("Option columns is empty");
            q = m.columns;
          }
          m.escapeChar !== void 0 && (D = m.escapeChar + I), m.escapeFormulae instanceof RegExp ? A = m.escapeFormulae : typeof m.escapeFormulae == "boolean" && m.escapeFormulae && (A = /^[=+\-@\t\r].*$/);
        }
      }
      function O(J, X, et) {
        var rt = "";
        typeof J == "string" && (J = JSON.parse(J)), typeof X == "string" && (X = JSON.parse(X));
        var ct = Array.isArray(J) && J.length > 0, it = !Array.isArray(X[0]);
        if (ct && R) {
          for (var mt = 0; mt < J.length; mt++)
            mt > 0 && (rt += T), rt += B(J[mt], mt);
          X.length > 0 && (rt += L);
        }
        for (var G = 0; G < X.length; G++) {
          var jt = ct ? J.length : X[G].length, vt = !1, z = ct ? Object.keys(X[G]).length === 0 : X[G].length === 0;
          if (et && !ct && (vt = et === "greedy" ? X[G].join("").trim() === "" : X[G].length === 1 && X[G][0].length === 0), et === "greedy" && ct) {
            for (var U = [], K = 0; K < jt; K++) {
              var st = it ? J[K] : K;
              U.push(X[G][st]);
            }
            vt = U.join("").trim() === "";
          }
          if (!vt) {
            for (var P = 0; P < jt; P++) {
              P > 0 && !z && (rt += T);
              var tt = ct && it ? J[P] : P;
              rt += B(X[G][tt], P);
            }
            G < X.length - 1 && (!et || jt > 0 && !z) && (rt += L);
          }
        }
        return rt;
      }
      function B(J, X) {
        if (typeof J > "u" || J === null)
          return "";
        if (J.constructor === Date)
          return JSON.stringify(J).slice(1, 25);
        var et = !1;
        A && typeof J == "string" && A.test(J) && (J = "'" + J, et = !0);
        var rt = J.toString().replace(N, D);
        return et = et || M === !0 || typeof M == "function" && M(J, X) || Array.isArray(M) && M[X] || Et(rt, h.BAD_DELIMITERS) || rt.indexOf(T) > -1 || rt.charAt(0) === " " || rt.charAt(rt.length - 1) === " ", et ? I + rt + I : rt;
      }
      function Et(J, X) {
        for (var et = 0; et < X.length; et++)
          if (J.indexOf(X[et]) > -1)
            return !0;
        return !1;
      }
    }
    function y(g) {
      this._handle = null, this._finished = !1, this._completed = !1, this._halted = !1, this._input = null, this._baseIndex = 0, this._partialLine = "", this._rowCount = 0, this._start = 0, this._nextChunk = null, this.isFirstChunk = !0, this._completeResults = {
        data: [],
        errors: [],
        meta: {}
      }, m.call(this, g), this.parseChunk = function(M, R) {
        const T = parseInt(this._config.skipFirstNLines) || 0;
        if (this.isFirstChunk && T > 0) {
          let A = this._config.newline;
          if (!A) {
            const Z = this._config.quoteChar || '"';
            A = this._handle.guessLineEndings(M, Z);
          }
          M = [...M.split(A).slice(T)].join(A);
        }
        if (this.isFirstChunk && S(this._config.beforeFirstChunk)) {
          var L = this._config.beforeFirstChunk(M);
          L !== void 0 && (M = L);
        }
        this.isFirstChunk = !1, this._halted = !1;
        var I = this._partialLine + M;
        this._partialLine = "";
        var D = this._handle.parse(I, this._baseIndex, !this._finished);
        if (this._handle.paused() || this._handle.aborted()) {
          this._halted = !0;
          return;
        }
        var W = D.meta.cursor;
        this._finished || (this._partialLine = I.substring(W - this._baseIndex), this._baseIndex = W), D && D.data && (this._rowCount += D.data.length);
        var q = this._finished || this._config.preview && this._rowCount >= this._config.preview;
        if (i)
          t.postMessage({
            results: D,
            workerId: h.WORKER_ID,
            finished: q
          });
        else if (S(this._config.chunk) && !R) {
          if (this._config.chunk(D, this._handle), this._handle.paused() || this._handle.aborted()) {
            this._halted = !0;
            return;
          }
          D = void 0, this._completeResults = void 0;
        }
        return !this._config.step && !this._config.chunk && (this._completeResults.data = this._completeResults.data.concat(D.data), this._completeResults.errors = this._completeResults.errors.concat(D.errors), this._completeResults.meta = D.meta), !this._completed && q && S(this._config.complete) && (!D || !D.meta.aborted) && (this._config.complete(this._completeResults, this._input), this._completed = !0), !q && (!D || !D.meta.paused) && this._nextChunk(), D;
      }, this._sendError = function(M) {
        S(this._config.error) ? this._config.error(M) : i && this._config.error && t.postMessage({
          workerId: h.WORKER_ID,
          error: M,
          finished: !1
        });
      };
      function m(M) {
        var R = b(M);
        R.chunkSize = parseInt(R.chunkSize), !M.step && !M.chunk && (R.chunkSize = null), this._handle = new C(R), this._handle.streamer = this, this._config = R;
      }
    }
    function w(g) {
      g = g || {}, g.chunkSize || (g.chunkSize = h.RemoteChunkSize), y.call(this, g);
      var m;
      n ? this._nextChunk = function() {
        this._readChunk(), this._chunkLoaded();
      } : this._nextChunk = function() {
        this._readChunk();
      }, this.stream = function(R) {
        this._input = R, this._nextChunk();
      }, this._readChunk = function() {
        if (this._finished) {
          this._chunkLoaded();
          return;
        }
        if (m = new XMLHttpRequest(), this._config.withCredentials && (m.withCredentials = this._config.withCredentials), n || (m.onload = k(this._chunkLoaded, this), m.onerror = k(this._chunkError, this)), m.open(this._config.downloadRequestBody ? "POST" : "GET", this._input, !n), this._config.downloadRequestHeaders) {
          var R = this._config.downloadRequestHeaders;
          for (var T in R)
            m.setRequestHeader(T, R[T]);
        }
        if (this._config.chunkSize) {
          var L = this._start + this._config.chunkSize - 1;
          m.setRequestHeader("Range", "bytes=" + this._start + "-" + L);
        }
        try {
          m.send(this._config.downloadRequestBody);
        } catch (I) {
          this._chunkError(I.message);
        }
        n && m.status === 0 && this._chunkError();
      }, this._chunkLoaded = function() {
        if (m.readyState === 4) {
          if (m.status < 200 || m.status >= 400) {
            this._chunkError();
            return;
          }
          this._start += this._config.chunkSize ? this._config.chunkSize : m.responseText.length, this._finished = !this._config.chunkSize || this._start >= M(m), this.parseChunk(m.responseText);
        }
      }, this._chunkError = function(R) {
        var T = m.statusText || R;
        this._sendError(new Error(T));
      };
      function M(R) {
        var T = R.getResponseHeader("Content-Range");
        return T === null ? -1 : parseInt(T.substring(T.lastIndexOf("/") + 1));
      }
    }
    w.prototype = Object.create(y.prototype), w.prototype.constructor = w;
    function v(g) {
      g = g || {}, g.chunkSize || (g.chunkSize = h.LocalChunkSize), y.call(this, g);
      var m, M, R = typeof FileReader < "u";
      this.stream = function(T) {
        this._input = T, M = T.slice || T.webkitSlice || T.mozSlice, R ? (m = new FileReader(), m.onload = k(this._chunkLoaded, this), m.onerror = k(this._chunkError, this)) : m = new FileReaderSync(), this._nextChunk();
      }, this._nextChunk = function() {
        !this._finished && (!this._config.preview || this._rowCount < this._config.preview) && this._readChunk();
      }, this._readChunk = function() {
        var T = this._input;
        if (this._config.chunkSize) {
          var L = Math.min(this._start + this._config.chunkSize, this._input.size);
          T = M.call(T, this._start, L);
        }
        var I = m.readAsText(T, this._config.encoding);
        R || this._chunkLoaded({ target: { result: I } });
      }, this._chunkLoaded = function(T) {
        this._start += this._config.chunkSize, this._finished = !this._config.chunkSize || this._start >= this._input.size, this.parseChunk(T.target.result);
      }, this._chunkError = function() {
        this._sendError(m.error);
      };
    }
    v.prototype = Object.create(y.prototype), v.prototype.constructor = v;
    function j(g) {
      g = g || {}, y.call(this, g);
      var m;
      this.stream = function(M) {
        return m = M, this._nextChunk();
      }, this._nextChunk = function() {
        if (!this._finished) {
          var M = this._config.chunkSize, R;
          return M ? (R = m.substring(0, M), m = m.substring(M)) : (R = m, m = ""), this._finished = !m, this.parseChunk(R);
        }
      };
    }
    j.prototype = Object.create(j.prototype), j.prototype.constructor = j;
    function f(g) {
      g = g || {}, y.call(this, g);
      var m = [], M = !0, R = !1;
      this.pause = function() {
        y.prototype.pause.apply(this, arguments), this._input.pause();
      }, this.resume = function() {
        y.prototype.resume.apply(this, arguments), this._input.resume();
      }, this.stream = function(T) {
        this._input = T, this._input.on("data", this._streamData), this._input.on("end", this._streamEnd), this._input.on("error", this._streamError);
      }, this._checkIsFinished = function() {
        R && m.length === 1 && (this._finished = !0);
      }, this._nextChunk = function() {
        this._checkIsFinished(), m.length ? this.parseChunk(m.shift()) : M = !0;
      }, this._streamData = k(function(T) {
        try {
          m.push(typeof T == "string" ? T : T.toString(this._config.encoding)), M && (M = !1, this._checkIsFinished(), this.parseChunk(m.shift()));
        } catch (L) {
          this._streamError(L);
        }
      }, this), this._streamError = k(function(T) {
        this._streamCleanUp(), this._sendError(T);
      }, this), this._streamEnd = k(function() {
        this._streamCleanUp(), R = !0, this._streamData("");
      }, this), this._streamCleanUp = k(function() {
        this._input.removeListener("data", this._streamData), this._input.removeListener("end", this._streamEnd), this._input.removeListener("error", this._streamError);
      }, this);
    }
    f.prototype = Object.create(y.prototype), f.prototype.constructor = f;
    function E(g) {
      var m = Ke.Duplex, M = b(g), R = !0, T = !1, L = [], I = null;
      this._onCsvData = function(D) {
        var W = D.data;
        !I.push(W) && !this._handle.paused() && this._handle.pause();
      }, this._onCsvComplete = function() {
        I.push(null);
      }, M.step = k(this._onCsvData, this), M.complete = k(this._onCsvComplete, this), y.call(this, M), this._nextChunk = function() {
        T && L.length === 1 && (this._finished = !0), L.length ? L.shift()() : R = !0;
      }, this._addToParseQueue = function(D, W) {
        L.push(k(function() {
          if (this.parseChunk(typeof D == "string" ? D : D.toString(M.encoding)), S(W))
            return W();
        }, this)), R && (R = !1, this._nextChunk());
      }, this._onRead = function() {
        this._handle.paused() && this._handle.resume();
      }, this._onWrite = function(D, W, q) {
        this._addToParseQueue(D, q);
      }, this._onWriteComplete = function() {
        T = !0, this._addToParseQueue("");
      }, this.getStream = function() {
        return I;
      }, I = new m({
        readableObjectMode: !0,
        decodeStrings: !1,
        read: k(this._onRead, this),
        write: k(this._onWrite, this)
      }), I.once("finish", k(this._onWriteComplete, this));
    }
    typeof PAPA_BROWSER_CONTEXT > "u" && (E.prototype = Object.create(y.prototype), E.prototype.constructor = E);
    function C(g) {
      var m = Math.pow(2, 53), M = -m, R = /^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/, T = /^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/, L = this, I = 0, D = 0, W, q, A = !1, N = !1, Z, O = [], B = {
        // The last results returned from the parser
        data: [],
        errors: [],
        meta: {}
      };
      if (S(g.step)) {
        var Et = g.step;
        g.step = function(z) {
          if (B = z, rt())
            et();
          else {
            if (et(), B.data.length === 0)
              return;
            I += z.data.length, g.preview && I > g.preview ? q.abort() : (B.data = B.data[0], Et(B, L));
          }
        };
      }
      this.parse = function(z, U, K) {
        var st = g.quoteChar || '"';
        if (g.newline || (g.newline = this.guessLineEndings(z, st)), Z = !1, g.delimiter)
          S(g.delimiter) && (g.delimiter = g.delimiter(z), B.meta.delimiter = g.delimiter);
        else {
          var P = jt(z, g.newline, g.skipEmptyLines, g.comments, g.delimitersToGuess);
          P.successful ? g.delimiter = P.bestDelimiter : (Z = !0, g.delimiter = h.DefaultDelimiter), B.meta.delimiter = g.delimiter;
        }
        var tt = b(g);
        return g.preview && g.header && tt.preview++, W = z, q = new V(tt), B = q.parse(W, U, K), et(), A ? { meta: { paused: !0 } } : B || { meta: { paused: !1 } };
      }, this.paused = function() {
        return A;
      }, this.pause = function() {
        A = !0, q.abort(), W = S(g.chunk) ? "" : W.substring(q.getCharIndex());
      }, this.resume = function() {
        L.streamer._halted ? (A = !1, L.streamer.parseChunk(W, !0)) : setTimeout(L.resume, 3);
      }, this.aborted = function() {
        return N;
      }, this.abort = function() {
        N = !0, q.abort(), B.meta.aborted = !0, S(g.complete) && g.complete(B), W = "";
      }, this.guessLineEndings = function(z, U) {
        z = z.substring(0, 1024 * 1024);
        var K = new RegExp(x(U) + "([^]*?)" + x(U), "gm");
        z = z.replace(K, "");
        var st = z.split("\r"), P = z.split(`
`), tt = P.length > 1 && P[0].length < st[0].length;
        if (st.length === 1 || tt)
          return `
`;
        for (var ht = 0, ot = 0; ot < st.length; ot++)
          st[ot][0] === `
` && ht++;
        return ht >= st.length / 2 ? `\r
` : "\r";
      };
      function J(z) {
        return g.skipEmptyLines === "greedy" ? z.join("").trim() === "" : z.length === 1 && z[0].length === 0;
      }
      function X(z) {
        if (R.test(z)) {
          var U = parseFloat(z);
          if (U > M && U < m)
            return !0;
        }
        return !1;
      }
      function et() {
        return B && Z && (vt("Delimiter", "UndetectableDelimiter", "Unable to auto-detect delimiting character; defaulted to '" + h.DefaultDelimiter + "'"), Z = !1), g.skipEmptyLines && (B.data = B.data.filter(function(z) {
          return !J(z);
        })), rt() && ct(), G();
      }
      function rt() {
        return g.header && O.length === 0;
      }
      function ct() {
        if (!B)
          return;
        function z(K, st) {
          S(g.transformHeader) && (K = g.transformHeader(K, st)), O.push(K);
        }
        if (Array.isArray(B.data[0])) {
          for (var U = 0; rt() && U < B.data.length; U++)
            B.data[U].forEach(z);
          B.data.splice(0, 1);
        } else
          B.data.forEach(z);
      }
      function it(z) {
        return g.dynamicTypingFunction && g.dynamicTyping[z] === void 0 && (g.dynamicTyping[z] = g.dynamicTypingFunction(z)), (g.dynamicTyping[z] || g.dynamicTyping) === !0;
      }
      function mt(z, U) {
        return it(z) ? U === "true" || U === "TRUE" ? !0 : U === "false" || U === "FALSE" ? !1 : X(U) ? parseFloat(U) : T.test(U) ? new Date(U) : U === "" ? null : U : U;
      }
      function G() {
        if (!B || !g.header && !g.dynamicTyping && !g.transform)
          return B;
        function z(K, st) {
          var P = g.header ? {} : [], tt;
          for (tt = 0; tt < K.length; tt++) {
            var ht = tt, ot = K[tt];
            g.header && (ht = tt >= O.length ? "__parsed_extra" : O[tt]), g.transform && (ot = g.transform(ot, ht)), ot = mt(ht, ot), ht === "__parsed_extra" ? (P[ht] = P[ht] || [], P[ht].push(ot)) : P[ht] = ot;
          }
          return g.header && (tt > O.length ? vt("FieldMismatch", "TooManyFields", "Too many fields: expected " + O.length + " fields but parsed " + tt, D + st) : tt < O.length && vt("FieldMismatch", "TooFewFields", "Too few fields: expected " + O.length + " fields but parsed " + tt, D + st)), P;
        }
        var U = 1;
        return !B.data.length || Array.isArray(B.data[0]) ? (B.data = B.data.map(z), U = B.data.length) : B.data = z(B.data, 0), g.header && B.meta && (B.meta.fields = O), D += U, B;
      }
      function jt(z, U, K, st, P) {
        var tt, ht, ot, qt;
        P = P || [",", "	", "|", ";", h.RECORD_SEP, h.UNIT_SEP];
        for (var _t = 0; _t < P.length; _t++) {
          var Wt = P[_t], $t = 0, Tt = 0, at = 0;
          ot = void 0;
          for (var bt = new V({
            comments: st,
            delimiter: Wt,
            newline: U,
            preview: 10
          }).parse(z), ut = 0; ut < bt.data.length; ut++) {
            if (K && J(bt.data[ut])) {
              at++;
              continue;
            }
            var pt = bt.data[ut].length;
            if (Tt += pt, typeof ot > "u") {
              ot = pt;
              continue;
            } else pt > 0 && ($t += Math.abs(pt - ot), ot = pt);
          }
          bt.data.length > 0 && (Tt /= bt.data.length - at), (typeof ht > "u" || $t <= ht) && (typeof qt > "u" || Tt > qt) && Tt > 1.99 && (ht = $t, tt = Wt, qt = Tt);
        }
        return g.delimiter = tt, {
          successful: !!tt,
          bestDelimiter: tt
        };
      }
      function vt(z, U, K, st) {
        var P = {
          type: z,
          code: U,
          message: K
        };
        st !== void 0 && (P.row = st), B.errors.push(P);
      }
    }
    function x(g) {
      return g.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }
    function V(g) {
      g = g || {};
      var m = g.delimiter, M = g.newline, R = g.comments, T = g.step, L = g.preview, I = g.fastMode, D, W = null, q = !1;
      g.quoteChar === void 0 || g.quoteChar === null ? D = '"' : D = g.quoteChar;
      var A = D;
      if (g.escapeChar !== void 0 && (A = g.escapeChar), (typeof m != "string" || h.BAD_DELIMITERS.indexOf(m) > -1) && (m = ","), R === m)
        throw new Error("Comment character same as delimiter");
      R === !0 ? R = "#" : (typeof R != "string" || h.BAD_DELIMITERS.indexOf(R) > -1) && (R = !1), M !== `
` && M !== "\r" && M !== `\r
` && (M = `
`);
      var N = 0, Z = !1;
      this.parse = function(O, B, Et) {
        if (typeof O != "string")
          throw new Error("Input must be a string");
        var J = O.length, X = m.length, et = M.length, rt = R.length, ct = S(T);
        N = 0;
        var it = [], mt = [], G = [], jt = 0;
        if (!O)
          return at();
        if (I || I !== !1 && O.indexOf(D) === -1) {
          for (var vt = O.split(M), z = 0; z < vt.length; z++) {
            if (G = vt[z], N += G.length, z !== vt.length - 1)
              N += M.length;
            else if (Et)
              return at();
            if (!(R && G.substring(0, rt) === R)) {
              if (ct) {
                if (it = [], _t(G.split(m)), bt(), Z)
                  return at();
              } else
                _t(G.split(m));
              if (L && z >= L)
                return it = it.slice(0, L), at(!0);
            }
          }
          return at();
        }
        for (var U = O.indexOf(m, N), K = O.indexOf(M, N), st = new RegExp(x(A) + x(D), "g"), P = O.indexOf(D, N); ; ) {
          if (O[N] === D) {
            for (P = N, N++; ; ) {
              if (P = O.indexOf(D, P + 1), P === -1)
                return Et || mt.push({
                  type: "Quotes",
                  code: "MissingQuotes",
                  message: "Quoted field unterminated",
                  row: it.length,
                  // row has yet to be inserted
                  index: N
                }), $t();
              if (P === J - 1) {
                var tt = O.substring(N, P).replace(st, D);
                return $t(tt);
              }
              if (D === A && O[P + 1] === A) {
                P++;
                continue;
              }
              if (!(D !== A && P !== 0 && O[P - 1] === A)) {
                U !== -1 && U < P + 1 && (U = O.indexOf(m, P + 1)), K !== -1 && K < P + 1 && (K = O.indexOf(M, P + 1));
                var ht = K === -1 ? U : Math.min(U, K), ot = Wt(ht);
                if (O.substr(P + 1 + ot, X) === m) {
                  G.push(O.substring(N, P).replace(st, D)), N = P + 1 + ot + X, O[P + 1 + ot + X] !== D && (P = O.indexOf(D, N)), U = O.indexOf(m, N), K = O.indexOf(M, N);
                  break;
                }
                var qt = Wt(K);
                if (O.substring(P + 1 + qt, P + 1 + qt + et) === M) {
                  if (G.push(O.substring(N, P).replace(st, D)), Tt(P + 1 + qt + et), U = O.indexOf(m, N), P = O.indexOf(D, N), ct && (bt(), Z))
                    return at();
                  if (L && it.length >= L)
                    return at(!0);
                  break;
                }
                mt.push({
                  type: "Quotes",
                  code: "InvalidQuotes",
                  message: "Trailing quote on quoted field is malformed",
                  row: it.length,
                  // row has yet to be inserted
                  index: N
                }), P++;
              }
            }
            continue;
          }
          if (R && G.length === 0 && O.substring(N, N + rt) === R) {
            if (K === -1)
              return at();
            N = K + et, K = O.indexOf(M, N), U = O.indexOf(m, N);
            continue;
          }
          if (U !== -1 && (U < K || K === -1)) {
            G.push(O.substring(N, U)), N = U + X, U = O.indexOf(m, N);
            continue;
          }
          if (K !== -1) {
            if (G.push(O.substring(N, K)), Tt(K + et), ct && (bt(), Z))
              return at();
            if (L && it.length >= L)
              return at(!0);
            continue;
          }
          break;
        }
        return $t();
        function _t(ut) {
          it.push(ut), jt = N;
        }
        function Wt(ut) {
          var pt = 0;
          if (ut !== -1) {
            var Ct = O.substring(P + 1, ut);
            Ct && Ct.trim() === "" && (pt = Ct.length);
          }
          return pt;
        }
        function $t(ut) {
          return Et || (typeof ut > "u" && (ut = O.substring(N)), G.push(ut), N = J, _t(G), ct && bt()), at();
        }
        function Tt(ut) {
          N = ut, _t(G), G = [], K = O.indexOf(M, N);
        }
        function at(ut) {
          if (g.header && !B && it.length && !q) {
            const pt = it[0], Ct = /* @__PURE__ */ Object.create(null), se = new Set(pt);
            let we = !1;
            for (let xt = 0; xt < pt.length; xt++) {
              let Mt = pt[xt];
              if (S(g.transformHeader) && (Mt = g.transformHeader(Mt, xt)), !Ct[Mt])
                Ct[Mt] = 1, pt[xt] = Mt;
              else {
                let Bt, de = Ct[Mt];
                do
                  Bt = `${Mt}_${de}`, de++;
                while (se.has(Bt));
                se.add(Bt), pt[xt] = Bt, Ct[Mt]++, we = !0, W === null && (W = {}), W[Bt] = Mt;
              }
              se.add(Mt);
            }
            we && console.warn("Duplicate headers found and renamed."), q = !0;
          }
          return {
            data: it,
            errors: mt,
            meta: {
              delimiter: m,
              linebreak: M,
              aborted: Z,
              truncated: !!ut,
              cursor: jt + (B || 0),
              renamedHeaders: W
            }
          };
        }
        function bt() {
          T(at()), it = [], mt = [];
        }
      }, this.abort = function() {
        Z = !0;
      }, this.getCharIndex = function() {
        return N;
      };
    }
    function H() {
      if (!h.WORKERS_SUPPORTED)
        return !1;
      var g = s(), m = new t.Worker(g);
      return m.onmessage = $, m.id = u++, l[m.id] = m, m;
    }
    function $(g) {
      var m = g.data, M = l[m.workerId], R = !1;
      if (m.error)
        M.userError(m.error, m.file);
      else if (m.results && m.results.data) {
        var T = function() {
          R = !0, F(m.workerId, { data: [], errors: [], meta: { aborted: !0 } });
        }, L = {
          abort: T,
          pause: Y,
          resume: Y
        };
        if (S(M.userStep)) {
          for (var I = 0; I < m.results.data.length && (M.userStep({
            data: m.results.data[I],
            errors: m.results.errors,
            meta: m.results.meta
          }, L), !R); I++)
            ;
          delete m.results;
        } else S(M.userChunk) && (M.userChunk(m.results, L, m.file), delete m.results);
      }
      m.finished && !R && F(m.workerId, m.results);
    }
    function F(g, m) {
      var M = l[g];
      S(M.userComplete) && M.userComplete(m), M.terminate(), delete l[g];
    }
    function Y() {
      throw new Error("Not implemented.");
    }
    function p(g) {
      var m = g.data;
      if (typeof h.WORKER_ID > "u" && m && (h.WORKER_ID = m.workerId), typeof m.input == "string")
        t.postMessage({
          workerId: h.WORKER_ID,
          results: h.parse(m.input, m.config),
          finished: !0
        });
      else if (t.File && m.input instanceof File || m.input instanceof Object) {
        var M = h.parse(m.input, m.config);
        M && t.postMessage({
          workerId: h.WORKER_ID,
          results: M,
          finished: !0
        });
      }
    }
    function b(g) {
      if (typeof g != "object" || g === null)
        return g;
      var m = Array.isArray(g) ? [] : {};
      for (var M in g)
        m[M] = b(g[M]);
      return m;
    }
    function k(g, m) {
      return function() {
        g.apply(m, arguments);
      };
    }
    function S(g) {
      return typeof g == "function";
    }
    return h;
  });
})(je);
var Xe = je.exports;
const Ze = /* @__PURE__ */ Ye(Xe), Ge = Object.prototype.toString;
function Ot(o) {
  const r = Ge.call(o);
  return r.endsWith("Array]") && !r.includes("Big");
}
const He = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  isAnyArray: Ot
}, Symbol.toStringTag, { value: "Module" }));
function _e(o, r) {
  if (!Ot(o) || !Ot(r))
    throw new TypeError("x and y must be arrays");
  if (o.length !== r.length)
    throw new RangeError("x and y arrays must have the same length");
}
class fe {
  constructor() {
    if (new.target === fe)
      throw new Error("BaseRegression must be subclassed");
  }
  predict(r) {
    if (typeof r == "number")
      return this._predict(r);
    if (Ot(r)) {
      const e = [];
      for (const t of r)
        e.push(this._predict(t));
      return e;
    } else
      throw new TypeError("x must be a number or array");
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _predict(r) {
    throw new Error("_predict must be implemented");
  }
  train() {
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  toString(r) {
    return "";
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  toLaTeX(r) {
    return "";
  }
  /**
   * Return the correlation coefficient of determination (r) and chi-square.
   * @param x - explanatory variable
   * @param y - response variable
   * @return - Object with further statistics.
   */
  score(r, e) {
    _e(r, e);
    const t = r.length, s = new Array(t);
    for (let y = 0; y < t; y++)
      s[y] = this._predict(r[y]);
    let n = 0, i = 0, l = 0, u = 0, h = 0, c = 0, a = 0;
    for (let y = 0; y < t; y++)
      n += s[y], i += e[y], h += s[y] * s[y], c += e[y] * e[y], a += s[y] * e[y], e[y] !== 0 && (l += (e[y] - s[y]) * (e[y] - s[y]) / e[y]), u += (e[y] - s[y]) * (e[y] - s[y]);
    const d = (t * a - n * i) / Math.sqrt((t * h - n * n) * (t * c - i * i));
    return {
      r: d,
      r2: d * d,
      chi2: l,
      rmsd: Math.sqrt(u / t)
    };
  }
}
function le(o, r) {
  return o < 0 ? (o = 0 - o, typeof r == "number" ? `- ${o.toPrecision(r)}` : `- ${o.toString()}`) : typeof r == "number" ? o.toPrecision(r) : o.toString();
}
var Q = {};
const tr = /* @__PURE__ */ te(He);
function er(o) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  if (!Ot(o))
    throw new TypeError("input must be an array");
  if (o.length === 0)
    throw new TypeError("input must not be empty");
  var e = r.fromIndex, t = e === void 0 ? 0 : e, s = r.toIndex, n = s === void 0 ? o.length : s;
  if (t < 0 || t >= o.length || !Number.isInteger(t))
    throw new Error("fromIndex must be a positive integer smaller than length");
  if (n <= t || n > o.length || !Number.isInteger(n))
    throw new Error("toIndex must be an integer greater than fromIndex and at most equal to length");
  for (var i = o[t], l = t + 1; l < n; l++)
    o[l] > i && (i = o[l]);
  return i;
}
function rr(o) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  if (!Ot(o))
    throw new TypeError("input must be an array");
  if (o.length === 0)
    throw new TypeError("input must not be empty");
  var e = r.fromIndex, t = e === void 0 ? 0 : e, s = r.toIndex, n = s === void 0 ? o.length : s;
  if (t < 0 || t >= o.length || !Number.isInteger(t))
    throw new Error("fromIndex must be a positive integer smaller than length");
  if (n <= t || n > o.length || !Number.isInteger(n))
    throw new Error("toIndex must be an integer greater than fromIndex and at most equal to length");
  for (var i = o[t], l = t + 1; l < n; l++)
    o[l] < i && (i = o[l]);
  return i;
}
function sr(o) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  if (Ot(o)) {
    if (o.length === 0)
      throw new TypeError("input must not be empty");
  } else throw new TypeError("input must be an array");
  var e;
  if (r.output !== void 0) {
    if (!Ot(r.output))
      throw new TypeError("output option must be an array if specified");
    e = r.output;
  } else
    e = new Array(o.length);
  var t = rr(o), s = er(o);
  if (t === s)
    throw new RangeError("minimum and maximum input values are equal. Cannot rescale a constant array");
  var n = r.min, i = n === void 0 ? r.autoMinMax ? t : 0 : n, l = r.max, u = l === void 0 ? r.autoMinMax ? s : 1 : l;
  if (i >= u)
    throw new RangeError("min option must be smaller than max option");
  for (var h = (u - i) / (s - t), c = 0; c < o.length; c++)
    e[c] = (o[c] - t) * h + i;
  return e;
}
const nr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: sr
}, Symbol.toStringTag, { value: "Module" })), or = /* @__PURE__ */ te(nr);
Object.defineProperty(Q, "__esModule", { value: !0 });
var gt = tr, Se = or;
const Jt = " ".repeat(2), Te = " ".repeat(4);
function ir() {
  return Ce(this);
}
function Ce(o, r = {}) {
  const {
    maxRows: e = 15,
    maxColumns: t = 10,
    maxNumSize: s = 8,
    padMinus: n = "auto"
  } = r;
  return `${o.constructor.name} {
${Jt}[
${Te}${lr(o, e, t, s, n)}
${Jt}]
${Jt}rows: ${o.rows}
${Jt}columns: ${o.columns}
}`;
}
function lr(o, r, e, t, s) {
  const { rows: n, columns: i } = o, l = Math.min(n, r), u = Math.min(i, e), h = [];
  if (s === "auto") {
    s = !1;
    t: for (let c = 0; c < l; c++)
      for (let a = 0; a < u; a++)
        if (o.get(c, a) < 0) {
          s = !0;
          break t;
        }
  }
  for (let c = 0; c < l; c++) {
    let a = [];
    for (let d = 0; d < u; d++)
      a.push(hr(o.get(c, d), t, s));
    h.push(`${a.join(" ")}`);
  }
  return u !== i && (h[h.length - 1] += ` ... ${i - e} more columns`), l !== n && h.push(`... ${n - r} more rows`), h.join(`
${Te}`);
}
function hr(o, r, e) {
  return (o >= 0 && e ? ` ${be(o, r - 1)}` : be(o, r)).padEnd(r);
}
function be(o, r) {
  let e = o.toString();
  if (e.length <= r) return e;
  let t = o.toFixed(r);
  if (t.length > r && (t = o.toFixed(Math.max(0, r - (t.length - r)))), t.length <= r && !t.startsWith("0.000") && !t.startsWith("-0.000"))
    return t;
  let s = o.toExponential(r);
  return s.length > r && (s = o.toExponential(Math.max(0, r - (s.length - r)))), s.slice(0);
}
function ur(o, r) {
  o.prototype.add = function(t) {
    return typeof t == "number" ? this.addS(t) : this.addM(t);
  }, o.prototype.addS = function(t) {
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) + t);
    return this;
  }, o.prototype.addM = function(t) {
    if (t = r.checkMatrix(t), this.rows !== t.rows || this.columns !== t.columns)
      throw new RangeError("Matrices dimensions must be equal");
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) + t.get(s, n));
    return this;
  }, o.add = function(t, s) {
    return new r(t).add(s);
  }, o.prototype.sub = function(t) {
    return typeof t == "number" ? this.subS(t) : this.subM(t);
  }, o.prototype.subS = function(t) {
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) - t);
    return this;
  }, o.prototype.subM = function(t) {
    if (t = r.checkMatrix(t), this.rows !== t.rows || this.columns !== t.columns)
      throw new RangeError("Matrices dimensions must be equal");
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) - t.get(s, n));
    return this;
  }, o.sub = function(t, s) {
    return new r(t).sub(s);
  }, o.prototype.subtract = o.prototype.sub, o.prototype.subtractS = o.prototype.subS, o.prototype.subtractM = o.prototype.subM, o.subtract = o.sub, o.prototype.mul = function(t) {
    return typeof t == "number" ? this.mulS(t) : this.mulM(t);
  }, o.prototype.mulS = function(t) {
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) * t);
    return this;
  }, o.prototype.mulM = function(t) {
    if (t = r.checkMatrix(t), this.rows !== t.rows || this.columns !== t.columns)
      throw new RangeError("Matrices dimensions must be equal");
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) * t.get(s, n));
    return this;
  }, o.mul = function(t, s) {
    return new r(t).mul(s);
  }, o.prototype.multiply = o.prototype.mul, o.prototype.multiplyS = o.prototype.mulS, o.prototype.multiplyM = o.prototype.mulM, o.multiply = o.mul, o.prototype.div = function(t) {
    return typeof t == "number" ? this.divS(t) : this.divM(t);
  }, o.prototype.divS = function(t) {
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) / t);
    return this;
  }, o.prototype.divM = function(t) {
    if (t = r.checkMatrix(t), this.rows !== t.rows || this.columns !== t.columns)
      throw new RangeError("Matrices dimensions must be equal");
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) / t.get(s, n));
    return this;
  }, o.div = function(t, s) {
    return new r(t).div(s);
  }, o.prototype.divide = o.prototype.div, o.prototype.divideS = o.prototype.divS, o.prototype.divideM = o.prototype.divM, o.divide = o.div, o.prototype.mod = function(t) {
    return typeof t == "number" ? this.modS(t) : this.modM(t);
  }, o.prototype.modS = function(t) {
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) % t);
    return this;
  }, o.prototype.modM = function(t) {
    if (t = r.checkMatrix(t), this.rows !== t.rows || this.columns !== t.columns)
      throw new RangeError("Matrices dimensions must be equal");
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) % t.get(s, n));
    return this;
  }, o.mod = function(t, s) {
    return new r(t).mod(s);
  }, o.prototype.modulus = o.prototype.mod, o.prototype.modulusS = o.prototype.modS, o.prototype.modulusM = o.prototype.modM, o.modulus = o.mod, o.prototype.and = function(t) {
    return typeof t == "number" ? this.andS(t) : this.andM(t);
  }, o.prototype.andS = function(t) {
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) & t);
    return this;
  }, o.prototype.andM = function(t) {
    if (t = r.checkMatrix(t), this.rows !== t.rows || this.columns !== t.columns)
      throw new RangeError("Matrices dimensions must be equal");
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) & t.get(s, n));
    return this;
  }, o.and = function(t, s) {
    return new r(t).and(s);
  }, o.prototype.or = function(t) {
    return typeof t == "number" ? this.orS(t) : this.orM(t);
  }, o.prototype.orS = function(t) {
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) | t);
    return this;
  }, o.prototype.orM = function(t) {
    if (t = r.checkMatrix(t), this.rows !== t.rows || this.columns !== t.columns)
      throw new RangeError("Matrices dimensions must be equal");
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) | t.get(s, n));
    return this;
  }, o.or = function(t, s) {
    return new r(t).or(s);
  }, o.prototype.xor = function(t) {
    return typeof t == "number" ? this.xorS(t) : this.xorM(t);
  }, o.prototype.xorS = function(t) {
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) ^ t);
    return this;
  }, o.prototype.xorM = function(t) {
    if (t = r.checkMatrix(t), this.rows !== t.rows || this.columns !== t.columns)
      throw new RangeError("Matrices dimensions must be equal");
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) ^ t.get(s, n));
    return this;
  }, o.xor = function(t, s) {
    return new r(t).xor(s);
  }, o.prototype.leftShift = function(t) {
    return typeof t == "number" ? this.leftShiftS(t) : this.leftShiftM(t);
  }, o.prototype.leftShiftS = function(t) {
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) << t);
    return this;
  }, o.prototype.leftShiftM = function(t) {
    if (t = r.checkMatrix(t), this.rows !== t.rows || this.columns !== t.columns)
      throw new RangeError("Matrices dimensions must be equal");
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) << t.get(s, n));
    return this;
  }, o.leftShift = function(t, s) {
    return new r(t).leftShift(s);
  }, o.prototype.signPropagatingRightShift = function(t) {
    return typeof t == "number" ? this.signPropagatingRightShiftS(t) : this.signPropagatingRightShiftM(t);
  }, o.prototype.signPropagatingRightShiftS = function(t) {
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) >> t);
    return this;
  }, o.prototype.signPropagatingRightShiftM = function(t) {
    if (t = r.checkMatrix(t), this.rows !== t.rows || this.columns !== t.columns)
      throw new RangeError("Matrices dimensions must be equal");
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) >> t.get(s, n));
    return this;
  }, o.signPropagatingRightShift = function(t, s) {
    return new r(t).signPropagatingRightShift(s);
  }, o.prototype.rightShift = function(t) {
    return typeof t == "number" ? this.rightShiftS(t) : this.rightShiftM(t);
  }, o.prototype.rightShiftS = function(t) {
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) >>> t);
    return this;
  }, o.prototype.rightShiftM = function(t) {
    if (t = r.checkMatrix(t), this.rows !== t.rows || this.columns !== t.columns)
      throw new RangeError("Matrices dimensions must be equal");
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) >>> t.get(s, n));
    return this;
  }, o.rightShift = function(t, s) {
    return new r(t).rightShift(s);
  }, o.prototype.zeroFillRightShift = o.prototype.rightShift, o.prototype.zeroFillRightShiftS = o.prototype.rightShiftS, o.prototype.zeroFillRightShiftM = o.prototype.rightShiftM, o.zeroFillRightShift = o.rightShift, o.prototype.not = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, ~this.get(t, s));
    return this;
  }, o.not = function(t) {
    return new r(t).not();
  }, o.prototype.abs = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.abs(this.get(t, s)));
    return this;
  }, o.abs = function(t) {
    return new r(t).abs();
  }, o.prototype.acos = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.acos(this.get(t, s)));
    return this;
  }, o.acos = function(t) {
    return new r(t).acos();
  }, o.prototype.acosh = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.acosh(this.get(t, s)));
    return this;
  }, o.acosh = function(t) {
    return new r(t).acosh();
  }, o.prototype.asin = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.asin(this.get(t, s)));
    return this;
  }, o.asin = function(t) {
    return new r(t).asin();
  }, o.prototype.asinh = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.asinh(this.get(t, s)));
    return this;
  }, o.asinh = function(t) {
    return new r(t).asinh();
  }, o.prototype.atan = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.atan(this.get(t, s)));
    return this;
  }, o.atan = function(t) {
    return new r(t).atan();
  }, o.prototype.atanh = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.atanh(this.get(t, s)));
    return this;
  }, o.atanh = function(t) {
    return new r(t).atanh();
  }, o.prototype.cbrt = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.cbrt(this.get(t, s)));
    return this;
  }, o.cbrt = function(t) {
    return new r(t).cbrt();
  }, o.prototype.ceil = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.ceil(this.get(t, s)));
    return this;
  }, o.ceil = function(t) {
    return new r(t).ceil();
  }, o.prototype.clz32 = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.clz32(this.get(t, s)));
    return this;
  }, o.clz32 = function(t) {
    return new r(t).clz32();
  }, o.prototype.cos = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.cos(this.get(t, s)));
    return this;
  }, o.cos = function(t) {
    return new r(t).cos();
  }, o.prototype.cosh = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.cosh(this.get(t, s)));
    return this;
  }, o.cosh = function(t) {
    return new r(t).cosh();
  }, o.prototype.exp = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.exp(this.get(t, s)));
    return this;
  }, o.exp = function(t) {
    return new r(t).exp();
  }, o.prototype.expm1 = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.expm1(this.get(t, s)));
    return this;
  }, o.expm1 = function(t) {
    return new r(t).expm1();
  }, o.prototype.floor = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.floor(this.get(t, s)));
    return this;
  }, o.floor = function(t) {
    return new r(t).floor();
  }, o.prototype.fround = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.fround(this.get(t, s)));
    return this;
  }, o.fround = function(t) {
    return new r(t).fround();
  }, o.prototype.log = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.log(this.get(t, s)));
    return this;
  }, o.log = function(t) {
    return new r(t).log();
  }, o.prototype.log1p = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.log1p(this.get(t, s)));
    return this;
  }, o.log1p = function(t) {
    return new r(t).log1p();
  }, o.prototype.log10 = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.log10(this.get(t, s)));
    return this;
  }, o.log10 = function(t) {
    return new r(t).log10();
  }, o.prototype.log2 = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.log2(this.get(t, s)));
    return this;
  }, o.log2 = function(t) {
    return new r(t).log2();
  }, o.prototype.round = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.round(this.get(t, s)));
    return this;
  }, o.round = function(t) {
    return new r(t).round();
  }, o.prototype.sign = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.sign(this.get(t, s)));
    return this;
  }, o.sign = function(t) {
    return new r(t).sign();
  }, o.prototype.sin = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.sin(this.get(t, s)));
    return this;
  }, o.sin = function(t) {
    return new r(t).sin();
  }, o.prototype.sinh = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.sinh(this.get(t, s)));
    return this;
  }, o.sinh = function(t) {
    return new r(t).sinh();
  }, o.prototype.sqrt = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.sqrt(this.get(t, s)));
    return this;
  }, o.sqrt = function(t) {
    return new r(t).sqrt();
  }, o.prototype.tan = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.tan(this.get(t, s)));
    return this;
  }, o.tan = function(t) {
    return new r(t).tan();
  }, o.prototype.tanh = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.tanh(this.get(t, s)));
    return this;
  }, o.tanh = function(t) {
    return new r(t).tanh();
  }, o.prototype.trunc = function() {
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.set(t, s, Math.trunc(this.get(t, s)));
    return this;
  }, o.trunc = function(t) {
    return new r(t).trunc();
  }, o.pow = function(t, s) {
    return new r(t).pow(s);
  }, o.prototype.pow = function(t) {
    return typeof t == "number" ? this.powS(t) : this.powM(t);
  }, o.prototype.powS = function(t) {
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) ** t);
    return this;
  }, o.prototype.powM = function(t) {
    if (t = r.checkMatrix(t), this.rows !== t.rows || this.columns !== t.columns)
      throw new RangeError("Matrices dimensions must be equal");
    for (let s = 0; s < this.rows; s++)
      for (let n = 0; n < this.columns; n++)
        this.set(s, n, this.get(s, n) ** t.get(s, n));
    return this;
  };
}
function dt(o, r, e) {
  let t = e ? o.rows : o.rows - 1;
  if (r < 0 || r > t)
    throw new RangeError("Row index out of range");
}
function yt(o, r, e) {
  let t = e ? o.columns : o.columns - 1;
  if (r < 0 || r > t)
    throw new RangeError("Column index out of range");
}
function Lt(o, r) {
  if (r.to1DArray && (r = r.to1DArray()), r.length !== o.columns)
    throw new RangeError(
      "vector size must be the same as the number of columns"
    );
  return r;
}
function Vt(o, r) {
  if (r.to1DArray && (r = r.to1DArray()), r.length !== o.rows)
    throw new RangeError("vector size must be the same as the number of rows");
  return r;
}
function ce(o, r) {
  if (!gt.isAnyArray(r))
    throw new TypeError("row indices must be an array");
  for (let e = 0; e < r.length; e++)
    if (r[e] < 0 || r[e] >= o.rows)
      throw new RangeError("row indices are out of range");
}
function me(o, r) {
  if (!gt.isAnyArray(r))
    throw new TypeError("column indices must be an array");
  for (let e = 0; e < r.length; e++)
    if (r[e] < 0 || r[e] >= o.columns)
      throw new RangeError("column indices are out of range");
}
function he(o, r, e, t, s) {
  if (arguments.length !== 5)
    throw new RangeError("expected 4 arguments");
  if (Yt("startRow", r), Yt("endRow", e), Yt("startColumn", t), Yt("endColumn", s), r > e || t > s || r < 0 || r >= o.rows || e < 0 || e >= o.rows || t < 0 || t >= o.columns || s < 0 || s >= o.columns)
    throw new RangeError("Submatrix indices are out of range");
}
function ee(o, r = 0) {
  let e = [];
  for (let t = 0; t < o; t++)
    e.push(r);
  return e;
}
function Yt(o, r) {
  if (typeof r != "number")
    throw new TypeError(`${o} must be a number`);
}
function Pt(o) {
  if (o.isEmpty())
    throw new Error("Empty matrix has no elements to index");
}
function ar(o) {
  let r = ee(o.rows);
  for (let e = 0; e < o.rows; ++e)
    for (let t = 0; t < o.columns; ++t)
      r[e] += o.get(e, t);
  return r;
}
function fr(o) {
  let r = ee(o.columns);
  for (let e = 0; e < o.rows; ++e)
    for (let t = 0; t < o.columns; ++t)
      r[t] += o.get(e, t);
  return r;
}
function cr(o) {
  let r = 0;
  for (let e = 0; e < o.rows; e++)
    for (let t = 0; t < o.columns; t++)
      r += o.get(e, t);
  return r;
}
function mr(o) {
  let r = ee(o.rows, 1);
  for (let e = 0; e < o.rows; ++e)
    for (let t = 0; t < o.columns; ++t)
      r[e] *= o.get(e, t);
  return r;
}
function pr(o) {
  let r = ee(o.columns, 1);
  for (let e = 0; e < o.rows; ++e)
    for (let t = 0; t < o.columns; ++t)
      r[t] *= o.get(e, t);
  return r;
}
function gr(o) {
  let r = 1;
  for (let e = 0; e < o.rows; e++)
    for (let t = 0; t < o.columns; t++)
      r *= o.get(e, t);
  return r;
}
function wr(o, r, e) {
  const t = o.rows, s = o.columns, n = [];
  for (let i = 0; i < t; i++) {
    let l = 0, u = 0, h = 0;
    for (let c = 0; c < s; c++)
      h = o.get(i, c) - e[i], l += h, u += h * h;
    r ? n.push((u - l * l / s) / (s - 1)) : n.push((u - l * l / s) / s);
  }
  return n;
}
function dr(o, r, e) {
  const t = o.rows, s = o.columns, n = [];
  for (let i = 0; i < s; i++) {
    let l = 0, u = 0, h = 0;
    for (let c = 0; c < t; c++)
      h = o.get(c, i) - e[i], l += h, u += h * h;
    r ? n.push((u - l * l / t) / (t - 1)) : n.push((u - l * l / t) / t);
  }
  return n;
}
function yr(o, r, e) {
  const t = o.rows, s = o.columns, n = t * s;
  let i = 0, l = 0, u = 0;
  for (let h = 0; h < t; h++)
    for (let c = 0; c < s; c++)
      u = o.get(h, c) - e, i += u, l += u * u;
  return r ? (l - i * i / n) / (n - 1) : (l - i * i / n) / n;
}
function vr(o, r) {
  for (let e = 0; e < o.rows; e++)
    for (let t = 0; t < o.columns; t++)
      o.set(e, t, o.get(e, t) - r[e]);
}
function Sr(o, r) {
  for (let e = 0; e < o.rows; e++)
    for (let t = 0; t < o.columns; t++)
      o.set(e, t, o.get(e, t) - r[t]);
}
function br(o, r) {
  for (let e = 0; e < o.rows; e++)
    for (let t = 0; t < o.columns; t++)
      o.set(e, t, o.get(e, t) - r);
}
function Mr(o) {
  const r = [];
  for (let e = 0; e < o.rows; e++) {
    let t = 0;
    for (let s = 0; s < o.columns; s++)
      t += o.get(e, s) ** 2 / (o.columns - 1);
    r.push(Math.sqrt(t));
  }
  return r;
}
function Er(o, r) {
  for (let e = 0; e < o.rows; e++)
    for (let t = 0; t < o.columns; t++)
      o.set(e, t, o.get(e, t) / r[e]);
}
function kr(o) {
  const r = [];
  for (let e = 0; e < o.columns; e++) {
    let t = 0;
    for (let s = 0; s < o.rows; s++)
      t += o.get(s, e) ** 2 / (o.rows - 1);
    r.push(Math.sqrt(t));
  }
  return r;
}
function Rr(o, r) {
  for (let e = 0; e < o.rows; e++)
    for (let t = 0; t < o.columns; t++)
      o.set(e, t, o.get(e, t) / r[t]);
}
function jr(o) {
  const r = o.size - 1;
  let e = 0;
  for (let t = 0; t < o.columns; t++)
    for (let s = 0; s < o.rows; s++)
      e += o.get(s, t) ** 2 / r;
  return Math.sqrt(e);
}
function _r(o, r) {
  for (let e = 0; e < o.rows; e++)
    for (let t = 0; t < o.columns; t++)
      o.set(e, t, o.get(e, t) / r);
}
let nt = class lt {
  static from1DArray(r, e, t) {
    if (r * e !== t.length)
      throw new RangeError("data length does not match given dimensions");
    let n = new _(r, e);
    for (let i = 0; i < r; i++)
      for (let l = 0; l < e; l++)
        n.set(i, l, t[i * e + l]);
    return n;
  }
  static rowVector(r) {
    let e = new _(1, r.length);
    for (let t = 0; t < r.length; t++)
      e.set(0, t, r[t]);
    return e;
  }
  static columnVector(r) {
    let e = new _(r.length, 1);
    for (let t = 0; t < r.length; t++)
      e.set(t, 0, r[t]);
    return e;
  }
  static zeros(r, e) {
    return new _(r, e);
  }
  static ones(r, e) {
    return new _(r, e).fill(1);
  }
  static rand(r, e, t = {}) {
    if (typeof t != "object")
      throw new TypeError("options must be an object");
    const { random: s = Math.random } = t;
    let n = new _(r, e);
    for (let i = 0; i < r; i++)
      for (let l = 0; l < e; l++)
        n.set(i, l, s());
    return n;
  }
  static randInt(r, e, t = {}) {
    if (typeof t != "object")
      throw new TypeError("options must be an object");
    const { min: s = 0, max: n = 1e3, random: i = Math.random } = t;
    if (!Number.isInteger(s)) throw new TypeError("min must be an integer");
    if (!Number.isInteger(n)) throw new TypeError("max must be an integer");
    if (s >= n) throw new RangeError("min must be smaller than max");
    let l = n - s, u = new _(r, e);
    for (let h = 0; h < r; h++)
      for (let c = 0; c < e; c++) {
        let a = s + Math.round(i() * l);
        u.set(h, c, a);
      }
    return u;
  }
  static eye(r, e, t) {
    e === void 0 && (e = r), t === void 0 && (t = 1);
    let s = Math.min(r, e), n = this.zeros(r, e);
    for (let i = 0; i < s; i++)
      n.set(i, i, t);
    return n;
  }
  static diag(r, e, t) {
    let s = r.length;
    e === void 0 && (e = s), t === void 0 && (t = e);
    let n = Math.min(s, e, t), i = this.zeros(e, t);
    for (let l = 0; l < n; l++)
      i.set(l, l, r[l]);
    return i;
  }
  static min(r, e) {
    r = this.checkMatrix(r), e = this.checkMatrix(e);
    let t = r.rows, s = r.columns, n = new _(t, s);
    for (let i = 0; i < t; i++)
      for (let l = 0; l < s; l++)
        n.set(i, l, Math.min(r.get(i, l), e.get(i, l)));
    return n;
  }
  static max(r, e) {
    r = this.checkMatrix(r), e = this.checkMatrix(e);
    let t = r.rows, s = r.columns, n = new this(t, s);
    for (let i = 0; i < t; i++)
      for (let l = 0; l < s; l++)
        n.set(i, l, Math.max(r.get(i, l), e.get(i, l)));
    return n;
  }
  static checkMatrix(r) {
    return lt.isMatrix(r) ? r : new _(r);
  }
  static isMatrix(r) {
    return r != null && r.klass === "Matrix";
  }
  get size() {
    return this.rows * this.columns;
  }
  apply(r) {
    if (typeof r != "function")
      throw new TypeError("callback must be a function");
    for (let e = 0; e < this.rows; e++)
      for (let t = 0; t < this.columns; t++)
        r.call(this, e, t);
    return this;
  }
  to1DArray() {
    let r = [];
    for (let e = 0; e < this.rows; e++)
      for (let t = 0; t < this.columns; t++)
        r.push(this.get(e, t));
    return r;
  }
  to2DArray() {
    let r = [];
    for (let e = 0; e < this.rows; e++) {
      r.push([]);
      for (let t = 0; t < this.columns; t++)
        r[e].push(this.get(e, t));
    }
    return r;
  }
  toJSON() {
    return this.to2DArray();
  }
  isRowVector() {
    return this.rows === 1;
  }
  isColumnVector() {
    return this.columns === 1;
  }
  isVector() {
    return this.rows === 1 || this.columns === 1;
  }
  isSquare() {
    return this.rows === this.columns;
  }
  isEmpty() {
    return this.rows === 0 || this.columns === 0;
  }
  isSymmetric() {
    if (this.isSquare()) {
      for (let r = 0; r < this.rows; r++)
        for (let e = 0; e <= r; e++)
          if (this.get(r, e) !== this.get(e, r))
            return !1;
      return !0;
    }
    return !1;
  }
  isDistance() {
    if (!this.isSymmetric()) return !1;
    for (let r = 0; r < this.rows; r++)
      if (this.get(r, r) !== 0) return !1;
    return !0;
  }
  isEchelonForm() {
    let r = 0, e = 0, t = -1, s = !0, n = !1;
    for (; r < this.rows && s; ) {
      for (e = 0, n = !1; e < this.columns && n === !1; )
        this.get(r, e) === 0 ? e++ : this.get(r, e) === 1 && e > t ? (n = !0, t = e) : (s = !1, n = !0);
      r++;
    }
    return s;
  }
  isReducedEchelonForm() {
    let r = 0, e = 0, t = -1, s = !0, n = !1;
    for (; r < this.rows && s; ) {
      for (e = 0, n = !1; e < this.columns && n === !1; )
        this.get(r, e) === 0 ? e++ : this.get(r, e) === 1 && e > t ? (n = !0, t = e) : (s = !1, n = !0);
      for (let i = e + 1; i < this.rows; i++)
        this.get(r, i) !== 0 && (s = !1);
      r++;
    }
    return s;
  }
  echelonForm() {
    let r = this.clone(), e = 0, t = 0;
    for (; e < r.rows && t < r.columns; ) {
      let s = e;
      for (let n = e; n < r.rows; n++)
        r.get(n, t) > r.get(s, t) && (s = n);
      if (r.get(s, t) === 0)
        t++;
      else {
        r.swapRows(e, s);
        let n = r.get(e, t);
        for (let i = t; i < r.columns; i++)
          r.set(e, i, r.get(e, i) / n);
        for (let i = e + 1; i < r.rows; i++) {
          let l = r.get(i, t) / r.get(e, t);
          r.set(i, t, 0);
          for (let u = t + 1; u < r.columns; u++)
            r.set(i, u, r.get(i, u) - r.get(e, u) * l);
        }
        e++, t++;
      }
    }
    return r;
  }
  reducedEchelonForm() {
    let r = this.echelonForm(), e = r.columns, t = r.rows, s = t - 1;
    for (; s >= 0; )
      if (r.maxRow(s) === 0)
        s--;
      else {
        let n = 0, i = !1;
        for (; n < t && i === !1; )
          r.get(s, n) === 1 ? i = !0 : n++;
        for (let l = 0; l < s; l++) {
          let u = r.get(l, n);
          for (let h = n; h < e; h++) {
            let c = r.get(l, h) - u * r.get(s, h);
            r.set(l, h, c);
          }
        }
        s--;
      }
    return r;
  }
  set() {
    throw new Error("set method is unimplemented");
  }
  get() {
    throw new Error("get method is unimplemented");
  }
  repeat(r = {}) {
    if (typeof r != "object")
      throw new TypeError("options must be an object");
    const { rows: e = 1, columns: t = 1 } = r;
    if (!Number.isInteger(e) || e <= 0)
      throw new TypeError("rows must be a positive integer");
    if (!Number.isInteger(t) || t <= 0)
      throw new TypeError("columns must be a positive integer");
    let s = new _(this.rows * e, this.columns * t);
    for (let n = 0; n < e; n++)
      for (let i = 0; i < t; i++)
        s.setSubMatrix(this, this.rows * n, this.columns * i);
    return s;
  }
  fill(r) {
    for (let e = 0; e < this.rows; e++)
      for (let t = 0; t < this.columns; t++)
        this.set(e, t, r);
    return this;
  }
  neg() {
    return this.mulS(-1);
  }
  getRow(r) {
    dt(this, r);
    let e = [];
    for (let t = 0; t < this.columns; t++)
      e.push(this.get(r, t));
    return e;
  }
  getRowVector(r) {
    return _.rowVector(this.getRow(r));
  }
  setRow(r, e) {
    dt(this, r), e = Lt(this, e);
    for (let t = 0; t < this.columns; t++)
      this.set(r, t, e[t]);
    return this;
  }
  swapRows(r, e) {
    dt(this, r), dt(this, e);
    for (let t = 0; t < this.columns; t++) {
      let s = this.get(r, t);
      this.set(r, t, this.get(e, t)), this.set(e, t, s);
    }
    return this;
  }
  getColumn(r) {
    yt(this, r);
    let e = [];
    for (let t = 0; t < this.rows; t++)
      e.push(this.get(t, r));
    return e;
  }
  getColumnVector(r) {
    return _.columnVector(this.getColumn(r));
  }
  setColumn(r, e) {
    yt(this, r), e = Vt(this, e);
    for (let t = 0; t < this.rows; t++)
      this.set(t, r, e[t]);
    return this;
  }
  swapColumns(r, e) {
    yt(this, r), yt(this, e);
    for (let t = 0; t < this.rows; t++) {
      let s = this.get(t, r);
      this.set(t, r, this.get(t, e)), this.set(t, e, s);
    }
    return this;
  }
  addRowVector(r) {
    r = Lt(this, r);
    for (let e = 0; e < this.rows; e++)
      for (let t = 0; t < this.columns; t++)
        this.set(e, t, this.get(e, t) + r[t]);
    return this;
  }
  subRowVector(r) {
    r = Lt(this, r);
    for (let e = 0; e < this.rows; e++)
      for (let t = 0; t < this.columns; t++)
        this.set(e, t, this.get(e, t) - r[t]);
    return this;
  }
  mulRowVector(r) {
    r = Lt(this, r);
    for (let e = 0; e < this.rows; e++)
      for (let t = 0; t < this.columns; t++)
        this.set(e, t, this.get(e, t) * r[t]);
    return this;
  }
  divRowVector(r) {
    r = Lt(this, r);
    for (let e = 0; e < this.rows; e++)
      for (let t = 0; t < this.columns; t++)
        this.set(e, t, this.get(e, t) / r[t]);
    return this;
  }
  addColumnVector(r) {
    r = Vt(this, r);
    for (let e = 0; e < this.rows; e++)
      for (let t = 0; t < this.columns; t++)
        this.set(e, t, this.get(e, t) + r[e]);
    return this;
  }
  subColumnVector(r) {
    r = Vt(this, r);
    for (let e = 0; e < this.rows; e++)
      for (let t = 0; t < this.columns; t++)
        this.set(e, t, this.get(e, t) - r[e]);
    return this;
  }
  mulColumnVector(r) {
    r = Vt(this, r);
    for (let e = 0; e < this.rows; e++)
      for (let t = 0; t < this.columns; t++)
        this.set(e, t, this.get(e, t) * r[e]);
    return this;
  }
  divColumnVector(r) {
    r = Vt(this, r);
    for (let e = 0; e < this.rows; e++)
      for (let t = 0; t < this.columns; t++)
        this.set(e, t, this.get(e, t) / r[e]);
    return this;
  }
  mulRow(r, e) {
    dt(this, r);
    for (let t = 0; t < this.columns; t++)
      this.set(r, t, this.get(r, t) * e);
    return this;
  }
  mulColumn(r, e) {
    yt(this, r);
    for (let t = 0; t < this.rows; t++)
      this.set(t, r, this.get(t, r) * e);
    return this;
  }
  max(r) {
    if (this.isEmpty())
      return NaN;
    switch (r) {
      case "row": {
        const e = new Array(this.rows).fill(Number.NEGATIVE_INFINITY);
        for (let t = 0; t < this.rows; t++)
          for (let s = 0; s < this.columns; s++)
            this.get(t, s) > e[t] && (e[t] = this.get(t, s));
        return e;
      }
      case "column": {
        const e = new Array(this.columns).fill(Number.NEGATIVE_INFINITY);
        for (let t = 0; t < this.rows; t++)
          for (let s = 0; s < this.columns; s++)
            this.get(t, s) > e[s] && (e[s] = this.get(t, s));
        return e;
      }
      case void 0: {
        let e = this.get(0, 0);
        for (let t = 0; t < this.rows; t++)
          for (let s = 0; s < this.columns; s++)
            this.get(t, s) > e && (e = this.get(t, s));
        return e;
      }
      default:
        throw new Error(`invalid option: ${r}`);
    }
  }
  maxIndex() {
    Pt(this);
    let r = this.get(0, 0), e = [0, 0];
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.get(t, s) > r && (r = this.get(t, s), e[0] = t, e[1] = s);
    return e;
  }
  min(r) {
    if (this.isEmpty())
      return NaN;
    switch (r) {
      case "row": {
        const e = new Array(this.rows).fill(Number.POSITIVE_INFINITY);
        for (let t = 0; t < this.rows; t++)
          for (let s = 0; s < this.columns; s++)
            this.get(t, s) < e[t] && (e[t] = this.get(t, s));
        return e;
      }
      case "column": {
        const e = new Array(this.columns).fill(Number.POSITIVE_INFINITY);
        for (let t = 0; t < this.rows; t++)
          for (let s = 0; s < this.columns; s++)
            this.get(t, s) < e[s] && (e[s] = this.get(t, s));
        return e;
      }
      case void 0: {
        let e = this.get(0, 0);
        for (let t = 0; t < this.rows; t++)
          for (let s = 0; s < this.columns; s++)
            this.get(t, s) < e && (e = this.get(t, s));
        return e;
      }
      default:
        throw new Error(`invalid option: ${r}`);
    }
  }
  minIndex() {
    Pt(this);
    let r = this.get(0, 0), e = [0, 0];
    for (let t = 0; t < this.rows; t++)
      for (let s = 0; s < this.columns; s++)
        this.get(t, s) < r && (r = this.get(t, s), e[0] = t, e[1] = s);
    return e;
  }
  maxRow(r) {
    if (dt(this, r), this.isEmpty())
      return NaN;
    let e = this.get(r, 0);
    for (let t = 1; t < this.columns; t++)
      this.get(r, t) > e && (e = this.get(r, t));
    return e;
  }
  maxRowIndex(r) {
    dt(this, r), Pt(this);
    let e = this.get(r, 0), t = [r, 0];
    for (let s = 1; s < this.columns; s++)
      this.get(r, s) > e && (e = this.get(r, s), t[1] = s);
    return t;
  }
  minRow(r) {
    if (dt(this, r), this.isEmpty())
      return NaN;
    let e = this.get(r, 0);
    for (let t = 1; t < this.columns; t++)
      this.get(r, t) < e && (e = this.get(r, t));
    return e;
  }
  minRowIndex(r) {
    dt(this, r), Pt(this);
    let e = this.get(r, 0), t = [r, 0];
    for (let s = 1; s < this.columns; s++)
      this.get(r, s) < e && (e = this.get(r, s), t[1] = s);
    return t;
  }
  maxColumn(r) {
    if (yt(this, r), this.isEmpty())
      return NaN;
    let e = this.get(0, r);
    for (let t = 1; t < this.rows; t++)
      this.get(t, r) > e && (e = this.get(t, r));
    return e;
  }
  maxColumnIndex(r) {
    yt(this, r), Pt(this);
    let e = this.get(0, r), t = [0, r];
    for (let s = 1; s < this.rows; s++)
      this.get(s, r) > e && (e = this.get(s, r), t[0] = s);
    return t;
  }
  minColumn(r) {
    if (yt(this, r), this.isEmpty())
      return NaN;
    let e = this.get(0, r);
    for (let t = 1; t < this.rows; t++)
      this.get(t, r) < e && (e = this.get(t, r));
    return e;
  }
  minColumnIndex(r) {
    yt(this, r), Pt(this);
    let e = this.get(0, r), t = [0, r];
    for (let s = 1; s < this.rows; s++)
      this.get(s, r) < e && (e = this.get(s, r), t[0] = s);
    return t;
  }
  diag() {
    let r = Math.min(this.rows, this.columns), e = [];
    for (let t = 0; t < r; t++)
      e.push(this.get(t, t));
    return e;
  }
  norm(r = "frobenius") {
    switch (r) {
      case "max":
        return this.max();
      case "frobenius":
        return Math.sqrt(this.dot(this));
      default:
        throw new RangeError(`unknown norm type: ${r}`);
    }
  }
  cumulativeSum() {
    let r = 0;
    for (let e = 0; e < this.rows; e++)
      for (let t = 0; t < this.columns; t++)
        r += this.get(e, t), this.set(e, t, r);
    return this;
  }
  dot(r) {
    lt.isMatrix(r) && (r = r.to1DArray());
    let e = this.to1DArray();
    if (e.length !== r.length)
      throw new RangeError("vectors do not have the same size");
    let t = 0;
    for (let s = 0; s < e.length; s++)
      t += e[s] * r[s];
    return t;
  }
  mmul(r) {
    r = _.checkMatrix(r);
    let e = this.rows, t = this.columns, s = r.columns, n = new _(e, s), i = new Float64Array(t);
    for (let l = 0; l < s; l++) {
      for (let u = 0; u < t; u++)
        i[u] = r.get(u, l);
      for (let u = 0; u < e; u++) {
        let h = 0;
        for (let c = 0; c < t; c++)
          h += this.get(u, c) * i[c];
        n.set(u, l, h);
      }
    }
    return n;
  }
  mpow(r) {
    if (!this.isSquare())
      throw new RangeError("Matrix must be square");
    if (!Number.isInteger(r) || r < 0)
      throw new RangeError("Exponent must be a non-negative integer");
    let e = _.eye(this.rows), t = this;
    for (let s = r; s >= 1; s /= 2)
      s & 1 && (e = e.mmul(t)), t = t.mmul(t);
    return e;
  }
  strassen2x2(r) {
    r = _.checkMatrix(r);
    let e = new _(2, 2);
    const t = this.get(0, 0), s = r.get(0, 0), n = this.get(0, 1), i = r.get(0, 1), l = this.get(1, 0), u = r.get(1, 0), h = this.get(1, 1), c = r.get(1, 1), a = (t + h) * (s + c), d = (l + h) * s, y = t * (i - c), w = h * (u - s), v = (t + n) * c, j = (l - t) * (s + i), f = (n - h) * (u + c), E = a + w - v + f, C = y + v, x = d + w, V = a - d + y + j;
    return e.set(0, 0, E), e.set(0, 1, C), e.set(1, 0, x), e.set(1, 1, V), e;
  }
  strassen3x3(r) {
    r = _.checkMatrix(r);
    let e = new _(3, 3);
    const t = this.get(0, 0), s = this.get(0, 1), n = this.get(0, 2), i = this.get(1, 0), l = this.get(1, 1), u = this.get(1, 2), h = this.get(2, 0), c = this.get(2, 1), a = this.get(2, 2), d = r.get(0, 0), y = r.get(0, 1), w = r.get(0, 2), v = r.get(1, 0), j = r.get(1, 1), f = r.get(1, 2), E = r.get(2, 0), C = r.get(2, 1), x = r.get(2, 2), V = (t + s + n - i - l - c - a) * j, H = (t - i) * (-y + j), $ = l * (-d + y + v - j - f - E + x), F = (-t + i + l) * (d - y + j), Y = (i + l) * (-d + y), p = t * d, b = (-t + h + c) * (d - w + f), k = (-t + h) * (w - f), S = (h + c) * (-d + w), g = (t + s + n - l - u - h - c) * f, m = c * (-d + w + v - j - f - E + C), M = (-n + c + a) * (j + E - C), R = (n - a) * (j - C), T = n * E, L = (c + a) * (-E + C), I = (-n + l + u) * (f + E - x), D = (n - u) * (f - x), W = (l + u) * (-E + x), q = s * v, A = u * C, N = i * w, Z = h * y, O = a * x, B = p + T + q, Et = V + F + Y + p + M + T + L, J = p + b + S + g + T + I + W, X = H + $ + F + p + T + I + D, et = H + F + Y + p + A, rt = T + I + D + W + N, ct = p + b + k + m + M + R + T, it = M + R + T + L + Z, mt = p + b + k + S + O;
    return e.set(0, 0, B), e.set(0, 1, Et), e.set(0, 2, J), e.set(1, 0, X), e.set(1, 1, et), e.set(1, 2, rt), e.set(2, 0, ct), e.set(2, 1, it), e.set(2, 2, mt), e;
  }
  mmulStrassen(r) {
    r = _.checkMatrix(r);
    let e = this.clone(), t = e.rows, s = e.columns, n = r.rows, i = r.columns;
    s !== n && console.warn(
      `Multiplying ${t} x ${s} and ${n} x ${i} matrix: dimensions do not match.`
    );
    function l(a, d, y) {
      let w = a.rows, v = a.columns;
      if (w === d && v === y)
        return a;
      {
        let j = lt.zeros(d, y);
        return j = j.setSubMatrix(a, 0, 0), j;
      }
    }
    let u = Math.max(t, n), h = Math.max(s, i);
    e = l(e, u, h), r = l(r, u, h);
    function c(a, d, y, w) {
      if (y <= 512 || w <= 512)
        return a.mmul(d);
      y % 2 === 1 && w % 2 === 1 ? (a = l(a, y + 1, w + 1), d = l(d, y + 1, w + 1)) : y % 2 === 1 ? (a = l(a, y + 1, w), d = l(d, y + 1, w)) : w % 2 === 1 && (a = l(a, y, w + 1), d = l(d, y, w + 1));
      let v = parseInt(a.rows / 2, 10), j = parseInt(a.columns / 2, 10), f = a.subMatrix(0, v - 1, 0, j - 1), E = d.subMatrix(0, v - 1, 0, j - 1), C = a.subMatrix(0, v - 1, j, a.columns - 1), x = d.subMatrix(0, v - 1, j, d.columns - 1), V = a.subMatrix(v, a.rows - 1, 0, j - 1), H = d.subMatrix(v, d.rows - 1, 0, j - 1), $ = a.subMatrix(v, a.rows - 1, j, a.columns - 1), F = d.subMatrix(v, d.rows - 1, j, d.columns - 1), Y = c(
        lt.add(f, $),
        lt.add(E, F),
        v,
        j
      ), p = c(lt.add(V, $), E, v, j), b = c(f, lt.sub(x, F), v, j), k = c($, lt.sub(H, E), v, j), S = c(lt.add(f, C), F, v, j), g = c(
        lt.sub(V, f),
        lt.add(E, x),
        v,
        j
      ), m = c(
        lt.sub(C, $),
        lt.add(H, F),
        v,
        j
      ), M = lt.add(Y, k);
      M.sub(S), M.add(m);
      let R = lt.add(b, S), T = lt.add(p, k), L = lt.sub(Y, p);
      L.add(b), L.add(g);
      let I = lt.zeros(2 * M.rows, 2 * M.columns);
      return I = I.setSubMatrix(M, 0, 0), I = I.setSubMatrix(R, M.rows, 0), I = I.setSubMatrix(T, 0, M.columns), I = I.setSubMatrix(L, M.rows, M.columns), I.subMatrix(0, y - 1, 0, w - 1);
    }
    return c(e, r, u, h);
  }
  scaleRows(r = {}) {
    if (typeof r != "object")
      throw new TypeError("options must be an object");
    const { min: e = 0, max: t = 1 } = r;
    if (!Number.isFinite(e)) throw new TypeError("min must be a number");
    if (!Number.isFinite(t)) throw new TypeError("max must be a number");
    if (e >= t) throw new RangeError("min must be smaller than max");
    let s = new _(this.rows, this.columns);
    for (let n = 0; n < this.rows; n++) {
      const i = this.getRow(n);
      i.length > 0 && Se(i, { min: e, max: t, output: i }), s.setRow(n, i);
    }
    return s;
  }
  scaleColumns(r = {}) {
    if (typeof r != "object")
      throw new TypeError("options must be an object");
    const { min: e = 0, max: t = 1 } = r;
    if (!Number.isFinite(e)) throw new TypeError("min must be a number");
    if (!Number.isFinite(t)) throw new TypeError("max must be a number");
    if (e >= t) throw new RangeError("min must be smaller than max");
    let s = new _(this.rows, this.columns);
    for (let n = 0; n < this.columns; n++) {
      const i = this.getColumn(n);
      i.length && Se(i, {
        min: e,
        max: t,
        output: i
      }), s.setColumn(n, i);
    }
    return s;
  }
  flipRows() {
    const r = Math.ceil(this.columns / 2);
    for (let e = 0; e < this.rows; e++)
      for (let t = 0; t < r; t++) {
        let s = this.get(e, t), n = this.get(e, this.columns - 1 - t);
        this.set(e, t, n), this.set(e, this.columns - 1 - t, s);
      }
    return this;
  }
  flipColumns() {
    const r = Math.ceil(this.rows / 2);
    for (let e = 0; e < this.columns; e++)
      for (let t = 0; t < r; t++) {
        let s = this.get(t, e), n = this.get(this.rows - 1 - t, e);
        this.set(t, e, n), this.set(this.rows - 1 - t, e, s);
      }
    return this;
  }
  kroneckerProduct(r) {
    r = _.checkMatrix(r);
    let e = this.rows, t = this.columns, s = r.rows, n = r.columns, i = new _(e * s, t * n);
    for (let l = 0; l < e; l++)
      for (let u = 0; u < t; u++)
        for (let h = 0; h < s; h++)
          for (let c = 0; c < n; c++)
            i.set(s * l + h, n * u + c, this.get(l, u) * r.get(h, c));
    return i;
  }
  kroneckerSum(r) {
    if (r = _.checkMatrix(r), !this.isSquare() || !r.isSquare())
      throw new Error("Kronecker Sum needs two Square Matrices");
    let e = this.rows, t = r.rows, s = this.kroneckerProduct(_.eye(t, t)), n = _.eye(e, e).kroneckerProduct(r);
    return s.add(n);
  }
  transpose() {
    let r = new _(this.columns, this.rows);
    for (let e = 0; e < this.rows; e++)
      for (let t = 0; t < this.columns; t++)
        r.set(t, e, this.get(e, t));
    return r;
  }
  sortRows(r = Me) {
    for (let e = 0; e < this.rows; e++)
      this.setRow(e, this.getRow(e).sort(r));
    return this;
  }
  sortColumns(r = Me) {
    for (let e = 0; e < this.columns; e++)
      this.setColumn(e, this.getColumn(e).sort(r));
    return this;
  }
  subMatrix(r, e, t, s) {
    he(this, r, e, t, s);
    let n = new _(
      e - r + 1,
      s - t + 1
    );
    for (let i = r; i <= e; i++)
      for (let l = t; l <= s; l++)
        n.set(i - r, l - t, this.get(i, l));
    return n;
  }
  subMatrixRow(r, e, t) {
    if (e === void 0 && (e = 0), t === void 0 && (t = this.columns - 1), e > t || e < 0 || e >= this.columns || t < 0 || t >= this.columns)
      throw new RangeError("Argument out of range");
    let s = new _(r.length, t - e + 1);
    for (let n = 0; n < r.length; n++)
      for (let i = e; i <= t; i++) {
        if (r[n] < 0 || r[n] >= this.rows)
          throw new RangeError(`Row index out of range: ${r[n]}`);
        s.set(n, i - e, this.get(r[n], i));
      }
    return s;
  }
  subMatrixColumn(r, e, t) {
    if (e === void 0 && (e = 0), t === void 0 && (t = this.rows - 1), e > t || e < 0 || e >= this.rows || t < 0 || t >= this.rows)
      throw new RangeError("Argument out of range");
    let s = new _(t - e + 1, r.length);
    for (let n = 0; n < r.length; n++)
      for (let i = e; i <= t; i++) {
        if (r[n] < 0 || r[n] >= this.columns)
          throw new RangeError(`Column index out of range: ${r[n]}`);
        s.set(i - e, n, this.get(i, r[n]));
      }
    return s;
  }
  setSubMatrix(r, e, t) {
    if (r = _.checkMatrix(r), r.isEmpty())
      return this;
    let s = e + r.rows - 1, n = t + r.columns - 1;
    he(this, e, s, t, n);
    for (let i = 0; i < r.rows; i++)
      for (let l = 0; l < r.columns; l++)
        this.set(e + i, t + l, r.get(i, l));
    return this;
  }
  selection(r, e) {
    ce(this, r), me(this, e);
    let t = new _(r.length, e.length);
    for (let s = 0; s < r.length; s++) {
      let n = r[s];
      for (let i = 0; i < e.length; i++) {
        let l = e[i];
        t.set(s, i, this.get(n, l));
      }
    }
    return t;
  }
  trace() {
    let r = Math.min(this.rows, this.columns), e = 0;
    for (let t = 0; t < r; t++)
      e += this.get(t, t);
    return e;
  }
  clone() {
    return this.constructor.copy(this, new _(this.rows, this.columns));
  }
  /**
   * @template {AbstractMatrix} M
   * @param {AbstractMatrix} from
   * @param {M} to
   * @return {M}
   */
  static copy(r, e) {
    for (const [t, s, n] of r.entries())
      e.set(t, s, n);
    return e;
  }
  sum(r) {
    switch (r) {
      case "row":
        return ar(this);
      case "column":
        return fr(this);
      case void 0:
        return cr(this);
      default:
        throw new Error(`invalid option: ${r}`);
    }
  }
  product(r) {
    switch (r) {
      case "row":
        return mr(this);
      case "column":
        return pr(this);
      case void 0:
        return gr(this);
      default:
        throw new Error(`invalid option: ${r}`);
    }
  }
  mean(r) {
    const e = this.sum(r);
    switch (r) {
      case "row": {
        for (let t = 0; t < this.rows; t++)
          e[t] /= this.columns;
        return e;
      }
      case "column": {
        for (let t = 0; t < this.columns; t++)
          e[t] /= this.rows;
        return e;
      }
      case void 0:
        return e / this.size;
      default:
        throw new Error(`invalid option: ${r}`);
    }
  }
  variance(r, e = {}) {
    if (typeof r == "object" && (e = r, r = void 0), typeof e != "object")
      throw new TypeError("options must be an object");
    const { unbiased: t = !0, mean: s = this.mean(r) } = e;
    if (typeof t != "boolean")
      throw new TypeError("unbiased must be a boolean");
    switch (r) {
      case "row": {
        if (!gt.isAnyArray(s))
          throw new TypeError("mean must be an array");
        return wr(this, t, s);
      }
      case "column": {
        if (!gt.isAnyArray(s))
          throw new TypeError("mean must be an array");
        return dr(this, t, s);
      }
      case void 0: {
        if (typeof s != "number")
          throw new TypeError("mean must be a number");
        return yr(this, t, s);
      }
      default:
        throw new Error(`invalid option: ${r}`);
    }
  }
  standardDeviation(r, e) {
    typeof r == "object" && (e = r, r = void 0);
    const t = this.variance(r, e);
    if (r === void 0)
      return Math.sqrt(t);
    for (let s = 0; s < t.length; s++)
      t[s] = Math.sqrt(t[s]);
    return t;
  }
  center(r, e = {}) {
    if (typeof r == "object" && (e = r, r = void 0), typeof e != "object")
      throw new TypeError("options must be an object");
    const { center: t = this.mean(r) } = e;
    switch (r) {
      case "row": {
        if (!gt.isAnyArray(t))
          throw new TypeError("center must be an array");
        return vr(this, t), this;
      }
      case "column": {
        if (!gt.isAnyArray(t))
          throw new TypeError("center must be an array");
        return Sr(this, t), this;
      }
      case void 0: {
        if (typeof t != "number")
          throw new TypeError("center must be a number");
        return br(this, t), this;
      }
      default:
        throw new Error(`invalid option: ${r}`);
    }
  }
  scale(r, e = {}) {
    if (typeof r == "object" && (e = r, r = void 0), typeof e != "object")
      throw new TypeError("options must be an object");
    let t = e.scale;
    switch (r) {
      case "row": {
        if (t === void 0)
          t = Mr(this);
        else if (!gt.isAnyArray(t))
          throw new TypeError("scale must be an array");
        return Er(this, t), this;
      }
      case "column": {
        if (t === void 0)
          t = kr(this);
        else if (!gt.isAnyArray(t))
          throw new TypeError("scale must be an array");
        return Rr(this, t), this;
      }
      case void 0: {
        if (t === void 0)
          t = jr(this);
        else if (typeof t != "number")
          throw new TypeError("scale must be a number");
        return _r(this, t), this;
      }
      default:
        throw new Error(`invalid option: ${r}`);
    }
  }
  toString(r) {
    return Ce(this, r);
  }
  [Symbol.iterator]() {
    return this.entries();
  }
  /**
   * iterator from left to right, from top to bottom
   * yield [row, column, value]
   * @returns {Generator<[number, number, number], void, void>}
   */
  *entries() {
    for (let r = 0; r < this.rows; r++)
      for (let e = 0; e < this.columns; e++)
        yield [r, e, this.get(r, e)];
  }
  /**
   * iterator from left to right, from top to bottom
   * yield value
   * @returns {Generator<number, void, void>}
   */
  *values() {
    for (let r = 0; r < this.rows; r++)
      for (let e = 0; e < this.columns; e++)
        yield this.get(r, e);
  }
};
nt.prototype.klass = "Matrix";
typeof Symbol < "u" && (nt.prototype[Symbol.for("nodejs.util.inspect.custom")] = ir);
function Me(o, r) {
  return o - r;
}
function Tr(o) {
  return o.every((r) => typeof r == "number");
}
nt.random = nt.rand;
nt.randomInt = nt.randInt;
nt.diagonal = nt.diag;
nt.prototype.diagonal = nt.prototype.diag;
nt.identity = nt.eye;
nt.prototype.negate = nt.prototype.neg;
nt.prototype.tensorProduct = nt.prototype.kroneckerProduct;
var Qt, ue, Ft;
let _ = (Ft = class extends nt {
  constructor(e, t) {
    super();
    oe(this, Qt);
    /**
     * @type {Float64Array[]}
     */
    ve(this, "data");
    if (Ft.isMatrix(e))
      ie(this, Qt, ue).call(this, e.rows, e.columns), Ft.copy(e, this);
    else if (Number.isInteger(e) && e >= 0)
      ie(this, Qt, ue).call(this, e, t);
    else if (gt.isAnyArray(e)) {
      const s = e;
      if (e = s.length, t = e ? s[0].length : 0, typeof t != "number")
        throw new TypeError(
          "Data must be a 2D array with at least one element"
        );
      this.data = [];
      for (let n = 0; n < e; n++) {
        if (s[n].length !== t)
          throw new RangeError("Inconsistent array dimensions");
        if (!Tr(s[n]))
          throw new TypeError("Input data contains non-numeric values");
        this.data.push(Float64Array.from(s[n]));
      }
      this.rows = e, this.columns = t;
    } else
      throw new TypeError(
        "First argument must be a positive number or an array"
      );
  }
  set(e, t, s) {
    return this.data[e][t] = s, this;
  }
  get(e, t) {
    return this.data[e][t];
  }
  removeRow(e) {
    return dt(this, e), this.data.splice(e, 1), this.rows -= 1, this;
  }
  addRow(e, t) {
    return t === void 0 && (t = e, e = this.rows), dt(this, e, !0), t = Float64Array.from(Lt(this, t)), this.data.splice(e, 0, t), this.rows += 1, this;
  }
  removeColumn(e) {
    yt(this, e);
    for (let t = 0; t < this.rows; t++) {
      const s = new Float64Array(this.columns - 1);
      for (let n = 0; n < e; n++)
        s[n] = this.data[t][n];
      for (let n = e + 1; n < this.columns; n++)
        s[n - 1] = this.data[t][n];
      this.data[t] = s;
    }
    return this.columns -= 1, this;
  }
  addColumn(e, t) {
    typeof t > "u" && (t = e, e = this.columns), yt(this, e, !0), t = Vt(this, t);
    for (let s = 0; s < this.rows; s++) {
      const n = new Float64Array(this.columns + 1);
      let i = 0;
      for (; i < e; i++)
        n[i] = this.data[s][i];
      for (n[i++] = t[s]; i < this.columns + 1; i++)
        n[i] = this.data[s][i - 1];
      this.data[s] = n;
    }
    return this.columns += 1, this;
  }
}, Qt = new WeakSet(), /**
 * Init an empty matrix
 * @param {number} nRows
 * @param {number} nColumns
 */
ue = function(e, t) {
  if (this.data = [], Number.isInteger(t) && t >= 0)
    for (let s = 0; s < e; s++)
      this.data.push(new Float64Array(t));
  else
    throw new TypeError("nColumns must be a positive integer");
  this.rows = e, this.columns = t;
}, Ft);
ur(nt, _);
var ft, Nt;
let At = (Nt = class extends nt {
  /**
   * @param {number | AbstractMatrix | ArrayLike<ArrayLike<number>>} diagonalSize
   * @return {this}
   */
  constructor(e) {
    super();
    /** @type {Matrix} */
    oe(this, ft);
    if (_.isMatrix(e)) {
      if (!e.isSymmetric())
        throw new TypeError("not symmetric data");
      Kt(this, ft, _.copy(
        e,
        new _(e.rows, e.rows)
      ));
    } else if (Number.isInteger(e) && e >= 0)
      Kt(this, ft, new _(e, e));
    else if (Kt(this, ft, new _(e)), !this.isSymmetric())
      throw new TypeError("not symmetric data");
  }
  get size() {
    return St(this, ft).size;
  }
  get rows() {
    return St(this, ft).rows;
  }
  get columns() {
    return St(this, ft).columns;
  }
  get diagonalSize() {
    return this.rows;
  }
  /**
   * not the same as matrix.isSymmetric()
   * Here is to check if it's instanceof SymmetricMatrix without bundling issues
   *
   * @param value
   * @returns {boolean}
   */
  static isSymmetricMatrix(e) {
    return _.isMatrix(e) && e.klassType === "SymmetricMatrix";
  }
  /**
   * @param diagonalSize
   * @return {SymmetricMatrix}
   */
  static zeros(e) {
    return new this(e);
  }
  /**
   * @param diagonalSize
   * @return {SymmetricMatrix}
   */
  static ones(e) {
    return new this(e).fill(1);
  }
  clone() {
    const e = new Nt(this.diagonalSize);
    for (const [t, s, n] of this.upperRightEntries())
      e.set(t, s, n);
    return e;
  }
  toMatrix() {
    return new _(this);
  }
  get(e, t) {
    return St(this, ft).get(e, t);
  }
  set(e, t, s) {
    return St(this, ft).set(e, t, s), St(this, ft).set(t, e, s), this;
  }
  removeCross(e) {
    return St(this, ft).removeRow(e), St(this, ft).removeColumn(e), this;
  }
  addCross(e, t) {
    t === void 0 && (t = e, e = this.diagonalSize);
    const s = t.slice();
    return s.splice(e, 1), St(this, ft).addRow(e, s), St(this, ft).addColumn(e, t), this;
  }
  /**
   * @param {Mask[]} mask
   */
  applyMask(e) {
    if (e.length !== this.diagonalSize)
      throw new RangeError("Mask size do not match with matrix size");
    const t = [];
    for (const [s, n] of e.entries())
      n || t.push(s);
    t.reverse();
    for (const s of t)
      this.removeCross(s);
    return this;
  }
  /**
   * Compact format upper-right corner of matrix
   * iterate from left to right, from top to bottom.
   *
   * ```
   *   A B C D
   * A 1 2 3 4
   * B 2 5 6 7
   * C 3 6 8 9
   * D 4 7 9 10
   * ```
   *
   * will return compact 1D array `[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]`
   *
   * length is S(i=0, n=sideSize) => 10 for a 4 sideSized matrix
   *
   * @returns {number[]}
   */
  toCompact() {
    const { diagonalSize: e } = this, t = new Array(e * (e + 1) / 2);
    for (let s = 0, n = 0, i = 0; i < t.length; i++)
      t[i] = this.get(n, s), ++s >= e && (s = ++n);
    return t;
  }
  /**
   * @param {number[]} compact
   * @return {SymmetricMatrix}
   */
  static fromCompact(e) {
    const t = e.length, s = (Math.sqrt(8 * t + 1) - 1) / 2;
    if (!Number.isInteger(s))
      throw new TypeError(
        `This array is not a compact representation of a Symmetric Matrix, ${JSON.stringify(
          e
        )}`
      );
    const n = new Nt(s);
    for (let i = 0, l = 0, u = 0; u < t; u++)
      n.set(i, l, e[u]), ++i >= s && (i = ++l);
    return n;
  }
  /**
   * half iterator upper-right-corner from left to right, from top to bottom
   * yield [row, column, value]
   *
   * @returns {Generator<[number, number, number], void, void>}
   */
  *upperRightEntries() {
    for (let e = 0, t = 0; e < this.diagonalSize; void 0) {
      const s = this.get(e, t);
      yield [e, t, s], ++t >= this.diagonalSize && (t = ++e);
    }
  }
  /**
   * half iterator upper-right-corner from left to right, from top to bottom
   * yield value
   *
   * @returns {Generator<[number, number, number], void, void>}
   */
  *upperRightValues() {
    for (let e = 0, t = 0; e < this.diagonalSize; void 0)
      yield this.get(e, t), ++t >= this.diagonalSize && (t = ++e);
  }
}, ft = new WeakMap(), Nt);
At.prototype.klassType = "SymmetricMatrix";
let Ie = class De extends At {
  /**
   * not the same as matrix.isSymmetric()
   * Here is to check if it's instanceof SymmetricMatrix without bundling issues
   *
   * @param value
   * @returns {boolean}
   */
  static isDistanceMatrix(r) {
    return At.isSymmetricMatrix(r) && r.klassSubType === "DistanceMatrix";
  }
  constructor(r) {
    if (super(r), !this.isDistance())
      throw new TypeError("Provided arguments do no produce a distance matrix");
  }
  set(r, e, t) {
    return r === e && (t = 0), super.set(r, e, t);
  }
  addCross(r, e) {
    return e === void 0 && (e = r, r = this.diagonalSize), e = e.slice(), e[r] = 0, super.addCross(r, e);
  }
  toSymmetricMatrix() {
    return new At(this);
  }
  clone() {
    const r = new De(this.diagonalSize);
    for (const [e, t, s] of this.upperRightEntries())
      e !== t && r.set(e, t, s);
    return r;
  }
  /**
   * Compact format upper-right corner of matrix
   * no diagonal (only zeros)
   * iterable from left to right, from top to bottom.
   *
   * ```
   *   A B C D
   * A 0 1 2 3
   * B 1 0 4 5
   * C 2 4 0 6
   * D 3 5 6 0
   * ```
   *
   * will return compact 1D array `[1, 2, 3, 4, 5, 6]`
   *
   * length is S(i=0, n=sideSize-1) => 6 for a 4 side sized matrix
   *
   * @returns {number[]}
   */
  toCompact() {
    const { diagonalSize: r } = this, e = (r - 1) * r / 2, t = new Array(e);
    for (let s = 1, n = 0, i = 0; i < t.length; i++)
      t[i] = this.get(n, s), ++s >= r && (s = ++n + 1);
    return t;
  }
  /**
   * @param {number[]} compact
   */
  static fromCompact(r) {
    const e = r.length;
    if (e === 0)
      return new this(0);
    const t = (Math.sqrt(8 * e + 1) + 1) / 2;
    if (!Number.isInteger(t))
      throw new TypeError(
        `This array is not a compact representation of a DistanceMatrix, ${JSON.stringify(
          r
        )}`
      );
    const s = new this(t);
    for (let n = 1, i = 0, l = 0; l < e; l++)
      s.set(n, i, r[l]), ++n >= t && (n = ++i + 1);
    return s;
  }
};
Ie.prototype.klassSubType = "DistanceMatrix";
class Rt extends nt {
  constructor(r, e, t) {
    super(), this.matrix = r, this.rows = e, this.columns = t;
  }
}
let Cr = class extends Rt {
  constructor(r, e) {
    yt(r, e), super(r, r.rows, 1), this.column = e;
  }
  set(r, e, t) {
    return this.matrix.set(r, this.column, t), this;
  }
  get(r) {
    return this.matrix.get(r, this.column);
  }
}, Ir = class extends Rt {
  constructor(r, e) {
    me(r, e), super(r, r.rows, e.length), this.columnIndices = e;
  }
  set(r, e, t) {
    return this.matrix.set(r, this.columnIndices[e], t), this;
  }
  get(r, e) {
    return this.matrix.get(r, this.columnIndices[e]);
  }
}, Dr = class extends Rt {
  constructor(r) {
    super(r, r.rows, r.columns);
  }
  set(r, e, t) {
    return this.matrix.set(r, this.columns - e - 1, t), this;
  }
  get(r, e) {
    return this.matrix.get(r, this.columns - e - 1);
  }
}, Or = class extends Rt {
  constructor(r) {
    super(r, r.rows, r.columns);
  }
  set(r, e, t) {
    return this.matrix.set(this.rows - r - 1, e, t), this;
  }
  get(r, e) {
    return this.matrix.get(this.rows - r - 1, e);
  }
}, qr = class extends Rt {
  constructor(r, e) {
    dt(r, e), super(r, 1, r.columns), this.row = e;
  }
  set(r, e, t) {
    return this.matrix.set(this.row, e, t), this;
  }
  get(r, e) {
    return this.matrix.get(this.row, e);
  }
}, $r = class extends Rt {
  constructor(r, e) {
    ce(r, e), super(r, e.length, r.columns), this.rowIndices = e;
  }
  set(r, e, t) {
    return this.matrix.set(this.rowIndices[r], e, t), this;
  }
  get(r, e) {
    return this.matrix.get(this.rowIndices[r], e);
  }
}, Zt = class extends Rt {
  constructor(r, e, t) {
    ce(r, e), me(r, t), super(r, e.length, t.length), this.rowIndices = e, this.columnIndices = t;
  }
  set(r, e, t) {
    return this.matrix.set(
      this.rowIndices[r],
      this.columnIndices[e],
      t
    ), this;
  }
  get(r, e) {
    return this.matrix.get(
      this.rowIndices[r],
      this.columnIndices[e]
    );
  }
}, Fr = class extends Rt {
  constructor(r, e, t, s, n) {
    he(r, e, t, s, n), super(r, t - e + 1, n - s + 1), this.startRow = e, this.startColumn = s;
  }
  set(r, e, t) {
    return this.matrix.set(
      this.startRow + r,
      this.startColumn + e,
      t
    ), this;
  }
  get(r, e) {
    return this.matrix.get(
      this.startRow + r,
      this.startColumn + e
    );
  }
}, Nr = class extends Rt {
  constructor(r) {
    super(r, r.columns, r.rows);
  }
  set(r, e, t) {
    return this.matrix.set(e, r, t), this;
  }
  get(r, e) {
    return this.matrix.get(e, r);
  }
}, Oe = class extends nt {
  constructor(r, e = {}) {
    const { rows: t = 1 } = e;
    if (r.length % t !== 0)
      throw new Error("the data length is not divisible by the number of rows");
    super(), this.rows = t, this.columns = r.length / t, this.data = r;
  }
  set(r, e, t) {
    let s = this._calculateIndex(r, e);
    return this.data[s] = t, this;
  }
  get(r, e) {
    let t = this._calculateIndex(r, e);
    return this.data[t];
  }
  _calculateIndex(r, e) {
    return r * this.columns + e;
  }
}, wt = class extends nt {
  constructor(r) {
    super(), this.data = r, this.rows = r.length, this.columns = r[0].length;
  }
  set(r, e, t) {
    return this.data[r][e] = t, this;
  }
  get(r, e) {
    return this.data[r][e];
  }
};
function xr(o, r) {
  if (gt.isAnyArray(o))
    return o[0] && gt.isAnyArray(o[0]) ? new wt(o) : new Oe(o, r);
  throw new Error("the argument is not an array");
}
let re = class {
  constructor(r) {
    r = wt.checkMatrix(r);
    let e = r.clone(), t = e.rows, s = e.columns, n = new Float64Array(t), i = 1, l, u, h, c, a, d, y, w, v;
    for (l = 0; l < t; l++)
      n[l] = l;
    for (w = new Float64Array(t), u = 0; u < s; u++) {
      for (l = 0; l < t; l++)
        w[l] = e.get(l, u);
      for (l = 0; l < t; l++) {
        for (v = Math.min(l, u), a = 0, h = 0; h < v; h++)
          a += e.get(l, h) * w[h];
        w[l] -= a, e.set(l, u, w[l]);
      }
      for (c = u, l = u + 1; l < t; l++)
        Math.abs(w[l]) > Math.abs(w[c]) && (c = l);
      if (c !== u) {
        for (h = 0; h < s; h++)
          d = e.get(c, h), e.set(c, h, e.get(u, h)), e.set(u, h, d);
        y = n[c], n[c] = n[u], n[u] = y, i = -i;
      }
      if (u < t && e.get(u, u) !== 0)
        for (l = u + 1; l < t; l++)
          e.set(l, u, e.get(l, u) / e.get(u, u));
    }
    this.LU = e, this.pivotVector = n, this.pivotSign = i;
  }
  isSingular() {
    let r = this.LU, e = r.columns;
    for (let t = 0; t < e; t++)
      if (r.get(t, t) === 0)
        return !0;
    return !1;
  }
  solve(r) {
    r = _.checkMatrix(r);
    let e = this.LU;
    if (e.rows !== r.rows)
      throw new Error("Invalid matrix dimensions");
    if (this.isSingular())
      throw new Error("LU matrix is singular");
    let s = r.columns, n = r.subMatrixRow(this.pivotVector, 0, s - 1), i = e.columns, l, u, h;
    for (h = 0; h < i; h++)
      for (l = h + 1; l < i; l++)
        for (u = 0; u < s; u++)
          n.set(l, u, n.get(l, u) - n.get(h, u) * e.get(l, h));
    for (h = i - 1; h >= 0; h--) {
      for (u = 0; u < s; u++)
        n.set(h, u, n.get(h, u) / e.get(h, h));
      for (l = 0; l < h; l++)
        for (u = 0; u < s; u++)
          n.set(l, u, n.get(l, u) - n.get(h, u) * e.get(l, h));
    }
    return n;
  }
  get determinant() {
    let r = this.LU;
    if (!r.isSquare())
      throw new Error("Matrix must be square");
    let e = this.pivotSign, t = r.columns;
    for (let s = 0; s < t; s++)
      e *= r.get(s, s);
    return e;
  }
  get lowerTriangularMatrix() {
    let r = this.LU, e = r.rows, t = r.columns, s = new _(e, t);
    for (let n = 0; n < e; n++)
      for (let i = 0; i < t; i++)
        n > i ? s.set(n, i, r.get(n, i)) : n === i ? s.set(n, i, 1) : s.set(n, i, 0);
    return s;
  }
  get upperTriangularMatrix() {
    let r = this.LU, e = r.rows, t = r.columns, s = new _(e, t);
    for (let n = 0; n < e; n++)
      for (let i = 0; i < t; i++)
        n <= i ? s.set(n, i, r.get(n, i)) : s.set(n, i, 0);
    return s;
  }
  get pivotPermutationVector() {
    return Array.from(this.pivotVector);
  }
};
function kt(o, r) {
  let e = 0;
  return Math.abs(o) > Math.abs(r) ? (e = r / o, Math.abs(o) * Math.sqrt(1 + e * e)) : r !== 0 ? (e = o / r, Math.abs(r) * Math.sqrt(1 + e * e)) : 0;
}
let pe = class {
  constructor(r) {
    r = wt.checkMatrix(r);
    let e = r.clone(), t = r.rows, s = r.columns, n = new Float64Array(s), i, l, u, h;
    for (u = 0; u < s; u++) {
      let c = 0;
      for (i = u; i < t; i++)
        c = kt(c, e.get(i, u));
      if (c !== 0) {
        for (e.get(u, u) < 0 && (c = -c), i = u; i < t; i++)
          e.set(i, u, e.get(i, u) / c);
        for (e.set(u, u, e.get(u, u) + 1), l = u + 1; l < s; l++) {
          for (h = 0, i = u; i < t; i++)
            h += e.get(i, u) * e.get(i, l);
          for (h = -h / e.get(u, u), i = u; i < t; i++)
            e.set(i, l, e.get(i, l) + h * e.get(i, u));
        }
      }
      n[u] = -c;
    }
    this.QR = e, this.Rdiag = n;
  }
  solve(r) {
    r = _.checkMatrix(r);
    let e = this.QR, t = e.rows;
    if (r.rows !== t)
      throw new Error("Matrix row dimensions must agree");
    if (!this.isFullRank())
      throw new Error("Matrix is rank deficient");
    let s = r.columns, n = r.clone(), i = e.columns, l, u, h, c;
    for (h = 0; h < i; h++)
      for (u = 0; u < s; u++) {
        for (c = 0, l = h; l < t; l++)
          c += e.get(l, h) * n.get(l, u);
        for (c = -c / e.get(h, h), l = h; l < t; l++)
          n.set(l, u, n.get(l, u) + c * e.get(l, h));
      }
    for (h = i - 1; h >= 0; h--) {
      for (u = 0; u < s; u++)
        n.set(h, u, n.get(h, u) / this.Rdiag[h]);
      for (l = 0; l < h; l++)
        for (u = 0; u < s; u++)
          n.set(l, u, n.get(l, u) - n.get(h, u) * e.get(l, h));
    }
    return n.subMatrix(0, i - 1, 0, s - 1);
  }
  isFullRank() {
    let r = this.QR.columns;
    for (let e = 0; e < r; e++)
      if (this.Rdiag[e] === 0)
        return !1;
    return !0;
  }
  get upperTriangularMatrix() {
    let r = this.QR, e = r.columns, t = new _(e, e), s, n;
    for (s = 0; s < e; s++)
      for (n = 0; n < e; n++)
        s < n ? t.set(s, n, r.get(s, n)) : s === n ? t.set(s, n, this.Rdiag[s]) : t.set(s, n, 0);
    return t;
  }
  get orthogonalMatrix() {
    let r = this.QR, e = r.rows, t = r.columns, s = new _(e, t), n, i, l, u;
    for (l = t - 1; l >= 0; l--) {
      for (n = 0; n < e; n++)
        s.set(n, l, 0);
      for (s.set(l, l, 1), i = l; i < t; i++)
        if (r.get(l, l) !== 0) {
          for (u = 0, n = l; n < e; n++)
            u += r.get(n, l) * s.get(n, i);
          for (u = -u / r.get(l, l), n = l; n < e; n++)
            s.set(n, i, s.get(n, i) + u * r.get(n, l));
        }
    }
    return s;
  }
}, zt = class {
  constructor(r, e = {}) {
    if (r = wt.checkMatrix(r), r.isEmpty())
      throw new Error("Matrix must be non-empty");
    let t = r.rows, s = r.columns;
    const {
      computeLeftSingularVectors: n = !0,
      computeRightSingularVectors: i = !0,
      autoTranspose: l = !1
    } = e;
    let u = !!n, h = !!i, c = !1, a;
    if (t < s)
      if (!l)
        a = r.clone(), console.warn(
          "Computing SVD on a matrix with more columns than rows. Consider enabling autoTranspose"
        );
      else {
        a = r.transpose(), t = a.rows, s = a.columns, c = !0;
        let p = u;
        u = h, h = p;
      }
    else
      a = r.clone();
    let d = Math.min(t, s), y = Math.min(t + 1, s), w = new Float64Array(y), v = new _(t, d), j = new _(s, s), f = new Float64Array(s), E = new Float64Array(t), C = new Float64Array(y);
    for (let p = 0; p < y; p++) C[p] = p;
    let x = Math.min(t - 1, s), V = Math.max(0, Math.min(s - 2, t)), H = Math.max(x, V);
    for (let p = 0; p < H; p++) {
      if (p < x) {
        w[p] = 0;
        for (let b = p; b < t; b++)
          w[p] = kt(w[p], a.get(b, p));
        if (w[p] !== 0) {
          a.get(p, p) < 0 && (w[p] = -w[p]);
          for (let b = p; b < t; b++)
            a.set(b, p, a.get(b, p) / w[p]);
          a.set(p, p, a.get(p, p) + 1);
        }
        w[p] = -w[p];
      }
      for (let b = p + 1; b < s; b++) {
        if (p < x && w[p] !== 0) {
          let k = 0;
          for (let S = p; S < t; S++)
            k += a.get(S, p) * a.get(S, b);
          k = -k / a.get(p, p);
          for (let S = p; S < t; S++)
            a.set(S, b, a.get(S, b) + k * a.get(S, p));
        }
        f[b] = a.get(p, b);
      }
      if (u && p < x)
        for (let b = p; b < t; b++)
          v.set(b, p, a.get(b, p));
      if (p < V) {
        f[p] = 0;
        for (let b = p + 1; b < s; b++)
          f[p] = kt(f[p], f[b]);
        if (f[p] !== 0) {
          f[p + 1] < 0 && (f[p] = 0 - f[p]);
          for (let b = p + 1; b < s; b++)
            f[b] /= f[p];
          f[p + 1] += 1;
        }
        if (f[p] = -f[p], p + 1 < t && f[p] !== 0) {
          for (let b = p + 1; b < t; b++)
            E[b] = 0;
          for (let b = p + 1; b < t; b++)
            for (let k = p + 1; k < s; k++)
              E[b] += f[k] * a.get(b, k);
          for (let b = p + 1; b < s; b++) {
            let k = -f[b] / f[p + 1];
            for (let S = p + 1; S < t; S++)
              a.set(S, b, a.get(S, b) + k * E[S]);
          }
        }
        if (h)
          for (let b = p + 1; b < s; b++)
            j.set(b, p, f[b]);
      }
    }
    let $ = Math.min(s, t + 1);
    if (x < s && (w[x] = a.get(x, x)), t < $ && (w[$ - 1] = 0), V + 1 < $ && (f[V] = a.get(V, $ - 1)), f[$ - 1] = 0, u) {
      for (let p = x; p < d; p++) {
        for (let b = 0; b < t; b++)
          v.set(b, p, 0);
        v.set(p, p, 1);
      }
      for (let p = x - 1; p >= 0; p--)
        if (w[p] !== 0) {
          for (let b = p + 1; b < d; b++) {
            let k = 0;
            for (let S = p; S < t; S++)
              k += v.get(S, p) * v.get(S, b);
            k = -k / v.get(p, p);
            for (let S = p; S < t; S++)
              v.set(S, b, v.get(S, b) + k * v.get(S, p));
          }
          for (let b = p; b < t; b++)
            v.set(b, p, -v.get(b, p));
          v.set(p, p, 1 + v.get(p, p));
          for (let b = 0; b < p - 1; b++)
            v.set(b, p, 0);
        } else {
          for (let b = 0; b < t; b++)
            v.set(b, p, 0);
          v.set(p, p, 1);
        }
    }
    if (h)
      for (let p = s - 1; p >= 0; p--) {
        if (p < V && f[p] !== 0)
          for (let b = p + 1; b < s; b++) {
            let k = 0;
            for (let S = p + 1; S < s; S++)
              k += j.get(S, p) * j.get(S, b);
            k = -k / j.get(p + 1, p);
            for (let S = p + 1; S < s; S++)
              j.set(S, b, j.get(S, b) + k * j.get(S, p));
          }
        for (let b = 0; b < s; b++)
          j.set(b, p, 0);
        j.set(p, p, 1);
      }
    let F = $ - 1, Y = Number.EPSILON;
    for (; $ > 0; ) {
      let p, b;
      for (p = $ - 2; p >= -1 && p !== -1; p--) {
        const k = Number.MIN_VALUE + Y * Math.abs(w[p] + Math.abs(w[p + 1]));
        if (Math.abs(f[p]) <= k || Number.isNaN(f[p])) {
          f[p] = 0;
          break;
        }
      }
      if (p === $ - 2)
        b = 4;
      else {
        let k;
        for (k = $ - 1; k >= p && k !== p; k--) {
          let S = (k !== $ ? Math.abs(f[k]) : 0) + (k !== p + 1 ? Math.abs(f[k - 1]) : 0);
          if (Math.abs(w[k]) <= Y * S) {
            w[k] = 0;
            break;
          }
        }
        k === p ? b = 3 : k === $ - 1 ? b = 1 : (b = 2, p = k);
      }
      switch (p++, b) {
        case 1: {
          let k = f[$ - 2];
          f[$ - 2] = 0;
          for (let S = $ - 2; S >= p; S--) {
            let g = kt(w[S], k), m = w[S] / g, M = k / g;
            if (w[S] = g, S !== p && (k = -M * f[S - 1], f[S - 1] = m * f[S - 1]), h)
              for (let R = 0; R < s; R++)
                g = m * j.get(R, S) + M * j.get(R, $ - 1), j.set(R, $ - 1, -M * j.get(R, S) + m * j.get(R, $ - 1)), j.set(R, S, g);
          }
          break;
        }
        case 2: {
          let k = f[p - 1];
          f[p - 1] = 0;
          for (let S = p; S < $; S++) {
            let g = kt(w[S], k), m = w[S] / g, M = k / g;
            if (w[S] = g, k = -M * f[S], f[S] = m * f[S], u)
              for (let R = 0; R < t; R++)
                g = m * v.get(R, S) + M * v.get(R, p - 1), v.set(R, p - 1, -M * v.get(R, S) + m * v.get(R, p - 1)), v.set(R, S, g);
          }
          break;
        }
        case 3: {
          const k = Math.max(
            Math.abs(w[$ - 1]),
            Math.abs(w[$ - 2]),
            Math.abs(f[$ - 2]),
            Math.abs(w[p]),
            Math.abs(f[p])
          ), S = w[$ - 1] / k, g = w[$ - 2] / k, m = f[$ - 2] / k, M = w[p] / k, R = f[p] / k, T = ((g + S) * (g - S) + m * m) / 2, L = S * m * (S * m);
          let I = 0;
          (T !== 0 || L !== 0) && (T < 0 ? I = 0 - Math.sqrt(T * T + L) : I = Math.sqrt(T * T + L), I = L / (T + I));
          let D = (M + S) * (M - S) + I, W = M * R;
          for (let q = p; q < $ - 1; q++) {
            let A = kt(D, W);
            A === 0 && (A = Number.MIN_VALUE);
            let N = D / A, Z = W / A;
            if (q !== p && (f[q - 1] = A), D = N * w[q] + Z * f[q], f[q] = N * f[q] - Z * w[q], W = Z * w[q + 1], w[q + 1] = N * w[q + 1], h)
              for (let O = 0; O < s; O++)
                A = N * j.get(O, q) + Z * j.get(O, q + 1), j.set(O, q + 1, -Z * j.get(O, q) + N * j.get(O, q + 1)), j.set(O, q, A);
            if (A = kt(D, W), A === 0 && (A = Number.MIN_VALUE), N = D / A, Z = W / A, w[q] = A, D = N * f[q] + Z * w[q + 1], w[q + 1] = -Z * f[q] + N * w[q + 1], W = Z * f[q + 1], f[q + 1] = N * f[q + 1], u && q < t - 1)
              for (let O = 0; O < t; O++)
                A = N * v.get(O, q) + Z * v.get(O, q + 1), v.set(O, q + 1, -Z * v.get(O, q) + N * v.get(O, q + 1)), v.set(O, q, A);
          }
          f[$ - 2] = D;
          break;
        }
        case 4: {
          if (w[p] <= 0 && (w[p] = w[p] < 0 ? -w[p] : 0, h))
            for (let k = 0; k <= F; k++)
              j.set(k, p, -j.get(k, p));
          for (; p < F && !(w[p] >= w[p + 1]); ) {
            let k = w[p];
            if (w[p] = w[p + 1], w[p + 1] = k, h && p < s - 1)
              for (let S = 0; S < s; S++)
                k = j.get(S, p + 1), j.set(S, p + 1, j.get(S, p)), j.set(S, p, k);
            if (u && p < t - 1)
              for (let S = 0; S < t; S++)
                k = v.get(S, p + 1), v.set(S, p + 1, v.get(S, p)), v.set(S, p, k);
            p++;
          }
          $--;
          break;
        }
      }
    }
    if (c) {
      let p = j;
      j = v, v = p;
    }
    this.m = t, this.n = s, this.s = w, this.U = v, this.V = j;
  }
  solve(r) {
    let e = r, t = this.threshold, s = this.s.length, n = _.zeros(s, s);
    for (let d = 0; d < s; d++)
      Math.abs(this.s[d]) <= t ? n.set(d, d, 0) : n.set(d, d, 1 / this.s[d]);
    let i = this.U, l = this.rightSingularVectors, u = l.mmul(n), h = l.rows, c = i.rows, a = _.zeros(h, c);
    for (let d = 0; d < h; d++)
      for (let y = 0; y < c; y++) {
        let w = 0;
        for (let v = 0; v < s; v++)
          w += u.get(d, v) * i.get(y, v);
        a.set(d, y, w);
      }
    return a.mmul(e);
  }
  solveForDiagonal(r) {
    return this.solve(_.diag(r));
  }
  inverse() {
    let r = this.V, e = this.threshold, t = r.rows, s = r.columns, n = new _(t, this.s.length);
    for (let c = 0; c < t; c++)
      for (let a = 0; a < s; a++)
        Math.abs(this.s[a]) > e && n.set(c, a, r.get(c, a) / this.s[a]);
    let i = this.U, l = i.rows, u = i.columns, h = new _(t, l);
    for (let c = 0; c < t; c++)
      for (let a = 0; a < l; a++) {
        let d = 0;
        for (let y = 0; y < u; y++)
          d += n.get(c, y) * i.get(a, y);
        h.set(c, a, d);
      }
    return h;
  }
  get condition() {
    return this.s[0] / this.s[Math.min(this.m, this.n) - 1];
  }
  get norm2() {
    return this.s[0];
  }
  get rank() {
    let r = Math.max(this.m, this.n) * this.s[0] * Number.EPSILON, e = 0, t = this.s;
    for (let s = 0, n = t.length; s < n; s++)
      t[s] > r && e++;
    return e;
  }
  get diagonal() {
    return Array.from(this.s);
  }
  get threshold() {
    return Number.EPSILON / 2 * Math.max(this.m, this.n) * this.s[0];
  }
  get leftSingularVectors() {
    return this.U;
  }
  get rightSingularVectors() {
    return this.V;
  }
  get diagonalMatrix() {
    return _.diag(this.s);
  }
};
function Pr(o, r = !1) {
  return o = wt.checkMatrix(o), r ? new zt(o).inverse() : qe(o, _.eye(o.rows));
}
function qe(o, r, e = !1) {
  return o = wt.checkMatrix(o), r = wt.checkMatrix(r), e ? new zt(o).solve(r) : o.isSquare() ? new re(o).solve(r) : new pe(o).solve(r);
}
function Gt(o) {
  if (o = _.checkMatrix(o), o.isSquare()) {
    if (o.columns === 0)
      return 1;
    let r, e, t, s;
    if (o.columns === 2)
      return r = o.get(0, 0), e = o.get(0, 1), t = o.get(1, 0), s = o.get(1, 1), r * s - e * t;
    if (o.columns === 3) {
      let n, i, l;
      return n = new Zt(o, [1, 2], [1, 2]), i = new Zt(o, [1, 2], [0, 2]), l = new Zt(o, [1, 2], [0, 1]), r = o.get(0, 0), e = o.get(0, 1), t = o.get(0, 2), r * Gt(n) - e * Gt(i) + t * Gt(l);
    } else
      return new re(o).determinant;
  } else
    throw Error("determinant can only be calculated for a square matrix");
}
function Lr(o, r) {
  let e = [];
  for (let t = 0; t < o; t++)
    t !== r && e.push(t);
  return e;
}
function Vr(o, r, e, t = 1e-9, s = 1e-9) {
  if (o > s)
    return new Array(r.rows + 1).fill(0);
  {
    let n = r.addRow(e, [0]);
    for (let i = 0; i < n.rows; i++)
      Math.abs(n.get(i, 0)) < t && n.set(i, 0, 0);
    return n.to1DArray();
  }
}
function zr(o, r = {}) {
  const { thresholdValue: e = 1e-9, thresholdError: t = 1e-9 } = r;
  o = _.checkMatrix(o);
  let s = o.rows, n = new _(s, s);
  for (let i = 0; i < s; i++) {
    let l = _.columnVector(o.getRow(i)), u = o.subMatrixRow(Lr(s, i)).transpose(), c = new zt(u).solve(l), a = _.sub(l, u.mmul(c)).abs().max();
    n.setRow(
      i,
      Vr(a, c, i, e, t)
    );
  }
  return n;
}
function Ur(o, r = Number.EPSILON) {
  if (o = _.checkMatrix(o), o.isEmpty())
    return o.transpose();
  let e = new zt(o, { autoTranspose: !0 }), t = e.leftSingularVectors, s = e.rightSingularVectors, n = e.diagonal;
  for (let i = 0; i < n.length; i++)
    Math.abs(n[i]) > r ? n[i] = 1 / n[i] : n[i] = 0;
  return s.mmul(_.diag(n).mmul(t.transpose()));
}
function Wr(o, r = o, e = {}) {
  o = new _(o);
  let t = !1;
  if (typeof r == "object" && !_.isMatrix(r) && !gt.isAnyArray(r) ? (e = r, r = o, t = !0) : r = new _(r), o.rows !== r.rows)
    throw new TypeError("Both matrices must have the same number of rows");
  const { center: s = !0 } = e;
  s && (o = o.center("column"), t || (r = r.center("column")));
  const n = o.transpose().mmul(r);
  for (let i = 0; i < n.rows; i++)
    for (let l = 0; l < n.columns; l++)
      n.set(i, l, n.get(i, l) * (1 / (o.rows - 1)));
  return n;
}
function Br(o, r = o, e = {}) {
  o = new _(o);
  let t = !1;
  if (typeof r == "object" && !_.isMatrix(r) && !gt.isAnyArray(r) ? (e = r, r = o, t = !0) : r = new _(r), o.rows !== r.rows)
    throw new TypeError("Both matrices must have the same number of rows");
  const { center: s = !0, scale: n = !0 } = e;
  s && (o.center("column"), t || r.center("column")), n && (o.scale("column"), t || r.scale("column"));
  const i = o.standardDeviation("column", { unbiased: !0 }), l = t ? i : r.standardDeviation("column", { unbiased: !0 }), u = o.transpose().mmul(r);
  for (let h = 0; h < u.rows; h++)
    for (let c = 0; c < u.columns; c++)
      u.set(
        h,
        c,
        u.get(h, c) * (1 / (i[h] * l[c])) * (1 / (o.rows - 1))
      );
  return u;
}
let $e = class {
  constructor(r, e = {}) {
    const { assumeSymmetric: t = !1 } = e;
    if (r = wt.checkMatrix(r), !r.isSquare())
      throw new Error("Matrix is not a square matrix");
    if (r.isEmpty())
      throw new Error("Matrix must be non-empty");
    let s = r.columns, n = new _(s, s), i = new Float64Array(s), l = new Float64Array(s), u = r, h, c, a = !1;
    if (t ? a = !0 : a = r.isSymmetric(), a) {
      for (h = 0; h < s; h++)
        for (c = 0; c < s; c++)
          n.set(h, c, u.get(h, c));
      Ar(s, l, i, n), Qr(s, l, i, n);
    } else {
      let d = new _(s, s), y = new Float64Array(s);
      for (c = 0; c < s; c++)
        for (h = 0; h < s; h++)
          d.set(h, c, u.get(h, c));
      Kr(s, d, y, n), Jr(s, l, i, n, d);
    }
    this.n = s, this.e = l, this.d = i, this.V = n;
  }
  get realEigenvalues() {
    return Array.from(this.d);
  }
  get imaginaryEigenvalues() {
    return Array.from(this.e);
  }
  get eigenvectorMatrix() {
    return this.V;
  }
  get diagonalMatrix() {
    let r = this.n, e = this.e, t = this.d, s = new _(r, r), n, i;
    for (n = 0; n < r; n++) {
      for (i = 0; i < r; i++)
        s.set(n, i, 0);
      s.set(n, n, t[n]), e[n] > 0 ? s.set(n, n + 1, e[n]) : e[n] < 0 && s.set(n, n - 1, e[n]);
    }
    return s;
  }
};
function Ar(o, r, e, t) {
  let s, n, i, l, u, h, c, a;
  for (u = 0; u < o; u++)
    e[u] = t.get(o - 1, u);
  for (l = o - 1; l > 0; l--) {
    for (a = 0, i = 0, h = 0; h < l; h++)
      a = a + Math.abs(e[h]);
    if (a === 0)
      for (r[l] = e[l - 1], u = 0; u < l; u++)
        e[u] = t.get(l - 1, u), t.set(l, u, 0), t.set(u, l, 0);
    else {
      for (h = 0; h < l; h++)
        e[h] /= a, i += e[h] * e[h];
      for (s = e[l - 1], n = Math.sqrt(i), s > 0 && (n = -n), r[l] = a * n, i = i - s * n, e[l - 1] = s - n, u = 0; u < l; u++)
        r[u] = 0;
      for (u = 0; u < l; u++) {
        for (s = e[u], t.set(u, l, s), n = r[u] + t.get(u, u) * s, h = u + 1; h <= l - 1; h++)
          n += t.get(h, u) * e[h], r[h] += t.get(h, u) * s;
        r[u] = n;
      }
      for (s = 0, u = 0; u < l; u++)
        r[u] /= i, s += r[u] * e[u];
      for (c = s / (i + i), u = 0; u < l; u++)
        r[u] -= c * e[u];
      for (u = 0; u < l; u++) {
        for (s = e[u], n = r[u], h = u; h <= l - 1; h++)
          t.set(h, u, t.get(h, u) - (s * r[h] + n * e[h]));
        e[u] = t.get(l - 1, u), t.set(l, u, 0);
      }
    }
    e[l] = i;
  }
  for (l = 0; l < o - 1; l++) {
    if (t.set(o - 1, l, t.get(l, l)), t.set(l, l, 1), i = e[l + 1], i !== 0) {
      for (h = 0; h <= l; h++)
        e[h] = t.get(h, l + 1) / i;
      for (u = 0; u <= l; u++) {
        for (n = 0, h = 0; h <= l; h++)
          n += t.get(h, l + 1) * t.get(h, u);
        for (h = 0; h <= l; h++)
          t.set(h, u, t.get(h, u) - n * e[h]);
      }
    }
    for (h = 0; h <= l; h++)
      t.set(h, l + 1, 0);
  }
  for (u = 0; u < o; u++)
    e[u] = t.get(o - 1, u), t.set(o - 1, u, 0);
  t.set(o - 1, o - 1, 1), r[0] = 0;
}
function Qr(o, r, e, t) {
  let s, n, i, l, u, h, c, a, d, y, w, v, j, f, E, C;
  for (i = 1; i < o; i++)
    r[i - 1] = r[i];
  r[o - 1] = 0;
  let x = 0, V = 0, H = Number.EPSILON;
  for (h = 0; h < o; h++) {
    for (V = Math.max(V, Math.abs(e[h]) + Math.abs(r[h])), c = h; c < o && !(Math.abs(r[c]) <= H * V); )
      c++;
    if (c > h)
      do {
        for (s = e[h], a = (e[h + 1] - s) / (2 * r[h]), d = kt(a, 1), a < 0 && (d = -d), e[h] = r[h] / (a + d), e[h + 1] = r[h] * (a + d), y = e[h + 1], n = s - e[h], i = h + 2; i < o; i++)
          e[i] -= n;
        for (x = x + n, a = e[c], w = 1, v = w, j = w, f = r[h + 1], E = 0, C = 0, i = c - 1; i >= h; i--)
          for (j = v, v = w, C = E, s = w * r[i], n = w * a, d = kt(a, r[i]), r[i + 1] = E * d, E = r[i] / d, w = a / d, a = w * e[i] - E * s, e[i + 1] = n + E * (w * s + E * e[i]), u = 0; u < o; u++)
            n = t.get(u, i + 1), t.set(u, i + 1, E * t.get(u, i) + w * n), t.set(u, i, w * t.get(u, i) - E * n);
        a = -E * C * j * f * r[h] / y, r[h] = E * a, e[h] = w * a;
      } while (Math.abs(r[h]) > H * V);
    e[h] = e[h] + x, r[h] = 0;
  }
  for (i = 0; i < o - 1; i++) {
    for (u = i, a = e[i], l = i + 1; l < o; l++)
      e[l] < a && (u = l, a = e[l]);
    if (u !== i)
      for (e[u] = e[i], e[i] = a, l = 0; l < o; l++)
        a = t.get(l, i), t.set(l, i, t.get(l, u)), t.set(l, u, a);
  }
}
function Kr(o, r, e, t) {
  let s = 0, n = o - 1, i, l, u, h, c, a, d;
  for (a = s + 1; a <= n - 1; a++) {
    for (d = 0, h = a; h <= n; h++)
      d = d + Math.abs(r.get(h, a - 1));
    if (d !== 0) {
      for (u = 0, h = n; h >= a; h--)
        e[h] = r.get(h, a - 1) / d, u += e[h] * e[h];
      for (l = Math.sqrt(u), e[a] > 0 && (l = -l), u = u - e[a] * l, e[a] = e[a] - l, c = a; c < o; c++) {
        for (i = 0, h = n; h >= a; h--)
          i += e[h] * r.get(h, c);
        for (i = i / u, h = a; h <= n; h++)
          r.set(h, c, r.get(h, c) - i * e[h]);
      }
      for (h = 0; h <= n; h++) {
        for (i = 0, c = n; c >= a; c--)
          i += e[c] * r.get(h, c);
        for (i = i / u, c = a; c <= n; c++)
          r.set(h, c, r.get(h, c) - i * e[c]);
      }
      e[a] = d * e[a], r.set(a, a - 1, d * l);
    }
  }
  for (h = 0; h < o; h++)
    for (c = 0; c < o; c++)
      t.set(h, c, h === c ? 1 : 0);
  for (a = n - 1; a >= s + 1; a--)
    if (r.get(a, a - 1) !== 0) {
      for (h = a + 1; h <= n; h++)
        e[h] = r.get(h, a - 1);
      for (c = a; c <= n; c++) {
        for (l = 0, h = a; h <= n; h++)
          l += e[h] * t.get(h, c);
        for (l = l / e[a] / r.get(a, a - 1), h = a; h <= n; h++)
          t.set(h, c, t.get(h, c) + l * e[h]);
      }
    }
}
function Jr(o, r, e, t, s) {
  let n = o - 1, i = 0, l = o - 1, u = Number.EPSILON, h = 0, c = 0, a = 0, d = 0, y = 0, w = 0, v = 0, j = 0, f, E, C, x, V, H, $, F, Y, p, b, k, S, g, m;
  for (f = 0; f < o; f++)
    for ((f < i || f > l) && (e[f] = s.get(f, f), r[f] = 0), E = Math.max(f - 1, 0); E < o; E++)
      c = c + Math.abs(s.get(f, E));
  for (; n >= i; ) {
    for (x = n; x > i && (w = Math.abs(s.get(x - 1, x - 1)) + Math.abs(s.get(x, x)), w === 0 && (w = c), !(Math.abs(s.get(x, x - 1)) < u * w)); )
      x--;
    if (x === n)
      s.set(n, n, s.get(n, n) + h), e[n] = s.get(n, n), r[n] = 0, n--, j = 0;
    else if (x === n - 1) {
      if ($ = s.get(n, n - 1) * s.get(n - 1, n), a = (s.get(n - 1, n - 1) - s.get(n, n)) / 2, d = a * a + $, v = Math.sqrt(Math.abs(d)), s.set(n, n, s.get(n, n) + h), s.set(n - 1, n - 1, s.get(n - 1, n - 1) + h), F = s.get(n, n), d >= 0) {
        for (v = a >= 0 ? a + v : a - v, e[n - 1] = F + v, e[n] = e[n - 1], v !== 0 && (e[n] = F - $ / v), r[n - 1] = 0, r[n] = 0, F = s.get(n, n - 1), w = Math.abs(F) + Math.abs(v), a = F / w, d = v / w, y = Math.sqrt(a * a + d * d), a = a / y, d = d / y, E = n - 1; E < o; E++)
          v = s.get(n - 1, E), s.set(n - 1, E, d * v + a * s.get(n, E)), s.set(n, E, d * s.get(n, E) - a * v);
        for (f = 0; f <= n; f++)
          v = s.get(f, n - 1), s.set(f, n - 1, d * v + a * s.get(f, n)), s.set(f, n, d * s.get(f, n) - a * v);
        for (f = i; f <= l; f++)
          v = t.get(f, n - 1), t.set(f, n - 1, d * v + a * t.get(f, n)), t.set(f, n, d * t.get(f, n) - a * v);
      } else
        e[n - 1] = F + a, e[n] = F + a, r[n - 1] = v, r[n] = -v;
      n = n - 2, j = 0;
    } else {
      if (F = s.get(n, n), Y = 0, $ = 0, x < n && (Y = s.get(n - 1, n - 1), $ = s.get(n, n - 1) * s.get(n - 1, n)), j === 10) {
        for (h += F, f = i; f <= n; f++)
          s.set(f, f, s.get(f, f) - F);
        w = Math.abs(s.get(n, n - 1)) + Math.abs(s.get(n - 1, n - 2)), F = Y = 0.75 * w, $ = -0.4375 * w * w;
      }
      if (j === 30 && (w = (Y - F) / 2, w = w * w + $, w > 0)) {
        for (w = Math.sqrt(w), Y < F && (w = -w), w = F - $ / ((Y - F) / 2 + w), f = i; f <= n; f++)
          s.set(f, f, s.get(f, f) - w);
        h += w, F = Y = $ = 0.964;
      }
      for (j = j + 1, V = n - 2; V >= x && (v = s.get(V, V), y = F - v, w = Y - v, a = (y * w - $) / s.get(V + 1, V) + s.get(V, V + 1), d = s.get(V + 1, V + 1) - v - y - w, y = s.get(V + 2, V + 1), w = Math.abs(a) + Math.abs(d) + Math.abs(y), a = a / w, d = d / w, y = y / w, !(V === x || Math.abs(s.get(V, V - 1)) * (Math.abs(d) + Math.abs(y)) < u * (Math.abs(a) * (Math.abs(s.get(V - 1, V - 1)) + Math.abs(v) + Math.abs(s.get(V + 1, V + 1)))))); )
        V--;
      for (f = V + 2; f <= n; f++)
        s.set(f, f - 2, 0), f > V + 2 && s.set(f, f - 3, 0);
      for (C = V; C <= n - 1 && (g = C !== n - 1, C !== V && (a = s.get(C, C - 1), d = s.get(C + 1, C - 1), y = g ? s.get(C + 2, C - 1) : 0, F = Math.abs(a) + Math.abs(d) + Math.abs(y), F !== 0 && (a = a / F, d = d / F, y = y / F)), F !== 0); C++)
        if (w = Math.sqrt(a * a + d * d + y * y), a < 0 && (w = -w), w !== 0) {
          for (C !== V ? s.set(C, C - 1, -w * F) : x !== V && s.set(C, C - 1, -s.get(C, C - 1)), a = a + w, F = a / w, Y = d / w, v = y / w, d = d / a, y = y / a, E = C; E < o; E++)
            a = s.get(C, E) + d * s.get(C + 1, E), g && (a = a + y * s.get(C + 2, E), s.set(C + 2, E, s.get(C + 2, E) - a * v)), s.set(C, E, s.get(C, E) - a * F), s.set(C + 1, E, s.get(C + 1, E) - a * Y);
          for (f = 0; f <= Math.min(n, C + 3); f++)
            a = F * s.get(f, C) + Y * s.get(f, C + 1), g && (a = a + v * s.get(f, C + 2), s.set(f, C + 2, s.get(f, C + 2) - a * y)), s.set(f, C, s.get(f, C) - a), s.set(f, C + 1, s.get(f, C + 1) - a * d);
          for (f = i; f <= l; f++)
            a = F * t.get(f, C) + Y * t.get(f, C + 1), g && (a = a + v * t.get(f, C + 2), t.set(f, C + 2, t.get(f, C + 2) - a * y)), t.set(f, C, t.get(f, C) - a), t.set(f, C + 1, t.get(f, C + 1) - a * d);
        }
    }
  }
  if (c !== 0) {
    for (n = o - 1; n >= 0; n--)
      if (a = e[n], d = r[n], d === 0)
        for (x = n, s.set(n, n, 1), f = n - 1; f >= 0; f--) {
          for ($ = s.get(f, f) - a, y = 0, E = x; E <= n; E++)
            y = y + s.get(f, E) * s.get(E, n);
          if (r[f] < 0)
            v = $, w = y;
          else if (x = f, r[f] === 0 ? s.set(f, n, $ !== 0 ? -y / $ : -y / (u * c)) : (F = s.get(f, f + 1), Y = s.get(f + 1, f), d = (e[f] - a) * (e[f] - a) + r[f] * r[f], H = (F * w - v * y) / d, s.set(f, n, H), s.set(
            f + 1,
            n,
            Math.abs(F) > Math.abs(v) ? (-y - $ * H) / F : (-w - Y * H) / v
          )), H = Math.abs(s.get(f, n)), u * H * H > 1)
            for (E = f; E <= n; E++)
              s.set(E, n, s.get(E, n) / H);
        }
      else if (d < 0)
        for (x = n - 1, Math.abs(s.get(n, n - 1)) > Math.abs(s.get(n - 1, n)) ? (s.set(n - 1, n - 1, d / s.get(n, n - 1)), s.set(n - 1, n, -(s.get(n, n) - a) / s.get(n, n - 1))) : (m = Xt(0, -s.get(n - 1, n), s.get(n - 1, n - 1) - a, d), s.set(n - 1, n - 1, m[0]), s.set(n - 1, n, m[1])), s.set(n, n - 1, 0), s.set(n, n, 1), f = n - 2; f >= 0; f--) {
          for (p = 0, b = 0, E = x; E <= n; E++)
            p = p + s.get(f, E) * s.get(E, n - 1), b = b + s.get(f, E) * s.get(E, n);
          if ($ = s.get(f, f) - a, r[f] < 0)
            v = $, y = p, w = b;
          else if (x = f, r[f] === 0 ? (m = Xt(-p, -b, $, d), s.set(f, n - 1, m[0]), s.set(f, n, m[1])) : (F = s.get(f, f + 1), Y = s.get(f + 1, f), k = (e[f] - a) * (e[f] - a) + r[f] * r[f] - d * d, S = (e[f] - a) * 2 * d, k === 0 && S === 0 && (k = u * c * (Math.abs($) + Math.abs(d) + Math.abs(F) + Math.abs(Y) + Math.abs(v))), m = Xt(
            F * y - v * p + d * b,
            F * w - v * b - d * p,
            k,
            S
          ), s.set(f, n - 1, m[0]), s.set(f, n, m[1]), Math.abs(F) > Math.abs(v) + Math.abs(d) ? (s.set(
            f + 1,
            n - 1,
            (-p - $ * s.get(f, n - 1) + d * s.get(f, n)) / F
          ), s.set(
            f + 1,
            n,
            (-b - $ * s.get(f, n) - d * s.get(f, n - 1)) / F
          )) : (m = Xt(
            -y - Y * s.get(f, n - 1),
            -w - Y * s.get(f, n),
            v,
            d
          ), s.set(f + 1, n - 1, m[0]), s.set(f + 1, n, m[1]))), H = Math.max(Math.abs(s.get(f, n - 1)), Math.abs(s.get(f, n))), u * H * H > 1)
            for (E = f; E <= n; E++)
              s.set(E, n - 1, s.get(E, n - 1) / H), s.set(E, n, s.get(E, n) / H);
        }
    for (f = 0; f < o; f++)
      if (f < i || f > l)
        for (E = f; E < o; E++)
          t.set(f, E, s.get(f, E));
    for (E = o - 1; E >= i; E--)
      for (f = i; f <= l; f++) {
        for (v = 0, C = i; C <= Math.min(E, l); C++)
          v = v + t.get(f, C) * s.get(C, E);
        t.set(f, E, v);
      }
  }
}
function Xt(o, r, e, t) {
  let s, n;
  return Math.abs(e) > Math.abs(t) ? (s = t / e, n = e + s * t, [(o + s * r) / n, (r - s * o) / n]) : (s = e / t, n = t + s * e, [(s * o + r) / n, (s * r - o) / n]);
}
let Fe = class {
  constructor(r) {
    if (r = wt.checkMatrix(r), !r.isSymmetric())
      throw new Error("Matrix is not symmetric");
    let e = r, t = e.rows, s = new _(t, t), n = !0, i, l, u;
    for (l = 0; l < t; l++) {
      let h = 0;
      for (u = 0; u < l; u++) {
        let c = 0;
        for (i = 0; i < u; i++)
          c += s.get(u, i) * s.get(l, i);
        c = (e.get(l, u) - c) / s.get(u, u), s.set(l, u, c), h = h + c * c;
      }
      for (h = e.get(l, l) - h, n && (n = h > 0), s.set(l, l, Math.sqrt(Math.max(h, 0))), u = l + 1; u < t; u++)
        s.set(l, u, 0);
    }
    this.L = s, this.positiveDefinite = n;
  }
  isPositiveDefinite() {
    return this.positiveDefinite;
  }
  solve(r) {
    r = wt.checkMatrix(r);
    let e = this.L, t = e.rows;
    if (r.rows !== t)
      throw new Error("Matrix dimensions do not match");
    if (this.isPositiveDefinite() === !1)
      throw new Error("Matrix is not positive definite");
    let s = r.columns, n = r.clone(), i, l, u;
    for (u = 0; u < t; u++)
      for (l = 0; l < s; l++) {
        for (i = 0; i < u; i++)
          n.set(u, l, n.get(u, l) - n.get(i, l) * e.get(u, i));
        n.set(u, l, n.get(u, l) / e.get(u, u));
      }
    for (u = t - 1; u >= 0; u--)
      for (l = 0; l < s; l++) {
        for (i = u + 1; i < t; i++)
          n.set(u, l, n.get(u, l) - n.get(i, l) * e.get(i, u));
        n.set(u, l, n.get(u, l) / e.get(u, u));
      }
    return n;
  }
  get lowerTriangularMatrix() {
    return this.L;
  }
};
class Ne {
  constructor(r, e = {}) {
    r = wt.checkMatrix(r);
    let { Y: t } = e;
    const {
      scaleScores: s = !1,
      maxIterations: n = 1e3,
      terminationCriteria: i = 1e-10
    } = e;
    let l;
    if (t) {
      if (gt.isAnyArray(t) && typeof t[0] == "number" ? t = _.columnVector(t) : t = wt.checkMatrix(t), t.rows !== r.rows)
        throw new Error("Y should have the same number of rows as X");
      l = t.getColumnVector(0);
    } else
      l = r.getColumnVector(0);
    let u = 1, h, c, a, d;
    for (let y = 0; y < n && u > i; y++)
      a = r.transpose().mmul(l).div(l.transpose().mmul(l).get(0, 0)), a = a.div(a.norm()), h = r.mmul(a).div(a.transpose().mmul(a).get(0, 0)), y > 0 && (u = h.clone().sub(d).pow(2).sum()), d = h.clone(), t ? (c = t.transpose().mmul(h).div(h.transpose().mmul(h).get(0, 0)), c = c.div(c.norm()), l = t.mmul(c).div(c.transpose().mmul(c).get(0, 0))) : l = h;
    if (t) {
      let y = r.transpose().mmul(h).div(h.transpose().mmul(h).get(0, 0));
      y = y.div(y.norm());
      let w = r.clone().sub(h.clone().mmul(y.transpose())), v = l.transpose().mmul(h).div(h.transpose().mmul(h).get(0, 0)), j = t.clone().sub(
        h.clone().mulS(v.get(0, 0)).mmul(c.transpose())
      );
      this.t = h, this.p = y.transpose(), this.w = a.transpose(), this.q = c, this.u = l, this.s = h.transpose().mmul(h), this.xResidual = w, this.yResidual = j, this.betas = v;
    } else
      this.w = a.transpose(), this.s = h.transpose().mmul(h).sqrt(), s ? this.t = h.clone().div(this.s.get(0, 0)) : this.t = h, this.xResidual = r.sub(h.mmul(a.transpose()));
  }
}
var Yr = Q.AbstractMatrix = nt, Xr = Q.CHO = Fe, Zr = Q.CholeskyDecomposition = Fe, Gr = Q.DistanceMatrix = Ie, Hr = Q.EVD = $e, ts = Q.EigenvalueDecomposition = $e, es = Q.LU = re, rs = Q.LuDecomposition = re, xe = Q.Matrix = _, ss = Q.MatrixColumnSelectionView = Ir, ns = Q.MatrixColumnView = Cr, os = Q.MatrixFlipColumnView = Dr, is = Q.MatrixFlipRowView = Or, ls = Q.MatrixRowSelectionView = $r, hs = Q.MatrixRowView = qr, us = Q.MatrixSelectionView = Zt, as = Q.MatrixSubView = Fr, fs = Q.MatrixTransposeView = Nr, cs = Q.NIPALS = Ne, ms = Q.Nipals = Ne, ps = Q.QR = pe, gs = Q.QrDecomposition = pe, ws = Q.SVD = zt, ds = Q.SingularValueDecomposition = zt, ys = Q.SymmetricMatrix = At, vs = Q.WrapperMatrix1D = Oe, Ss = Q.WrapperMatrix2D = wt, bs = Q.correlation = Br, Ms = Q.covariance = Wr, Ee = Q.default = _, Es = Q.determinant = Gt, ks = Q.inverse = Pr, Rs = Q.linearDependencies = zr, js = Q.pseudoInverse = Ur, _s = Q.solve = qe, Ts = Q.wrap = xr;
const Cs = Yr, Is = Xr, Ds = Zr, Os = Gr, qs = Hr, $s = ts, Fs = es, Ns = rs, xs = xe, Ps = ss, Ls = ns, Vs = os, zs = is, Us = ls, Ws = hs, Bs = us, As = as, Qs = fs, Ks = cs, Js = ms, Ys = ps, Xs = gs, Zs = ws, Gs = ds, Hs = ys, tn = vs, en = Ss, rn = bs, sn = Ms, nn = Ee.Matrix ? Ee.Matrix : xe, on = Es, ln = ks, hn = Rs, un = js, an = _s, fn = Ts, cn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  AbstractMatrix: Cs,
  CHO: Is,
  CholeskyDecomposition: Ds,
  DistanceMatrix: Os,
  EVD: qs,
  EigenvalueDecomposition: $s,
  LU: Fs,
  LuDecomposition: Ns,
  Matrix: xs,
  MatrixColumnSelectionView: Ps,
  MatrixColumnView: Ls,
  MatrixFlipColumnView: Vs,
  MatrixFlipRowView: zs,
  MatrixRowSelectionView: Us,
  MatrixRowView: Ws,
  MatrixSelectionView: Bs,
  MatrixSubView: As,
  MatrixTransposeView: Qs,
  NIPALS: Ks,
  Nipals: Js,
  QR: Ys,
  QrDecomposition: Xs,
  SVD: Zs,
  SingularValueDecomposition: Gs,
  SymmetricMatrix: Hs,
  WrapperMatrix1D: tn,
  WrapperMatrix2D: en,
  correlation: rn,
  covariance: sn,
  default: nn,
  determinant: on,
  inverse: ln,
  linearDependencies: hn,
  pseudoInverse: un,
  solve: an,
  wrap: fn
}, Symbol.toStringTag, { value: "Module" }));
class ge extends fe {
  /**
   * @param x - explanatory variable
   * @param y - response variable
   */
  constructor(r, e) {
    if (super(), r === !0) {
      const t = e;
      this.slope = t.slope, this.intercept = t.intercept, this.coefficients = [t.intercept, t.slope];
    } else {
      _e(r, e);
      const t = mn(r, e);
      this.slope = t.slope, this.intercept = t.intercept, this.coefficients = [t.intercept, t.slope];
    }
  }
  /**
   * Get the parameters and model name in JSON format
   * @returns
   */
  toJSON() {
    return {
      name: "simpleLinearRegression",
      slope: this.slope,
      intercept: this.intercept
    };
  }
  _predict(r) {
    return this.slope * r + this.intercept;
  }
  /**
   * Finds x for the given y value.
   * @param y - response variable value
   * @returns - x value
   */
  computeX(r) {
    return (r - this.intercept) / this.slope;
  }
  /**
   * Strings the linear function in the form 'f(x) = ax + b'
   * @param precision - number of significant figures.
   * @returns
   */
  toString(r) {
    let e = "f(x) = ";
    if (this.slope !== 0) {
      const t = le(this.slope, r);
      if (e += `${t === "1" ? "" : `${t} * `}x`, this.intercept !== 0) {
        const s = Math.abs(this.intercept), n = s === this.intercept ? "+" : "-";
        e += ` ${n} ${le(s, r)}`;
      }
    } else
      e += le(this.intercept, r);
    return e;
  }
  /**
   * Strings the linear function in the form 'f(x) = ax + b'
   * @param precision - number of significant figures.
   * @returns
   */
  toLaTeX(r) {
    return this.toString(r);
  }
  /**
   * Class instance from a JSON Object.
   * @param json
   * @returns
   */
  static load(r) {
    if (r.name !== "simpleLinearRegression")
      throw new TypeError("not a SLR model");
    return new ge(!0, r);
  }
}
function mn(o, r) {
  const e = o.length;
  let t = 0, s = 0, n = 0, i = 0;
  for (let h = 0; h < e; h++)
    t += o[h], s += r[h], n += o[h] * o[h], i += o[h] * r[h];
  const u = (e * i - t * s) / (e * n - t * t);
  return {
    slope: u,
    intercept: 1 / e * s - u * (1 / e) * t
  };
}
const pn = /* @__PURE__ */ te(cn);
function Pe(o, r) {
  let e = 0;
  for (let t = 0; t < o.length; t++)
    e += (o[t] - r[t]) * (o[t] - r[t]);
  return e;
}
function gn(o, r) {
  return Math.sqrt(Pe(o, r));
}
const wn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  euclidean: gn,
  squaredEuclidean: Pe
}, Symbol.toStringTag, { value: "Module" })), Ut = /* @__PURE__ */ te(wn), { squaredEuclidean: zn } = Ut, { squaredEuclidean: Un } = Ut, { euclidean: Wn } = Ut, { euclidean: Bn } = Ut, { squaredEuclidean: An } = Ut, { squaredEuclidean: Qn } = Ut, { Matrix: Kn, MatrixTransposeView: Jn } = pn;
var dn = { exports: {} };
(function(o) {
  (function() {
    function r(s) {
      for (var n = 0, i = s.length - 1, l = void 0, u = void 0, h = void 0, c = t(n, i); ; ) {
        if (i <= n) return s[c];
        if (i == n + 1) return s[n] > s[i] && e(s, n, i), s[c];
        for (l = t(n, i), s[l] > s[i] && e(s, l, i), s[n] > s[i] && e(s, n, i), s[l] > s[n] && e(s, l, n), e(s, l, n + 1), u = n + 1, h = i; ; ) {
          do
            u++;
          while (s[n] > s[u]);
          do
            h--;
          while (s[h] > s[n]);
          if (h < u) break;
          e(s, u, h);
        }
        e(s, n, h), h <= c && (n = u), h >= c && (i = h - 1);
      }
    }
    var e = function(n, i, l) {
      var u;
      return u = [n[l], n[i]], n[i] = u[0], n[l] = u[1], u;
    }, t = function(n, i) {
      return ~~((n + i) / 2);
    };
    o.exports ? o.exports = r : window.median = r;
  })();
})(dn);
function yn(o, r, e) {
  const t = {
    nome: "Safra",
    culturas: {}
  }, s = Ze.parse(o, {
    header: !0,
    skipEmptyLines: !0
  }).data;
  for (const n of s) {
    const i = n.cultura_nome, l = n.safra_id;
    if (!i) continue;
    l && (t.nome = l);
    const u = new Date(n.lancamento_data);
    if (r && u < new Date(r) || e && u > new Date(e)) continue;
    t.culturas[i] || (t.culturas[i] = {
      nome: i,
      lancamentos: [],
      balanco: { receitas: 0, despesas: 0, lucro: 0 }
    });
    const h = t.culturas[i];
    let c = parseFloat(n.lancamento_valor);
    n.lancamento_tipo === "despesa" && (c = -c), h.lancamentos.push({
      data: u,
      categoria: n.lancamento_categoria,
      descricao: n.lancamento_descricao,
      valor: c
    });
  }
  for (const n of Object.values(t.culturas)) {
    let i = 0, l = 0;
    for (const u of n.lancamentos)
      u.valor > 0 ? i += u.valor : l += u.valor;
    n.balanco.receitas = i, n.balanco.despesas = l, n.balanco.lucro = i + l;
  }
  console.log("--- Calculando projeções de custo (v2) ---");
  for (const n of Object.values(t.culturas)) {
    const i = n.lancamentos.filter((c) => c.valor < 0).sort((c, a) => c.data.getTime() - a.data.getTime());
    if (i.length < 2) {
      console.log(`Projeção pulada para ${n.nome}: dados insuficientes (${i.length})`);
      continue;
    }
    const l = [], u = [];
    let h = 0;
    i.forEach((c, a) => {
      h += Math.abs(c.valor), l.push(a), u.push(h);
    });
    try {
      const c = new ge(l, u), a = i.length * 1.1, d = c.predict(a);
      n.projecaoCusto = d, console.log(`Projeção para ${n.nome} (10% mais lançamentos): R$ ${d.toFixed(2)}`);
    } catch (c) {
      console.error(`Erro ao calcular regressão para ${n.nome}: ${c}`);
    }
  }
  return t;
}
const Le = Dt.dirname(Ae(import.meta.url));
process.env.APP_ROOT = Dt.join(Le, "..");
const ae = process.env.VITE_DEV_SERVER_URL, Yn = Dt.join(process.env.APP_ROOT, "dist-electron"), Ve = Dt.join(process.env.APP_ROOT, "dist");
process.env.VITE_PUBLIC = ae ? Dt.join(process.env.APP_ROOT, "public") : Ve;
let It;
function ze() {
  It = new Re({
    icon: Dt.join(process.env.VITE_PUBLIC, "electron-vite.svg"),
    webPreferences: {
      preload: Dt.join(Le, "preload.mjs")
    }
  }), It.webContents.on("did-finish-load", () => {
    It == null || It.webContents.send("main-process-message", (/* @__PURE__ */ new Date()).toLocaleString());
  }), ae ? It.loadURL(ae) : It.loadFile(Dt.join(Ve, "index.html"));
}
ke.handle("dialog:abrirArquivo", async () => {
  const { canceled: o, filePaths: r } = await Be.showOpenDialog({
    title: "Selecionar CSV da Safra",
    filters: [{ name: "Arquivos CSV", extensions: ["csv"] }],
    properties: ["openFile"]
  });
  return o || r.length === 0 ? null : r[0];
});
ke.handle("processar:csv", async (o, r) => {
  console.log("--- Recebido pedido para processar CSV com filtros ---"), console.log("Argumentos:", r);
  try {
    const e = Qe.readFileSync(r.caminho, "utf-8"), t = yn(e, r.dataInicio, r.dataFim);
    return console.log("--- Processamento concluído! Enviando dados para o React. ---"), t;
  } catch (e) {
    return console.error("Erro ao ler ou processar o arquivo:", e), null;
  }
});
Ht.on("window-all-closed", () => {
  process.platform !== "darwin" && (Ht.quit(), It = null);
});
Ht.on("activate", () => {
  Re.getAllWindows().length === 0 && ze();
});
Ht.whenReady().then(ze);
export {
  Yn as MAIN_DIST,
  Ve as RENDERER_DIST,
  ae as VITE_DEV_SERVER_URL
};
