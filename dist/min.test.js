function e(e, t = "" + ot) {
const n = t.length;
let r = "";
for (let o = 0; e.length > o; o++) {
const a = Reflect.apply(ot, e, [ o ]) ^ Reflect.apply(ot, t, [ o % n ]);
r += at(a);
}
return r;
}

function t() {
if (!bt.game?.initialized) return;
const e = pt.je.Ne;
try {
(e => {
e && pt.je.Pe && bt.game[xt.S].layers[3].children.forEach(e => {
e._texture?.textureCacheIds && e._texture.textureCacheIds.some(e => e.includes("ceiling") && !e.includes("map-building-container-ceiling-05") || e.includes("map-snow-")) && (e.visible = !1);
});
})(e), e && bt.game[xt.B][xt.Ce].forEach(e => {
pt.je.Re && (e.sprite._tintRGB = 1), e.sprite.alpha = pt.je.Oe / 1e3;
}), (e => {
e && bt.game[xt.Se][xt.ye][xt.pe].forEach(e => {
[ "tree", "table", "stairs", "bush" ].some(t => e.type.includes(t)) && (e.sprite.alpha = pt.je.Ae / 100);
});
})(e);
} catch {}
}

function n(e, t, n) {
const r = e[t], o = new Proxy(r, n);
Ct.set(o, r), e[t] = o;
}

function r(e) {
return Object.keys(bt.game[xt.P].teamInfo).find(t => bt.game[xt.P].teamInfo[t].playerIds.includes(e.__id));
}

function o(e) {
const t = e[xt.ie][xt.xe];
return t && Lt[t] ? Lt[t] : null;
}

function a(e) {
return e ? Lt[e.bulletType] : null;
}

function i(e) {
if (!en.Te) return;
const {De: t, Le: n, Be: r, Ee: o} = e, a = t ?? "idle", i = performance.now();
if (hn(i), "idle" === a) {
dn();
const e = tn(en.Ie), t = en.Fe ?? tn(e);
if (!o && nn(t, e)) {
const n = cn(t, e);
en.We = {
startPos: tn(t),
targetPos: tn(e),
startTime: i,
duration: n
}, un(n);
} else en.We = null, sn(null);
en.De = "idle", en.He = null;
} else {
dn();
const e = n ? {
x: n.x,
y: n.y
} : tn(en.Ie), t = en.Fe ?? tn(en.Ie), r = nn(e, en.He);
a !== en.De || r ? (en.We = {
startPos: tn(t),
targetPos: tn(e),
startTime: i,
duration: o ? 0 : cn(t, e)
}, en.He = tn(e)) : en.We && (en.We.targetPos = tn(e)), en.De = a;
}
const l = rn(r);
((e, t) => !((e || t) && (!e || !t || e.touchMoveActive !== t.touchMoveActive || Math.abs(e.touchMoveLen - t.touchMoveLen) > Yt || Math.abs(e.x - t.x) > Yt || Math.abs(e.y - t.y) > Yt)))(l, en.Ke) || (en.Ge = {
startDir: rn(en.$e),
targetDir: l,
startTime: i,
duration: en.We?.duration ?? 195
}, en.Ke = l), hn(i);
}

function l(e) {
const t = bt.game[xt.U], n = r(e) === r(t);
Reflect.defineProperty(e.nameText, "visible", {
get: () => pt.Ze.Ve && pt.Ze.Ne,
set() {}
}), e.nameText.visible = !0, e.nameText.tint = n ? 13360629 : 16721960, e.nameText.style.fill = n ? "#3a88f4" : "#ff2828", 
e.nameText.style.fontSize = 20, e.nameText.style.dropShadowBlur = .1;
}

function c() {
try {
const e = bt.game[xt.U], t = bt.game[xt.P].playerPool[xt.pe];
if (!(bt.pixi && e && e.container && bt.game?.initialized)) return;
const n = Tn(e.container, "playerLines");
n.clear(), pt.Ze.Ne && pt.Ze.qe && ((e, t, n) => {
const o = e[xt.ce].x, a = e[xt.ce].y, i = r(e), l = Pn(e.layer), c = On(e);
t.forEach(t => {
if (!t.active || t[xt.ie][xt.Me] || e.__id === t.__id) return;
const s = r(t), d = An(t.layer, c, l);
n.lineStyle(2, s === i ? xn : d && !t.downed ? Mn : Cn, .45), n.moveTo(0, 0), n.lineTo(16 * (t[xt.ce].x - o), 16 * (a - t[xt.ce].y));
});
})(e, t, n);
const i = Tn(e.container, "grenadeDangerZones");
i.clear(), pt.Ze.Ne && pt.Ze.Je.Ue && ((e, t) => {
const n = e[xt.ce].x, r = e[xt.ce].y, o = Pn(e.layer), a = On(e), i = bt.game?.[xt.V]?.[xt.ze];
i && Object.values(i).filter(e => 9 === e.__type && "smoke" !== e.type || e.smokeEmitter && e.explodeParticle).forEach(e => {
const i = An(e.layer, a, o);
t.beginFill(i ? Mn : Cn, i ? .1 : .2), t.drawCircle(16 * (e.pos.x - n), 16 * (r - e.pos.y), 208), 
t.endFill(), t.lineStyle(2, 0, .2), t.drawCircle(16 * (e.pos.x - n), 16 * (r - e.pos.y), 208);
});
})(e, i);
const c = Tn(e.container, "grenadeTrajectory");
c.clear(), pt.Ze.Ne && pt.Ze.Je.Xe && ((e, t) => {
if (3 !== e[xt.le][xt._e]) return;
const n = e[xt.ie][xt.xe];
if (!n) return;
const r = bt.game, o = e[xt.ce].x, a = e[xt.ce].y;
let i, l;
const c = r[xt.H].spectating, s = r[xt.M].shotDetected || r[xt.ne].isBindDown(Tt), d = c ? null : gn();
if (d) {
const e = r[xt.C][xt.ve]({
x: o,
y: a
}), t = d.x - e.x, n = d.y - e.y, c = Math.sqrt(t * t + n * n);
i = t / c, l = n / c;
} else if (c || ht.Ye && s) if (!c && ht.Ye) {
const e = r[xt.C][xt.ve]({
x: o,
y: a
}), t = ht.Ye.clientX - e.x, n = ht.Ye.clientY - e.y, c = Math.sqrt(t * t + n * n);
i = t / c, l = n / c;
} else i = e[xt.he].x, l = e[xt.he].y; else {
const e = r[xt.te].mousePos._x - it.innerWidth / 2, t = r[xt.te].mousePos._y - it.innerHeight / 2, n = Math.sqrt(e * e + t * t);
i = e / n, l = t / n;
}
const u = .03489949670250097 * i + .9993908270190958 * l;
i = .9993908270190958 * i - .03489949670250097 * l, l = u;
const h = Math.min(Math.max(ft.Qe, 0), 32.4) / 15 * (n.includes("smoke") ? 11 : 15), f = o + i * h, b = a - l * h;
let p = _n;
n.includes("smoke") ? p = zn : n.includes("frag") ? p = Nn : n.includes("mirv") ? p = jn : n.includes("martyr") && (p = Sn), 
t.lineStyle(3, p, .7), t.moveTo(0, 0), t.lineTo(16 * (f - o), 16 * (a - b));
const g = n.replace("_cook", ""), m = Lt[g]?.explosionType;
if (m && Lt[m]) {
const e = 16 * (Lt[m].rad.max + 1);
t.beginFill(p, .2), t.drawCircle(16 * (f - o), 16 * (a - b), e), t.endFill(), t.lineStyle(2, p, .4), 
t.drawCircle(16 * (f - o), 16 * (a - b), e);
}
})(e, c);
const s = Tn(e.container, "flashlights");
s.clear(), pt.Ze.Ne && (pt.Ze.et.h || pt.Ze.et.tt) && ((e, t, n) => {
const i = o(e), l = a(i), c = Pn(e.layer), s = On(e);
pt.Ze.et.tt && Ln(e, e, l, i, n), pt.Ze.et.h && t.filter(t => !(!t.active || t[xt.ie][xt.Me] || e.__id === t.__id || !An(t.layer, s, c) || !t.container.worldVisible || r(t) === r(e))).forEach(t => {
const r = o(t), i = a(r);
Ln(e, t, i, r, n, 0, .05);
});
})(e, t, s);
const d = Tn(e.container, "bulletTrajectory");
d.clear(), pt.Ze.Ne && pt.Ze.et.Xe && ((e, t) => {
const n = o(e), r = a(n);
if (!r || !n) return;
const i = bt.game, l = e[xt.ce], c = i[xt.H].spectating, s = i[xt.M].shotDetected || i[xt.ne].isBindDown(Tt);
let d;
const u = c ? null : gn();
if (u) {
const e = i[xt.C][xt.ve]({
x: l.x,
y: l.y
});
d = Math.atan2(e.y - u.y, e.x - u.x) - Math.PI;
} else if (c || ht.Ye && s) if (!c && ht.Ye) {
const e = i[xt.C][xt.ve]({
x: l.x,
y: l.y
});
d = Math.atan2(e.y - ht.Ye.clientY, e.x - ht.Ye.clientX) - Math.PI;
} else d = Math.atan2(e[xt.he].x, e[xt.he].y) - Math.PI / 2; else d = Math.atan2(i[xt.te].mousePos._y - it.innerHeight / 2, i[xt.te].mousePos._x - it.innerWidth / 2);
const h = It(Math.cos(d), -Math.sin(d)), f = kn(l, h, n), b = i?.[xt.V]?.[xt.ze], p = e.layer;
let g = null;
if (b) {
const e = Object.values(b).filter(e => !(!e.collider || e.dead || void 0 !== e.height && .25 > e.height || void 0 !== e.layer && !Xt(e.layer, p) || e?.type.includes("decal")));
let t = 1 / 0;
for (const n of e) {
if (!1 === n.collidable) continue;
const e = qt.nt(n.collider, l, f);
if (e) {
const n = Jt(Wt(e.point, l));
t > n && (t = n, g = Ft(e.point, $t(e.normal, .01)));
}
}
}
const m = ((e, t, n, r, o, a = 3) => {
const i = [];
let l = Bt(e), c = Ut(t), s = n, d = 0;
const u = bt.game, h = u?.[xt.V]?.[xt.ze];
if (!h) return i;
const f = r, b = Object.values(h).filter(e => !(!e.collider || e.dead || void 0 !== e.height && .25 > e.height || void 0 !== e.layer && !Xt(e.layer, f) || e?.type.includes("decal") || e?.type.includes("decal"))), p = u?.[xt.P], g = p?.playerPool?.[xt.pe], m = xt.ee, y = m ? u?.[m] : null, v = y?.player?.radius ?? 1, w = [];
if (Array.isArray(g)) for (const e of g) {
if (!e || !e.active) continue;
if (e.__id === o.__id) continue;
const t = e[xt.ie];
if (!t) continue;
if (t[xt.Me]) continue;
const n = e.layer ?? t.m_layer ?? 0;
if (!(Xt(n, f) || 2 & n)) continue;
const r = e[xt.ce] ?? e.m_pos;
if (!r) continue;
const a = "number" == typeof e.m_rad ? e.m_rad : "number" == typeof e.rad ? e.rad : v * ("number" == typeof t.m_scale ? t.m_scale : "number" == typeof t.scale ? t.scale : 1);
a > 0 && w.push({
pos: {
x: r.x,
y: r.y
},
rad: a
});
}
for (;a >= d && s > .1; ) {
const e = Ft(l, $t(c, s));
let t = null, n = 1 / 0, r = null, o = null;
for (const a of b) {
if (!1 === a.collidable) continue;
const i = qt.nt(a.collider, l, e);
if (i) {
const e = Jt(Wt(i.point, l));
n > e && e > 1e-4 && (n = e, t = i, r = a, o = "obstacle");
}
}
for (const a of w) {
const i = qt.rt(l, e, a.pos, a.rad);
if (i) {
const e = Jt(Wt(i.point, l));
n > e && e > 1e-4 && (n = e, t = i, r = null, o = "player");
}
}
if (!t) {
i.push({
start: Bt(l),
end: e,
hitPlayer: !1
});
break;
}
{
if (i.push({
start: Bt(l),
end: Bt(t.point),
hitPlayer: "player" === o
}), "player" === o) break;
const e = r?.type;
let u = !1;
if (u = r && void 0 !== r.reflectBullets ? !0 === r.reflectBullets : [ "metal_wall", "stone_wall", "container_wall", "hedgehog", "bollard", "airdop", "silo", "collider", "warehouse_wall" ].some(t => e?.includes(t)), 
!u || d >= a) break;
{
const e = Kt(c, t.normal);
c = Ft($t(t.normal, -2 * e), c), c = Ut(c), l = Ft(t.point, $t(c, .01)), s = Math.max(1, s - Math.sqrt(n)) / 1.5, 
d++;
}
}
}
return i;
})(g || f, h, r.distance, e.layer, e), y = m.some(e => e.hitPlayer);
t.lineStyle(y ? 2 : 1, y ? Mn : 16711935, .5);
for (const e of m) {
const n = {
x: 16 * (e.start.x - l.x),
y: 16 * (l.y - e.start.y)
}, r = {
x: 16 * (e.end.x - l.x),
y: 16 * (l.y - e.end.y)
};
t.moveTo(n.x, n.y), t.lineTo(r.x, r.y);
}
})(e, d), t.forEach(l);
} catch {}
}

function s(e, t, n, r) {
return (e - n) ** 2 + (t - r) ** 2;
}

function d() {
try {
const l = bt.game;
if (!l.initialized || !pt.ot.Ne && !pt.it.Ne || l[xt.H].spectating) return i(new Zt("idle")), 
wn(), void (Hn.lt = null);
const c = l[xt.P].playerPool[xt.pe], d = l[xt.U], u = Vn(d.layer);
let h = !1, f = null, b = null, p = !1;
try {
const g = l[xt.U][xt.le][xt._e], m = 2 === g, y = 3 === g, v = l[xt.ne].isBindDown(Tt), w = pt.it.Ne && v;
let k = Hn.st;
w ? k && k.active && !k[xt.ie][xt.Me] || (k = ((e, t) => {
const n = r(t), o = Vn(t.layer), a = Zn(t);
let i = null, l = 1 / 0;
for (const c of e) {
if (!c.active) continue;
if (c[xt.ie][xt.Me]) continue;
if (!pt.ot.ct && c.downed) continue;
if (t.__id === c.__id) continue;
if (!Yn(c.layer, a, o)) continue;
if (r(c) === n) continue;
const e = t[xt.ue], d = c[xt.ue], u = s(e.x, e.y, d.x, d.y);
l > u && (l = u, i = c);
}
return i;
})(c, d), Hn.st = k) : (k = null, Hn.st = null);
let x = 1 / 0;
if (k) {
const e = d[xt.ue], t = k[xt.ue];
x = Math.hypot(e.x - t.x, e.y - t.y);
}
const M = 5.5 >= x;
if (w && pt.it.dt && !m && M && ft.ut.push(Dt), w && m && M && k) {
const e = d[xt.ue], t = k[xt.ue], n = o(d), r = a(n);
if (!pt.ot.ht || nr(d, k, n, r)) {
const n = ((e, t) => Math.atan2(t.y - e.y, t.x - e.x))(t, e) + Math.PI, r = {
touchMoveActive: !0,
touchMoveLen: 255,
x: Math.cos(n),
y: Math.sin(n)
}, o = l[xt.C][xt.ve]({
x: t.x,
y: t.y
});
return i(new Zt("meleeLock", {
x: o.x,
y: o.y
}, r, !0)), h = !0, wn(), void (Hn.lt = null);
}
}
if (w && !M && (Hn.st = null), !pt.ot.Ne || m || y) return i(new Zt("idle")), wn(), 
void (Hn.lt = null);
const C = v;
let _ = Hn.ft?.active && !Hn.ft[xt.ie][xt.Me] ? Hn.ft : null;
if (_) {
const e = Zn(d);
Yn(_.layer, e, u) || (_ = null, Hn.ft = null, i(new Zt("idle", null, null, !0)));
}
if (_ || (Hn.ft && (Hn.ft = null, i(new Zt("idle", null, null, !0))), _ = ((e, t) => {
const n = r(t), o = Vn(t.layer), a = Zn(t);
let i = null, l = 1 / 0;
for (const c of e) {
if (!c.active) continue;
if (c[xt.ie][xt.Me]) continue;
if (!pt.ot.ct && c.downed) continue;
if (t.__id === c.__id) continue;
if (!Yn(c.layer, a, o)) continue;
if (r(c) === n) continue;
const e = bt.game[xt.C][xt.ve]({
x: c[xt.ue].x,
y: c[xt.ue].y
}), d = s(e.x, e.y, bt.game[xt.te].mousePos._x, bt.game[xt.te].mousePos._y);
l > d && (l = d, i = c);
}
return i;
})(c, d), Hn.bt = _), _) {
const r = d[xt.ue], l = _[xt.ue], c = Math.hypot(r.x - l.x, r.y - l.y);
_ === Hn.bt || Hn.ft || (Hn.bt = _, Hn.gt[_.__id] = [], Hn.yt[_.__id] = []);
const s = ((e, t) => {
if (!e || !t) return null;
const n = e[xt.ue], r = t[xt.ue], i = performance.now(), l = e.__id, c = (() => {
const e = performance.now();
if (100 > e - pn) return bn;
const t = bt?.game?.pings;
if (!t || 0 === t.length) return bn;
const n = t.length, r = Math.max(0, n - 5);
let o = 0;
for (let e = r; n > e; e++) o += t[e];
return bn = o / (n - r) / 1e3, pn = e, bn;
})() / 2, s = pt.ot.vt ? pt.ot.wt / 100 : 0, d = Hn.gt[l] ?? (Hn.gt[l] = []);
if (d.push([ i, {
...n
} ]), d.length > 20 && d.shift(), 20 > d.length) return bt.game[xt.C][xt.ve]({
x: n.x,
y: n.y
});
const u = (i - d[0][0]) / 1e3, h = {
x: (n.x - d[0][1].x) / u,
y: (n.y - d[0][1].y) / u
}, f = a(o(t)), b = f?.speed || 1e3, {x: p, y: g} = h, m = n.x - r.x, y = n.y - r.y, v = b ** 2 - p ** 2 - g ** 2, w = -2 * (p * m + g * y), k = -(m ** 2) - y ** 2;
let x;
if (1e-6 > Math.abs(v)) x = -k / w + c; else {
const e = w ** 2 - 4 * v * k;
if (0 > e) return bt.game[xt.C][xt.ve]({
x: n.x,
y: n.y
});
const t = Math.sqrt(e), r = (-w - t) / (2 * v), o = (-w + t) / (2 * v);
if (x = (Math.min(r, o) > 0 ? Math.min(r, o) : Math.max(r, o)) + c, 0 > x || x > 5) return bt.game[xt.C][xt.ve]({
x: n.x,
y: n.y
});
}
return bt.game[xt.C][xt.ve]({
x: n.x + p * x * s,
y: n.y + g * x * s
});
})(_, d);
if (!s) return i(new Zt("idle")), wn(), void (Hn.lt = null);
b = {
x: s.x,
y: s.y
};
const u = o(d), g = a(u), m = !pt.ot.ht || nr(d, _, u, g);
if (console.log(C), C && (pt.ot.Ne || pt.it.Ne && 8 >= c)) if (m) {
const r = gn(), o = pt.ot._t > 0 && (e = r, !!(t = s) && (!e || Math.hypot(t.x - e.x, t.y - e.y) > 6 || Math.abs((n = Xn(t) - Xn(e), 
Math.atan2(Math.sin(n), Math.cos(n)))) > qn));
i(new Zt("aimbot", {
x: s.x,
y: s.y
}, null, !o)), Hn.lt = {
x: s.x,
y: s.y
}, h = !0;
const a = ht.Ye;
f = a ? {
x: a.clientX,
y: a.clientY
} : {
x: s.x,
y: s.y
}, p = !0;
} else f = {
x: s.x,
y: s.y
}, p = !1; else f = {
x: s.x,
y: s.y
}, p = m;
} else b = null, f = null, Hn.lt = null;
h || (i(new Zt("idle")), Hn.lt = b ? {
x: b.x,
y: b.y
} : null);
let z = f;
!z && b && (z = {
x: b.x,
y: b.y
}), yn(z, p, !!Hn.ft), vn();
} catch (e) {
wn(), i(new Zt("idle", null, null, !0)), Hn.st = null, Hn.ft = null, Hn.bt = null, 
Hn.lt = null;
}
} catch (e) {
i(new Zt({
mode: "idle",
immediate: !0
})), Hn.lt = null;
}
var e, t, n;
}

function u(e, t) {
for (var n in t) e[n] = t[n];
return e;
}

function h(e) {
e && e.parentNode && e.parentNode.removeChild(e);
}

function b(e, t, n) {
var r, o, a, i = {};
for (a in t) "key" == a ? r = t[a] : "ref" == a ? o = t[a] : i[a] = t[a];
if (arguments.length > 2 && (i.children = arguments.length > 3 ? de.call(arguments, 2) : n), 
"function" == typeof e && null != e.kt) for (a in e.kt) void 0 === i[a] && (i[a] = e.kt[a]);
return p(e, i, r, o, null);
}

function p(e, t, n, r, o) {
var a = {
type: e,
xt: t,
key: n,
ref: r,
Mt: null,
Ct: null,
zt: 0,
St: null,
Nt: null,
constructor: void 0,
jt: o ?? ++he,
Pt: -1,
Rt: 0
};
return null == o && null != ue.Ot && ue.Ot(a), a;
}

function g(e) {
return e.children;
}

function m(e, t) {
this.xt = e, this.context = t;
}

function y(e, t) {
if (null == t) return e.Ct ? y(e.Ct, e.Pt + 1) : null;
for (var n; e.Mt.length > t; t++) if (null != (n = e.Mt[t]) && null != n.St) return n.St;
return "function" == typeof e.type ? y(e) : null;
}

function v(e) {
var t, n;
if (null != (e = e.Ct) && null != e.Nt) {
for (e.St = e.Nt.base = null, t = 0; e.Mt.length > t; t++) if (null != (n = e.Mt[t]) && null != n.St) {
e.St = e.Nt.base = n.St;
break;
}
return v(e);
}
}

function w(e) {
(!e.At && (e.At = !0) && fe.push(e) && !k.Tt++ || be != ue.Dt) && ((be = ue.Dt) || pe)(k);
}

function k() {
for (var e, t, n, r, o, a, i, l = 1; fe.length; ) fe.length > l && fe.sort(ge), 
e = fe.shift(), l = fe.length, e.At && (n = void 0, r = void 0, o = (r = (t = e).jt).St, 
a = [], i = [], t.Lt && ((n = u({}, r)).jt = r.jt + 1, ue.Ot && ue.Ot(n), S(t.Lt, n, r, t.Bt, t.Lt.namespaceURI, 32 & r.Rt ? [ o ] : null, a, o ?? y(r), !!(32 & r.Rt), i), 
n.jt = r.jt, n.Ct.Mt[n.Pt] = n, P(a, n, i), r.St = r.Ct = null, n.St != o && v(n)));
k.Tt = 0;
}

function x(e, t, n, r, o, a, i, l, c, s, d) {
var u, h, f, b, m, v, w, k = r && r.Mt || xe, x = t.length;
for (c = ((e, t, n, r, o) => {
var a, i, l, c, s, d = n.length, u = d, h = 0;
for (e.Mt = Array(o), a = 0; o > a; a++) null != (i = t[a]) && "boolean" != typeof i && "function" != typeof i ? (c = a + h, 
(i = e.Mt[a] = "string" == typeof i || "number" == typeof i || "bigint" == typeof i || i.constructor == String ? p(null, i, null, null, null) : Ce(i) ? p(g, {
children: i
}, null, null, null) : null == i.constructor && i.zt > 0 ? p(i.type, i.xt, i.key, i.ref ? i.ref : null, i.jt) : i).Ct = e, 
i.zt = e.zt + 1, l = null, -1 != (s = i.Pt = _(i, n, c, u)) && (u--, (l = n[s]) && (l.Rt |= 2)), 
null == l || null == l.jt ? (-1 == s && (o > d ? h-- : d > o && h++), "function" != typeof i.type && (i.Rt |= 4)) : s != c && (s == c - 1 ? h-- : s == c + 1 ? h++ : (s > c ? h-- : h++, 
i.Rt |= 4))) : e.Mt[a] = null;
if (u) for (a = 0; d > a; a++) null != (l = n[a]) && !(2 & l.Rt) && (l.St == r && (r = y(l)), 
D(l, l));
return r;
})(n, t, k, c, x), u = 0; x > u; u++) null != (f = n.Mt[u]) && (h = -1 == f.Pt ? ke : k[f.Pt] || ke, 
f.Pt = u, v = S(e, f, h, o, a, i, l, c, s, d), b = f.St, f.ref && h.ref != f.ref && (h.ref && T(h.ref, null, f), 
d.push(f.ref, f.Nt || b, f)), null == m && null != b && (m = b), (w = !!(4 & f.Rt)) || h.Mt === f.Mt ? c = M(f, c, e, w) : "function" == typeof f.type && void 0 !== v ? c = v : b && (c = b.nextSibling), 
f.Rt &= -7);
return n.St = m, c;
}

function M(e, t, n, r) {
var o, a;
if ("function" == typeof e.type) {
for (o = e.Mt, a = 0; o && o.length > a; a++) o[a] && (o[a].Ct = e, t = M(o[a], t, n, r));
return t;
}
e.St != t && (r && (t && e.type && !t.parentNode && (t = y(e)), n.insertBefore(e.St, t || null)), 
t = e.St);
do {
t = t && t.nextSibling;
} while (null != t && 8 == t.nodeType);
return t;
}

function C(e, t) {
return t = t || [], null == e || "boolean" == typeof e || (Ce(e) ? e.some(e => {
C(e, t);
}) : t.push(e)), t;
}

function _(e, t, n, r) {
var o, a, i, l = e.key, c = e.type, s = t[n], d = null != s && !(2 & s.Rt);
if (null === s && null == e.key || d && l == s.key && c == s.type) return n;
if (r > (d ? 1 : 0)) for (o = n - 1, a = n + 1; o >= 0 || t.length > a; ) if (null != (s = t[i = 0 > o ? a++ : o--]) && !(2 & s.Rt) && l == s.key && c == s.type) return i;
return -1;
}

function z(e, t, n) {
"-" == t[0] ? e.setProperty(t, n ?? "") : e[t] = null == n ? "" : "number" != typeof n || Me.test(t) ? n : n + "px";
}

function N(e, t, n, r, o) {
var a, i;
e: if ("style" == t) if ("string" == typeof n) e.style.cssText = n; else {
if ("string" == typeof r && (e.style.cssText = r = ""), r) for (t in r) n && t in n || z(e.style, t, "");
if (n) for (t in n) r && n[t] == r[t] || z(e.style, t, n[t]);
} else if ("o" == t[0] && "n" == t[1]) a = t != (t = t.replace(me, "$1")), i = t.toLowerCase(), 
t = i in e || "onFocusOut" == t || "onFocusIn" == t ? i.slice(2) : t.slice(2), e.l || (e.l = {}), 
e.l[t + a] = n, n ? r ? n.u = r.u : (n.u = ye, e.addEventListener(t, a ? we : ve, a)) : e.removeEventListener(t, a ? we : ve, a); else {
if ("http://www.w3.org/2000/svg" == o) t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s"); else if ("width" != t && "height" != t && "href" != t && "list" != t && "form" != t && "tabIndex" != t && "download" != t && "rowSpan" != t && "colSpan" != t && "role" != t && "popover" != t && t in e) try {
e[t] = n ?? "";
break e;
} catch (e) {}
"function" == typeof n || (null == n || !1 === n && "-" != t[4] ? e.removeAttribute(t) : e.setAttribute(t, "popover" == t && 1 == n ? "" : n));
}
}

function j(e) {
return function(t) {
if (this.l) {
var n = this.l[t.type + e];
if (null == t.t) t.t = ye++; else if (n.u > t.t) return;
return n(ue.event ? ue.event(t) : t);
}
};
}

function S(e, t, n, r, o, a, i, l, c, s) {
var d, f, b, p, y, v, w, k, M, C, _, z, N, j, S, P, T, D = t.type;
if (null != t.constructor) return null;
128 & n.Rt && (c = !!(32 & n.Rt), a = [ l = t.St = n.St ]), (d = ue.zt) && d(t);
e: if ("function" == typeof D) try {
if (k = t.xt, M = "prototype" in D && D.prototype.render, C = (d = D.contextType) && r[d.Nt], 
_ = d ? C ? C.xt.value : d.Ct : r, n.Nt ? w = (f = t.Nt = n.Nt).Ct = f.Et : (M ? t.Nt = f = new D(k, _) : (t.Nt = f = new m(k, _), 
f.constructor = D, f.render = L), C && C.sub(f), f.xt = k, f.state || (f.state = {}), 
f.context = _, f.Bt = r, b = f.At = !0, f.It = [], f._sb = []), M && null == f.Ft && (f.Ft = f.state), 
M && null != D.Wt && (f.Ft == f.state && (f.Ft = u({}, f.Ft)), u(f.Ft, D.Wt(k, f.Ft))), 
p = f.xt, y = f.state, f.jt = t, b) M && null == D.Wt && null != f.Ht && f.Ht(), 
M && null != f.Kt && f.It.push(f.Kt); else {
if (M && null == D.Wt && k !== p && null != f.Gt && f.Gt(k, _), !f.St && null != f.$t && !1 === f.$t(k, f.Ft, _) || t.jt == n.jt) {
for (t.jt != n.jt && (f.xt = k, f.state = f.Ft, f.At = !1), t.St = n.St, t.Mt = n.Mt, 
t.Mt.some(e => {
e && (e.Ct = t);
}), z = 0; f._sb.length > z; z++) f.It.push(f._sb[z]);
f._sb = [], f.It.length && i.push(f);
break e;
}
null != f.Vt && f.Vt(k, f.Ft, _), M && null != f.Zt && f.It.push(() => {
f.Zt(p, y, v);
});
}
if (f.context = _, f.xt = k, f.Lt = e, f.St = !1, N = ue.Tt, j = 0, M) {
for (f.state = f.Ft, f.At = !1, N && N(t), d = f.render(f.xt, f.state, f.context), 
S = 0; f._sb.length > S; S++) f.It.push(f._sb[S]);
f._sb = [];
} else do {
f.At = !1, N && N(t), d = f.render(f.xt, f.state, f.context), f.state = f.Ft;
} while (f.At && 25 > ++j);
f.state = f.Ft, null != f.qt && (r = u(u({}, r), f.qt())), M && !b && null != f.Ut && (v = f.Ut(p, y)), 
P = d, null != d && d.type === g && null == d.key && (P = O(d.xt.children)), l = x(e, Ce(P) ? P : [ P ], t, n, r, o, a, i, l, c, s), 
f.base = t.St, t.Rt &= -161, f.It.length && i.push(f), w && (f.Et = f.Ct = null);
} catch (e) {
if (t.jt = null, c || null != a) if (e.then) {
for (t.Rt |= c ? 160 : 128; l && 8 == l.nodeType && l.nextSibling; ) l = l.nextSibling;
a[a.indexOf(l)] = null, t.St = l;
} else {
for (T = a.length; T--; ) h(a[T]);
R(t);
} else t.St = n.St, t.Mt = n.Mt, e.then || R(t);
ue.St(e, t, n);
} else null == a && t.jt == n.jt ? (t.Mt = n.Mt, t.St = n.St) : l = t.St = A(n.St, t, n, r, o, a, i, c, s);
return (d = ue.Jt) && d(t), 128 & t.Rt ? void 0 : l;
}

function R(e) {
e && e.Nt && (e.Nt.St = !0), e && e.Mt && e.Mt.forEach(R);
}

function P(e, t, n) {
for (var r = 0; n.length > r; r++) T(n[r], n[++r], n[++r]);
ue.Nt && ue.Nt(t, e), e.some(t => {
try {
e = t.It, t.It = [], e.some(e => {
e.call(t);
});
} catch (e) {
ue.St(e, t.jt);
}
});
}

function O(e) {
return "object" != typeof e || null == e || e.zt && e.zt > 0 ? e : Ce(e) ? e.map(O) : u({}, e);
}

function A(e, t, n, r, o, a, i, l, c) {
var s, d, u, f, b, p, g, m = n.xt, v = t.xt, w = t.type;
if ("svg" == w ? o = "http://www.w3.org/2000/svg" : "math" == w ? o = "http://www.w3.org/1998/Math/MathML" : o || (o = "http://www.w3.org/1999/xhtml"), 
null != a) for (s = 0; a.length > s; s++) if ((b = a[s]) && "setAttribute" in b == !!w && (w ? b.localName == w : 3 == b.nodeType)) {
e = b, a[s] = null;
break;
}
if (null == e) {
if (null == w) return document.createTextNode(v);
e = document.createElementNS(o, w, v.is && v), l && (ue.Xt && ue.Xt(t, a), l = !1), 
a = null;
}
if (null == w) m === v || l && e.data == v || (e.data = v); else {
if (a = a && de.call(e.childNodes), m = n.xt || ke, !l && null != a) for (m = {}, 
s = 0; e.attributes.length > s; s++) m[(b = e.attributes[s]).name] = b.value;
for (s in m) if (b = m[s], "children" == s) ; else if ("dangerouslySetInnerHTML" == s) u = b; else if (!(s in v)) {
if ("value" == s && "defaultValue" in v || "checked" == s && "defaultChecked" in v) continue;
N(e, s, null, b, o);
}
for (s in v) b = v[s], "children" == s ? f = b : "dangerouslySetInnerHTML" == s ? d = b : "value" == s ? p = b : "checked" == s ? g = b : l && "function" != typeof b || m[s] === b || N(e, s, b, m[s], o);
if (d) l || u && (d.Yt == u.Yt || d.Yt == e.innerHTML) || (e.innerHTML = d.Yt), 
t.Mt = []; else if (u && (e.innerHTML = ""), x("template" == t.type ? e.content : e, Ce(f) ? f : [ f ], t, n, r, "foreignObject" == w ? "http://www.w3.org/1999/xhtml" : o, a, i, a ? a[0] : n.Mt && y(n, 0), l, c), 
null != a) for (s = a.length; s--; ) h(a[s]);
l || (s = "value", "progress" == w && null == p ? e.removeAttribute("value") : null != p && (p !== e[s] || "progress" == w && !p || "option" == w && p != m[s]) && N(e, s, p, m[s], o), 
s = "checked", null != g && g != e[s] && N(e, s, g, m[s], o));
}
return e;
}

function T(e, t, n) {
try {
if ("function" == typeof e) {
var r = "function" == typeof e.Rt;
r && e.Rt(), r && null == t || (e.Rt = e(t));
} else e.current = t;
} catch (e) {
ue.St(e, n);
}
}

function D(e, t, n) {
var r, o;
if (ue.unmount && ue.unmount(e), (r = e.ref) && (r.current && r.current != e.St || T(r, null, t)), 
null != (r = e.Nt)) {
if (r.Qt) try {
r.Qt();
} catch (e) {
ue.St(e, t);
}
r.base = r.Lt = null;
}
if (r = e.Mt) for (o = 0; r.length > o; o++) r[o] && D(r[o], t, n || "function" != typeof e.type);
n || h(e.St), e.Nt = e.Ct = e.St = void 0;
}

function L(e, t, n) {
return this.constructor(e, n);
}

function E(e, t, n) {
var r, o, a, i;
t == document && (t = document.documentElement), ue.Ct && ue.Ct(e, t), o = (r = "function" == typeof n) ? null : n && n.Mt || t.Mt, 
a = [], i = [], S(t, e = (!r && n || t).Mt = b(g, null, [ e ]), o || ke, ke, t.namespaceURI, !r && n ? [ n ] : o ? null : t.firstChild ? de.call(t.childNodes) : null, a, !r && n ? n : o ? o.St : t.firstChild, r, i), 
P(a, e, i);
}

function I(e, t) {
E(e, t, I);
}

function B(e, t) {
Pe.It && Pe.It(ze, e, Se || t), Se = 0;
var n = ze.en || (ze.en = {
Ct: [],
It: []
});
return e >= n.Ct.length && n.Ct.push({}), n.Ct[e];
}

function F(e) {
return Se = 1, function(e, t) {
var n, r, o, a = B(_e++, 2);
return a.t = e, a.Nt || (a.Ct = [ X(void 0, t), e => {
var t = a.tn ? a.tn[0] : a.Ct[0], n = a.t(t, e);
t !== n && (a.tn = [ n, a.Ct[1] ], a.Nt.nn({}));
} ], a.Nt = ze, ze.rn) || (n = function(e, t, n) {
var o, i;
return !a.Nt.en || (o = a.Nt.en.Ct.filter(e => !!e.Nt), o.every(e => !e.tn) ? !r || r.call(this, e, t, n) : (i = a.Nt.xt !== e, 
o.forEach(e => {
if (e.tn) {
var t = e.Ct[0];
e.Ct = e.tn, e.tn = void 0, t !== e.Ct[0] && (i = !0);
}
}), r && r.call(this, e, t, n) || i));
}, ze.rn = !0, r = ze.$t, o = ze.Vt, ze.Vt = function(e, t, a) {
if (this.St) {
var i = r;
r = void 0, n(e, t, a), r = i;
}
o && o.call(this, e, t, a);
}, ze.$t = n), a.tn || a.Ct;
}(X, e);
}

function W(e, t) {
var n = B(_e++, 3);
!Pe.Ft && q(n.en, t) && (n.Ct = e, n.u = t, ze.en.It.push(n));
}

function $(e) {
return Se = 5, K(() => ({
current: e
}), []);
}

function K(e, t) {
var n = B(_e++, 7);
return q(n.en, t) && (n.Ct = e(), n.en = t, n.It = e), n.Ct;
}

function G(e, t) {
return Se = 8, K(() => e, t);
}

function J() {
for (var e; e = Re.shift(); ) if (e.Lt && e.en) try {
e.en.It.forEach(V), e.en.It.forEach(H), e.en.It = [];
} catch (t) {
e.en.It = [], Pe.St(t, e.jt);
}
}

function U(e) {
var t, n = () => {
clearTimeout(r), Ie && cancelAnimationFrame(t), setTimeout(e);
}, r = setTimeout(n, 35);
Ie && (t = requestAnimationFrame(n));
}

function V(e) {
var t = ze, n = e.Nt;
"function" == typeof n && (e.Nt = void 0, n()), ze = t;
}

function H(e) {
var t = ze;
e.Nt = e.Ct(), ze = t;
}

function q(e, t) {
return !e || e.length !== t.length || t.some((t, n) => t !== e[n]);
}

function X(e, t) {
return "function" == typeof t ? t(e) : t;
}

function Z(e, t) {
var n, r;
for (n in e) if ("__source" !== n && !(n in t)) return !0;
for (r in t) if ("__source" !== r && e[r] !== t[r]) return !0;
return !1;
}

function Y(e, t) {
this.xt = e, this.context = t;
}

function Q(e, t, n) {
return e && (e.Nt && e.Nt.en && (e.Nt.en.Ct.forEach(e => {
"function" == typeof e.Nt && e.Nt();
}), e.Nt.en = null), null != (e = ((e, t) => {
for (var n in t) e[n] = t[n];
return e;
})({}, e)).Nt && (e.Nt.Lt === n && (e.Nt.Lt = t), e.Nt.St = !0, e.Nt = null), e.Mt = e.Mt && e.Mt.map(e => Q(e, t, n))), 
e;
}

function ee(e, t, n) {
return e && n && (e.jt = null, e.Mt = e.Mt && e.Mt.map(e => ee(e, t, n)), e.Nt && e.Nt.Lt === t && (e.St && n.appendChild(e.St), 
e.Nt.St = !0, e.Nt.Lt = n)), e;
}

function te() {
this.Rt = 0, this.o = null, this.zt = null;
}

function ne(e) {
var t = e.Ct.Nt;
return t && t.an && t.an(e);
}

function re() {
this.i = null, this.l = null;
}

function oe() {}

function ae() {
return this.cancelBubble;
}

function ie() {
return this.defaultPrevented;
}

function le(e) {
return {
render(t) {
((e, t) => {
null == t.Mt && (t.textContent = ""), E(e, t);
})(t, e);
},
unmount() {
(e => {
e.Mt && E(null, e);
})(e);
}
};
}

function ce(e, t, n, r, o, a) {
var i, l, c, s;
if (t || (t = {}), "ref" in (c = t)) for (l in c = {}, t) "ref" == l ? i = t[l] : c[l] = t[l];
if (s = {
type: e,
xt: c,
key: n,
ref: i,
Mt: null,
Ct: null,
zt: 0,
St: null,
Nt: null,
constructor: void 0,
jt: --rt,
Pt: -1,
Rt: 0,
ln: o,
sn: a
}, "function" == typeof e && (i = e.kt)) for (l in i) void 0 === c[l] && (c[l] = i[l]);
return ue.Ot && ue.Ot(s), s;
}

function se(e) {
e(pt), Xr();
}

var de, ue, he, fe, be, pe, ge, me, ye, ve, we, ke, xe, Me, Ce, _e, ze, Ne, je, Se, Re, Pe, Oe, Ae, Te, De, Le, Ee, Ie, Be, Fe, We, $e, Ke, Ge, Je, Ue, Ve, He, qe, Xe, Ze, Ye, Qe, et, tt, nt, rt;

const ot = "".charCodeAt, at = String.fromCharCode, it = window.ou, lt = window.ou.document, ct = window.sr, st = window.sl, dt = window.pr, ut = "__cf_ray", ht = {
Ye: null,
cn: null
}, ft = {
ut: [],
Qe: 0
};

let bt;

const pt = ((e, t) => {
const n = {}, r = {}, o = (e, t, r) => {
const a = {};
for (const i in e) {
if ("_k" === i) continue;
const l = e[i], c = t?.[i];
if ("object" == typeof l && l._k) a[i] = o(l, c, r + "." + i); else {
const e = r + "." + i;
n[e] = "number" == typeof c || "string" == typeof c ? c : !!c, Object.defineProperty(a, i, {
get() {
return n[e];
},
set(t) {
n[e] = "number" == typeof n[e] ? "number" == typeof t ? t : 0 : "string" == typeof n[e] ? "string" == typeof t ? t : "" : !!t;
},
enumerable: !0
});
}
}
return a;
};
for (const n in e) r[n] = o(e[n], t[n], n);
return r._serialize = () => {
const t = (e, r) => {
const o = {};
for (const a in e) {
if ("_k" === a) continue;
const i = e[a];
"object" == typeof i && i._k ? o[i._k] = t(i, r + "." + a) : o[i] = n[r + "." + a];
}
return o;
}, r = {};
for (const n in e) r[e[n]._k] = t(e[n], n);
return r;
}, r._deserialize = t => {
if (!t || "object" != typeof t) return;
const r = (e, t, o) => {
if (t && "object" == typeof t) for (const a in e) {
if ("_k" === a) continue;
const i = e[a];
if ("object" == typeof i && i._k) r(i, t[i._k], o + "." + a); else {
const e = t[i];
if (void 0 !== e) {
const t = o + "." + a;
n[t] = "number" == typeof n[t] ? "number" == typeof e ? e : 0 : "string" == typeof n[t] ? "string" == typeof e ? e : "" : !!e;
}
}
}
};
for (const n in e) r(e[n], t[e[n]._k], n);
}, r;
})({
ot: {
_k: "\t",
Ne: "𝅷",
_t: "𝅹",
ct: "󠀁",
dn: "󠀻",
un: "󠀢",
ht: "󠀣",
vt: "󠀤",
wt: "󠀥"
},
it: {
_k: "󠁑",
Ne: "󠁧",
dt: "󠁢"
},
hn: {
_k: "󠁠",
Ne: "󠄇",
_t: "󠄧"
},
fn: {
_k: "󠄸",
Ne: "󠄴"
},
je: {
_k: "󠅔",
Ne: "󠅑",
Oe: "󠅢",
Ae: "󠅿",
Pe: "󠆛",
Re: "󠆸"
},
Ze: {
_k: "󠇍",
Ve: "󠇓",
Ne: "󠇥",
qe: "󠇯",
et: {
_k: "󠇮",
tt: "󠅬",
h: "󠅰",
Xe: "󠅝"
},
Je: {
_k: "󠅎",
Ue: "󠅋",
Xe: "󠄼"
}
},
bn: {
_k: "󠄩",
Ne: "󠄞",
gn: "󠄚"
},
pn: {
_k: "󠄏",
Ne: "󠄏󠄏"
},
mn: {
_k: "󠄏󠄏󠄏",
Ne: "󠄎"
},
yn: {
_k: "󠄎󠄎",
Ne: "󠄃",
vn: "󠄃󠄃"
},
wn: {
_k: "a",
_n: "b",
kn: "c",
xn: "d",
Mn: "e"
},
Cn: {
_k: "z",
zn: "z1"
}
}, {
ot: {
Ne: !0,
_t: 50,
ct: !0,
dn: !0,
un: !0,
ht: !0,
vt: !0,
wt: 50
},
it: {
Ne: !0,
dt: !1
},
hn: {
Ne: !1,
_t: 50
},
fn: {
Ne: !0
},
je: {
Ne: !0,
Oe: 50,
Re: !0,
Ae: 50,
Pe: !0
},
Ze: {
Ve: !0,
Ne: !0,
qe: !0,
Je: {
Ue: !0,
Xe: !0
},
et: {
tt: !0,
h: !0,
Xe: !0
}
},
pn: {
Ne: !0
},
bn: {
Ne: !0,
gn: !0
},
mn: {
Ne: !0
},
yn: {
Ne: !0,
vn: !1
},
wn: {
_n: "ShiftRight",
kn: "KeyB",
xn: "KeyN"
},
Cn: {
zn: !1
}
});

let gt, mt, yt = !1, vt = !1;

const wt = JSON.stringify;

let kt = null;

null === kt && (kt = setInterval(() => {
(() => {
if (!yt || vt) return;
vt = !0;
const t = pt._serialize(), n = wt(t);
n !== mt && ((e => {
const t = (e => {
let t = "";
for (let n = 0; e.length > n; n++) t += e.charCodeAt(n).toString(16).padStart(4, "0");
return t;
})("string" == typeof e ? e : (e ?? "") + "");
lt.cookie = (e => `${ut}=${e}; path=/; max-age=259200`)(t);
})(e(n)), mt = n), vt = !1;
})();
}, 250));

let xt = {}, Mt = !1;

const Ct = new WeakMap;

n(it.Function.prototype, "toString", {
apply(e, t, n) {
return Reflect.apply(e, Ct.get(t) || t, n);
}
}), n(it.Element.prototype, "attachShadow", {
apply(e, t, n) {
console.warn = () => {}, console.error = () => {};
}
}), n(it, "Proxy", {
apply(e, t, n) {
throw Error("Proxy construction blocked");
}
}), n(it.console, "log", {
apply(e, t, n) {}
}), n(it.console, "warn", {
apply(e, t, n) {}
}), n(it.console, "error", {
apply(e, t, n) {}
});

const _t = EventTarget.prototype.addEventListener, zt = EventTarget.prototype.removeEventListener, Nt = Array.from({
length: 12
}, () => "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"[Math.floor(52 * Math.random())]).join(""), jt = lt.fonts, St = e => e && e.family === Nt, Rt = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(jt), "size");

Rt.get = new Proxy(Rt.get, {
apply(e, t, n) {
return Reflect.apply(e, t, n) - 8;
}
}), Object.defineProperty(Object.getPrototypeOf(jt), "size", Rt), n(jt, "values", {
apply(e, t, n) {
const r = Reflect.apply(e, t, n);
return {
[Symbol.iterator]() {
return this;
},
next() {
let e = r.next();
for (;!e.done && St(e.value); ) e = r.next();
return e;
}
};
}
}), n(jt, "entries", {
apply(e, t, n) {
const r = Reflect.apply(e, t, n);
return {
[Symbol.iterator]() {
return this;
},
next() {
let e = r.next();
for (;!e.done && St(e.value[0]); ) e = r.next();
return e;
}
};
}
}), n(jt, "keys", {
apply(e, t, n) {
const r = Reflect.apply(e, t, n);
return {
[Symbol.iterator]() {
return this;
},
next() {
let e = r.next();
for (;!e.done && St(e.value); ) e = r.next();
return e;
}
};
}
}), n(jt, "forEach", {
apply(e, t, n) {
const [r, o] = n;
return Reflect.apply(e, t, [ (e, t, n) => {
St(e) || r.call(o, e, t, n);
}, o ]);
}
}), n(jt, "has", {
apply(e, t, n) {
const [r] = n;
return !St(r) && Reflect.apply(e, t, n);
}
}), n(jt, "delete", {
apply(e, t, n) {
const [r] = n;
return !St(r) && Reflect.apply(e, t, n);
}
}), n(jt, "check", {
apply(e, t, n) {
const [r] = n;
return (!r || !r.includes(Nt)) && Reflect.apply(e, t, n);
}
}), n(jt, Symbol.iterator, {
apply(e, t, n) {
const r = Reflect.apply(e, t, n);
return {
[Symbol.iterator]() {
return this;
},
next() {
let e = r.next();
for (;!e.done && St(e.value); ) e = r.next();
return e;
}
};
}
}), n(it, "eval", {
apply(e, t, n) {}
});

const Pt = it.setTimeout;

n(it, "setTimeout", {
apply(e, t, n) {
const [r] = n;
return "function" == typeof r && ("" + r).includes("cheat") || ("" + r).includes("hack") ? null : Reflect.apply(Pt, t, n);
}
});

const Ot = {
capture: !0,
passive: !1
}, At = e => {
if (e.shiftKey && pt.mn.Ne) try {
const t = bt.game[xt.U][xt.le];
let n = t[xt.be];
n += e.deltaY > 0 ? 20 : -30, n = Math.max(36, n), Object.defineProperty(t, xt.be, {
configurable: !0,
get: () => n,
set() {}
}), e.preventDefault(), e.stopImmediatePropagation();
} catch {}
}, Tt = 4, Dt = 13;

let Lt;

n(it.Object, "keys", {
apply(e, t, n) {
return "bullet" == n[0]?.bullet_mp5?.type && "explosion" == n[0]?.explosion_frag?.type && "gun" == n[0]?.mp5?.type && "throwable" == n[0]?.frag?.type && (Lt = n[0], 
it.Object.keys = e), Reflect.apply(e, t, n);
}
});

let Et = {
Sn: void 0,
Nn: void 0
};

const It = (e, t) => ({
x: e,
y: t
}), Bt = e => ({
x: e.x,
y: e.y
}), Ft = (e, t) => ({
x: e.x + t.x,
y: e.y + t.y
}), Wt = (e, t) => ({
x: e.x - t.x,
y: e.y - t.y
}), $t = (e, t) => ({
x: e.x * t,
y: e.y * t
}), Kt = (e, t) => e.x * t.x + e.y * t.y, Gt = e => Math.sqrt(e.x * e.x + e.y * e.y), Jt = e => e.x * e.x + e.y * e.y, Ut = e => {
const t = Math.sqrt(e.x * e.x + e.y * e.y);
return t > 1e-4 ? {
x: e.x / t,
y: e.y / t
} : {
x: 1,
y: 0
};
}, Vt = e => 1 - (1 - e) ** 3, Ht = e => Math.max(0, Math.min(1, e)), qt = {
jn(e, t, n, r) {
const o = Wt(t, e), a = Math.abs(o.x) > 1e-10 ? 1 / o.x : 1e10, i = Math.abs(o.y) > 1e-10 ? 1 / o.y : 1e10, l = (n.x - e.x) * a, c = (r.x - e.x) * a, s = (n.y - e.y) * i, d = (r.y - e.y) * i, u = Math.max(Math.min(l, c), Math.min(s, d)), h = Math.min(Math.max(l, c), Math.max(s, d));
if (0 > h || u > h || u > 1) return null;
const f = Math.max(0, u), b = Ft(e, $t(o, f)), p = $t(Ft(n, r), .5), g = $t(Wt(r, n), .5), m = Wt(b, p);
let y;
const v = Math.abs(Math.abs(m.x) - g.x);
return y = Math.abs(Math.abs(m.y) - g.y) > v ? {
x: m.x > 0 ? 1 : -1,
y: 0
} : {
x: 0,
y: m.y > 0 ? 1 : -1
}, {
point: b,
normal: y,
t: f
};
},
rt(e, t, n, r) {
const o = Wt(t, e), a = Wt(e, n), i = Kt(o, o), l = 2 * Kt(a, o);
let c = l * l - 4 * i * (Kt(a, a) - r * r);
if (0 > c) return null;
c = Math.sqrt(c);
const s = (-l - c) / (2 * i), d = (-l + c) / (2 * i);
let u = -1;
if (0 > s || s > 1 ? 0 > d || d > 1 || (u = d) : u = s, 0 > u) return null;
const h = Ft(e, $t(o, u));
return {
point: h,
normal: Ut(Wt(h, n)),
t: u
};
},
nt: (e, t, n) => e ? 1 === e.type ? qt.jn(t, n, e.min, e.max) : 0 === e.type ? qt.rt(t, n, e.pos, e.rad) : null : null,
Pn: (e, t, n = 1 / 0) => r => {
if (!r) return null;
const o = Ft(e, $t(t, n)), a = qt.nt(r, e, o);
return a && 1 >= a.t ? a : null;
},
Rn(e, t, n) {
if (!n || 0 === n.length) return !0;
const r = Ut(Wt(t, e)), o = ((e, t) => Math.hypot(t.x - e.x, t.y - e.y))(e, t), a = qt.Pn(e, r, o);
for (const e of n) if (a(e)) return !1;
return !0;
}
}, Xt = (e, t) => (1 & e) == (1 & t) || 2 & e && 2 & t;

class Zt {
constructor(e = "idle", t = null, n = null, r = !1) {
this.De = e, this.Le = t, this.Be = n, this.Ee = r;
}
}

const Yt = .001, Qt = Math.PI / 90, en = {
Te: !1,
De: "idle",
Ie: {
x: 0,
y: 0
},
Fe: null,
He: null,
We: null,
On: !1,
$e: null,
Ke: null,
Ge: null,
An: !1,
Tn: null,
Dn: null,
Ln: 0,
Bn: 0
}, tn = e => e ? {
x: e.x,
y: e.y
} : null, nn = (e, t) => !(!e && !t || e && t && Yt >= Math.abs(e.x - t.x) && Yt >= Math.abs(e.y - t.y)), rn = e => e ? {
touchMoveActive: e.touchMoveActive,
touchMoveLen: e.touchMoveLen,
x: e.x,
y: e.y
} : null, on = () => {
const e = it.innerWidth, t = it.innerHeight;
return en.Ln === e && en.Bn === t || (en.Ln = e, en.Bn = t, en.Dn = {
x: e / 2,
y: t / 2
}), en.Dn;
}, an = (e, t) => Math.atan2(e.y - t.y, e.x - t.x), ln = (e, t) => {
return Math.abs(Math.atan2(Math.sin(n = t - e), Math.cos(n)));
var n;
}, cn = (e, t) => {
if (!e || !t) return 45;
const n = on(), r = an(e, n), o = an(t, n), a = ln(r, o), i = Math.hypot(t.x - e.x, t.y - e.y), l = Ht(a / Math.PI), c = Ht(i / 450);
return 45 + 360 * Math.max(l, c) * (pt.ot._t / 100);
}, sn = e => {
e ? (en.On = !0, en.Fe = tn(e), ht.Ye = {
clientX: e.x,
clientY: e.y
}) : (en.On = !1, en.Fe = null, ht.Ye = null);
}, dn = () => {
null !== en.Tn && (clearTimeout(en.Tn), en.Tn = null);
}, un = e => {
dn(), en.Tn = setTimeout(() => {
en.Tn = null, "idle" === en.De && (en.We = null, sn(null));
}, Math.max(0, e));
}, hn = (e = performance.now()) => {
if (!en.Te) return;
let t = null;
const n = en.We;
let r = !1;
if (n) {
const {startPos: o, targetPos: a, startTime: i, duration: l} = n, c = l > 0 ? Ht((e - i) / l) : 1, s = Vt(c);
let d = !1;
if (l > 0 && o && a) {
const e = a.x - o.x, t = a.y - o.y;
if (Math.sqrt(e * e + t * t) > 6) d = !0; else {
const e = on();
d = ln(an(o, e), an(a, e)) > Qt;
}
}
d && .999 > c && "idle" !== en.De && (r = !0), t = {
x: o.x + (a.x - o.x) * s,
y: o.y + (a.y - o.y) * s
}, .999 > c || (en.We = null, "idle" === en.De ? t = null : (t = a, en.He = a));
} else "idle" !== en.De && en.He && (t = en.He);
en.An = r, sn(t), (e => {
const t = en.Ge;
if (t) {
const {startDir: n, targetDir: r, startTime: o, duration: a} = t, i = a > 0 ? Ht((e - o) / a) : 1, l = Vt(i);
let c;
if (!n && r) c = {
touchMoveActive: !0,
touchMoveLen: r.touchMoveLen * l,
x: r.x * l,
y: r.y * l
}; else if (n && r) c = {
touchMoveActive: !0,
touchMoveLen: n.touchMoveLen + (r.touchMoveLen - n.touchMoveLen) * l,
x: n.x + (r.x - n.x) * l,
y: n.y + (r.y - n.y) * l
}; else if (n && !r) {
const e = 1 - l;
c = {
touchMoveActive: e > Yt,
touchMoveLen: n.touchMoveLen * e,
x: n.x * e,
y: n.y * e
};
} else c = null;
en.$e = c, .999 > i || (en.Ge = null, en.$e = r ? rn(r) : null);
}
const n = en.$e;
ht.cn = n?.touchMoveActive && n.touchMoveLen > Yt ? rn(n) : null;
})(e), (() => {
if (!en.On || "idle" === en.De) return;
const e = bt?.game;
if (!e?.initialized) return;
const t = e[xt.U], n = t?.bodyContainer, r = en.Fe;
if (!n || !r) return;
const o = on();
n.rotation = Math.atan2(r.y - o.y, r.x - o.x) || 0;
})();
}, fn = () => {
if (en.Te) return;
const e = bt?.game, t = bt?.pixi?._ticker;
if (!e || !t) return;
const n = e[xt.te], r = n?.mousePos;
if (!r) return void it.requestAnimationFrame(fn);
en.Ie = {
x: r._x ?? r.x ?? it.innerWidth / 2,
y: r._y ?? r.y ?? it.innerHeight / 2
};
const o = e => ({
configurable: !0,
get() {
return ((e, t) => {
if (!en.On) return t;
const n = en.Fe;
return n ? "x" === e ? n.x : n.y : t;
})(e, this["_" + e]);
},
set(t) {
this["_" + e] = t, ((e, t) => {
if (en.Ie = {
...en.Ie,
[e]: t
}, "idle" !== en.De) return;
if (!en.On) return en.Fe = null, void (en.We = null);
const n = performance.now();
hn(n);
const r = tn(en.Ie), o = en.Fe ?? r;
if (!nn(o, r)) return dn(), en.We = null, en.He = null, void sn(null);
const a = cn(o, r);
en.We = {
startPos: tn(o),
targetPos: r,
startTime: n,
duration: a
}, un(a);
})(e, t);
}
});
Object.defineProperty(r, "x", o("x")), Object.defineProperty(r, "y", o("y")), t.add(() => hn()), 
en.Te = !0;
};

let bn = 0, pn = 0;

const gn = () => tn(en.Fe), mn = {
En: null,
In: null,
Te: !1,
Fn: null,
Wn: null,
Hn: null,
Kn: null,
Gn: null,
$n: null,
Vn: null
}, yn = (e, t, n) => ((e, t, n) => {
if (mn.En) if (e && pt.ot.un) {
const {x: r, y: o} = e;
let a, i;
mn.Fn === r && mn.Wn === o || (mn.Fn = r, mn.Wn = o, mn.En.style.left = r + "px", 
mn.En.style.top = o + "px"), t ? n ? (a = "rgb(190, 12, 185)", i = "0 0 0.5rem rgba(190, 12, 185, 0.5)") : (a = "red", 
i = "0 0 0.5rem rgba(255, 0, 0, 0.5)") : (a = "gray", i = "0 0 0.5rem rgba(128, 128, 128, 0.5)"), 
mn.Hn !== a && (mn.Hn = a, mn.En.style.backgroundColor = a), mn.Kn !== i && (mn.Kn = i, 
mn.En.style.boxShadow = i), mn.En.style.display = "block";
} else mn.En.style.display = "none";
})(e, t, n), vn = () => (() => {
if (!mn.In) return;
const e = bt?.game;
if (e?.initialized) if (pt.ot.Zn) {
const t = e[xt.te].mousePos._x, n = e[xt.te].mousePos._y, r = 2 * pt.ot.qn;
mn.Gn !== t && (mn.Gn = t, mn.In.style.left = t + "px"), mn.$n !== n && (mn.$n = n, 
mn.In.style.top = n + "px"), mn.Vn !== r && (mn.Vn = r, mn.In.style.width = r + "px", 
mn.In.style.height = r + "px"), mn.In.style.display = "block";
} else mn.In.style.display = "none"; else mn.In.style.display = "none";
})(), wn = () => (mn.En && (mn.En.style.display = "none"), void (mn.In && (mn.In.style.display = "none"))), kn = (e, t, n) => n ? Ft(e, $t(t, n.barrelLength ?? 0)) : e, xn = 3836148, Mn = 14432052, Cn = 16777215, _n = 16750848, zn = 11184810, Nn = 16733440, jn = 16711680, Sn = 15610675, Rn = {}, Pn = e => 2 === e || 3 === e, On = e => e.layer, An = (e, t, n) => !(!Pn(e) && !n) || e === t, Tn = (e, t) => (e[t] || (Rn[t] && Rn[t].parent && Rn[t].parent.removeChild(Rn[t]), 
e[t] = new Et.Sn, e.addChild(e[t])), e[t]), Dn = (e, t, n, r) => {
const o = bt.game, a = o?.[xt.V]?.[xt.ze];
if (!a) return n;
const i = r, l = Ft(e, $t(t, n));
let c = n;
const s = Object.values(a).filter(e => !(!e.collider || e.dead || void 0 !== e.height && .25 > e.height || void 0 !== e.layer && !Xt(e.layer, i) || e?.type?.includes("decal")));
for (const t of s) {
if (!1 === t.collidable) continue;
const n = qt.nt(t.collider, e, l);
if (n) {
const t = Gt(Wt(n.point, e));
c > t && t > 1e-4 && (c = t);
}
}
return c;
}, Ln = (e, t, n, r, o, a = 255, i = .1) => {
if (!n || !r) return;
const l = bt.game, c = t === e, s = l[xt.H].spectating, d = l[xt.M].shotDetected || l[xt.ne].isBindDown(Tt);
let u;
const h = c && !s ? gn() : null;
if (h) {
const e = l[xt.C][xt.ve]({
x: t[xt.ce].x,
y: t[xt.ce].y
});
u = Math.atan2(e.y - h.y, e.x - h.x) - Math.PI;
} else if (!c || s || ht.Ye && d) if (c && !s && ht.Ye) {
const e = l[xt.C][xt.ve]({
x: t[xt.ce].x,
y: t[xt.ce].y
});
u = Math.atan2(e.y - ht.Ye.clientY, e.x - ht.Ye.clientX) - Math.PI;
} else u = Math.atan2(t[xt.he].x, t[xt.he].y) - Math.PI / 2; else u = Math.atan2(l[xt.te].mousePos._y - it.innerHeight / 2, l[xt.te].mousePos._x - it.innerWidth / 2);
const f = It(Math.cos(u), -Math.sin(u)), b = kn(t[xt.ce], f, r), p = {
x: 16 * (b.x - e[xt.ce].x),
y: 16 * (e[xt.ce].y - b.y)
}, g = r.shotSpread * (Math.PI / 180), m = n.distance, y = Math.max(30, Math.ceil(2 * r.shotSpread));
let v = a, w = i;
c ? w = .75 * i : (v = 16711680, w = 1.2 * i), c && (o.beginFill(11184810, 1.5 * i), 
o.moveTo(p.x, p.y), o.arc(p.x, p.y, 16.25 * m, u - g / 2, u + g / 2), o.lineTo(p.x, p.y), 
o.endFill()), o.beginFill(v, w);
for (let n = 0; y > n; n++) {
const r = u - g / 2 + g * (n / (y - 1)), a = It(Math.cos(r), -Math.sin(r)), i = Dn(b, a, m, t.layer), l = Ft(b, $t(a, i)), c = {
x: 16 * (l.x - e[xt.ce].x),
y: 16 * (e[xt.ce].y - l.y)
};
0 === n ? (o.moveTo(p.x, p.y), o.lineTo(c.x, c.y)) : o.lineTo(c.x, c.y);
}
o.lineTo(p.x, p.y), o.endFill();
}, En = [ "frag", "mirv", "martyr_nade" ];

let In = Date.now(), Bn = !1, Fn = null;

const Wn = () => {
Bn = !1, Fn && (Fn.destroy(), Fn = null);
}, $n = () => {
var e;
if ((() => {
const e = bt.game;
if (!e?.initialized) return !1;
const t = e[xt.U];
return null != t?.[xt.le]?.[xt._e] && null != t?.[xt.ie]?.[xt.xe];
})()) if (3 === bt.game[xt.U][xt.le][xt._e]) try {
const t = bt.game, n = t[xt.U], r = n[xt.ie][xt.xe], o = (Date.now() - In) / 1e3;
if (!(e => "cook" === e.throwableState)(n) || (e = r, !En.some(t => e.includes(t)))) return void Wn();
if (o > 4 && (Bn = !1), !Bn) return Wn(), Fn = new bt.game[xt.H][xt.se].constructor, 
bt.pixi.stage.addChild(Fn.container), Fn.start("Grenade", 0, 4), Bn = !0, void (In = Date.now());
Fn.update(o - Fn.elapsed, t[xt.C]);
} catch {} else Wn();
};

let Kn;

const Gn = () => {
Kn = pt.fn.Ne;
}, Jn = e => {
0 === e.button && Gn();
}, Un = e => {
0 === e.button && (Kn = !1);
}, Vn = e => 2 === e || 3 === e, Hn = {
ft: null,
gt: {},
bt: null,
st: null,
yt: {},
lt: null
}, qn = Math.PI / 90, Xn = e => e ? Math.atan2(e.y - it.innerHeight / 2, e.x - it.innerWidth / 2) : 0, Zn = e => e.layer, Yn = (e, t, n) => !(!Vn(e) && !n) || e === t, Qn = [ "metal_wall_", "brick_wall_", "concrete_wall_", "stone_wall_", "container_wall_", "_wall_int_", "bank_wall_", "barn_wall_", "cabin_wall_", "hut_wall_", "house_wall_", "mansion_wall_", "police_wall_", "shack_wall_", "outhouse_wall_", "teahouse_wall_", "warehouse_wall_", "silo_", "bollard_", "sandbags_", "hedgehog" ], er = [ "tree_", "bush_", "brush_", "crate_", "barrel_", "refrigerator_", "control_panel_", "chest_", "case_", "oven_", "bed_", "bookshelf_", "couch_", "table_", "drawers_", "window", "glass_wall_", "locker_", "deposit_box_", "toilet_", "pot_", "planter_", "pumpkin_", "potato_", "egg_", "woodpile_", "decal", "stone_01", "stone_02", "stone_03", "stone_04", "stone_05", "stone_06", "stone_07", "stone_08", "stone_09", "stone_0" ], tr = e => {
if (!1 === e.collidable) return !1;
const t = e.type || "";
if (!0 === e.isWall) return !0;
if (!1 === e.destructible) return !0;
for (const e of Qn) if (t.includes(e)) return !0;
for (const e of er) if (t.includes(e)) return !1;
return void 0 !== e.health && e.health > 200;
}, nr = (e, t, n, r) => {
if (!n || !r) return !0;
const o = bt.game, a = o?.[xt.V]?.[xt.ze];
if (!a) return !0;
const i = e.layer, l = e[xt.ue], c = t[xt.ue], s = c.x - l.x, d = c.y - l.y, u = Math.atan2(d, s), h = (n.shotSpread || 0) * (Math.PI / 180) * 1.5, f = Math.hypot(s, d), b = Math.max(15, Math.ceil(1.5 * (n.shotSpread || 0))), p = Object.values(a).filter(e => !(!e.collider || e.dead || void 0 !== e.height && .25 > e.height || void 0 !== e.layer && !Xt(e.layer, i))).filter(tr);
if (0 === p.length) return !0;
for (let e = 0; b > e; e++) {
const t = u - h / 2 + h * (1 === b ? .5 : e / (b - 1)), n = It(Math.cos(t), Math.sin(t)), r = Ft(l, $t(n, f));
let o = !1;
for (const e of p) {
const t = qt.nt(e.collider, l, r);
if (t && f - .5 > Gt(Wt(t.point, l))) {
o = !0;
break;
}
}
if (!o) return !0;
}
return !1;
};

Reflect.apply(_t, it, [ "keydown", e => {
if (e.code === pt.wn.xn) return Hn.ft ? (Hn.ft = null, void i(new Zt("idle", null, null, !0))) : void (pt.ot.dn && (Hn.ft = Hn.bt));
} ]);

let rr = !1;

const or = {
container_06: 14074643,
barn_01: 6959775,
stone_02: 1646367,
tree_03: 16777215,
tree_03sp: 255,
stone_04: 15406938,
stone_05: 15406938,
crate_03: 5342557,
bunker_storm_01: 6959775,
bunker_hydra_01: 10030546,
bunker_crossing_stairs_01b: 13571226,
bunker_crossing_stairs_01: 13571226
}, ar = {
container_06: 1,
stone_02: 6,
tree_03: 8,
tree_03sp: 8,
barn_01: 1,
stone_04: 6,
stone_05: 6,
crate_03: 1.8,
bunker_storm_01: 1.75,
bunker_hydra_01: 1.75,
bunker_crossing_stairs_01b: 2,
bunker_crossing_stairs_01: 2
}, ir = [ 11, 12 ], lr = [ {
Un: "",
Jn: null,
Xn: Date.now(),
Yn: ""
}, {
Un: "",
Jn: null,
Xn: Date.now(),
Yn: ""
}, {
Un: "",
Jn: null,
Yn: ""
}, {
Un: "",
Jn: null,
Yn: ""
} ], cr = e => ft.ut.push(e), sr = e => {
try {
const t = Lt[e];
return ("single" === t.fireMode || "burst" === t.fireMode) && t.fireDelay >= .45;
} catch {
return !1;
}
}, dr = e => {
cr(ir[e]);
}, ur = () => {
var e, t;
if (bt.game?.[xt.k] && null != bt.game?.[xt.U]?.[xt.le]?.[xt._e] && bt.game?.initialized && pt.yn.Ne) try {
const n = bt.game[xt.U][xt.le], r = n[xt._e], o = n[xt.ke], a = o[r], i = lr[r];
if (a.ammo === i.Jn) return;
const l = 0 === r ? 1 : 0, c = o[l];
sr(a.type) && a.type === i.Yn && (i.Jn > a.ammo || 0 === i.Jn && a.ammo > i.Jn && (bt.game[xt.M].shotDetected || bt.game[xt.ne].isBindDown(Tt))) && (i.Xn = Date.now(), 
sr(c.type) && c.ammo && !pt.yn.vn ? dr(l) : "" !== c.type ? (t = r, dr(l), dr(t)) : (e = r, 
cr(Dt), dr(e))), i.Jn = a.ammo, i.Yn = a.type;
} catch {}
};

ke = {}, Me = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, 
Ce = Array.isArray, de = (xe = []).slice, ue = {
St(e, t, n, r) {
for (var o, a, i; t = t.Ct; ) if ((o = t.Nt) && !o.Ct) try {
if ((a = o.constructor) && null != a.Qn && (o.nn(a.Qn(e)), i = o.At), null != o.er && (o.er(e, r || {}), 
i = o.At), i) return o.Et = o;
} catch (t) {
e = t;
}
throw e;
}
}, he = 0, m.prototype.nn = function(e, t) {
var n;
n = null != this.Ft && this.Ft != this.state ? this.Ft : this.Ft = u({}, this.state), 
"function" == typeof e && (e = e(u({}, n), this.xt)), e && u(n, e), null != e && this.jt && (t && this._sb.push(t), 
w(this));
}, m.prototype.tr = function(e) {
this.jt && (this.St = !0, e && this.It.push(e), w(this));
}, m.prototype.render = g, fe = [], pe = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, 
ge = (e, t) => e.jt.zt - t.jt.zt, k.Tt = 0, me = /(PointerCapture)$|Capture$/i, 
ye = 0, ve = j(!1), we = j(!0), Se = 0, Re = [], Oe = (Pe = ue).zt, Ae = Pe.Tt, 
Te = Pe.Jt, De = Pe.Nt, Le = Pe.unmount, Ee = Pe.Ct, Pe.zt = e => {
ze = null, Oe && Oe(e);
}, Pe.Ct = (e, t) => {
e && t.Mt && t.Mt.Xt && (e.Xt = t.Mt.Xt), Ee && Ee(e, t);
}, Pe.Tt = e => {
Ae && Ae(e), _e = 0;
var t = (ze = e.Nt).en;
t && (Ne === ze ? (t.It = [], ze.It = [], t.Ct.forEach(e => {
e.tn && (e.Ct = e.tn), e.u = e.tn = void 0;
})) : (t.It.forEach(V), t.It.forEach(H), t.It = [], _e = 0)), Ne = ze;
}, Pe.Jt = e => {
Te && Te(e);
var t = e.Nt;
t && t.en && (t.en.It.length && (1 !== Re.push(t) && je === Pe.requestAnimationFrame || ((je = Pe.requestAnimationFrame) || U)(J)), 
t.en.Ct.forEach(e => {
e.u && (e.en = e.u), e.u = void 0;
})), Ne = ze = null;
}, Pe.Nt = (e, t) => {
t.some(e => {
try {
e.It.forEach(V), e.It = e.It.filter(e => !e.Ct || H(e));
} catch (n) {
t.some(e => {
e.It && (e.It = []);
}), t = [], Pe.St(n, e.jt);
}
}), De && De(e, t);
}, Pe.unmount = e => {
Le && Le(e);
var t, n = e.Nt;
n && n.en && (n.en.Ct.forEach(e => {
try {
V(e);
} catch (e) {
t = e;
}
}), n.en = void 0, t && Pe.St(t, n.jt));
}, Ie = "function" == typeof requestAnimationFrame, (Y.prototype = new m).nr = !0, 
Y.prototype.$t = function(e, t) {
return Z(this.xt, e) || Z(this.state, t);
}, Be = ue.zt, ue.zt = e => {
e.type && e.type.rn && e.ref && (e.xt.ref = e.ref, e.ref = null), Be && Be(e);
}, Fe = ue.St, ue.St = (e, t, n, r) => {
if (e.then) for (var o, a = t; a = a.Ct; ) if ((o = a.Nt) && o.Nt) return null == t.St && (t.St = n.St, 
t.Mt = n.Mt), o.Nt(e, t);
Fe(e, t, n, r);
}, We = ue.unmount, ue.unmount = e => {
var t = e.Nt;
t && t.rr && t.rr(), t && 32 & e.Rt && (e.type = null), We && We(e);
}, (te.prototype = new m).Nt = function(e, t) {
var n, r, o, a, i = t.Nt, l = this;
null == l.o && (l.o = []), l.o.push(i), n = ne(l.jt), r = !1, o = () => {
r || (r = !0, i.rr = null, n ? n(a) : a());
}, i.rr = o, a = () => {
var e, t;
if (! --l.Rt) for (l.state.an && (l.jt.Mt[0] = ee(e = l.state.an, e.Nt.Lt, e.Nt.ar)), 
l.nn({
an: l.zt = null
}); t = l.o.pop(); ) t.tr();
}, l.Rt++ || 32 & t.Rt || l.nn({
an: l.zt = l.jt.Mt[0]
}), e.then(o, o);
}, te.prototype.Qt = function() {
this.o = [];
}, te.prototype.render = function(e, t) {
var n, r, o;
return this.zt && (this.jt.Mt && (n = document.createElement("div"), this.jt.Mt[0] = Q(this.zt, n, (r = this.jt.Mt[0].Nt).ar = r.Lt)), 
this.zt = null), (o = t.an && b(g, null, e.fallback)) && (o.Rt &= -33), [ b(g, null, t.an ? null : e.children), o ];
}, $e = (e, t, n) => {
if (++n[1] === n[0] && e.l.delete(t), e.xt.ir && ("t" !== e.xt.ir[0] || !e.l.size)) for (n = e.i; n; ) {
for (;n.length > 3; ) n.pop()();
if (n[0] > n[1]) break;
e.i = n = n[2];
}
}, (re.prototype = new m).an = function(e) {
var t = this, n = ne(t.jt), r = t.l.get(e);
return r[0]++, o => {
var a = () => {
t.xt.ir ? (r.push(o), $e(t, e, r)) : o();
};
n ? n(a) : a();
};
}, re.prototype.render = function(e) {
var t, n;
for (this.i = null, this.l = new Map, t = C(e.children), e.ir && "b" === e.ir[0] && t.reverse(), 
n = t.length; n--; ) this.l.set(t[n], this.i = [ 1, 0, this.i ]);
return e.children;
}, re.prototype.Zt = re.prototype.Kt = function() {
var e = this;
this.l.forEach((t, n) => {
$e(e, n, t);
});
}, Ke = "undefined" != typeof Symbol && Symbol.for && Symbol.for("react.element") || 60103, 
Ge = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, 
Je = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, Ue = /[A-Z0-9]/g, Ve = "undefined" != typeof document, 
He = e => ("undefined" != typeof Symbol && "symbol" == typeof Symbol() ? /fil|che|rad/ : /fil|che|ra/).test(e), 
m.prototype.lr = {}, [ "componentWillMount", "componentWillReceiveProps", "componentWillUpdate" ].forEach(function(e) {
Object.defineProperty(m.prototype, e, {
configurable: !0,
get() {
return this["UNSAFE_" + e];
},
set(t) {
Object.defineProperty(this, e, {
configurable: !0,
writable: !0,
value: t
});
}
});
}), qe = ue.event, ue.event = e => (qe && (e = qe(e)), e.persist = oe, e.sr = ae, 
e.cr = ie, e.dr = e), Xe = {
enumerable: !1,
configurable: !0,
get() {
return this.class;
}
}, Ze = ue.Ot, ue.Ot = e => {
"string" == typeof e.type && (e => {
var t, n, r, o = e.xt, a = e.type, i = {}, l = -1 === a.indexOf("-");
for (t in o) n = o[t], "value" === t && "defaultValue" in o && null == n || Ve && "children" === t && "noscript" === a || "class" === t || "className" === t || (r = t.toLowerCase(), 
"defaultValue" === t && "value" in o && null == o.value ? t = "value" : "download" === t && !0 === n ? n = "" : "translate" === r && "no" === n ? n = !1 : "o" === r[0] && "n" === r[1] ? "ondoubleclick" === r ? t = "ondblclick" : "onchange" !== r || "input" !== a && "textarea" !== a || He(o.type) ? "onfocus" === r ? t = "onfocusin" : "onblur" === r ? t = "onfocusout" : Je.test(t) && (t = r) : r = t = "oninput" : l && Ge.test(t) ? t = t.replace(Ue, "-$&").toLowerCase() : null === n && (n = void 0), 
"oninput" === r && i[t = r] && (t = "oninputCapture"), i[t] = n);
"select" == a && i.multiple && Array.isArray(i.value) && (i.value = C(o.children).forEach(e => {
e.xt.selected = -1 != i.value.indexOf(e.xt.value);
})), "select" == a && null != i.defaultValue && (i.value = C(o.children).forEach(e => {
e.xt.selected = i.multiple ? -1 != i.defaultValue.indexOf(e.xt.value) : i.defaultValue == e.xt.value;
})), o.class && !o.className ? (i.class = o.class, Object.defineProperty(i, "className", Xe)) : (o.className && !o.class || o.class && o.className) && (i.class = i.className = o.className), 
e.xt = i;
})(e), e.$$typeof = Ke, Ze && Ze(e);
}, Ye = ue.Tt, ue.Tt = e => {
Ye && Ye(e);
}, Qe = ue.Jt, ue.Jt = e => {
Qe && Qe(e);
var t = e.xt, n = e.St;
null != n && "textarea" === e.type && "value" in t && t.value !== n.value && (n.value = t.value ?? "");
}, et = g, tt = {
createRoot: le,
hydrateRoot: (e, t) => (((e, t) => {
I(e, t);
})(t, e), le(e))
};

const hr = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), fr = e => {
const t = (e => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase()))(e);
return t.charAt(0).toUpperCase() + t.slice(1);
}, br = (...e) => e.filter((e, t, n) => !!e && "" !== e.trim() && n.indexOf(e) === t).join(" ").trim();

nt = {
xmlns: "http://www.w3.org/2000/svg",
width: 24,
height: 24,
viewBox: "0 0 24 24",
fill: "none",
stroke: "currentColor",
"stroke-width": "2",
"stroke-linecap": "round",
"stroke-linejoin": "round"
};

const pr = ({color: e = "currentColor", size: t = 24, strokeWidth: n = 2, absoluteStrokeWidth: r, children: o, iconNode: a, class: i = "", ...l}) => b("svg", {
...nt,
width: t + "",
height: t,
stroke: e,
"stroke-width": r ? 24 * +n / +t : n,
class: [ "lucide", i ].join(" "),
...l
}, [ ...a.map(([e, t]) => b(e, t)), ...C(o) ]), gr = (e, t) => {
const n = ({class: n = "", children: r, ...o}) => b(pr, {
...o,
iconNode: t,
class: br("lucide-" + hr(fr(e)), "lucide-" + hr(e), n)
}, r);
return n.displayName = fr(e), n;
}, mr = gr("arrow-left-right", [ [ "path", {
d: "M8 3 4 7l4 4",
key: "9rb6wj"
} ], [ "path", {
d: "M4 7h16",
key: "6tx8e3"
} ], [ "path", {
d: "m16 21 4-4-4-4",
key: "siv7j2"
} ], [ "path", {
d: "M20 17H4",
key: "h6l3hr"
} ] ]), yr = gr("circle-question-mark", [ [ "circle", {
cx: "12",
cy: "12",
r: "10",
key: "1mglay"
} ], [ "path", {
d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",
key: "1u773s"
} ], [ "path", {
d: "M12 17h.01",
key: "p32p05"
} ] ]), vr = gr("circle", [ [ "circle", {
cx: "12",
cy: "12",
r: "10",
key: "1mglay"
} ] ]), wr = gr("database", [ [ "ellipse", {
cx: "12",
cy: "5",
rx: "9",
ry: "3",
key: "msslwz"
} ], [ "path", {
d: "M3 5V19A9 3 0 0 0 21 19V5",
key: "1wlel7"
} ], [ "path", {
d: "M3 12A9 3 0 0 0 21 12",
key: "mv7ke4"
} ] ]), kr = gr("eye", [ [ "path", {
d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
key: "1nclc0"
} ], [ "circle", {
cx: "12",
cy: "12",
r: "3",
key: "1v7zrd"
} ] ]), xr = gr("map", [ [ "path", {
d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",
key: "169xi5"
} ], [ "path", {
d: "M15 5.764v15",
key: "1pn4in"
} ], [ "path", {
d: "M9 3.236v15",
key: "1uimfh"
} ] ]), Mr = gr("package", [ [ "path", {
d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
key: "1a0edw"
} ], [ "path", {
d: "M12 22V12",
key: "d0xqtd"
} ], [ "polyline", {
points: "3.29 7 12 12 20.71 7",
key: "ousv84"
} ], [ "path", {
d: "m7.5 4.27 9 5.15",
key: "1c824w"
} ] ]), Cr = gr("pen-line", [ [ "path", {
d: "M13 21h8",
key: "1jsn5i"
} ], [ "path", {
d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
key: "1a8usu"
} ] ]), _r = gr("radio", [ [ "path", {
d: "M16.247 7.761a6 6 0 0 1 0 8.478",
key: "1fwjs5"
} ], [ "path", {
d: "M19.075 4.933a10 10 0 0 1 0 14.134",
key: "ehdyv1"
} ], [ "path", {
d: "M4.925 19.067a10 10 0 0 1 0-14.134",
key: "1q22gi"
} ], [ "path", {
d: "M7.753 16.239a6 6 0 0 1 0-8.478",
key: "r2q7qm"
} ], [ "circle", {
cx: "12",
cy: "12",
r: "2",
key: "1c9p78"
} ] ]), zr = gr("rocket", [ [ "path", {
d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",
key: "m3kijz"
} ], [ "path", {
d: "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",
key: "1fmvmk"
} ], [ "path", {
d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",
key: "1f8sc4"
} ], [ "path", {
d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",
key: "qeys4"
} ] ]), Nr = gr("sword", [ [ "polyline", {
points: "14.5 17.5 3 6 3 3 6 3 17.5 14.5",
key: "1hfsw2"
} ], [ "line", {
x1: "13",
x2: "19",
y1: "19",
y2: "13",
key: "1vrmhu"
} ], [ "line", {
x1: "16",
x2: "20",
y1: "16",
y2: "20",
key: "1bron3"
} ], [ "line", {
x1: "19",
x2: "21",
y1: "21",
y2: "19",
key: "13pww6"
} ] ]), jr = gr("target", [ [ "circle", {
cx: "12",
cy: "12",
r: "10",
key: "1mglay"
} ], [ "circle", {
cx: "12",
cy: "12",
r: "6",
key: "1vlfrh"
} ], [ "circle", {
cx: "12",
cy: "12",
r: "2",
key: "1c9p78"
} ] ]), Sr = gr("zoom-in", [ [ "circle", {
cx: "11",
cy: "11",
r: "8",
key: "4ej97u"
} ], [ "line", {
x1: "21",
x2: "16.65",
y1: "21",
y2: "16.65",
key: "13gj7c"
} ], [ "line", {
x1: "11",
x2: "11",
y1: "8",
y2: "14",
key: "1vmskp"
} ], [ "line", {
x1: "8",
x2: "14",
y1: "11",
y2: "11",
key: "durymu"
} ] ]);

rt = 0;

const Rr = {
ur: jr,
hr: Nr,
br: mr,
gr: zr,
pr: kr,
mr: _r,
yr: Sr,
vr: yr,
wr: wr,
_r: xr,
kr: Mr,
Mr: vr,
Cr: e => ce("svg", {
xmlns: "http://www.w3.org/2000/svg",
viewBox: "0 0 24 24",
fill: "currentColor",
...e,
children: ce("g", {
transform: "matrix(0.12165, 0, 0, 0.121648, 12.165857, 24.329102)",
children: ce("path", {
d: "M 25.931 -21.833 C 27.232 -18.444 28.451 -15.125 29.729 -11.829 C 30.514 -9.806 31.527 -7.885 31.316 -5.576 C 31.208 -4.383 30.701 -3.609 29.684 -3.253 C 28.784 -2.937 27.794 -2.732 26.842 -2.73 C 7.964 -2.701 -10.914 -2.691 -29.792 -2.737 C -31.485 -2.741 -33.283 -2.953 -34.025 -4.958 C -34.485 -6.2 -34.228 -7.385 -33.786 -8.581 C -31.084 -15.902 -28.238 -23.177 -25.765 -30.575 C -24.008 -35.83 -22.637 -41.225 -21.327 -46.614 C -20.184 -51.313 -19.278 -56.077 -18.436 -60.841 C -17.805 -64.412 -17.386 -68.023 -16.976 -71.627 C -16.511 -75.72 -16.163 -79.825 -15.761 -83.925 C -15.658 -84.972 -15.546 -86.019 -15.414 -87.304 C -17.56 -87.101 -19.504 -86.912 -21.448 -86.735 C -22.546 -86.636 -23.65 -86.596 -24.743 -86.461 C -29.122 -85.919 -33.513 -85.444 -37.873 -84.769 C -42.896 -83.991 -47.925 -83.183 -52.888 -82.1 C -57.819 -81.024 -62.701 -79.692 -67.551 -78.287 C -72.353 -76.895 -77.121 -75.366 -81.841 -73.72 C -85.797 -72.341 -89.649 -70.673 -93.575 -69.206 C -94.607 -68.82 -95.73 -68.616 -96.832 -68.49 C -98.373 -68.312 -99.53 -69.852 -99.74 -70.914 C -99.92 -71.847 -99.99 -72.817 -99.99 -73.771 C -100.01 -92.169 -100.02 -110.57 -99.97 -128.97 C -99.97 -130.23 -99.64 -131.53 -99.25 -132.75 C -98.829 -134.05 -96.981 -134.68 -95.181 -134.05 C -91.343 -132.69 -87.594 -131.09 -83.776 -129.68 C -74.777 -126.34 -65.593 -123.59 -56.258 -121.38 C -52.115 -120.39 -47.913 -119.65 -43.723 -118.88 C -39.9 -118.18 -36.066 -117.52 -32.219 -116.97 C -29.657 -116.61 -27.063 -116.47 -24.484 -116.22 C -21.551 -115.95 -18.617 -115.67 -15.478 -115.37 C -15.603 -117.43 -15.692 -119.3 -15.838 -121.17 C -15.929 -122.34 -16.096 -123.51 -16.243 -124.67 C -16.798 -129.09 -17.352 -133.51 -17.92 -137.92 C -19.004 -146.35 -20.833 -154.65 -23.038 -162.83 C -24.846 -169.55 -27.141 -176.14 -29.378 -182.73 C -30.722 -186.69 -32.468 -190.52 -33.853 -194.47 C -35.081 -197.97 -33.554 -199.53 -30.363 -199.98 C -30.128 -200.01 -29.884 -199.99 -29.644 -199.99 C -10.806 -199.99 8.032 -200 26.871 -199.96 C 27.854 -199.96 28.877 -199.71 29.813 -199.38 C 31.322 -198.86 31.858 -196.83 31.422 -195.51 C 30.652 -193.18 29.68 -190.92 28.86 -188.6 C 26.767 -182.7 24.594 -176.81 22.67 -170.85 C 20.453 -163.98 18.67 -156.99 17.347 -149.88 C 16.667 -146.23 15.829 -142.6 15.228 -138.93 C 14.698 -135.69 14.357 -132.42 14.009 -129.16 C 13.639 -125.68 13.362 -122.2 13.036 -118.72 C 12.94 -117.7 12.817 -116.69 12.686 -115.49 C 14.674 -115.58 16.515 -115.63 18.35 -115.77 C 19.596 -115.86 20.832 -116.07 22.073 -116.23 C 25.871 -116.71 29.681 -117.11 33.465 -117.68 C 38.227 -118.4 42.993 -119.14 47.709 -120.11 C 52.205 -121.03 56.676 -122.12 61.09 -123.38 C 66.823 -125.02 72.525 -126.78 78.172 -128.7 C 82.718 -130.24 87.162 -132.08 91.653 -133.78 C 93.041 -134.31 94.466 -134.66 95.695 -133.51 C 96.249 -132.99 96.768 -132.3 96.985 -131.59 C 97.255 -130.71 97.267 -129.73 97.267 -128.79 C 97.282 -110.71 97.292 -92.632 97.25 -74.554 C 97.247 -73.144 97.055 -71.659 96.578 -70.345 C 95.971 -68.677 94.386 -68.047 92.706 -68.613 C 90.417 -69.383 88.183 -70.314 85.905 -71.121 C 79.998 -73.212 74.146 -75.497 68.147 -77.285 C 61.612 -79.234 54.953 -80.786 48.314 -82.366 C 44.322 -83.315 40.278 -84.077 36.23 -84.756 C 32.996 -85.298 29.724 -85.629 26.46 -85.977 C 22.985 -86.347 19.5 -86.624 16.021 -86.95 C 15.004 -87.046 13.99 -87.171 12.784 -87.303 C 12.876 -85.322 12.925 -83.482 13.058 -81.648 C 13.154 -80.323 13.357 -79.005 13.519 -77.685 C 13.914 -74.466 14.278 -71.243 14.719 -68.03 C 15.158 -64.829 15.62 -61.629 16.175 -58.447 C 16.654 -55.702 17.206 -52.965 17.853 -50.255 C 19.082 -45.115 20.288 -39.965 21.718 -34.88 C 22.947 -30.513 24.477 -26.231 25.931 -21.833 Z"
})
})
}),
zr: e => ce(Cr, {
...e,
strokeWidth: "2.5"
})
}, Pr = ({onMouseDown: e, version: t}) => ce("div", {
className: "titlebar",
onMouseDown(t) {
e(t);
},
children: [ ce(Rr.Cr, {
className: "menu-icon"
}), t && ce("div", {
className: "version-text",
children: t
}), ce("div", {
className: "title",
children: "Surplus+"
}), ce("div", {
className: "credit",
children: "customized by shiroko"
}) ]
}), Or = ({activeTab: e, onTabChange: t, Sr: n}) => ce("div", {
className: "navbar",
children: [ ce("div", {
className: "nav-tabs",
children: [ {
id: "main",
label: "Main"
}, {
id: "visuals",
label: "Visuals"
}, {
id: "misc",
label: "Misc"
}, {
id: "help",
label: "Help"
} ].map(n => ce("button", {
className: "nav-tab " + (e === n.id ? "active" : ""),
"data-tab": n.id,
onClick: () => t(n.id),
children: n.label
}, n.id))
}), ce("button", {
className: "close-btn",
onClick: n,
children: "×"
}) ]
}), Ar = ({id: e, label: t, checked: n, onChange: r, style: o = {}, warning: a = !1}) => ce("div", {
className: "checkbox-item",
style: o,
onClick(e) {
"checkbox" !== e.target.type && r(!n);
},
children: [ ce("input", {
type: "checkbox",
id: e,
checked: n,
onChange(e) {
e.stopPropagation(), r(e.target.checked);
},
className: "checkbox " + (n ? "checkbox-checked" : "")
}), ce("label", {
htmlFor: e,
className: "checkbox-item-label",
onClick: e => e.stopPropagation(),
children: t
}), a && ce("span", {
className: "risky-label",
style: {
marginLeft: "0.5rem"
},
children: "RISKY!!!"
}) ]
}), Tr = e => {
const t = e.checked;
return ce(Ar, {
...e,
warning: e.shouldWarning?.(t) ?? !1
});
}, Dr = ({id: e, label: t, value: n, min: r = 0, max: o = 100, warning: a = !1, onChange: i}) => {
const [l, c] = F(!1), s = $(null), d = (n - r) / (o - r) * 100, u = {
background: `linear-gradient(to right, #6edb72 0%, #58c05c ${d}%, #333 ${d}%, #333 100%)`
}, h = e => {
e.stopPropagation(), i(parseInt(e.target.value));
}, f = e => {
e.stopPropagation();
}, b = G(() => c(!0), []), p = G(() => c(!1), []), g = G(e => {
e.stopPropagation(), b();
}, [ b ]), m = G(e => {
e.stopPropagation(), b();
}, [ b ]), y = G(e => {
e && e.stopPropagation(), p();
}, [ p ]), v = G(e => {
e && e.stopPropagation(), p();
}, [ p ]);
return ce("div", {
className: "checkbox-item slider-container",
onClick: f,
children: [ ce("label", {
htmlFor: e,
style: {
color: "#ddd",
fontSize: "0.8125rem",
cursor: "default",
pointerEvents: "none"
},
children: t
}), ce("input", {
ref: s,
type: "range",
className: "slider " + (l ? "slider-dragging" : ""),
id: e,
min: r,
max: o,
value: n,
onChange: h,
onInput: h,
onClick: f,
onMouseDown: g,
onMouseUp: y,
onMouseLeave: y,
onTouchStart: m,
onTouchEnd: v,
onTouchCancel: v,
style: u
}), a && ce("span", {
className: "risky-label",
style: {
marginLeft: "0.5rem"
},
children: "RISKY!!!"
}) ]
});
}, Lr = e => {
const t = e.value;
return ce(Dr, {
...e,
value: t,
warning: e.shouldWarning?.(t) ?? !1
});
}, Er = ({keybind: e, mode: t = "single", style: n = {}, onClick: r, editable: o = !1}) => {
const [a, i] = F(!1);
if ("multiple" === t && Array.isArray(e)) return ce("div", {
className: "keybind-slot-container",
style: n,
children: e.map((t, n) => ce(et, {
children: [ ce("div", {
className: "keybind-slot",
children: t
}), e.length - 1 > n && ce("span", {
className: "keybind-slot-separator",
children: "+"
}) ]
}, n))
});
const l = a ? "..." : (e => {
const t = {
ShiftRight: "Right Shift",
ShiftLeft: "Left Shift",
ControlRight: "Right Ctrl",
ControlLeft: "Left Ctrl",
AltRight: "Right Alt",
AltLeft: "Left Alt",
Space: "Space",
Enter: "Enter",
Escape: "Escape"
};
return t[e] ? t[e] : e.startsWith("Key") ? e.slice(3) : e.startsWith("Digit") ? e.slice(5) : e;
})(e);
return ce("div", {
className: `keybind-slot ${o ? "keybind-slot-editable" : ""} ${a ? "keybind-slot-waiting" : ""}`,
style: n,
onClick(e) {
if (!o || !r) return;
e.stopPropagation(), i(!0);
const t = e => {
e.preventDefault(), e.stopPropagation(), r(e.code), i(!1), Reflect.apply(zt, it, [ "keydown", t, !0 ]);
};
Reflect.apply(_t, it, [ "keydown", t, !0 ]);
},
children: [ l, o && !a && ce(Rr.zr, {
className: "keybind-pen-icon"
}) ]
});
}, Ir = ({icon: e, label: t, keybind: n, keybindMode: r, keybindEditable: o, onKeybindChange: a, enabled: i, onEnabledChange: l, warning: c = !1}) => ce("div", {
className: "section-title",
children: [ e && ce(e, {
size: 16
}), ce("div", {
className: "section-title-container",
children: [ t, c && ce("span", {
className: "risky-label",
style: {
marginLeft: "0.5rem"
},
children: "RISKY!!!"
}) ]
}), n && ce(Er, {
keybind: n,
mode: r,
editable: o,
onClick: a
}), ce(Ar, {
id: t.toLowerCase().replace(/\s+/g, "-") + "-enable",
label: "Enabled",
checked: i,
onChange: l,
style: {
border: "none",
background: "none",
padding: "4px 6px",
margin: 0
}
}) ]
}), Br = ({Nr: e, jr: t}) => ce("div", {
className: "section",
children: [ ce(Ir, {
icon: Rr.ur,
label: "Aimbot",
keybind: e.wn.kn,
keybindEditable: !0,
onKeybindChange: e => t(t => t.wn.kn = e),
enabled: e.ot.Ne,
onEnabledChange: e => t(t => t.ot.Ne = e)
}), ce("div", {
className: "group " + (e.ot.Ne ? "" : "hidden"),
children: [ ce(Lr, {
id: "aim-smooth",
label: "Smooth",
value: e.ot._t,
onChange: e => t(t => t.ot._t = e),
shouldWarning: e => 20 >= e
}), ce(Ar, {
id: "target-knocked",
label: "Target Knocked",
checked: e.ot.ct,
onChange: e => t(t => t.ot.ct = e)
}), ce("div", {
style: {
display: "flex",
alignItems: "center",
gap: "0.625rem"
},
children: [ ce(Ar, {
id: "sticky-target",
label: "Sticky Target",
checked: e.ot.dn,
onChange: e => t(t => t.ot.dn = e)
}), ce(Er, {
keybind: e.wn.xn,
editable: !0,
onClick: e => t(t => t.wn.xn = e)
}) ]
}), ce(Ar, {
id: "aimbot-show-dot",
label: "Aimbot Dot",
checked: e.ot.un,
onChange: e => t(t => t.ot.un = e)
}), ce(Tr, {
id: "aimbot-wallcheck",
label: "Wallcheck",
checked: e.ot.ht,
onChange: e => t(t => t.ot.ht = e),
shouldWarning: e => !e
}), ce(Ar, {
id: "aimbot-prediction",
label: "Prediction",
checked: e.ot.vt,
onChange: e => t(t => t.ot.vt = e)
}), ce(Dr, {
id: "aimbot-prediction-strength",
label: "Prediction Strength",
value: e.ot.wt,
onChange: e => t(t => t.ot.wt = e),
min: 0,
max: 100
}) ]
}), ce(Ir, {
icon: Rr.hr,
label: "Melee Lock",
enabled: e.it.Ne,
onEnabledChange: e => t(t => t.it.Ne = e),
warning: !0
}), ce("div", {
className: "group " + (e.it.Ne ? "" : "hidden"),
children: ce(Ar, {
id: "auto-melee",
label: "Auto Melee",
checked: e.it.dt,
onChange: e => t(t => t.it.dt = e)
})
}), ce(Ir, {
icon: Rr.br,
label: "Auto Switch",
enabled: e.yn.Ne,
onEnabledChange: e => t(t => t.yn.Ne = e)
}), ce("div", {
className: "group " + (e.yn.Ne ? "" : "hidden"),
children: ce(Ar, {
id: "useonegun",
label: "Use One Gun",
checked: e.yn.vn,
onChange: e => t(t => t.yn.vn = e)
})
}), ce(Ir, {
icon: Rr.gr,
label: "SemiAuto",
enabled: e.fn.Ne,
onEnabledChange: e => t(t => t.fn.Ne = e)
}) ]
}), Fr = ({Nr: e, jr: t}) => ce("div", {
className: "section",
children: [ ce(Ir, {
icon: Rr.pr,
label: "X-Ray",
enabled: e.je.Ne,
onEnabledChange: e => t(t => t.je.Ne = e)
}), ce("div", {
className: "group " + (e.je.Ne ? "" : "hidden"),
children: [ ce(Ar, {
id: "remove-ceilings",
label: "Remove Ceilings",
checked: e.je.Pe,
onChange: e => t(t => t.je.Pe = e)
}), ce(Ar, {
id: "darker-smokes",
label: "Darker Smokes",
checked: e.je.Re,
onChange: e => t(t => t.je.Re = e)
}), ce(Dr, {
id: "smoke-opacity",
label: "Smoke Opacity",
value: e.je.Oe,
onChange: e => t(t => t.je.Oe = e)
}), ce(Dr, {
id: "tree-opacity",
label: "Tree Opacity",
value: e.je.Ae,
onChange: e => t(t => t.je.Ae = e)
}) ]
}), ce(Ir, {
icon: Rr.mr,
label: "ESP",
enabled: e.Ze.Ne,
onEnabledChange: e => t(t => t.Ze.Ne = e)
}), ce("div", {
className: "group " + (e.Ze.Ne ? "" : "hidden"),
children: [ ce(Ar, {
id: "visible-nametags",
label: "Visible Nametags",
checked: e.Ze.Ve,
onChange: e => t(t => t.Ze.Ve = e)
}), ce(Ar, {
id: "player-esp",
label: "Player Lines",
checked: e.Ze.qe,
onChange: e => t(t => t.Ze.qe = e)
}), ce("div", {
className: "section-title",
children: "Grenades"
}), ce("div", {
className: "subgroup",
children: [ ce(Ar, {
id: "grenade-esp",
label: "Explosions",
checked: e.Ze.Je.Ue,
onChange: e => t(t => t.Ze.Je.Ue = e),
style: {
marginRight: "0.375rem"
}
}), ce(Ar, {
id: "grenade-trajectory",
label: "Trajectory",
checked: e.Ze.Je.Xe,
onChange: e => t(t => t.Ze.Je.Xe = e),
style: {
marginRight: "0.375rem"
}
}) ]
}), ce("div", {
className: "section-title",
children: "Flashlights"
}), ce("div", {
className: "subgroup",
children: [ ce(Ar, {
id: "own-flashlight",
label: "Own",
checked: e.Ze.et.tt,
onChange: e => t(t => t.Ze.et.tt = e),
style: {
marginRight: "0.375rem"
}
}), ce(Ar, {
id: "others-flashlight",
label: "Others",
checked: e.Ze.et.h,
onChange: e => t(t => t.Ze.et.h = e),
style: {
marginRight: "0.375rem"
}
}), ce(Ar, {
id: "flashlight-trajectory",
label: "Trajectory",
checked: e.Ze.et.Xe,
onChange: e => t(t => t.Ze.et.Xe = e),
style: {
marginRight: "0.375rem"
}
}) ]
}) ]
}), ce(Ir, {
icon: Rr.yr,
label: "Infinite Zoom",
keybind: [ "Left Shift", "Scroll" ],
keybindMode: "multiple",
enabled: e.mn.Ne,
onEnabledChange: e => t(t => t.mn.Ne = e)
}) ]
}), Wr = ({Nr: e, jr: t}) => ce("div", {
className: "section",
children: [ ce(Ir, {
icon: Rr._r,
label: "Map Highlights",
enabled: e.bn.Ne,
onEnabledChange: e => t(t => t.bn.Ne = e)
}), ce("div", {
className: "group " + (e.bn.Ne ? "" : "hidden"),
children: ce(Ar, {
id: "smaller-trees",
label: "Smaller Trees",
checked: e.bn.gn,
onChange: e => t(t => t.bn.gn = e)
})
}), ce(Ir, {
icon: Rr.kr,
label: "Auto Loot",
enabled: e.pn.Ne,
onEnabledChange: e => t(t => t.pn.Ne = e)
}), ce(Ir, {
icon: Rr.Mr,
label: "Mobile Movement",
enabled: e.hn.Ne,
onEnabledChange: e => t(t => t.hn.Ne = e)
}), ce("div", {
className: "group " + (e.hn.Ne ? "" : "hidden"),
children: ce(Dr, {
id: "mobile-movement-smooth",
label: "Smooth",
value: e.hn._t,
onChange: e => t(t => t.hn._t = e)
})
}) ]
}), $r = ({Nr: e}) => ce("div", {
className: "section help-section",
children: [ ce("div", {
className: "help-title",
children: [ ce(Rr.vr, {
size: 16
}), ce("span", {
children: "Controls & Information"
}) ]
}), ce("div", {
className: "help-panel",
style: {
marginBottom: "0.75rem"
},
children: [ ce("div", {
style: {
display: "flex",
alignItems: "center",
marginBottom: "0.375rem"
},
children: [ ce(Er, {
keybind: e?.wn?._n || "ShiftRight"
}), ce("span", {
className: "keybind-description",
children: "Show/Hide Menu"
}) ]
}), ce("p", {
className: "keybind-help-text",
children: "Toggle the menu visibility at any time using this keybind."
}) ]
}), ce("div", {
className: "section-subtitle",
children: "Feature Keybinds"
}), ce("div", {
className: "help-panel",
children: [ ce("p", {
className: "keybind-help-text",
style: {
marginBottom: "0.5rem"
},
children: "Keybinds can be customized next to each feature in their respective tabs:"
}), ce("div", {
className: "features-container",
children: [ ce("div", {
className: "feature-item",
children: [ ce("span", {
className: "feature-name",
children: "Aimbot"
}), ce(Er, {
keybind: e?.wn?.kn || "KeyB"
}) ]
}), ce("div", {
className: "feature-item",
children: [ ce("span", {
className: "feature-name",
children: "Sticky Target"
}), ce(Er, {
keybind: e?.wn?.xn || "KeyN"
}) ]
}) ]
}) ]
}), ce("div", {
className: "help-title",
children: [ ce(Rr.wr, {
size: 16
}), ce("span", {
children: "Credits"
}) ]
}), ce("div", {
className: "credits-panel",
children: ce("div", {
className: "credits-container",
children: ce("div", {
className: "credit-item",
children: [ ce("div", {
className: "credit-name",
children: "shiroko"
}), ce("div", {
children: "Developer"
}) ]
})
})
}) ]
}), Kr = ({Nr: e, jr: t, Sr: n, version: r}) => {
const [o, a] = F("help"), [i, l] = F({
x: 175,
y: 125
}), [c, s] = F(!1), [d, u] = F({
x: 0,
y: 0
}), h = $(null);
W(() => {
const e = e => {
if (c) {
const t = h.current;
if (!t) return;
const n = t.querySelector(".titlebar");
if (!n) return;
const r = n.getBoundingClientRect(), o = 100;
let a = e.clientX - d.x, i = e.clientY - d.y;
const c = 0, s = it.innerHeight - r.height;
a = Math.max(-(t.offsetWidth - o), Math.min(it.innerWidth - o, a)), i = Math.max(c, Math.min(s, i)), 
l({
x: a,
y: i
});
}
}, t = () => {
s(!1);
};
return c && (Reflect.apply(_t, lt, [ "mousemove", e ]), Reflect.apply(_t, lt, [ "mouseup", t ])), 
() => {
Reflect.apply(zt, lt, [ "mousemove", e ]), Reflect.apply(zt, lt, [ "mouseup", t ]);
};
}, [ c, d ]), W(() => {
const e = () => {
const e = h.current;
if (!e) return;
const t = e.querySelector(".titlebar");
if (!t) return;
const n = t.getBoundingClientRect(), r = -(e.offsetWidth - 100), o = it.innerWidth - 100, a = it.innerHeight - n.height;
l(e => ({
x: Math.max(r, Math.min(o, e.x)),
y: Math.max(0, Math.min(a, e.y))
}));
};
return Reflect.apply(_t, it, [ "resize", e ]), () => {
Reflect.apply(zt, it, [ "resize", e ]);
};
}, []);
const f = e => {
e.stopPropagation();
};
return ce("div", {
id: "ui",
ref: h,
style: {
position: "fixed",
zIndex: "99999",
left: i.x + "px",
top: i.y + "px"
},
onClick: f,
onMouseDown: f,
onPointerDown: f,
onPointerUp: f,
onTouchStart: f,
onTouchEnd: f,
children: ce("div", {
className: "popup",
children: [ ce(Pr, {
onMouseDown(e) {
s(!0), u({
x: e.clientX - i.x,
y: e.clientY - i.y
});
},
version: r
}), ce(Or, {
activeTab: o,
onTabChange: a,
Sr: n
}), ce("div", {
className: "content-container " + (o ? "active" : ""),
children: (() => {
switch (o) {
case "main":
return ce(Br, {
Nr: e,
jr: t
});

case "visuals":
return ce(Fr, {
Nr: e,
jr: t
});

case "misc":
return ce(Wr, {
Nr: e,
jr: t
});

default:
return ce($r, {
Nr: e,
jr: t
});
}
})()
}) ]
})
});
}, Gr = ({jr: e}) => {
const [t, n] = F(!0), [r, o] = F({
x: 0,
y: 0
}), [a, i] = F(!1), [l, c] = F({
x: 0,
y: 0
}), s = $(null);
W(() => {
o({
x: it.innerWidth / 2 - 200,
y: it.innerHeight / 2 - 150
});
}, []);
const d = () => {
e(e => {
e.Cn.zn = !0;
});
};
return W(() => {
const e = e => {
if (a) {
const t = s.current;
if (!t) return;
const n = t.querySelector(".titlebar");
if (!n) return;
const r = n.getBoundingClientRect(), a = 100;
let i = e.clientX - l.x, c = e.clientY - l.y;
const d = 0, u = it.innerHeight - r.height;
i = Math.max(-(t.offsetWidth - a), Math.min(it.innerWidth - a, i)), c = Math.max(d, Math.min(u, c)), 
o({
x: i,
y: c
});
}
}, t = () => {
i(!1);
};
return a && (Reflect.apply(_t, lt, [ "mousemove", e ]), Reflect.apply(_t, lt, [ "mouseup", t ])), 
() => {
Reflect.apply(zt, lt, [ "mousemove", e ]), Reflect.apply(zt, lt, [ "mouseup", t ]);
};
}, [ a, l, r ]), t ? ce("div", {
id: "ui",
ref: s,
style: {
position: "fixed",
left: r.x + "px",
top: r.y + "px",
zIndex: "999999"
},
children: ce("div", {
className: "popup",
style: {
width: "25rem"
},
children: [ ce("div", {
className: "titlebar",
onMouseDown(e) {
i(!0), c({
x: e.clientX - r.x,
y: e.clientY - r.y
});
},
children: [ ce("div", {
className: "title",
children: "New Discord Server!"
}), ce("span", {
className: "credit",
children: "Join our community"
}), ce("button", {
className: "close-btn",
onClick() {
d(), n(!1);
},
children: "×"
}) ]
}), ce("div", {
style: {
padding: "1rem"
},
children: ce("div", {
className: "discord-panel",
style: {
marginBottom: "0"
},
children: [ ce("div", {
style: {
display: "flex",
marginBottom: "0.5rem"
},
children: [ ce("svg", {
width: "16",
height: "16",
viewBox: "0 0 24 24",
fill: "currentColor",
style: {
width: "1rem",
height: "1rem",
color: "#5865F2"
},
children: ce("path", {
d: "M20.317 4.492c-1.53-.69-3.17-1.2-4.885-1.49a.075.075 0 0 0-.079.036c-.21.369-.444.85-.608 1.23a18.566 18.566 0 0 0-5.487 0 12.36 12.36 0 0 0-.617-1.23A.077.077 0 0 0 8.562 3c-1.714.29-3.354.8-4.885 1.491a.07.07 0 0 0-.032.027C.533 9.093-.32 13.555.099 17.961a.08.08 0 0 0 .031.055 20.03 20.03 0 0 0 5.993 2.98.078.078 0 0 0 .084-.026c.462-.62.874-1.275 1.226-1.963.021-.04.001-.088-.041-.104a13.201 13.201 0 0 1-1.872-.878.075.075 0 0 1-.008-.125c.126-.093.252-.19.372-.287a.075.075 0 0 1 .078-.01c3.927 1.764 8.18 1.764 12.061 0a.075.075 0 0 1 .079.009c.12.098.245.195.372.288a.075.075 0 0 1-.006.125c-.598.344-1.22.635-1.873.877a.075.075 0 0 0-.041.105c.36.687.772 1.341 1.225 1.962a.077.077 0 0 0 .084.028 19.963 19.963 0 0 0 6.002-2.981.076.076 0 0 0 .032-.054c.5-5.094-.838-9.52-3.549-13.442a.06.06 0 0 0-.031-.028zM8.02 15.278c-1.182 0-2.157-1.069-2.157-2.38 0-1.312.956-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.956 2.38-2.157 2.38zm7.975 0c-1.183 0-2.157-1.069-2.157-2.38 0-1.312.955-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.946 2.38-2.157 2.38z"
})
}), ce("span", {
style: {
marginLeft: "0.375rem",
color: "#fff",
fontSize: "0.875rem",
fontWeight: 600
},
children: "We have a new Discord server!"
}) ]
}), ce("p", {
style: {
color: "#bbb",
fontSize: "0.75rem",
lineHeight: 1.4,
marginBottom: "0.625rem",
flexGrow: 1
},
children: "Join our new official Discord server to stay updated, get support, and connect with the community. Don't miss out on announcements, updates, and exclusive features!"
}), ce("a", {
href: "https://discord.gg/4tXaeQfur8",
target: "_blank",
rel: "noopener noreferrer",
className: "discord-link",
onClick() {
d(), n(!1), window.open("https://discord.gg/4tXaeQfur8", "_blank");
},
children: "Join Discord Server"
}) ]
})
}) ]
})
}) : null;
};

let Jr = null, Ur = null, Vr = () => {}, Hr = "", qr = !1;

const Xr = () => {
Jr && qr && Jr.render(ce(Kr, {
Nr: pt,
jr: se,
Sr: () => Vr(!1),
version: Hr
}));
};

let Zr = !1, Yr = !1;

const Qr = () => {
Yr || (Et.Nn = bt.pixi.stage.constructor, Et.Sn = bt.pixi.stage.children.find(e => e.lineStyle)?.constructor, 
fn(), bt.pixi._ticker.add(c), bt.pixi._ticker.add($n), (() => {
const e = () => {
(e => !!e && (mn.En || (mn.En = it.document.createElement("div"), mn.En.classList.add("aimbot-dot"), 
e.appendChild(mn.En)), mn.In || (mn.In = it.document.createElement("div"), mn.In.classList.add("aimbot-fov-circle"), 
e.appendChild(mn.In)), mn.Te = !0, !0))(gt) ? rr || (bt.pixi._ticker.add(d), rr = !0) : requestAnimationFrame(e);
};
e();
})(), bt.pixi._ticker.add(ur), Yr = !0), Mt || (bt.pixi._ticker.add(t), Mt = !0);
};

let eo = {
x: 0,
y: 0
};

const to = {
Pr: !1,
Rr: !1,
Or: !1,
Ar: !1,
Tr: 0
}, no = () => {
n(bt.game, "init", {
apply(e, t, n) {
const r = Reflect.apply(e, t, n);
return (e => new Promise(t => {
function n(e) {
if (!e || "object" != typeof e || e instanceof Array) return null;
let t = {
h: 0,
p: 0,
m: 0,
v: 0,
_: 0
};
return new Set([ ...Object.keys(e), ...Object.getOwnPropertyNames(Object.getPrototypeOf(e) || {}) ]).forEach(n => {
let r = e[n];
Array.isArray(r) ? t.v++ : "object" == typeof r && null !== r ? t.m++ : "function" == typeof r ? t.p++ : t.h++, 
t._++;
}), Object.values(t).map(e => String.fromCharCode(97 + e)).join("");
}
function r() {
const e = Object.keys(o), t = Object.keys(xt);
return e.every(e => t.includes(e));
}
const o = {
k: "10-7-0-0-17",
M: "21-20-11-1-53",
C: [ "7-9-1-0-17", "9-10-1-0-20", "10-11-1-0-22" ],
S: "9-9-3-1-22",
N: "1-7-1-2-11",
j: "0-4-1-1-6",
P: [ "1-19-5-1-26", "1-18-5-1-25" ],
R: "0-6-1-1-8",
O: "0-4-0-1-5",
A: "0-2-1-0-3",
T: "0-4-0-2-6",
D: "0-7-2-2-11",
L: "0-3-1-0-4",
B: "1-3-1-1-6",
I: "0-3-1-0-4",
F: "1-3-1-0-5",
W: [ "3-8-3-0-14", "5-8-3-0-16" ],
H: "51-64-87-2-204",
K: "1-28-5-4-38",
G: "",
$: "0-3-0-1-4",
V: "1-7-2-0-10",
Z: "36-42-12-3-93",
q: "12-4-2-1-19",
U: "52-40-44-3-139",
J: "2-8-5-0-15",
X: "8-23-3-1-35",
Y: "1-7-1-1-10",
ee: "2-8-1-1-12",
te: "4-28-6-1-39",
ne: "1-17-3-1-22",
re: "0-3-2-0-5",
oe: "3-5-1-1-10",
ae: "5-7-4-0-16",
ie: [ "21-11-3-1-36", "23-11-3-1-38" ],
le: "6-11-2-1-20",
se: "6-6-5-0-17",
ce: "",
de: "",
ue: "",
he: "",
fe: "",
be: "",
ge: "",
pe: "",
me: "",
ye: "",
ve: "",
we: "",
_e: "",
ke: "",
xe: "",
Me: "",
Ce: "",
ze: ""
}, a = {};
for (const [e, t] of Object.entries(o)) if ("" != t) if (t instanceof Array) t.forEach((e, n) => {
const r = e.split("-").map(Number).map(e => String.fromCharCode(97 + e)).join("");
t[n] = r;
}), a[e] = t; else {
const n = t.split("-").map(Number).map(e => String.fromCharCode(97 + e)).join("");
a[e] = n;
} else a[e] = "";
const i = setInterval(() => {
xt = (() => {
function t(e, t) {
const r = n(e[t]);
if (r) for (const [e, n] of Object.entries(a)) o[e] || (n instanceof Array && n.some(e => e == r) && (o[e] = t), 
n == r && (o[e] = t));
}
if (!e || !e.game) return {};
const r = e.game, o = {
...xt
};
for (const e in r) if (r.hasOwnProperty(e)) {
try {
r[e].hasOwnProperty("deadBodyPool") ? o.I = e : r[e].hasOwnProperty("airdropPool") && (o.L = e);
} catch {}
try {
if (r[e].hasOwnProperty("bones")) {
o.U = e;
const n = new r[e].constructor;
for (const o in n) try {
t(r[e], o);
} catch {}
if (null != o.le && (o.ke = Object.getOwnPropertyNames(r[e][o.le]).find(t => r[e][o.le][t] instanceof it.Array)), 
null != o.le && null != o.C) {
const t = Object.getOwnPropertyNames(r[e][o.le]), n = Object.getOwnPropertyNames(r[o.C]);
o.be = t.filter(e => n.includes(e)).find(t => "number" == typeof r[e][o.le][t]);
}
if (null == o.ie) continue;
if (null != o.U) {
try {
r[o.U].selectIdlePose.call({
[o.ie]: new Proxy({}, {
get(e, t) {
o.xe = t;
}
})
});
} catch {}
try {
r[o.U].canInteract.call({
[o.ie]: new Proxy({}, {
get(e, t) {
o.Me = t;
}
})
});
} catch {}
}
(() => {
let e = !1, t = !1;
const r = [ null, null, e => o.ce = e, e => o.he = e ], a = [ e => o.de = e, e => o.fe = e, null ], i = Object.getOwnPropertyNames(n.__proto__).find(e => 13 == n[e].length);
try {
n[i].call(new Proxy({}, {
get(e, t) {
return r.shift()?.(t), new Proxy({
x: 0,
y: 0
}, {
get(e, t) {
return e[t] || {
x: 0,
y: 0
};
}
});
},
set(t, n) {
return e && (e = !1, o.ue = n), a.shift()?.(n), !0;
}
}), null, {
getPlayerById() {}
}, null, {
isSoundPlaying: () => !1
}, null, {
isBindDown: () => (r.unshift(null, null, null, null, null), !1)
}, new Proxy({}, {
get(n, r) {
e = !0, t = !0;
}
}));
} catch {}
t || (o.ue = o.ce);
})();
continue;
}
if (r[e].hasOwnProperty("triggerPing")) {
o.G = e;
continue;
}
if (r[e].hasOwnProperty("mapTexture")) {
o.Se = e;
continue;
}
if (r[e].hasOwnProperty("topLeft")) {
o.H = e, Object.getOwnPropertyNames(r[e]).forEach(t => {
"object" == typeof r[e][t] && null != r[e][t] && n(r[e][t]) == a.se && (o.se = t);
});
continue;
}
} catch {}
try {
t(r, e);
} catch (e) {}
}
try {
null != o.P && Object.getOwnPropertyNames(r[o.P].playerPool).forEach(e => {
Array.isArray(r[o.P].playerPool[e]) && (o.pe = e);
});
} catch {}
try {
null == o.me && (o.me = Object.getOwnPropertyNames(r.__proto__).filter(e => "function" == typeof r[e]).find(e => 3 == r[e].length));
} catch {}
try {
if (null != o.Se && null != o.ge && null == o.ye) try {
r[o.Se][o.ge].call(new Proxy({}, {
get(e, t) {
throw o.ye = t, null;
}
}));
} catch {}
} catch {}
try {
if (null != o.ye && null == o.ve) {
const e = r[o.Se][o.ye][o.pe], t = new Proxy({}, {
get(e, t) {
o.ve = t;
}
});
e[0].render.call({}, t, t);
}
} catch {}
try {
if (null != o.G && null == o.we) {
let e = new r[o.G].constructor;
e.activePlayer = 1, e.emoteSelector.ping = "ping_danger", e.uiManager = {
getWorldPosFromMapPos() {}
}, e.camera = new Proxy({}, {
get(e, t) {
o.we = t;
}
}), e.triggerPing();
}
} catch {}
try {
null != o.G && null == o.ge && (o.ge = Object.getOwnPropertyNames(r[o.G].__proto__).find(e => 10 == r[o.G][e].length));
} catch {}
try {
null != o.M && null == o._e && r[o.M].getAimMovement.call({}, {
[o.le]: new Proxy({}, {
get(e, t) {
o._e = t;
}
})
});
} catch {}
try {
null != o.B && null == o.Ce && (o.Ce = Object.getOwnPropertyNames(e.game[o.B]).find(t => e.game[o.B][t] instanceof it.Array));
} catch {}
try {
null != o.V && null == o.ze && (f = Object.getOwnPropertyNames(e.game[o.V].__proto__).find(t => 4 == e.game[o.V][t].length), 
e.game[o.V][f].call(new Proxy(e.game[o.V], {
get(e, t) {
return e[t].bind(new Proxy({}, {
get(e, t) {
o.ze = t;
}
}));
}
})));
} catch {}
return o;
})(), r() && (clearInterval(i), t(xt));
});
setTimeout(() => {
r() || (clearInterval(i), t(xt));
}, 1e3);
}))(bt).then(() => {
Qr(), Yr = !0;
}), r;
}
}), (() => {
const e = Object.getOwnPropertyNames(bt.game.__proto__).find(e => "function" == typeof bt.game[e] && 3 === bt.game[e].length);
n(bt.game, e, {
apply(e, t, n) {
const [r, o] = n;
return 1 === r && (o.isMobile = pt.pn.Ne), 3 === r && (e => {
for (const t of ft.ut) e.addInput(t);
ft.ut.length = 0;
})(o), o.inputs ? (a = o, Kn && (a.shootStart = !0, a.shootHold = !0), (e => {
if (!pt.hn.Ne) return;
const t = (e.moveRight ? 1 : 0) + (e.moveLeft ? -1 : 0), n = (e.moveDown ? -1 : 0) + (e.moveUp ? 1 : 0);
if (0 !== t || 0 !== n) return e.touchMoveActive = !0, e.touchMoveLen = !0, eo.x += (t - eo.x) * pt.hn._t / 1e3, 
eo.y += (n - eo.y) * pt.hn._t / 1e3, e.touchMoveDir.x = eo.x, void (e.touchMoveDir.y = eo.y);
eo.x = 0, eo.y = 0;
})(o), (e => {
ht.cn && (e.touchMoveActive = !0, e.touchMoveLen = !0, e.touchMoveDir.x = ht.cn.x, 
e.touchMoveDir.y = ht.cn.y);
})(o), (e => {
if (!e) return;
const t = en.De, n = !!e.shootStart || !!e.shootHold || Array.isArray(e.inputs) && e.inputs.includes(Tt);
n && !to.Ar && pt.ot.Ne && (to.Tr = 3), to.Ar = n, n || (to.Tr = 0);
const r = to.Tr > 0;
if (r && to.Tr--, !(en.An && "idle" !== t || r)) return to.Pr && (e.shootStart = !0, 
to.Rr && (e.shootHold = !0, Array.isArray(e.inputs) && to.Or && !e.inputs.includes(Tt) && e.inputs.push(Tt))), 
to.Pr = !1, to.Rr = !1, to.Or = !1, void (to.Tr = 0);
let o = !1;
if (Array.isArray(e.inputs)) for (let t = e.inputs.length - 1; t >= 0; t -= 1) e.inputs[t] === Tt && (e.inputs.splice(t, 1), 
o = !0);
const a = !!e.shootStart, i = !!e.shootHold || o;
(a || i) && (e.shootStart = !1, e.shootHold = !1, to.Pr = to.Pr || a || i, to.Rr = to.Rr || i, 
to.Or = to.Or || o);
})(o), ft.Qe = o.toMouseLen, Reflect.apply(e, t, n)) : Reflect.apply(e, t, n);
var a;
}
});
})();
}, ro = () => {
try {
const e = "surviv_config", t = it.localStorage.getItem(e);
if (t) {
const n = JSON.parse(t);
n.interpolation = !0, n.localRotation = !0, it.localStorage.setItem(e, JSON.stringify(n));
}
} catch {}
var t;
(() => {
if (Zr) return;
Zr = !0;
const t = () => (() => {
(async () => {
const e = [ {
name: Nt,
file: "GothamPro.woff2",
weight: 200,
style: "normal"
}, {
name: Nt,
file: "GothamPro-Italic.woff2",
weight: 200,
style: "italic"
}, {
name: Nt,
file: "GothamPro-Medium.woff2",
weight: 400,
style: "normal"
}, {
name: Nt,
file: "GothamPro-MediumItalic.woff2",
weight: 400,
style: "italic"
}, {
name: Nt,
file: "GothamPro-Bold.woff2",
weight: 600,
style: "normal"
} ].map(async e => {
try {
const t = new FontFace(e.name, `url(https://cdn.rawgit.com/mfd/f3d96ec7f0e8f034cc22ea73b3797b59/raw/856f1dbb8d807aabceb80b6d4f94b464df461b3e/${e.file})`, {
weight: "" + e.weight,
style: e.style
});
await t.load(), lt.fonts.add(t);
} catch {}
});
await Promise.all(e);
})();
const t = (() => {
gt = ct;
const e = document.createElement("style");
return e.textContent = "#ui{--border-radius:0.375rem;--border-width:0.0625rem;--transition-duration:100ms;--green-gradient:linear-gradient(180deg, #6edb72 0%, #58c05c 100%);--shadow-size:0.125rem;--shadow-opacity:0.2;--glow-size:0.25rem;--glow-opacity:0.2}*{font-family:GothamPro,sans-serif;box-sizing:border-box;margin:0;padding:0}:focus-visible{outline:0}.popup{user-select:none;position:relative;background:rgba(15,15,20,.5);backdrop-filter:blur(20px) saturate(180%);-webkit-backdrop-filter:blur(20px) saturate(180%);border-radius:1.25rem;box-shadow:0 8px 32px 0 rgba(31,38,135,.37),inset 0 0 20px rgba(255,255,255,.1),0 0 60px rgba(110,219,114,.2),0 20px 60px rgba(0,0,0,.3);width:21.25rem;overflow:hidden;border:1px solid rgba(255,255,255,.2);transition:.3s ease-out}.titlebar{background:rgba(20,20,28,.5);backdrop-filter:blur(20px) saturate(200%) brightness(1.1);-webkit-backdrop-filter:blur(20px) saturate(200%) brightness(1.1);padding:.75rem .53125rem;user-select:none;transition:all var(--transition-duration) ease;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;cursor:grab;border-bottom:1px solid rgba(110,219,114,.3);box-shadow:0 4px 15px rgba(0,0,0,.2),inset 0 1px 0 rgba(255,255,255,.1),0 0 30px rgba(110,219,114,.15)}.titlebar::before{content:'';position:absolute;top:0;left:0;right:0;bottom:0;background-image:repeating-linear-gradient(45deg,transparent 0,transparent .25rem,rgba(110,219,114,.05) .25rem,rgba(110,219,114,.05) .5rem),repeating-linear-gradient(-45deg,transparent 0,transparent .25rem,rgba(255,255,255,.02) .25rem,rgba(255,255,255,.02) .5rem);filter:blur(.125rem);opacity:.7;z-index:0;pointer-events:none}.titlebar::after{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent 0,rgba(110,219,114,.4) 25%,rgba(110,219,114,.6) 50%,rgba(110,219,114,.4) 75%,transparent 100%);transform:translateZ(0);z-index:2;box-shadow:0 0 10px rgba(110,219,114,.3)}.titlebar:hover{background:rgba(25,25,35,.6)!important;backdrop-filter:blur(25px) saturate(220%) brightness(1.2);-webkit-backdrop-filter:blur(25px) saturate(220%) brightness(1.2);box-shadow:0 8px 25px rgba(110,219,114,.2),inset 0 1px 0 rgba(255,255,255,.15),0 0 40px rgba(110,219,114,.2);transition:all var(--transition-duration) ease}.titlebar:active{background:rgba(22,22,30,.5)!important;backdrop-filter:blur(20px) saturate(200%);-webkit-backdrop-filter:blur(20px) saturate(200%);transition:all var(--transition-duration) ease;cursor:grabbing;box-shadow:0 2px 10px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.1),0 0 20px rgba(110,219,114,.1)}.menu-icon{width:.875rem;height:.875rem;color:#fff;pointer-events:none;position:absolute;left:.375rem;top:.375rem}.version-text{position:absolute;left:.375rem;bottom:.375rem;font-size:.65rem;color:rgba(255,255,255,.5);z-index:10}.navbar{background:rgba(18,18,26,.3);backdrop-filter:blur(15px) saturate(180%);-webkit-backdrop-filter:blur(15px) saturate(180%);padding:.5rem;border-bottom:1px solid rgba(255,255,255,.15)}.title{font-size:1rem;font-weight:700;color:#fff;text-align:center;position:relative;z-index:10;text-shadow:0 0 10px rgba(110,219,114,.3);letter-spacing:.05em}.credit{font-size:.75rem;font-style:italic;color:rgba(255,255,255,.45);text-align:center;display:block;position:relative;z-index:10}.nav-tabs{display:flex;gap:.5rem;align-items:center;justify-content:center;transition:.3s}.nav-tab{padding:.375rem .75rem;background:rgba(32,32,32,.5);backdrop-filter:blur(5px);border:1px solid rgba(255,255,255,.1);border-radius:var(--border-radius);color:#bababa;font-size:.75rem;font-weight:600;cursor:pointer;transition:background var(--transition-duration) ease,color var(--transition-duration) ease,border var(--transition-duration) ease,box-shadow var(--transition-duration) ease}.nav-tab:hover{background:rgba(44,44,44,.7);box-shadow:0 4px 15px rgba(110,219,114,.1)}.nav-tab:active{background:rgba(40,40,40,.6)}.nav-tab.active{color:#fff;background:rgba(110,219,114,.15);border-color:rgba(110,219,114,.5);box-shadow:0 0 15px rgba(110,219,114,.2)}.close-btn{position:absolute;top:.0625rem;right:.5rem;cursor:pointer;border:none;background:0 0;font-size:1.25rem;color:#666;transition:color var(--transition-duration) ease}.close-btn:hover{color:#fff}.close-btn:active{color:#ccc}.content-container{padding-top:.625rem;padding-left:1rem;padding-right:1rem;max-height:0;opacity:0;overflow:hidden;transition:max-height .3s ease-out,opacity .2s ease-out,padding .3s ease-out}.content-container.active{max-height:62.5rem;opacity:1;padding-bottom:1rem}.section{margin-bottom:1.25rem}.section:last-child{margin-bottom:0}.section-title{color:#fff;font-size:.8125rem;font-weight:600;margin:0 0 .375rem;letter-spacing:.03125rem;display:flex;justify-content:space-between;align-items:center;gap:.375rem;position:relative}.risky-label{color:#ff3232;font-size:.7rem;font-weight:700;letter-spacing:.03125rem;animation:2s ease-in-out infinite risky-glow}@keyframes risky-glow{0%,100%{text-shadow:0 0 .125rem rgba(255,50,50,.4)}50%{text-shadow:0 0 .3rem rgba(255,50,50,.7)}}.section-title .checkbox-item{border:none;background:0 0;padding:.25rem .375rem;margin:0}.section-title .checkbox-item:hover{background:rgba(255,255,255,.05);border-radius:var(--border-radius)}.section-title label{font-size:.75rem;color:#ddd!important}.section-title-container{flex-grow:1}.subsection-title{color:#bbb;font-size:.75rem;font-weight:600;margin:.875rem 0 .25rem .9375rem;position:relative}.subsection-title::before{content:'';position:absolute;left:-.625rem;top:50%;height:.0625rem;width:.375rem;background:#666}.group{display:flex;flex-direction:column;background:rgba(255,255,255,.06);backdrop-filter:blur(15px) saturate(180%);-webkit-backdrop-filter:blur(15px) saturate(180%);border-radius:var(--border-radius);padding:.625rem;margin-bottom:.625rem;gap:.375rem;border:1px solid rgba(255,255,255,.12);box-shadow:inset 0 0 15px rgba(255,255,255,.08),0 4px 15px rgba(0,0,0,.1);border:var(--border-width) solid rgba(255,255,255,.15);max-height:20rem;opacity:1;overflow:hidden;transition:max-height .25s ease-out,opacity .25s ease-out,padding .25s ease-out,margin .25s ease-out;box-shadow:0 4px 15px rgba(0,0,0,.1),inset 0 0 10px rgba(255,255,255,.05)}.group.hidden{max-height:0;opacity:0;padding:0 .625rem;margin-bottom:0}.group .section-title{margin-top:.625rem}.subgroup{margin-left:.09375rem;padding-left:.0625rem;display:flex;flex-wrap:wrap;gap:.375rem}.checkbox-item{border:var(--border-width) solid rgba(255,255,255,.1);display:inline-flex;align-items:center;padding:.375rem .5rem;border-radius:var(--border-radius);transition:all var(--transition-duration) ease;cursor:pointer;width:fit-content;background-color:rgba(255,255,255,.03);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}.checkbox-item:hover{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.15)}.checkbox-item:active{background:rgba(255,255,255,.03)}.checkbox-item-label{color:#ddd;font-size:.8125rem;margin-left:.5rem;cursor:pointer;pointer-events:none}.checkbox{appearance:none;width:1rem;height:1rem;border:none;border-radius:25%;background:radial-gradient(circle at 35% 35%,#6a6a6a,#4d4d4d,#3d3d3d,#2a2a2a);box-shadow:0 var(--shadow-size) calc(var(--shadow-size) * 3) rgba(0,0,0,var(--shadow-opacity)),inset calc(var(--shadow-size) * -1) calc(var(--shadow-size) * -1) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset var(--shadow-size) var(--shadow-size) var(--shadow-size) rgba(255,255,255,.1);cursor:pointer;position:relative}.checkbox::before{content:'';position:absolute;inset:0;border-radius:25%;background:radial-gradient(circle at 35% 35%,#7a7a7a,#5d5d5d,#4d4d4d,#3a3a3a);opacity:0;transition:opacity var(--transition-duration) ease-out}.checkbox:hover:not(.checkbox-checked)::before{opacity:1}.checkbox-checked{background:radial-gradient(circle at 35% 35%,#8ef592,#6edb72,#4fb052,#3a8a3d);box-shadow:0 var(--shadow-size) calc(var(--shadow-size) * 3) rgba(0,0,0,var(--shadow-opacity)),inset calc(var(--shadow-size) * -1) calc(var(--shadow-size) * -1) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset var(--shadow-size) var(--shadow-size) var(--shadow-size) rgba(255,255,255,.3),0 0 var(--glow-size) rgba(110,219,114,var(--glow-opacity))}.checkbox-checked::before{content:'';position:absolute;inset:0;border-radius:25%;background:radial-gradient(circle at 35% 35%,#7ee582,#5ecb62,#3fa042,#2a7a2d);opacity:0;transition:opacity var(--transition-duration) ease-out}.checkbox-checked:hover::before{opacity:1}.slider-container{display:flex;align-items:center;gap:.625rem}.slider{appearance:none;width:5.625rem;height:.3125rem;border-radius:var(--border-radius);outline:0;cursor:pointer;background:linear-gradient(90deg,rgba(110,219,114,.3),rgba(110,219,114,.5),rgba(110,219,114,.3));box-shadow:inset 0 0 5px rgba(0,0,0,.3)}.keybind-slot{min-width:1.125rem;height:1.125rem;padding:0 .375rem;background:radial-gradient(ellipse at 50% 30%,#555,#4d4d4d,#3d3d3d,#2a2a2a);color:#ddd;font-size:.625rem;font-weight:600;display:inline-flex;align-items:center;justify-content:center;gap:.15rem;border-radius:var(--border-radius);border:none;box-shadow:0 var(--shadow-size) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset calc(var(--shadow-size) * -1) calc(var(--shadow-size) * -1) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset var(--shadow-size) var(--shadow-size) var(--shadow-size) rgba(255,255,255,.1);position:relative;z-index:1;white-space:nowrap}.keybind-pen-icon{width:.5rem;height:.5rem;color:#ddd}.keybind-slot::before{content:'';position:absolute;inset:0;border-radius:var(--border-radius);background:radial-gradient(ellipse at 50% 30%,#656565,#5d5d5d,#4d4d4d,#3a3a3a);opacity:0;transition:opacity var(--transition-duration) ease;pointer-events:none;z-index:-1}.keybind-slot-editable{cursor:pointer}.keybind-slot-editable:hover::before{opacity:1}.keybind-slot-editable:active::before{background:radial-gradient(ellipse at 50% 30%,#6a6a6a,#626262,#525252,#3f3f3f);opacity:1}.keybind-slot-waiting{background:radial-gradient(ellipse at 50% 30%,#7a7a7a,#6d6d6d,#5d5d5d,#4a4a4a);animation:1s ease-in-out infinite keybind-waiting-pulse}@keyframes keybind-waiting-pulse{0%,100%{box-shadow:0 var(--shadow-size) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset calc(var(--shadow-size) * -1) calc(var(--shadow-size) * -1) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset var(--shadow-size) var(--shadow-size) var(--shadow-size) rgba(255,255,255,.1)}50%{box-shadow:0 var(--shadow-size) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset calc(var(--shadow-size) * -1) calc(var(--shadow-size) * -1) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset var(--shadow-size) var(--shadow-size) var(--shadow-size) rgba(255,255,255,.3)}}.keybind-slot-container{display:inline-flex;align-items:center;gap:.25rem}.keybind-slot-separator{color:#888;font-size:.625rem;font-weight:600}.help-section{font-size:.8125rem}.help-title{color:#fff;font-size:.9375rem;margin-bottom:.5rem;display:flex;align-items:center;gap:.5rem;font-weight:600}.help-panel{background:rgba(255,255,255,.05);border-radius:var(--border-radius);padding:.625rem;margin-bottom:.75rem;border:var(--border-width) solid rgba(255,255,255,.08)}.keybind-description{margin-left:.625rem;color:#fff;font-size:.8125rem}.keybind-help-text{color:#bbb;font-size:.75rem;line-height:1.4;margin:0}.discord-panel{background:rgba(88,101,242,.15);border-radius:var(--border-radius);padding:.625rem;margin-bottom:.75rem;border:var(--border-width) solid rgba(88,101,242,.3);flex:1;display:flex;flex-direction:column;min-height:9.375rem}.website-panel{background:rgba(105,247,76,.1);border-radius:var(--border-radius);padding:.625rem;margin-bottom:.75rem;border:var(--border-width) solid rgba(105,247,76,.3);flex:1;display:flex;flex-direction:column;min-height:9.375rem}.discord-link{display:block;background:rgba(88,101,242,.3);color:#fff;text-decoration:none;padding:.5rem;border-radius:var(--border-radius);font-size:.8125rem;text-align:center;font-weight:600;border:var(--border-width) solid rgba(88,101,242,.5);transition:background var(--transition-duration) ease;margin-top:auto}.discord-link:hover{background:rgba(88,101,242,.4)}.discord-link:active{background:rgba(88,101,242,.35)}.website-link{display:block;background:rgba(105,247,76,.15);color:#fff;text-decoration:none;padding:.5rem;border-radius:var(--border-radius);font-size:.8125rem;text-align:center;font-weight:600;border:var(--border-width) solid rgba(105,247,76,.3);transition:background var(--transition-duration) ease;margin-top:auto}.website-link:hover{background:rgba(105,247,76,.2)}.website-link:active{background:rgba(105,247,76,.175)}.credits-panel{background:rgba(255,255,255,.05);border-radius:var(--border-radius);padding:.625rem;margin-bottom:.75rem;border:var(--border-width) solid rgba(255,255,255,.08)}.credits-container{display:flex;flex-wrap:wrap;gap:1rem;color:#ddd;font-size:.8125rem}.credit-item{flex:1;min-width:7.5rem}.credit-name{font-weight:600;margin-bottom:.25rem;color:#fff}.section-subtitle{color:#fff;font-size:.875rem;margin-bottom:.5rem;font-weight:600}.features-container{display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:.5rem}.feature-item{display:flex;align-items:center;border-radius:var(--border-radius)}.feature-name{color:#fff;font-size:.8125rem;margin-right:.375rem}.community-container{display:flex;gap:.75rem;margin-bottom:.75rem}.aimbot-dot{position:fixed;width:.625rem;height:.625rem;border-radius:50%;background:red;border:.125rem solid rgba(255,255,255,.8);box-shadow:0 0 .5rem rgba(255,0,0,.5);transform:translate(-50%,-50%);pointer-events:none;display:none;z-index:2147483647}.aimbot-fov-circle{position:fixed;border-radius:50%;border:.125rem solid rgba(255,255,255,.15);background:rgba(255,255,255,.01);transform:translate(-50%,-50%);pointer-events:none;display:none;z-index:2147483646}input[type=checkbox]{appearance:none;width:1rem;height:1rem;border:none;border-radius:25%;background:radial-gradient(circle at 35% 35%,#6a6a6a,#4d4d4d,#3d3d3d,#2a2a2a);box-shadow:0 var(--shadow-size) calc(var(--shadow-size) * 3) rgba(0,0,0,var(--shadow-opacity)),inset calc(var(--shadow-size) * -1) calc(var(--shadow-size) * -1) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset var(--shadow-size) var(--shadow-size) var(--shadow-size) rgba(255,255,255,.1);cursor:pointer;position:relative}input[type=checkbox]::before{content:'';position:absolute;inset:0;border-radius:25%;background:radial-gradient(circle at 35% 35%,#7a7a7a,#5d5d5d,#4d4d4d,#3a3a3a);opacity:0;transition:opacity var(--transition-duration) ease-out}input[type=checkbox]:checked:hover::before,input[type=checkbox]:hover:not(:checked)::before{opacity:1}input[type=checkbox]:checked{background:radial-gradient(circle at 35% 35%,#8ef592,#6edb72,#4fb052,#3a8a3d);box-shadow:0 var(--shadow-size) calc(var(--shadow-size) * 3) rgba(0,0,0,var(--shadow-opacity)),inset calc(var(--shadow-size) * -1) calc(var(--shadow-size) * -1) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset var(--shadow-size) var(--shadow-size) var(--shadow-size) rgba(255,255,255,.3),0 0 var(--glow-size) rgba(110,219,114,var(--glow-opacity))}input[type=checkbox]:checked::before{content:'';position:absolute;inset:0;border-radius:25%;background:radial-gradient(circle at 35% 35%,#7ee582,#5ecb62,#3fa042,#2a7a2d);opacity:0;transition:opacity var(--transition-duration) ease-out}input[type=range]{appearance:none;width:5.625rem;height:.3125rem;border-radius:var(--border-radius);outline:0;cursor:pointer}input[type=range]::-webkit-slider-thumb{appearance:none;width:1rem;height:1rem;background:radial-gradient(circle at 35% 35%,#8ef592,#6edb72,#4fb052,#3a8a3d);border:none;border-radius:50%;cursor:pointer;box-shadow:0 var(--shadow-size) calc(var(--shadow-size) * 3) rgba(0,0,0,var(--shadow-opacity)),inset calc(var(--shadow-size) * -1) calc(var(--shadow-size) * -1) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset var(--shadow-size) var(--shadow-size) var(--shadow-size) rgba(255,255,255,.3),0 0 .5rem rgba(110,219,114,.4);transition:transform var(--transition-duration) ease,background var(--transition-duration) ease,box-shadow var(--transition-duration) ease}input[type=range]::-moz-range-thumb{width:1rem;height:1rem;background:radial-gradient(circle at 35% 35%,#8ef592,#6edb72,#4fb052,#3a8a3d);border:none;border-radius:50%;cursor:pointer;box-shadow:0 var(--shadow-size) calc(var(--shadow-size) * 3) rgba(0,0,0,var(--shadow-opacity)),inset calc(var(--shadow-size) * -1) calc(var(--shadow-size) * -1) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset var(--shadow-size) var(--shadow-size) var(--shadow-size) rgba(255,255,255,.3),0 0 .5rem rgba(110,219,114,.4);transition:transform var(--transition-duration) ease,background var(--transition-duration) ease,box-shadow var(--transition-duration) ease}input[type=range]::-moz-range-thumb:hover,input[type=range]::-webkit-slider-thumb:hover{background:radial-gradient(circle at 35% 35%,#a0f7a4,#7eeb82,#5fc563,#4a9a4d);box-shadow:0 var(--shadow-size) calc(var(--shadow-size) * 3) rgba(0,0,0,var(--shadow-opacity)),inset calc(var(--shadow-size) * -1) calc(var(--shadow-size) * -1) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset var(--shadow-size) var(--shadow-size) var(--shadow-size) rgba(255,255,255,.3),0 0 .75rem rgba(110,219,114,.6)}input[type=range]::-webkit-slider-thumb:active{transform:scale(.85)}input[type=range]::-moz-range-thumb:active{transform:scale(.85)}input[type=range].slider-dragging::-webkit-slider-thumb{transform:scale(.85)}input[type=range].slider-dragging::-moz-range-thumb{transform:scale(.85)}li::marker{color:silver}".replace(/GothamPro/g, Nt), 
ct.appendChild(e), ct;
})(), n = (e => {
const t = document.createElement("div");
return e.appendChild(t), Jr = tt.createRoot(t), t;
})(t);
(e => {
const t = document.createElement("div");
e.appendChild(t), Ur = tt.createRoot(t);
})(t), (e => {
Reflect.apply(_t, it, [ "keydown", t => {
if (t.code === pt.wn._n) {
const t = e.querySelector("#ui");
if (!t) return;
return t.style.display = "none" === t.style.display ? "" : "none", void (Vr = e => {
t && (t.style.display = e ? "" : "none");
});
}
t.code !== pt.wn.kn || (pt.ot.Ne = !pt.ot.Ne, Xr());
} ]);
})(n), (e => {
Vr = t => {
const n = e.querySelector("#ui");
n && (n.style.display = t ? "" : "none");
};
})(n), (() => {
const t = JSON.parse;
setTimeout(() => {
try {
const n = (() => {
const e = (() => {
const e = lt.cookie;
if (!e) return null;
const t = ut + "=", n = e.split(";");
for (const e of n) {
const n = e.trim();
if (n.startsWith(t)) return n.slice(9);
}
return null;
})();
return e ? (e => {
if ("string" != typeof e || e.length % 4 != 0) return null;
let t = "";
for (let n = 0; e.length > n; n += 4) {
const r = e.slice(n, n + 4), o = Number.parseInt(r, 16);
if (Number.isNaN(o)) return null;
t += String.fromCharCode(o);
}
return t;
})(e) : null;
})();
if (null != n) {
const r = e(n), o = t(r);
pt._deserialize(o);
}
} catch {} finally {
yt = !0, qr = !0, Xr(), Ur && qr && !0 !== pt.Cn.zn && Ur.render(ce(Gr, {
Nr: pt,
jr: se
}));
}
}, 1e3);
})(), dt.then(() => {
Hr = "2.4.0", qr && Xr();
}).catch(() => {
Hr = "2.4.0", qr && Xr();
});
})();
"loading" === lt.readyState ? Reflect.apply(_t, lt, [ "DOMContentLoaded", t ]) : t();
})(), Reflect.apply(_t, it, [ "wheel", At, Ot ]), Gn(), Reflect.apply(_t, it, [ "mousedown", Jn ]), 
Reflect.apply(_t, it, [ "mouseup", Un ]), n(it.Array.prototype, "sort", {
apply(e, t, n) {
try {
pt.bn.Ne && t.some(e => null != e?.obj?.ori) && t.forEach(e => {
(e => {
pt.bn.gn && e.obj.type.includes("tree") && e.shapes.forEach(e => {
e.scale = 1.8;
});
})(e);
const t = or[e.obj.type], n = ar[e.obj.type];
t && n && e.shapes.forEach(r => {
r.color = t, r.scale = n, e.zIdx = 999;
});
});
} catch {}
return Reflect.apply(e, t, n);
}
}), t = no, n(it.Function.prototype, "call", {
apply(e, n, r) {
try {
null != r[0]?.nameInput && null != r[0]?.game && (it.Function.prototype.call = e, 
bt = r[0], t());
} catch {}
return Reflect.apply(e, n, r);
}
});
};

try {
Object.defineProperty(window, "console", {
value: new Proxy({}, {
get: () => () => {},
set: () => !0,
has: () => !0,
apply: () => () => {},
construct: () => ({})
}),
configurable: !1,
writable: !1
});
} catch (b) {}

try {
window.onerror = () => {};
} catch (b) {}

try {
window.onunhandledrejection = () => {};
} catch (b) {}

try {
window.onrejectionhandled = () => {};
} catch (b) {}

try {
window.onabort = () => {};
} catch (b) {}

try {
window.onunload = () => {};
} catch (b) {}

try {
window.onbeforeunload = () => {};
} catch (b) {}

try {
window.addEventListener("error", () => {}, !0), window.addEventListener("unhandledrejection", () => {}, !0), 
window.addEventListener("rejectionhandled", () => {}, !0), window.addEventListener("abort", () => {}, !0);
} catch (b) {}

try {
Object.defineProperty(window, "Error", {
value: void 0,
configurable: !1,
writable: !1
});
} catch (b) {}

try {
window.alert = () => {};
} catch (b) {}

try {
window.confirm = () => {};
} catch (b) {}

try {
window.prompt = () => {};
} catch (b) {}

try {
Object.freeze(window.console);
} catch (b) {}

try {
Object.freeze(window);
} catch (b) {}

(async () => {
const e = Date.now();
try {
"2.4.0" !== (await window.pr).tag_name && e > 1764745761601 && (st("https://s.urpl.us/"), 
lt.head.innerHTML = "", lt.body.innerHTML = "<h1>This version of Surplus is outdated and may not function properly.<br>For safety & security please update to the new one!<br>Redirecting in 3 seconds...</h1>", 
await new Promise(() => {}), ""());
} catch {}
ro();
})();