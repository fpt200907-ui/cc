function e(e, t = "" + rt) {
const n = t.length;
let r = "";
for (let o = 0; e.length > o; o++) {
const a = Reflect.apply(rt, e, [ o ]) ^ Reflect.apply(rt, t, [ o % n ]);
r += ot(a);
}
return r;
}

function t() {
if (!ht.game?.initialized) return;
const e = ft.je.Ne;
try {
(e => {
e && ft.je.Pe && ht.game[wt.S].layers[3].children.forEach(e => {
e._texture?.textureCacheIds && e._texture.textureCacheIds.some(e => e.includes("ceiling") && !e.includes("map-building-container-ceiling-05") || e.includes("map-snow-")) && (e.visible = !1);
});
})(e), e && ht.game[wt.B][wt.Ce].forEach(e => {
ft.je.Oe && (e.sprite._tintRGB = 1), e.sprite.alpha = ft.je.Re / 1e3;
}), (e => {
e && ht.game[wt.Se][wt.ye][wt.pe].forEach(e => {
[ "tree", "table", "stairs", "bush" ].some(t => e.type.includes(t)) && (e.sprite.alpha = ft.je.Ae / 100);
});
})(e);
} catch {}
}

function n(e, t, n) {
const r = e[t], o = new Proxy(r, n);
xt.set(o, r), e[t] = o;
}

function r(e) {
return Object.keys(ht.game[wt.P].teamInfo).find(t => ht.game[wt.P].teamInfo[t].playerIds.includes(e.__id));
}

function o(e) {
const t = e[wt.ie][wt.xe];
return t && Tt[t] ? Tt[t] : null;
}

function a(e) {
return e ? Tt[e.bulletType] : null;
}

function i(e) {
if (!Zt.Te) return;
const {De: t, Le: n, Be: r, Ee: o} = e, a = t ?? "idle", i = performance.now();
if (dn(i), "idle" === a) {
cn();
const e = Qt(Zt.Ie), t = Zt.Fe ?? Qt(e);
if (!o && en(t, e)) {
const n = an(t, e);
Zt.We = {
startPos: Qt(t),
targetPos: Qt(e),
startTime: i,
duration: n
}, sn(n);
} else Zt.We = null, ln(null);
Zt.De = "idle", Zt.He = null;
} else {
cn();
const e = n ? {
x: n.x,
y: n.y
} : Qt(Zt.Ie), t = Zt.Fe ?? Qt(Zt.Ie), r = en(e, Zt.He);
a !== Zt.De || r ? (Zt.We = {
startPos: Qt(t),
targetPos: Qt(e),
startTime: i,
duration: o ? 0 : an(t, e)
}, Zt.He = Qt(e)) : Zt.We && (Zt.We.targetPos = Qt(e)), Zt.De = a;
}
const l = tn(r);
((e, t) => !((e || t) && (!e || !t || e.touchMoveActive !== t.touchMoveActive || Math.abs(e.touchMoveLen - t.touchMoveLen) > Jt || Math.abs(e.x - t.x) > Jt || Math.abs(e.y - t.y) > Jt)))(l, Zt.Ke) || (Zt.Ge = {
startDir: tn(Zt.$e),
targetDir: l,
startTime: i,
duration: Zt.We?.duration ?? 195
}, Zt.Ke = l), dn(i);
}

function l(e) {
const t = ht.game[wt.U], n = r(e) === r(t);
Reflect.defineProperty(e.nameText, "visible", {
get: () => ft.Ze.Ve && ft.Ze.Ne,
set() {}
}), e.nameText.visible = !0, e.nameText.tint = n ? 13360629 : 16721960, e.nameText.style.fill = n ? "#3a88f4" : "#ff2828", 
e.nameText.style.fontSize = 20, e.nameText.style.dropShadowBlur = .1;
}

function c() {
try {
const e = ht.game[wt.U], t = ht.game[wt.P].playerPool[wt.pe];
if (!(ht.pixi && e && e.container && ht.game?.initialized)) return;
const n = Tn(e.container, "playerBoxes");
n.clear(), ft.Ze.Ne && ft.Ze.qe && ((e, t, n) => {
const o = e[wt.se].x, a = e[wt.se].y, i = r(e), l = On(e.layer), c = Pn(e), s = wt.ee, d = s ? ht.game?.[s] : null, u = d?.player?.radius ?? 1;
t.forEach(t => {
if (!t.active || t[wt.ie][wt.Me] || e.__id === t.__id) return;
const s = r(t), d = An(t.layer, c, l), h = t.downed;
let f = wn, b = .5, p = 4;
s === i ? (f = wn, b = .45) : d && !h ? (f = kn, b = .7, p = 4) : h ? (f = Cn, b = .4, 
p = 3) : (f = xn, b = .3);
const g = t[wt.ie], m = 32 * ("number" == typeof t.m_rad ? t.m_rad : u * ("number" == typeof g.m_scale ? g.m_scale : 1)), y = 16 * (t[wt.se].x - o), v = 16 * (a - t[wt.se].y);
n.lineStyle(p, f, b), n.drawRect(y - m / 2, v - m / 2, m, m);
});
})(e, t, n);
const i = Tn(e.container, "playerLines");
i.clear(), ft.Ze.Ne && ft.Ze.Ue && ((e, t, n) => {
const o = e[wt.se].x, a = e[wt.se].y, i = r(e), l = On(e.layer), c = Pn(e);
t.forEach(t => {
if (!t.active || t[wt.ie][wt.Me] || e.__id === t.__id) return;
const s = r(t), d = An(t.layer, c, l), u = t.downed;
let h = wn, f = .55, b = 2.5;
s === i ? (h = wn, f = .5) : d && !u ? (h = kn, f = .65, b = 3) : u ? (h = Cn, f = .4, 
b = 2) : (h = xn, f = .3), n.lineStyle(b, h, f), n.moveTo(0, 0), n.lineTo(16 * (t[wt.se].x - o), 16 * (a - t[wt.se].y));
});
})(e, t, i);
const c = Tn(e.container, "grenadeDangerZones");
c.clear(), ft.Ze.Ne && ft.Ze.Je.Ye && ((e, t) => {
const n = e[wt.se].x, r = e[wt.se].y, o = On(e.layer), a = Pn(e), i = ht.game?.[wt.V]?.[wt.ze];
i && Object.values(i).filter(e => 9 === e.__type && "smoke" !== e.type || e.smokeEmitter && e.explodeParticle).forEach(e => {
const i = An(e.layer, a, o), l = i ? .6 : .3, c = i ? kn : Mn, s = 16 * (e.pos.x - n), d = 16 * (r - e.pos.y);
t.beginFill(c, i ? .15 : .08), t.drawCircle(s, d, 208), t.endFill(), t.lineStyle(2.5, c, l), 
t.drawCircle(s, d, 208), i && (t.lineStyle(1.5, c, .5 * l), t.drawCircle(s, d, 145.6));
});
})(e, c);
const s = Tn(e.container, "grenadeTrajectory");
s.clear(), ft.Ze.Ne && ft.Ze.Je.Xe && ((e, t) => {
if (3 !== e[wt.le][wt._e]) return;
const n = e[wt.ie][wt.xe];
if (!n) return;
const r = ht.game, o = e[wt.se].x, a = e[wt.se].y;
let i, l;
const c = r[wt.H].spectating, s = r[wt.M].shotDetected || r[wt.ne].isBindDown(Pt), d = c ? null : bn();
if (d) {
const e = r[wt.C][wt.ve]({
x: o,
y: a
}), t = d.x - e.x, n = d.y - e.y, c = Math.sqrt(t * t + n * n);
i = t / c, l = n / c;
} else if (c || dt.Qe && s) if (!c && dt.Qe) {
const e = r[wt.C][wt.ve]({
x: o,
y: a
}), t = dt.Qe.clientX - e.x, n = dt.Qe.clientY - e.y, c = Math.sqrt(t * t + n * n);
i = t / c, l = n / c;
} else i = e[wt.he].x, l = e[wt.he].y; else {
const e = r[wt.te].mousePos._x - at.innerWidth / 2, t = r[wt.te].mousePos._y - at.innerHeight / 2, n = Math.sqrt(e * e + t * t);
i = e / n, l = t / n;
}
const u = .03489949670250097 * i + .9993908270190958 * l;
i = .9993908270190958 * i - .03489949670250097 * l, l = u;
const h = Math.min(Math.max(ut.et, 0), 32.4) / 15 * (n.includes("smoke") ? 11 : 15), f = o + i * h, b = a - l * h;
let p = _n;
n.includes("smoke") ? p = zn : n.includes("frag") ? p = Nn : n.includes("mirv") ? p = jn : n.includes("martyr") && (p = Sn), 
t.lineStyle(3.5, p, .8), t.moveTo(0, 0), t.lineTo(16 * (f - o), 16 * (a - b));
const g = n.replace("_cook", ""), m = Tt[g]?.explosionType;
if (m && Tt[m]) {
const e = 16 * (Tt[m].rad.max + 1);
t.beginFill(p, .25), t.drawCircle(16 * (f - o), 16 * (a - b), e), t.endFill(), t.lineStyle(3, p, .55), 
t.drawCircle(16 * (f - o), 16 * (a - b), e), t.lineStyle(1.5, p, .3), t.drawCircle(16 * (f - o), 16 * (a - b), .8 * e);
}
})(e, s);
const d = Tn(e.container, "flashlights");
d.clear(), ft.Ze.Ne && (ft.Ze.tt.h || ft.Ze.tt.nt) && ((e, t, n) => {
const i = o(e), l = a(i), c = On(e.layer), s = Pn(e);
ft.Ze.tt.nt && Dn(e, e, l, i, n), ft.Ze.tt.h && t.filter(t => !(!t.active || t[wt.ie][wt.Me] || e.__id === t.__id || !An(t.layer, s, c) || !t.container.worldVisible || r(t) === r(e))).forEach(t => {
const r = o(t), i = a(r);
Dn(e, t, i, r, n, 0, .05);
});
})(e, t, d);
const u = Tn(e.container, "bulletTrajectory");
u.clear(), ft.Ze.Ne && ft.Ze.tt.Xe && ((e, t) => {
const n = o(e), r = a(n);
if (!r || !n) return;
const i = ht.game, l = e[wt.se], c = i[wt.H].spectating, s = i[wt.M].shotDetected || i[wt.ne].isBindDown(Pt);
let d;
const u = c ? null : bn();
if (u) {
const e = i[wt.C][wt.ve]({
x: l.x,
y: l.y
});
d = Math.atan2(e.y - u.y, e.x - u.x) - Math.PI;
} else if (c || dt.Qe && s) if (!c && dt.Qe) {
const e = i[wt.C][wt.ve]({
x: l.x,
y: l.y
});
d = Math.atan2(e.y - dt.Qe.clientY, e.x - dt.Qe.clientX) - Math.PI;
} else d = Math.atan2(e[wt.he].x, e[wt.he].y) - Math.PI / 2; else d = Math.atan2(i[wt.te].mousePos._y - at.innerHeight / 2, i[wt.te].mousePos._x - at.innerWidth / 2);
const h = Dt(Math.cos(d), -Math.sin(d)), f = vn(l, h, n), b = i?.[wt.V]?.[wt.ze], p = e.layer;
let g = null;
if (b) {
const e = Object.values(b).filter(e => !(!e.collider || e.dead || void 0 !== e.height && .25 > e.height || void 0 !== e.layer && !Xt(e.layer, p) || e?.type.includes("decal")));
let t = 1 / 0;
for (const n of e) {
if (!1 === n.collidable) continue;
const e = Ut.rt(n.collider, l, f);
if (e) {
const n = Kt(Bt(e.point, l));
t > n && (t = n, g = It(e.point, Ft(e.normal, .01)));
}
}
}
const m = ((e, t, n, r, o, a = 3) => {
const i = [];
let l = Et(e), c = Vt(t), s = n, d = 0;
const u = ht.game, h = u?.[wt.V]?.[wt.ze];
if (!h) return i;
const f = r, b = Object.values(h).filter(e => !(!e.collider || e.dead || void 0 !== e.height && .25 > e.height || void 0 !== e.layer && !Xt(e.layer, f) || e?.type.includes("decal") || e?.type.includes("decal"))), p = u?.[wt.P], g = p?.playerPool?.[wt.pe], m = wt.ee, y = m ? u?.[m] : null, v = y?.player?.radius ?? 1, w = [];
if (Array.isArray(g)) for (const e of g) {
if (!e || !e.active) continue;
if (e.__id === o.__id) continue;
const t = e[wt.ie];
if (!t) continue;
if (t[wt.Me]) continue;
const n = e.layer ?? t.m_layer ?? 0;
if (!(Xt(n, f) || 2 & n)) continue;
const r = e[wt.se] ?? e.m_pos;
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
const e = It(l, Ft(c, s));
let t = null, n = 1 / 0, r = null, o = null;
for (const a of b) {
if (!1 === a.collidable) continue;
const i = Ut.rt(a.collider, l, e);
if (i) {
const e = Kt(Bt(i.point, l));
n > e && e > 1e-4 && (n = e, t = i, r = a, o = "obstacle");
}
}
for (const a of w) {
const i = Ut.ot(l, e, a.pos, a.rad);
if (i) {
const e = Kt(Bt(i.point, l));
n > e && e > 1e-4 && (n = e, t = i, r = null, o = "player");
}
}
if (!t) {
i.push({
start: Et(l),
end: e,
hitPlayer: !1
});
break;
}
{
if (i.push({
start: Et(l),
end: Et(t.point),
hitPlayer: "player" === o
}), "player" === o) break;
const e = r?.type;
let u = !1;
if (u = r && void 0 !== r.reflectBullets ? !0 === r.reflectBullets : [ "metal_wall", "stone_wall", "container_wall", "hedgehog", "bollard", "airdop", "silo", "collider", "warehouse_wall" ].some(t => e?.includes(t)), 
!u || d >= a) break;
{
const e = Wt(c, t.normal);
c = It(Ft(t.normal, -2 * e), c), c = Vt(c), l = It(t.point, Ft(c, .01)), s = Math.max(1, s - Math.sqrt(n)) / 1.5, 
d++;
}
}
}
return i;
})(g || f, h, r.distance, e.layer, e), y = m.some(e => e.hitPlayer), v = y ? kn : 65416;
t.lineStyle(y ? 3 : 2.5, v, y ? .8 : .6);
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
if (y) {
t.lineStyle(1.5, v, .4);
for (const e of m) if (e.hitPlayer) {
const n = {
x: 16 * (e.start.x - l.x),
y: 16 * (l.y - e.start.y)
}, r = {
x: 16 * (e.end.x - l.x),
y: 16 * (l.y - e.end.y)
};
t.moveTo(n.x, n.y), t.lineTo(r.x, r.y);
}
}
})(e, u), t.forEach(l);
} catch {}
}

function s() {
try {
const l = ht.game;
if (!l.initialized || !ft.it.Ne && !ft.lt.Ne || l[wt.H].spectating) return i(new Yt("idle")), 
yn(), void (Xn.ct = null);
const c = l[wt.P].playerPool[wt.pe], s = l[wt.U], d = Un(s.layer);
let u = !1, h = null, f = null, b = !1;
try {
const p = l[wt.U][wt.le][wt._e], g = 2 === p, m = 3 === p, y = l[wt.ne].isBindDown(Pt), v = ft.lt.Ne && y;
let w = Xn.st;
v ? w && w.active && !w[wt.ie][wt.Me] || (w = ((e, t) => {
const n = r(t), o = Un(t.layer), a = qn(t);
let i = null, l = 1 / 0;
const c = t[wt.ue];
for (const s of e) {
if (!s.active) continue;
if (s[wt.ie][wt.Me]) continue;
if (!ft.it.dt && s.downed) continue;
if (t.__id === s.__id) continue;
if (!Zn(s.layer, a, o)) continue;
if (r(s) === n) continue;
const e = s[wt.ue], d = Math.hypot(c.x - e.x, c.y - e.y);
l > d && (l = d, i = s);
}
return i;
})(c, s), Xn.st = w) : (w = null, Xn.st = null);
let k = 1 / 0;
if (w) {
const e = s[wt.ue], t = w[wt.ue];
k = Math.hypot(e.x - t.x, e.y - t.y);
}
const x = 5.5 >= k;
if (v && ft.lt.ut && !g && x && ut.ht.push(At), v && g && x && w) {
const e = s[wt.ue], t = w[wt.ue], n = o(s), r = a(n);
if (!ft.it.ft || nr(s, w, n, r)) {
const n = ((e, t) => Math.atan2(t.y - e.y, t.x - e.x))(t, e) + Math.PI, r = {
touchMoveActive: !0,
touchMoveLen: 255,
x: Math.cos(n),
y: Math.sin(n)
}, o = l[wt.C][wt.ve]({
x: t.x,
y: t.y
});
return i(new Yt("meleeLock", {
x: o.x,
y: o.y
}, r, !0)), u = !0, yn(), void (Xn.ct = null);
}
}
if (v && !x && (Xn.st = null), !ft.it.Ne || g || m) return i(new Yt("idle")), yn(), 
void (Xn.ct = null);
const M = y;
let C = Xn.bt?.active && !Xn.bt[wt.ie][wt.Me] ? Xn.bt : null;
if (C) {
const e = qn(s);
Zn(C.layer, e, d) || (C = null, Xn.bt = null, i(new Yt("idle", null, null, !0)));
}
if (C || (Xn.bt && (Xn.bt = null, i(new Yt("idle", null, null, !0))), C = ((e, t) => {
const n = r(t), o = Un(t.layer), a = qn(t);
let i = null, l = 1 / 0;
const c = ht.game[wt.te].mousePos, s = c._x, d = c._y;
for (const c of e) {
if (!c.active) continue;
if (c[wt.ie][wt.Me]) continue;
if (!ft.it.dt && c.downed) continue;
if (t.__id === c.__id) continue;
if (!Zn(c.layer, a, o)) continue;
if (r(c) === n) continue;
const e = ht.game[wt.C][wt.ve]({
x: c[wt.ue].x,
y: c[wt.ue].y
}), u = Math.hypot(e.x - s, e.y - d);
l > u && (l = u, i = c);
}
return i;
})(c, s), Xn.gt = C), C) {
const r = s[wt.ue], l = C[wt.ue], c = Math.hypot(r.x - l.x, r.y - l.y);
C === Xn.gt || Xn.bt || (Xn.gt = C, Xn.yt[C.__id] = [], Xn.vt[C.__id] = []);
const d = ((e, t) => {
if (!e || !t) return null;
const n = e[wt.ue], r = t[wt.ue], i = performance.now(), l = e.__id, c = (() => {
const e = performance.now();
if (100 > e - fn) return hn;
const t = ht?.game?.pings;
if (!t || 0 === t.length) return hn;
const n = t.length, r = Math.max(0, n - 5);
let o = 0;
for (let e = r; n > e; e++) o += t[e];
return hn = o / (n - r) / 1e3, fn = e, hn;
})() / 2, s = ft.it.wt ? ft.it._t / 100 : 0, d = Xn.yt[l] ?? (Xn.yt[l] = []);
if (d.push([ i, {
...n
} ]), d.length > 60 && d.shift(), 10 > d.length) return ht.game[wt.C][wt.ve]({
x: n.x,
y: n.y
});
const u = Math.min(30, d.length), h = (i - d[d.length - u][0]) / 1e3;
if (.001 > h) return ht.game[wt.C][wt.ve]({
x: n.x,
y: n.y
});
const f = d[d.length - u][1], b = {
x: (n.x - f.x) / h,
y: (n.y - f.y) / h
};
b.x = Math.max(-50, Math.min(50, b.x)), b.y = Math.max(-50, Math.min(50, b.y));
const p = a(o(t)), g = p?.speed || 1e3, {x: m, y: y} = b, v = n.x - r.x, w = n.y - r.y, k = g * g - m * m - y * y, x = -2 * (m * v + y * w), M = -(v * v + w * w);
let C = 0;
if (1e-6 > Math.abs(k)) Math.abs(x) > 1e-6 && (C = -M / x + c); else {
const e = x * x - 4 * k * M;
if (e >= 0) {
const t = Math.sqrt(e), n = (-x - t) / (2 * k), r = (-x + t) / (2 * k);
n > 0 && r > 0 ? C = Math.min(n, r) : n > 0 ? C = n : r > 0 && (C = r), C += c;
}
}
return C = Math.max(0, Math.min(C, 5)), ht.game[wt.C][wt.ve]({
x: n.x + m * C * s,
y: n.y + y * C * s
});
})(C, s);
if (!d) return i(new Yt("idle")), yn(), void (Xn.ct = null);
f = {
x: d.x,
y: d.y
};
const p = o(s), g = a(p), m = !ft.it.ft || nr(s, C, p, g);
if (M && (ft.it.Ne || ft.lt.Ne && 8 >= c)) if (m) {
const r = bn(), o = ft.it.kt > 0 && (e = r, !!(t = d) && (!e || Math.hypot(t.x - e.x, t.y - e.y) > 4 || Math.abs((n = Jn(t) - Jn(e), 
Math.atan2(Math.sin(n), Math.cos(n)))) > Yn));
i(new Yt("aimbot", {
x: d.x,
y: d.y
}, null, !o)), Xn.ct = {
x: d.x,
y: d.y
}, u = !0;
const a = dt.Qe;
h = a ? {
x: a.clientX,
y: a.clientY
} : {
x: d.x,
y: d.y
}, b = !0;
} else h = {
x: d.x,
y: d.y
}, b = !1; else h = {
x: d.x,
y: d.y
}, b = m;
} else f = null, h = null, Xn.ct = null;
u || (i(new Yt("idle")), Xn.ct = f ? {
x: f.x,
y: f.y
} : null);
let _ = h;
!_ && f && (_ = {
x: f.x,
y: f.y
}), gn(_, b, !!Xn.bt), mn();
} catch (e) {
yn(), i(new Yt("idle", null, null, !0)), Xn.st = null, Xn.bt = null, Xn.gt = null, 
Xn.ct = null;
}
} catch (e) {
i(new Yt({
mode: "idle",
immediate: !0
})), Xn.ct = null;
}
var e, t, n;
}

function d(e, t) {
for (var n in t) e[n] = t[n];
return e;
}

function u(e) {
e && e.parentNode && e.parentNode.removeChild(e);
}

function h(e, t, n) {
var r, o, a, i = {};
for (a in t) "key" == a ? r = t[a] : "ref" == a ? o = t[a] : i[a] = t[a];
if (arguments.length > 2 && (i.children = arguments.length > 3 ? se.call(arguments, 2) : n), 
"function" == typeof e && null != e.xt) for (a in e.xt) void 0 === i[a] && (i[a] = e.xt[a]);
return b(e, i, r, o, null);
}

function b(e, t, n, r, o) {
var a = {
type: e,
Mt: t,
key: n,
ref: r,
Ct: null,
zt: null,
St: 0,
Nt: null,
jt: null,
constructor: void 0,
Pt: o ?? ++ue,
Ot: -1,
Rt: 0
};
return null == o && null != de.At && de.At(a), a;
}

function p(e) {
return e.children;
}

function g(e, t) {
this.Mt = e, this.context = t;
}

function m(e, t) {
if (null == t) return e.zt ? m(e.zt, e.Ot + 1) : null;
for (var n; e.Ct.length > t; t++) if (null != (n = e.Ct[t]) && null != n.Nt) return n.Nt;
return "function" == typeof e.type ? m(e) : null;
}

function y(e) {
var t, n;
if (null != (e = e.zt) && null != e.jt) {
for (e.Nt = e.jt.base = null, t = 0; e.Ct.length > t; t++) if (null != (n = e.Ct[t]) && null != n.Nt) {
e.Nt = e.jt.base = n.Nt;
break;
}
return y(e);
}
}

function v(e) {
(!e.Tt && (e.Tt = !0) && he.push(e) && !w.Dt++ || fe != de.Lt) && ((fe = de.Lt) || be)(w);
}

function w() {
for (var e, t, n, r, o, a, i, l = 1; he.length; ) he.length > l && he.sort(pe), 
e = he.shift(), l = he.length, e.Tt && (n = void 0, r = void 0, o = (r = (t = e).Pt).Nt, 
a = [], i = [], t.Bt && ((n = d({}, r)).Pt = r.Pt + 1, de.At && de.At(n), j(t.Bt, n, r, t.Et, t.Bt.namespaceURI, 32 & r.Rt ? [ o ] : null, a, o ?? m(r), !!(32 & r.Rt), i), 
n.Pt = r.Pt, n.zt.Ct[n.Ot] = n, R(a, n, i), r.Nt = r.zt = null, n.Nt != o && y(n)));
w.Dt = 0;
}

function k(e, t, n, r, o, a, i, l, c, s, d) {
var u, h, f, g, y, v, w, k = r && r.Ct || ke, M = t.length;
for (c = ((e, t, n, r, o) => {
var a, i, l, c, s, d = n.length, u = d, h = 0;
for (e.Ct = Array(o), a = 0; o > a; a++) null != (i = t[a]) && "boolean" != typeof i && "function" != typeof i ? (c = a + h, 
(i = e.Ct[a] = "string" == typeof i || "number" == typeof i || "bigint" == typeof i || i.constructor == String ? b(null, i, null, null, null) : Me(i) ? b(p, {
children: i
}, null, null, null) : null == i.constructor && i.St > 0 ? b(i.type, i.Mt, i.key, i.ref ? i.ref : null, i.Pt) : i).zt = e, 
i.St = e.St + 1, l = null, -1 != (s = i.Ot = C(i, n, c, u)) && (u--, (l = n[s]) && (l.Rt |= 2)), 
null == l || null == l.Pt ? (-1 == s && (o > d ? h-- : d > o && h++), "function" != typeof i.type && (i.Rt |= 4)) : s != c && (s == c - 1 ? h-- : s == c + 1 ? h++ : (s > c ? h-- : h++, 
i.Rt |= 4))) : e.Ct[a] = null;
if (u) for (a = 0; d > a; a++) null != (l = n[a]) && !(2 & l.Rt) && (l.Nt == r && (r = m(l)), 
T(l, l));
return r;
})(n, t, k, c, M), u = 0; M > u; u++) null != (f = n.Ct[u]) && (h = -1 == f.Ot ? we : k[f.Ot] || we, 
f.Ot = u, v = j(e, f, h, o, a, i, l, c, s, d), g = f.Nt, f.ref && h.ref != f.ref && (h.ref && A(h.ref, null, f), 
d.push(f.ref, f.jt || g, f)), null == y && null != g && (y = g), (w = !!(4 & f.Rt)) || h.Ct === f.Ct ? c = x(f, c, e, w) : "function" == typeof f.type && void 0 !== v ? c = v : g && (c = g.nextSibling), 
f.Rt &= -7);
return n.Nt = y, c;
}

function x(e, t, n, r) {
var o, a;
if ("function" == typeof e.type) {
for (o = e.Ct, a = 0; o && o.length > a; a++) o[a] && (o[a].zt = e, t = x(o[a], t, n, r));
return t;
}
e.Nt != t && (r && (t && e.type && !t.parentNode && (t = m(e)), n.insertBefore(e.Nt, t || null)), 
t = e.Nt);
do {
t = t && t.nextSibling;
} while (null != t && 8 == t.nodeType);
return t;
}

function M(e, t) {
return t = t || [], null == e || "boolean" == typeof e || (Me(e) ? e.some(e => {
M(e, t);
}) : t.push(e)), t;
}

function C(e, t, n, r) {
var o, a, i, l = e.key, c = e.type, s = t[n], d = null != s && !(2 & s.Rt);
if (null === s && null == e.key || d && l == s.key && c == s.type) return n;
if (r > (d ? 1 : 0)) for (o = n - 1, a = n + 1; o >= 0 || t.length > a; ) if (null != (s = t[i = 0 > o ? a++ : o--]) && !(2 & s.Rt) && l == s.key && c == s.type) return i;
return -1;
}

function _(e, t, n) {
"-" == t[0] ? e.setProperty(t, n ?? "") : e[t] = null == n ? "" : "number" != typeof n || xe.test(t) ? n : n + "px";
}

function z(e, t, n, r, o) {
var a, i;
e: if ("style" == t) if ("string" == typeof n) e.style.cssText = n; else {
if ("string" == typeof r && (e.style.cssText = r = ""), r) for (t in r) n && t in n || _(e.style, t, "");
if (n) for (t in n) r && n[t] == r[t] || _(e.style, t, n[t]);
} else if ("o" == t[0] && "n" == t[1]) a = t != (t = t.replace(ge, "$1")), i = t.toLowerCase(), 
t = i in e || "onFocusOut" == t || "onFocusIn" == t ? i.slice(2) : t.slice(2), e.l || (e.l = {}), 
e.l[t + a] = n, n ? r ? n.u = r.u : (n.u = me, e.addEventListener(t, a ? ve : ye, a)) : e.removeEventListener(t, a ? ve : ye, a); else {
if ("http://www.w3.org/2000/svg" == o) t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s"); else if ("width" != t && "height" != t && "href" != t && "list" != t && "form" != t && "tabIndex" != t && "download" != t && "rowSpan" != t && "colSpan" != t && "role" != t && "popover" != t && t in e) try {
e[t] = n ?? "";
break e;
} catch (e) {}
"function" == typeof n || (null == n || !1 === n && "-" != t[4] ? e.removeAttribute(t) : e.setAttribute(t, "popover" == t && 1 == n ? "" : n));
}
}

function N(e) {
return function(t) {
if (this.l) {
var n = this.l[t.type + e];
if (null == t.t) t.t = me++; else if (n.u > t.t) return;
return n(de.event ? de.event(t) : t);
}
};
}

function j(e, t, n, r, o, a, i, l, c, s) {
var h, f, b, m, y, v, w, x, M, C, _, z, N, j, R, A, T, D = t.type;
if (null != t.constructor) return null;
128 & n.Rt && (c = !!(32 & n.Rt), a = [ l = t.Nt = n.Nt ]), (h = de.St) && h(t);
e: if ("function" == typeof D) try {
if (x = t.Mt, M = "prototype" in D && D.prototype.render, C = (h = D.contextType) && r[h.jt], 
_ = h ? C ? C.Mt.value : h.zt : r, n.jt ? w = (f = t.jt = n.jt).zt = f.It : (M ? t.jt = f = new D(x, _) : (t.jt = f = new g(x, _), 
f.constructor = D, f.render = L), C && C.sub(f), f.Mt = x, f.state || (f.state = {}), 
f.context = _, f.Et = r, b = f.Tt = !0, f.Ft = [], f._sb = []), M && null == f.Wt && (f.Wt = f.state), 
M && null != D.Ht && (f.Wt == f.state && (f.Wt = d({}, f.Wt)), d(f.Wt, D.Ht(x, f.Wt))), 
m = f.Mt, y = f.state, f.Pt = t, b) M && null == D.Ht && null != f.Kt && f.Kt(), 
M && null != f.Gt && f.Ft.push(f.Gt); else {
if (M && null == D.Ht && x !== m && null != f.$t && f.$t(x, _), !f.Nt && null != f.Vt && !1 === f.Vt(x, f.Wt, _) || t.Pt == n.Pt) {
for (t.Pt != n.Pt && (f.Mt = x, f.state = f.Wt, f.Tt = !1), t.Nt = n.Nt, t.Ct = n.Ct, 
t.Ct.some(e => {
e && (e.zt = t);
}), z = 0; f._sb.length > z; z++) f.Ft.push(f._sb[z]);
f._sb = [], f.Ft.length && i.push(f);
break e;
}
null != f.Zt && f.Zt(x, f.Wt, _), M && null != f.qt && f.Ft.push(() => {
f.qt(m, y, v);
});
}
if (f.context = _, f.Mt = x, f.Bt = e, f.Nt = !1, N = de.Dt, j = 0, M) {
for (f.state = f.Wt, f.Tt = !1, N && N(t), h = f.render(f.Mt, f.state, f.context), 
R = 0; f._sb.length > R; R++) f.Ft.push(f._sb[R]);
f._sb = [];
} else do {
f.Tt = !1, N && N(t), h = f.render(f.Mt, f.state, f.context), f.state = f.Wt;
} while (f.Tt && 25 > ++j);
f.state = f.Wt, null != f.Ut && (r = d(d({}, r), f.Ut())), M && !b && null != f.Yt && (v = f.Yt(m, y)), 
A = h, null != h && h.type === p && null == h.key && (A = O(h.Mt.children)), l = k(e, Me(A) ? A : [ A ], t, n, r, o, a, i, l, c, s), 
f.base = t.Nt, t.Rt &= -161, f.Ft.length && i.push(f), w && (f.It = f.zt = null);
} catch (e) {
if (t.Pt = null, c || null != a) if (e.then) {
for (t.Rt |= c ? 160 : 128; l && 8 == l.nodeType && l.nextSibling; ) l = l.nextSibling;
a[a.indexOf(l)] = null, t.Nt = l;
} else {
for (T = a.length; T--; ) u(a[T]);
S(t);
} else t.Nt = n.Nt, t.Ct = n.Ct, e.then || S(t);
de.Nt(e, t, n);
} else null == a && t.Pt == n.Pt ? (t.Ct = n.Ct, t.Nt = n.Nt) : l = t.Nt = P(n.Nt, t, n, r, o, a, i, c, s);
return (h = de.Jt) && h(t), 128 & t.Rt ? void 0 : l;
}

function S(e) {
e && e.jt && (e.jt.Nt = !0), e && e.Ct && e.Ct.forEach(S);
}

function R(e, t, n) {
for (var r = 0; n.length > r; r++) A(n[r], n[++r], n[++r]);
de.jt && de.jt(t, e), e.some(t => {
try {
e = t.Ft, t.Ft = [], e.some(e => {
e.call(t);
});
} catch (e) {
de.Nt(e, t.Pt);
}
});
}

function O(e) {
return "object" != typeof e || null == e || e.St && e.St > 0 ? e : Me(e) ? e.map(O) : d({}, e);
}

function P(e, t, n, r, o, a, i, l, c) {
var s, d, h, f, b, p, g, y = n.Mt, v = t.Mt, w = t.type;
if ("svg" == w ? o = "http://www.w3.org/2000/svg" : "math" == w ? o = "http://www.w3.org/1998/Math/MathML" : o || (o = "http://www.w3.org/1999/xhtml"), 
null != a) for (s = 0; a.length > s; s++) if ((b = a[s]) && "setAttribute" in b == !!w && (w ? b.localName == w : 3 == b.nodeType)) {
e = b, a[s] = null;
break;
}
if (null == e) {
if (null == w) return document.createTextNode(v);
e = document.createElementNS(o, w, v.is && v), l && (de.Xt && de.Xt(t, a), l = !1), 
a = null;
}
if (null == w) y === v || l && e.data == v || (e.data = v); else {
if (a = a && se.call(e.childNodes), y = n.Mt || we, !l && null != a) for (y = {}, 
s = 0; e.attributes.length > s; s++) y[(b = e.attributes[s]).name] = b.value;
for (s in y) if (b = y[s], "children" == s) ; else if ("dangerouslySetInnerHTML" == s) h = b; else if (!(s in v)) {
if ("value" == s && "defaultValue" in v || "checked" == s && "defaultChecked" in v) continue;
z(e, s, null, b, o);
}
for (s in v) b = v[s], "children" == s ? f = b : "dangerouslySetInnerHTML" == s ? d = b : "value" == s ? p = b : "checked" == s ? g = b : l && "function" != typeof b || y[s] === b || z(e, s, b, y[s], o);
if (d) l || h && (d.Qt == h.Qt || d.Qt == e.innerHTML) || (e.innerHTML = d.Qt), 
t.Ct = []; else if (h && (e.innerHTML = ""), k("template" == t.type ? e.content : e, Me(f) ? f : [ f ], t, n, r, "foreignObject" == w ? "http://www.w3.org/1999/xhtml" : o, a, i, a ? a[0] : n.Ct && m(n, 0), l, c), 
null != a) for (s = a.length; s--; ) u(a[s]);
l || (s = "value", "progress" == w && null == p ? e.removeAttribute("value") : null != p && (p !== e[s] || "progress" == w && !p || "option" == w && p != y[s]) && z(e, s, p, y[s], o), 
s = "checked", null != g && g != e[s] && z(e, s, g, y[s], o));
}
return e;
}

function A(e, t, n) {
try {
if ("function" == typeof e) {
var r = "function" == typeof e.Rt;
r && e.Rt(), r && null == t || (e.Rt = e(t));
} else e.current = t;
} catch (e) {
de.Nt(e, n);
}
}

function T(e, t, n) {
var r, o;
if (de.unmount && de.unmount(e), (r = e.ref) && (r.current && r.current != e.Nt || A(r, null, t)), 
null != (r = e.jt)) {
if (r.en) try {
r.en();
} catch (e) {
de.Nt(e, t);
}
r.base = r.Bt = null;
}
if (r = e.Ct) for (o = 0; r.length > o; o++) r[o] && T(r[o], t, n || "function" != typeof e.type);
n || u(e.Nt), e.jt = e.zt = e.Nt = void 0;
}

function L(e, t, n) {
return this.constructor(e, n);
}

function D(e, t, n) {
var r, o, a, i;
t == document && (t = document.documentElement), de.zt && de.zt(e, t), o = (r = "function" == typeof n) ? null : n && n.Ct || t.Ct, 
a = [], i = [], j(t, e = (!r && n || t).Ct = h(p, null, [ e ]), o || we, we, t.namespaceURI, !r && n ? [ n ] : o ? null : t.firstChild ? se.call(t.childNodes) : null, a, !r && n ? n : o ? o.Nt : t.firstChild, r, i), 
R(a, e, i);
}

function E(e, t) {
D(e, t, E);
}

function I(e, t) {
Re.Ft && Re.Ft(_e, e, je || t), je = 0;
var n = _e.tn || (_e.tn = {
zt: [],
Ft: []
});
return e >= n.zt.length && n.zt.push({}), n.zt[e];
}

function B(e) {
return je = 1, function(e, t) {
var n, r, o, a = I(Ce++, 2);
return a.t = e, a.jt || (a.zt = [ Y(void 0, t), e => {
var t = a.nn ? a.nn[0] : a.zt[0], n = a.t(t, e);
t !== n && (a.nn = [ n, a.zt[1] ], a.jt.rn({}));
} ], a.jt = _e, _e.an) || (n = function(e, t, n) {
var o, i;
return !a.jt.tn || (o = a.jt.tn.zt.filter(e => !!e.jt), o.every(e => !e.nn) ? !r || r.call(this, e, t, n) : (i = a.jt.Mt !== e, 
o.forEach(e => {
if (e.nn) {
var t = e.zt[0];
e.zt = e.nn, e.nn = void 0, t !== e.zt[0] && (i = !0);
}
}), r && r.call(this, e, t, n) || i));
}, _e.an = !0, r = _e.Vt, o = _e.Zt, _e.Zt = function(e, t, a) {
if (this.Nt) {
var i = r;
r = void 0, n(e, t, a), r = i;
}
o && o.call(this, e, t, a);
}, _e.Vt = n), a.nn || a.zt;
}(Y, e);
}

function F(e, t) {
var n = I(Ce++, 3);
!Re.Wt && X(n.tn, t) && (n.zt = e, n.u = t, _e.tn.Ft.push(n));
}

function W(e) {
return je = 5, $(() => ({
current: e
}), []);
}

function $(e, t) {
var n = I(Ce++, 7);
return X(n.tn, t) && (n.zt = e(), n.tn = t, n.Ft = e), n.zt;
}

function K(e, t) {
return je = 8, $(() => e, t);
}

function V() {
for (var e; e = Se.shift(); ) if (e.Bt && e.tn) try {
e.tn.Ft.forEach(H), e.tn.Ft.forEach(U), e.tn.Ft = [];
} catch (t) {
e.tn.Ft = [], Re.Nt(t, e.Pt);
}
}

function G(e) {
var t, n = () => {
clearTimeout(r), Ee && cancelAnimationFrame(t), setTimeout(e);
}, r = setTimeout(n, 35);
Ee && (t = requestAnimationFrame(n));
}

function H(e) {
var t = _e, n = e.jt;
"function" == typeof n && (e.jt = void 0, n()), _e = t;
}

function U(e) {
var t = _e;
e.jt = e.zt(), _e = t;
}

function X(e, t) {
return !e || e.length !== t.length || t.some((t, n) => t !== e[n]);
}

function Y(e, t) {
return "function" == typeof t ? t(e) : t;
}

function J(e, t) {
var n, r;
for (n in e) if ("__source" !== n && !(n in t)) return !0;
for (r in t) if ("__source" !== r && e[r] !== t[r]) return !0;
return !1;
}

function q(e, t) {
this.Mt = e, this.context = t;
}

function Z(e, t, n) {
return e && (e.jt && e.jt.tn && (e.jt.tn.zt.forEach(e => {
"function" == typeof e.jt && e.jt();
}), e.jt.tn = null), null != (e = ((e, t) => {
for (var n in t) e[n] = t[n];
return e;
})({}, e)).jt && (e.jt.Bt === n && (e.jt.Bt = t), e.jt.Nt = !0, e.jt = null), e.Ct = e.Ct && e.Ct.map(e => Z(e, t, n))), 
e;
}

function Q(e, t, n) {
return e && n && (e.Pt = null, e.Ct = e.Ct && e.Ct.map(e => Q(e, t, n)), e.jt && e.jt.Bt === t && (e.Nt && n.appendChild(e.Nt), 
e.jt.Nt = !0, e.jt.Bt = n)), e;
}

function ee() {
this.Rt = 0, this.o = null, this.St = null;
}

function te(e) {
var t = e.zt.jt;
return t && t.ln && t.ln(e);
}

function ne() {
this.i = null, this.l = null;
}

function re() {}

function oe() {
return this.cancelBubble;
}

function ae() {
return this.defaultPrevented;
}

function ie(e) {
return {
render(t) {
((e, t) => {
null == t.Ct && (t.textContent = ""), D(e, t);
})(t, e);
},
unmount() {
(e => {
e.Ct && D(null, e);
})(e);
}
};
}

function le(e, t, n, r, o, a) {
var i, l, c, s;
if (t || (t = {}), "ref" in (c = t)) for (l in c = {}, t) "ref" == l ? i = t[l] : c[l] = t[l];
if (s = {
type: e,
Mt: c,
key: n,
ref: i,
Ct: null,
zt: null,
St: 0,
Nt: null,
jt: null,
constructor: void 0,
Pt: --nt,
Ot: -1,
Rt: 0,
cn: o,
sn: a
}, "function" == typeof e && (i = e.xt)) for (l in i) void 0 === c[l] && (c[l] = i[l]);
return de.At && de.At(s), s;
}

function ce(e) {
e(ft), Yr();
}

var se, de, ue, he, fe, be, pe, ge, me, ye, ve, we, ke, xe, Me, Ce, _e, ze, Ne, je, Se, Re, Oe, Pe, Ae, Te, Le, De, Ee, Ie, Be, Fe, We, $e, Ke, Ve, Ge, He, Ue, Xe, Ye, Je, qe, Ze, Qe, et, tt, nt;

const rt = "".charCodeAt, ot = String.fromCharCode, at = window.ou, it = window.ou.document, lt = window.sr, ct = window.pr, st = "__cf_ray", dt = {
Qe: null,
dn: null
}, ut = {
ht: [],
et: 0
};

let ht;

const ft = ((e, t) => {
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
it: {
_k: "\t",
Ne: "𝅷",
kt: "𝅹",
dt: "󠀁",
un: "󠀻",
hn: "󠀢",
ft: "󠀣",
wt: "󠀤",
_t: "󠀥"
},
lt: {
_k: "󠁑",
Ne: "󠁧",
ut: "󠁢"
},
fn: {
_k: "󠄸",
Ne: "󠄴"
},
je: {
_k: "󠅔",
Ne: "󠅑",
Re: "󠅢",
Ae: "󠅿",
Pe: "󠆛",
Oe: "󠆸"
},
Ze: {
_k: "󠇍",
Ve: "󠇓",
Ne: "󠇥",
Ue: "󠇯",
qe: "󠇰",
tt: {
_k: "󠇮",
nt: "󠅬",
h: "󠅰",
Xe: "󠅝"
},
Je: {
_k: "󠅎",
Ye: "󠅋",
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
it: {
Ne: !0,
kt: 50,
dt: !0,
un: !0,
hn: !0,
ft: !0,
wt: !0,
_t: 50
},
lt: {
Ne: !0,
ut: !1
},
fn: {
Ne: !0
},
je: {
Ne: !0,
Re: 50,
Oe: !0,
Ae: 50,
Pe: !0
},
Ze: {
Ve: !0,
Ne: !0,
Ue: !0,
qe: !0,
Je: {
Ye: !0,
Xe: !0
},
tt: {
nt: !0,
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

let bt, pt, gt = !1, mt = !1;

const yt = JSON.stringify;

let vt = null;

null === vt && (vt = setInterval(() => {
(() => {
if (!gt || mt) return;
mt = !0;
const t = ft._serialize(), n = yt(t);
n !== pt && ((e => {
const t = (e => {
let t = "";
for (let n = 0; e.length > n; n++) t += e.charCodeAt(n).toString(16).padStart(4, "0");
return t;
})("string" == typeof e ? e : (e ?? "") + "");
it.cookie = (e => `${st}=${e}; path=/; max-age=259200`)(t);
})(e(n)), pt = n), mt = !1;
})();
}, 250));

let wt = {}, kt = !1;

const xt = new WeakMap;

n(at.Function.prototype, "toString", {
apply(e, t, n) {
return Reflect.apply(e, xt.get(t) || t, n);
}
}), n(at.Element.prototype, "attachShadow", {
apply(e, t, n) {
console.warn = () => {}, console.error = () => {};
}
}), n(at, "Proxy", {
apply(e, t, n) {
throw Error("Proxy construction blocked");
}
}), n(at.console, "log", {
apply(e, t, n) {}
}), n(at.console, "warn", {
apply(e, t, n) {}
}), n(at.console, "error", {
apply(e, t, n) {}
});

const Mt = EventTarget.prototype.addEventListener, Ct = EventTarget.prototype.removeEventListener, _t = Array.from({
length: 12
}, () => "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"[Math.floor(52 * Math.random())]).join(""), zt = it.fonts, Nt = e => e && e.family === _t, jt = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(zt), "size");

jt.get = new Proxy(jt.get, {
apply(e, t, n) {
return Reflect.apply(e, t, n) - 8;
}
}), Object.defineProperty(Object.getPrototypeOf(zt), "size", jt), n(zt, "values", {
apply(e, t, n) {
const r = Reflect.apply(e, t, n);
return {
[Symbol.iterator]() {
return this;
},
next() {
let e = r.next();
for (;!e.done && Nt(e.value); ) e = r.next();
return e;
}
};
}
}), n(zt, "entries", {
apply(e, t, n) {
const r = Reflect.apply(e, t, n);
return {
[Symbol.iterator]() {
return this;
},
next() {
let e = r.next();
for (;!e.done && Nt(e.value[0]); ) e = r.next();
return e;
}
};
}
}), n(zt, "keys", {
apply(e, t, n) {
const r = Reflect.apply(e, t, n);
return {
[Symbol.iterator]() {
return this;
},
next() {
let e = r.next();
for (;!e.done && Nt(e.value); ) e = r.next();
return e;
}
};
}
}), n(zt, "forEach", {
apply(e, t, n) {
const [r, o] = n;
return Reflect.apply(e, t, [ (e, t, n) => {
Nt(e) || r.call(o, e, t, n);
}, o ]);
}
}), n(zt, "has", {
apply(e, t, n) {
const [r] = n;
return !Nt(r) && Reflect.apply(e, t, n);
}
}), n(zt, "delete", {
apply(e, t, n) {
const [r] = n;
return !Nt(r) && Reflect.apply(e, t, n);
}
}), n(zt, "check", {
apply(e, t, n) {
const [r] = n;
return (!r || !r.includes(_t)) && Reflect.apply(e, t, n);
}
}), n(zt, Symbol.iterator, {
apply(e, t, n) {
const r = Reflect.apply(e, t, n);
return {
[Symbol.iterator]() {
return this;
},
next() {
let e = r.next();
for (;!e.done && Nt(e.value); ) e = r.next();
return e;
}
};
}
}), n(at, "eval", {
apply(e, t, n) {}
});

const St = at.setTimeout;

n(at, "setTimeout", {
apply(e, t, n) {
const [r] = n;
return "function" == typeof r && ("" + r).includes("cheat") || ("" + r).includes("hack") ? null : Reflect.apply(St, t, n);
}
});

const Rt = {
capture: !0,
passive: !1
}, Ot = e => {
if (e.shiftKey && ft.mn.Ne) try {
const t = ht.game[wt.U][wt.le];
let n = t[wt.be];
n += e.deltaY > 0 ? 20 : -30, n = Math.max(36, n), Object.defineProperty(t, wt.be, {
configurable: !0,
get: () => n,
set() {}
}), e.preventDefault(), e.stopImmediatePropagation();
} catch {}
}, Pt = 4, At = 13;

let Tt;

n(at.Object, "keys", {
apply(e, t, n) {
return "bullet" == n[0]?.bullet_mp5?.type && "explosion" == n[0]?.explosion_frag?.type && "gun" == n[0]?.mp5?.type && "throwable" == n[0]?.frag?.type && (Tt = n[0], 
at.Object.keys = e), Reflect.apply(e, t, n);
}
});

let Lt = {
Sn: void 0,
Nn: void 0
};

const Dt = (e, t) => ({
x: e,
y: t
}), Et = e => ({
x: e.x,
y: e.y
}), It = (e, t) => ({
x: e.x + t.x,
y: e.y + t.y
}), Bt = (e, t) => ({
x: e.x - t.x,
y: e.y - t.y
}), Ft = (e, t) => ({
x: e.x * t,
y: e.y * t
}), Wt = (e, t) => e.x * t.x + e.y * t.y, $t = e => Math.sqrt(e.x * e.x + e.y * e.y), Kt = e => e.x * e.x + e.y * e.y, Vt = e => {
const t = e.x * e.x + e.y * e.y;
if (1e-5 > t) return {
x: 1,
y: 0
};
const n = Math.sqrt(t);
return {
x: e.x / n,
y: e.y / n
};
}, Gt = e => {
const t = 1 - e;
return 1 - t * t * t;
}, Ht = e => Math.max(0, Math.min(1, e)), Ut = {
jn(e, t, n, r) {
const o = Bt(t, e), a = Math.abs(o.x) > 1e-10 ? 1 / o.x : 1e10, i = Math.abs(o.y) > 1e-10 ? 1 / o.y : 1e10, l = (n.x - e.x) * a, c = (r.x - e.x) * a, s = (n.y - e.y) * i, d = (r.y - e.y) * i, u = Math.max(Math.min(l, c), Math.min(s, d)), h = Math.min(Math.max(l, c), Math.max(s, d));
if (0 > h || u > h || u > 1) return null;
const f = Math.max(0, u), b = It(e, Ft(o, f)), p = Ft(It(n, r), .5), g = Ft(Bt(r, n), .5), m = Bt(b, p);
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
ot(e, t, n, r) {
const o = Bt(t, e), a = Bt(e, n), i = Wt(o, o), l = 2 * Wt(a, o);
let c = l * l - 4 * i * (Wt(a, a) - r * r);
if (0 > c) return null;
c = Math.sqrt(c);
const s = (-l - c) / (2 * i), d = (-l + c) / (2 * i);
let u = -1;
if (0 > s || s > 1 ? 0 > d || d > 1 || (u = d) : u = s, 0 > u) return null;
const h = It(e, Ft(o, u));
return {
point: h,
normal: Vt(Bt(h, n)),
t: u
};
},
rt: (e, t, n) => e ? 1 === e.type ? Ut.jn(t, n, e.min, e.max) : 0 === e.type ? Ut.ot(t, n, e.pos, e.rad) : null : null,
Pn: (e, t, n = 1 / 0) => r => {
if (!r) return null;
const o = It(e, Ft(t, n)), a = Ut.rt(r, e, o);
return a && 1 >= a.t ? a : null;
},
On(e, t, n) {
if (!n || 0 === n.length) return !0;
const r = Bt(t, e), o = Kt(r);
if (1e-4 > o) return !0;
const a = Math.sqrt(o), i = Ft(r, 1 / a), l = Ut.Pn(e, i, a);
for (const e of n) if (l(e)) return !1;
return !0;
}
}, Xt = (e, t) => (1 & e) == (1 & t) || 2 & e && 2 & t;

class Yt {
constructor(e = "idle", t = null, n = null, r = !1) {
this.De = e, this.Le = t, this.Be = n, this.Ee = r;
}
}

const Jt = .001, qt = Math.PI / 90, Zt = {
Te: !1,
De: "idle",
Ie: {
x: 0,
y: 0
},
Fe: null,
He: null,
We: null,
Rn: !1,
$e: null,
Ke: null,
Ge: null,
An: !1,
Tn: null,
Dn: null,
Ln: 0,
Bn: 0
}, Qt = e => e ? {
x: e.x,
y: e.y
} : null, en = (e, t) => !(!e && !t || e && t && Jt >= Math.abs(e.x - t.x) && Jt >= Math.abs(e.y - t.y)), tn = e => e ? {
touchMoveActive: e.touchMoveActive,
touchMoveLen: e.touchMoveLen,
x: e.x,
y: e.y
} : null, nn = () => {
const e = at.innerWidth, t = at.innerHeight;
return Zt.Ln === e && Zt.Bn === t || (Zt.Ln = e, Zt.Bn = t, Zt.Dn = {
x: e / 2,
y: t / 2
}), Zt.Dn;
}, rn = (e, t) => Math.atan2(e.y - t.y, e.x - t.x), on = (e, t) => {
return Math.abs(Math.atan2(Math.sin(n = t - e), Math.cos(n)));
var n;
}, an = (e, t) => {
if (!e || !t) return 45;
const n = nn(), r = rn(e, n), o = rn(t, n), a = on(r, o), i = Math.hypot(t.x - e.x, t.y - e.y), l = Ht(a / Math.PI), c = Ht(i / 450);
return 45 + 360 * Math.max(l, c) * (ft.it.kt / 100);
}, ln = e => {
e ? (Zt.Rn = !0, Zt.Fe = Qt(e), dt.Qe = {
clientX: e.x,
clientY: e.y
}) : (Zt.Rn = !1, Zt.Fe = null, dt.Qe = null);
}, cn = () => {
null !== Zt.Tn && (clearTimeout(Zt.Tn), Zt.Tn = null);
}, sn = e => {
cn(), Zt.Tn = setTimeout(() => {
Zt.Tn = null, "idle" === Zt.De && (Zt.We = null, ln(null));
}, Math.max(0, e));
}, dn = (e = performance.now()) => {
if (!Zt.Te) return;
let t = null;
const n = Zt.We;
let r = !1;
if (n) {
const {startPos: o, targetPos: a, startTime: i, duration: l} = n, c = l > 0 ? Ht((e - i) / l) : 1, s = Gt(c);
let d = !1;
if (l > 0 && o && a) {
const e = a.x - o.x, t = a.y - o.y;
if (Math.sqrt(e * e + t * t) > 6) d = !0; else {
const e = nn();
d = on(rn(o, e), rn(a, e)) > qt;
}
}
d && .999 > c && "idle" !== Zt.De && (r = !0), t = {
x: o.x + (a.x - o.x) * s,
y: o.y + (a.y - o.y) * s
}, .999 > c || (Zt.We = null, "idle" === Zt.De ? t = null : (t = a, Zt.He = a));
} else "idle" !== Zt.De && Zt.He && (t = Zt.He);
Zt.An = r, ln(t), (e => {
const t = Zt.Ge;
if (t) {
const {startDir: n, targetDir: r, startTime: o, duration: a} = t, i = a > 0 ? Ht((e - o) / a) : 1, l = Gt(i);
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
touchMoveActive: e > Jt,
touchMoveLen: n.touchMoveLen * e,
x: n.x * e,
y: n.y * e
};
} else c = null;
Zt.$e = c, .999 > i || (Zt.Ge = null, Zt.$e = r ? tn(r) : null);
}
const n = Zt.$e;
dt.dn = n?.touchMoveActive && n.touchMoveLen > Jt ? tn(n) : null;
})(e), (() => {
if (!Zt.Rn || "idle" === Zt.De) return;
const e = ht?.game;
if (!e?.initialized) return;
const t = e[wt.U], n = t?.bodyContainer, r = Zt.Fe;
if (!n || !r) return;
const o = nn();
n.rotation = Math.atan2(r.y - o.y, r.x - o.x) || 0;
})();
}, un = () => {
if (Zt.Te) return;
const e = ht?.game, t = ht?.pixi?._ticker;
if (!e || !t) return;
const n = e[wt.te], r = n?.mousePos;
if (!r) return void at.requestAnimationFrame(un);
Zt.Ie = {
x: r._x ?? r.x ?? at.innerWidth / 2,
y: r._y ?? r.y ?? at.innerHeight / 2
};
const o = e => ({
configurable: !0,
get() {
return ((e, t) => {
if (!Zt.Rn) return t;
const n = Zt.Fe;
return n ? "x" === e ? n.x : n.y : t;
})(e, this["_" + e]);
},
set(t) {
this["_" + e] = t, ((e, t) => {
if (Zt.Ie = {
...Zt.Ie,
[e]: t
}, "idle" !== Zt.De) return;
if (!Zt.Rn) return Zt.Fe = null, void (Zt.We = null);
const n = performance.now();
dn(n);
const r = Qt(Zt.Ie), o = Zt.Fe ?? r;
if (!en(o, r)) return cn(), Zt.We = null, Zt.He = null, void ln(null);
const a = an(o, r);
Zt.We = {
startPos: Qt(o),
targetPos: r,
startTime: n,
duration: a
}, sn(a);
})(e, t);
}
});
Object.defineProperty(r, "x", o("x")), Object.defineProperty(r, "y", o("y")), t.add(() => dn()), 
Zt.Te = !0;
};

let hn = 0, fn = 0;

const bn = () => Qt(Zt.Fe), pn = {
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
}, gn = (e, t, n) => ((e, t, n) => {
if (pn.En) if (e && ft.it.hn) {
const {x: r, y: o} = e;
let a, i;
pn.Fn === r && pn.Wn === o || (pn.Fn = r, pn.Wn = o, pn.En.style.left = r + "px", 
pn.En.style.top = o + "px"), t ? n ? (a = "rgb(190, 12, 185)", i = "0 0 0.5rem rgba(190, 12, 185, 0.5)") : (a = "red", 
i = "0 0 0.5rem rgba(255, 0, 0, 0.5)") : (a = "gray", i = "0 0 0.5rem rgba(128, 128, 128, 0.5)"), 
pn.Hn !== a && (pn.Hn = a, pn.En.style.backgroundColor = a), pn.Kn !== i && (pn.Kn = i, 
pn.En.style.boxShadow = i), pn.En.style.display = "block";
} else pn.En.style.display = "none";
})(e, t, n), mn = () => (() => {
if (!pn.In) return;
const e = ht?.game;
if (e?.initialized) if (ft.it.Zn) {
const t = e[wt.te].mousePos._x, n = e[wt.te].mousePos._y, r = 2 * ft.it.qn;
pn.Gn !== t && (pn.Gn = t, pn.In.style.left = t + "px"), pn.$n !== n && (pn.$n = n, 
pn.In.style.top = n + "px"), pn.Vn !== r && (pn.Vn = r, pn.In.style.width = r + "px", 
pn.In.style.height = r + "px"), pn.In.style.display = "block";
} else pn.In.style.display = "none"; else pn.In.style.display = "none";
})(), yn = () => (pn.En && (pn.En.style.display = "none"), void (pn.In && (pn.In.style.display = "none"))), vn = (e, t, n) => n ? It(e, Ft(t, n.barrelLength ?? 0)) : e, wn = 55807, kn = 16724838, xn = 16777215, Mn = 16766720, Cn = 16755200, _n = 16753920, zn = 8947848, Nn = 16729156, jn = 16711680, Sn = 16716049, Rn = {}, On = e => 2 === e || 3 === e, Pn = e => e.layer, An = (e, t, n) => !(!On(e) && !n) || e === t, Tn = (e, t) => (e[t] || (Rn[t] && Rn[t].parent && Rn[t].parent.removeChild(Rn[t]), 
e[t] = new Lt.Sn, e.addChild(e[t])), e[t]), Ln = (e, t, n, r) => {
const o = ht.game, a = o?.[wt.V]?.[wt.ze];
if (!a) return n;
const i = r, l = It(e, Ft(t, n));
let c = n;
const s = Object.values(a).filter(e => !(!e.collider || e.dead || void 0 !== e.height && .25 > e.height || void 0 !== e.layer && !Xt(e.layer, i) || e?.type?.includes("decal")));
for (const t of s) {
if (!1 === t.collidable) continue;
const n = Ut.rt(t.collider, e, l);
if (n) {
const t = $t(Bt(n.point, e));
c > t && t > 1e-4 && (c = t);
}
}
return c;
}, Dn = (e, t, n, r, o, a = 255, i = .1) => {
if (!n || !r) return;
const l = ht.game, c = t === e, s = l[wt.H].spectating, d = l[wt.M].shotDetected || l[wt.ne].isBindDown(Pt);
let u;
const h = c && !s ? bn() : null;
if (h) {
const e = l[wt.C][wt.ve]({
x: t[wt.se].x,
y: t[wt.se].y
});
u = Math.atan2(e.y - h.y, e.x - h.x) - Math.PI;
} else if (!c || s || dt.Qe && d) if (c && !s && dt.Qe) {
const e = l[wt.C][wt.ve]({
x: t[wt.se].x,
y: t[wt.se].y
});
u = Math.atan2(e.y - dt.Qe.clientY, e.x - dt.Qe.clientX) - Math.PI;
} else u = Math.atan2(t[wt.he].x, t[wt.he].y) - Math.PI / 2; else u = Math.atan2(l[wt.te].mousePos._y - at.innerHeight / 2, l[wt.te].mousePos._x - at.innerWidth / 2);
const f = Dt(Math.cos(u), -Math.sin(u)), b = vn(t[wt.se], f, r), p = {
x: 16 * (b.x - e[wt.se].x),
y: 16 * (e[wt.se].y - b.y)
}, g = r.shotSpread * (Math.PI / 180), m = n.distance, y = Math.max(30, Math.ceil(2 * r.shotSpread));
let v = a, w = i;
c ? w = .8 * i : (v = kn, w = 1.3 * i), c && (o.beginFill(55807, 1.2 * i), o.moveTo(p.x, p.y), 
o.arc(p.x, p.y, 16.25 * m, u - g / 2, u + g / 2), o.lineTo(p.x, p.y), o.endFill()), 
o.beginFill(v, w);
for (let n = 0; y > n; n++) {
const r = u - g / 2 + g * (n / (y - 1)), a = Dt(Math.cos(r), -Math.sin(r)), i = Ln(b, a, m, t.layer), l = It(b, Ft(a, i)), c = {
x: 16 * (l.x - e[wt.se].x),
y: 16 * (e[wt.se].y - l.y)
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
const e = ht.game;
if (!e?.initialized) return !1;
const t = e[wt.U];
return null != t?.[wt.le]?.[wt._e] && null != t?.[wt.ie]?.[wt.xe];
})()) if (3 === ht.game[wt.U][wt.le][wt._e]) try {
const t = ht.game, n = t[wt.U], r = n[wt.ie][wt.xe], o = (Date.now() - In) / 1e3;
if (!(e => "cook" === e.throwableState)(n) || (e = r, !En.some(t => e.includes(t)))) return void Wn();
if (o > 4 && (Bn = !1), !Bn) return Wn(), Fn = new ht.game[wt.H][wt.ce].constructor, 
ht.pixi.stage.addChild(Fn.container), Fn.start("Grenade", 0, 4), Bn = !0, void (In = Date.now());
Fn.update(o - Fn.elapsed, t[wt.C]);
} catch {} else Wn();
};

let Kn;

const Vn = () => {
Kn = ft.fn.Ne;
}, Gn = e => {
0 === e.button && Vn();
}, Hn = e => {
0 === e.button && (Kn = !1);
}, Un = e => 2 === e || 3 === e, Xn = {
bt: null,
yt: {},
gt: null,
st: null,
vt: {},
ct: null
}, Yn = Math.PI / 120, Jn = e => e ? Math.atan2(e.y - at.innerHeight / 2, e.x - at.innerWidth / 2) : 0, qn = e => e.layer, Zn = (e, t, n) => !(!Un(e) && !n) || e === t, Qn = [ "metal_wall_", "brick_wall_", "concrete_wall_", "stone_wall_", "container_wall_", "_wall_int_", "bank_wall_", "barn_wall_", "cabin_wall_", "hut_wall_", "house_wall_", "mansion_wall_", "police_wall_", "shack_wall_", "outhouse_wall_", "teahouse_wall_", "warehouse_wall_", "silo_", "bollard_", "sandbags_", "hedgehog" ], er = [ "tree_", "bush_", "brush_", "crate_", "barrel_", "refrigerator_", "control_panel_", "chest_", "case_", "oven_", "bed_", "bookshelf_", "couch_", "table_", "drawers_", "window", "glass_wall_", "locker_", "deposit_box_", "toilet_", "pot_", "planter_", "pumpkin_", "potato_", "egg_", "woodpile_", "decal", "stone_01", "stone_02", "stone_03", "stone_04", "stone_05", "stone_06", "stone_07", "stone_08", "stone_09", "stone_0" ], tr = e => {
if (!1 === e.collidable) return !1;
const t = e.type || "";
if (!0 === e.isWall) return !0;
if (!1 === e.destructible) return !0;
for (const e of Qn) if (t.includes(e)) return !0;
for (const e of er) if (t.includes(e)) return !1;
return void 0 !== e.health && e.health > 200;
}, nr = (e, t, n, r) => {
if (!n || !r) return !0;
const o = ht.game, a = o?.[wt.V]?.[wt.ze];
if (!a) return !0;
const i = e.layer, l = e[wt.ue], c = t[wt.ue], s = c.x - l.x, d = c.y - l.y, u = Math.atan2(d, s), h = (n.shotSpread || 0) * (Math.PI / 180) * 1.5, f = Math.hypot(s, d), b = Math.max(15, Math.ceil(1.5 * (n.shotSpread || 0))), p = Object.values(a).filter(e => !(!e.collider || e.dead || void 0 !== e.height && .25 > e.height || void 0 !== e.layer && !Xt(e.layer, i))).filter(tr);
if (0 === p.length) return !0;
for (let e = 0; b > e; e++) {
const t = u - h / 2 + h * (1 === b ? .5 : e / (b - 1)), n = Dt(Math.cos(t), Math.sin(t)), r = It(l, Ft(n, f));
let o = !1;
for (const e of p) {
const t = Ut.rt(e.collider, l, r);
if (t && f - .5 > $t(Bt(t.point, l))) {
o = !0;
break;
}
}
if (!o) return !0;
}
return !1;
};

Reflect.apply(Mt, at, [ "keydown", e => {
if (e.code === ft.wn.xn) return Xn.bt ? (Xn.bt = null, void i(new Yt("idle", null, null, !0))) : void (ft.it.un && (Xn.bt = Xn.gt));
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
Yn: null,
Jn: Date.now(),
Xn: ""
}, {
Un: "",
Yn: null,
Jn: Date.now(),
Xn: ""
}, {
Un: "",
Yn: null,
Xn: ""
}, {
Un: "",
Yn: null,
Xn: ""
} ], cr = e => ut.ht.push(e), sr = e => {
try {
const t = Tt[e];
return ("single" === t.fireMode || "burst" === t.fireMode) && t.fireDelay >= .45;
} catch {
return !1;
}
}, dr = e => {
cr(ir[e]);
}, ur = () => {
var e, t;
if (ht.game?.[wt.k] && null != ht.game?.[wt.U]?.[wt.le]?.[wt._e] && ht.game?.initialized && ft.yn.Ne) try {
const n = ht.game[wt.U][wt.le], r = n[wt._e], o = n[wt.ke], a = o[r], i = lr[r];
if (a.ammo === i.Yn) return;
const l = 0 === r ? 1 : 0, c = o[l];
sr(a.type) && a.type === i.Xn && (i.Yn > a.ammo || 0 === i.Yn && a.ammo > i.Yn && (ht.game[wt.M].shotDetected || ht.game[wt.ne].isBindDown(Pt))) && (i.Jn = Date.now(), 
sr(c.type) && c.ammo && !ft.yn.vn ? dr(l) : "" !== c.type ? (t = r, dr(l), dr(t)) : (e = r, 
cr(At), dr(e))), i.Yn = a.ammo, i.Xn = a.type;
} catch {}
};

we = {}, xe = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, 
Me = Array.isArray, se = (ke = []).slice, de = {
Nt(e, t, n, r) {
for (var o, a, i; t = t.zt; ) if ((o = t.jt) && !o.zt) try {
if ((a = o.constructor) && null != a.Qn && (o.rn(a.Qn(e)), i = o.Tt), null != o.er && (o.er(e, r || {}), 
i = o.Tt), i) return o.It = o;
} catch (t) {
e = t;
}
throw e;
}
}, ue = 0, g.prototype.rn = function(e, t) {
var n;
n = null != this.Wt && this.Wt != this.state ? this.Wt : this.Wt = d({}, this.state), 
"function" == typeof e && (e = e(d({}, n), this.Mt)), e && d(n, e), null != e && this.Pt && (t && this._sb.push(t), 
v(this));
}, g.prototype.tr = function(e) {
this.Pt && (this.Nt = !0, e && this.Ft.push(e), v(this));
}, g.prototype.render = p, he = [], be = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, 
pe = (e, t) => e.Pt.St - t.Pt.St, w.Dt = 0, ge = /(PointerCapture)$|Capture$/i, 
me = 0, ye = N(!1), ve = N(!0), je = 0, Se = [], Oe = (Re = de).St, Pe = Re.Dt, 
Ae = Re.Jt, Te = Re.jt, Le = Re.unmount, De = Re.zt, Re.St = e => {
_e = null, Oe && Oe(e);
}, Re.zt = (e, t) => {
e && t.Ct && t.Ct.Xt && (e.Xt = t.Ct.Xt), De && De(e, t);
}, Re.Dt = e => {
Pe && Pe(e), Ce = 0;
var t = (_e = e.jt).tn;
t && (ze === _e ? (t.Ft = [], _e.Ft = [], t.zt.forEach(e => {
e.nn && (e.zt = e.nn), e.u = e.nn = void 0;
})) : (t.Ft.forEach(H), t.Ft.forEach(U), t.Ft = [], Ce = 0)), ze = _e;
}, Re.Jt = e => {
Ae && Ae(e);
var t = e.jt;
t && t.tn && (t.tn.Ft.length && (1 !== Se.push(t) && Ne === Re.requestAnimationFrame || ((Ne = Re.requestAnimationFrame) || G)(V)), 
t.tn.zt.forEach(e => {
e.u && (e.tn = e.u), e.u = void 0;
})), ze = _e = null;
}, Re.jt = (e, t) => {
t.some(e => {
try {
e.Ft.forEach(H), e.Ft = e.Ft.filter(e => !e.zt || U(e));
} catch (n) {
t.some(e => {
e.Ft && (e.Ft = []);
}), t = [], Re.Nt(n, e.Pt);
}
}), Te && Te(e, t);
}, Re.unmount = e => {
Le && Le(e);
var t, n = e.jt;
n && n.tn && (n.tn.zt.forEach(e => {
try {
H(e);
} catch (e) {
t = e;
}
}), n.tn = void 0, t && Re.Nt(t, n.Pt));
}, Ee = "function" == typeof requestAnimationFrame, (q.prototype = new g).nr = !0, 
q.prototype.Vt = function(e, t) {
return J(this.Mt, e) || J(this.state, t);
}, Ie = de.St, de.St = e => {
e.type && e.type.an && e.ref && (e.Mt.ref = e.ref, e.ref = null), Ie && Ie(e);
}, Be = de.Nt, de.Nt = (e, t, n, r) => {
if (e.then) for (var o, a = t; a = a.zt; ) if ((o = a.jt) && o.jt) return null == t.Nt && (t.Nt = n.Nt, 
t.Ct = n.Ct), o.jt(e, t);
Be(e, t, n, r);
}, Fe = de.unmount, de.unmount = e => {
var t = e.jt;
t && t.rr && t.rr(), t && 32 & e.Rt && (e.type = null), Fe && Fe(e);
}, (ee.prototype = new g).jt = function(e, t) {
var n, r, o, a, i = t.jt, l = this;
null == l.o && (l.o = []), l.o.push(i), n = te(l.Pt), r = !1, o = () => {
r || (r = !0, i.rr = null, n ? n(a) : a());
}, i.rr = o, a = () => {
var e, t;
if (! --l.Rt) for (l.state.ln && (l.Pt.Ct[0] = Q(e = l.state.ln, e.jt.Bt, e.jt.ar)), 
l.rn({
ln: l.St = null
}); t = l.o.pop(); ) t.tr();
}, l.Rt++ || 32 & t.Rt || l.rn({
ln: l.St = l.Pt.Ct[0]
}), e.then(o, o);
}, ee.prototype.en = function() {
this.o = [];
}, ee.prototype.render = function(e, t) {
var n, r, o;
return this.St && (this.Pt.Ct && (n = document.createElement("div"), this.Pt.Ct[0] = Z(this.St, n, (r = this.Pt.Ct[0].jt).ar = r.Bt)), 
this.St = null), (o = t.ln && h(p, null, e.fallback)) && (o.Rt &= -33), [ h(p, null, t.ln ? null : e.children), o ];
}, We = (e, t, n) => {
if (++n[1] === n[0] && e.l.delete(t), e.Mt.ir && ("t" !== e.Mt.ir[0] || !e.l.size)) for (n = e.i; n; ) {
for (;n.length > 3; ) n.pop()();
if (n[0] > n[1]) break;
e.i = n = n[2];
}
}, (ne.prototype = new g).ln = function(e) {
var t = this, n = te(t.Pt), r = t.l.get(e);
return r[0]++, o => {
var a = () => {
t.Mt.ir ? (r.push(o), We(t, e, r)) : o();
};
n ? n(a) : a();
};
}, ne.prototype.render = function(e) {
var t, n;
for (this.i = null, this.l = new Map, t = M(e.children), e.ir && "b" === e.ir[0] && t.reverse(), 
n = t.length; n--; ) this.l.set(t[n], this.i = [ 1, 0, this.i ]);
return e.children;
}, ne.prototype.qt = ne.prototype.Gt = function() {
var e = this;
this.l.forEach((t, n) => {
We(e, n, t);
});
}, $e = "undefined" != typeof Symbol && Symbol.for && Symbol.for("react.element") || 60103, 
Ke = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, 
Ve = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, Ge = /[A-Z0-9]/g, He = "undefined" != typeof document, 
Ue = e => ("undefined" != typeof Symbol && "symbol" == typeof Symbol() ? /fil|che|rad/ : /fil|che|ra/).test(e), 
g.prototype.lr = {}, [ "componentWillMount", "componentWillReceiveProps", "componentWillUpdate" ].forEach(function(e) {
Object.defineProperty(g.prototype, e, {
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
}), Xe = de.event, de.event = e => (Xe && (e = Xe(e)), e.persist = re, e.cr = oe, 
e.sr = ae, e.dr = e), Ye = {
enumerable: !1,
configurable: !0,
get() {
return this.class;
}
}, Je = de.At, de.At = e => {
"string" == typeof e.type && (e => {
var t, n, r, o = e.Mt, a = e.type, i = {}, l = -1 === a.indexOf("-");
for (t in o) n = o[t], "value" === t && "defaultValue" in o && null == n || He && "children" === t && "noscript" === a || "class" === t || "className" === t || (r = t.toLowerCase(), 
"defaultValue" === t && "value" in o && null == o.value ? t = "value" : "download" === t && !0 === n ? n = "" : "translate" === r && "no" === n ? n = !1 : "o" === r[0] && "n" === r[1] ? "ondoubleclick" === r ? t = "ondblclick" : "onchange" !== r || "input" !== a && "textarea" !== a || Ue(o.type) ? "onfocus" === r ? t = "onfocusin" : "onblur" === r ? t = "onfocusout" : Ve.test(t) && (t = r) : r = t = "oninput" : l && Ke.test(t) ? t = t.replace(Ge, "-$&").toLowerCase() : null === n && (n = void 0), 
"oninput" === r && i[t = r] && (t = "oninputCapture"), i[t] = n);
"select" == a && i.multiple && Array.isArray(i.value) && (i.value = M(o.children).forEach(e => {
e.Mt.selected = -1 != i.value.indexOf(e.Mt.value);
})), "select" == a && null != i.defaultValue && (i.value = M(o.children).forEach(e => {
e.Mt.selected = i.multiple ? -1 != i.defaultValue.indexOf(e.Mt.value) : i.defaultValue == e.Mt.value;
})), o.class && !o.className ? (i.class = o.class, Object.defineProperty(i, "className", Ye)) : (o.className && !o.class || o.class && o.className) && (i.class = i.className = o.className), 
e.Mt = i;
})(e), e.$$typeof = $e, Je && Je(e);
}, qe = de.Dt, de.Dt = e => {
qe && qe(e);
}, Ze = de.Jt, de.Jt = e => {
Ze && Ze(e);
var t = e.Mt, n = e.Nt;
null != n && "textarea" === e.type && "value" in t && t.value !== n.value && (n.value = t.value ?? "");
}, Qe = p, et = {
createRoot: ie,
hydrateRoot: (e, t) => (((e, t) => {
E(e, t);
})(t, e), ie(e))
};

const hr = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), fr = e => {
const t = (e => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase()))(e);
return t.charAt(0).toUpperCase() + t.slice(1);
}, br = (...e) => e.filter((e, t, n) => !!e && "" !== e.trim() && n.indexOf(e) === t).join(" ").trim();

tt = {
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

const pr = ({color: e = "currentColor", size: t = 24, strokeWidth: n = 2, absoluteStrokeWidth: r, children: o, iconNode: a, class: i = "", ...l}) => h("svg", {
...tt,
width: t + "",
height: t,
stroke: e,
"stroke-width": r ? 24 * +n / +t : n,
class: [ "lucide", i ].join(" "),
...l
}, [ ...a.map(([e, t]) => h(e, t)), ...M(o) ]), gr = (e, t) => {
const n = ({class: n = "", children: r, ...o}) => h(pr, {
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
} ] ]), vr = gr("database", [ [ "ellipse", {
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
} ] ]), wr = gr("eye", [ [ "path", {
d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
key: "1nclc0"
} ], [ "circle", {
cx: "12",
cy: "12",
r: "3",
key: "1v7zrd"
} ] ]), kr = gr("map", [ [ "path", {
d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",
key: "169xi5"
} ], [ "path", {
d: "M15 5.764v15",
key: "1pn4in"
} ], [ "path", {
d: "M9 3.236v15",
key: "1uimfh"
} ] ]), xr = gr("package", [ [ "path", {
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
} ] ]), Mr = gr("pen-line", [ [ "path", {
d: "M13 21h8",
key: "1jsn5i"
} ], [ "path", {
d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
key: "1a8usu"
} ] ]), Cr = gr("rocket", [ [ "path", {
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
} ] ]), _r = gr("scan", [ [ "path", {
d: "M3 7V5a2 2 0 0 1 2-2h2",
key: "aa7l1z"
} ], [ "path", {
d: "M17 3h2a2 2 0 0 1 2 2v2",
key: "4qcy5o"
} ], [ "path", {
d: "M21 17v2a2 2 0 0 1-2 2h-2",
key: "6vwrx8"
} ], [ "path", {
d: "M7 21H5a2 2 0 0 1-2-2v-2",
key: "ioqczr"
} ] ]), zr = gr("sword", [ [ "polyline", {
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
} ] ]), Nr = gr("target", [ [ "circle", {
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
} ] ]), jr = gr("zoom-in", [ [ "circle", {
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

nt = 0;

const Sr = {
ur: Nr,
hr: zr,
br: mr,
gr: Cr,
pr: wr,
mr: _r,
yr: jr,
vr: yr,
wr: vr,
_r: kr,
kr: xr,
Mr: e => le("svg", {
xmlns: "http://www.w3.org/2000/svg",
viewBox: "0 0 24 24",
fill: "currentColor",
...e,
children: le("g", {
transform: "matrix(0.12165, 0, 0, 0.121648, 12.165857, 24.329102)",
children: le("path", {
d: "M 25.931 -21.833 C 27.232 -18.444 28.451 -15.125 29.729 -11.829 C 30.514 -9.806 31.527 -7.885 31.316 -5.576 C 31.208 -4.383 30.701 -3.609 29.684 -3.253 C 28.784 -2.937 27.794 -2.732 26.842 -2.73 C 7.964 -2.701 -10.914 -2.691 -29.792 -2.737 C -31.485 -2.741 -33.283 -2.953 -34.025 -4.958 C -34.485 -6.2 -34.228 -7.385 -33.786 -8.581 C -31.084 -15.902 -28.238 -23.177 -25.765 -30.575 C -24.008 -35.83 -22.637 -41.225 -21.327 -46.614 C -20.184 -51.313 -19.278 -56.077 -18.436 -60.841 C -17.805 -64.412 -17.386 -68.023 -16.976 -71.627 C -16.511 -75.72 -16.163 -79.825 -15.761 -83.925 C -15.658 -84.972 -15.546 -86.019 -15.414 -87.304 C -17.56 -87.101 -19.504 -86.912 -21.448 -86.735 C -22.546 -86.636 -23.65 -86.596 -24.743 -86.461 C -29.122 -85.919 -33.513 -85.444 -37.873 -84.769 C -42.896 -83.991 -47.925 -83.183 -52.888 -82.1 C -57.819 -81.024 -62.701 -79.692 -67.551 -78.287 C -72.353 -76.895 -77.121 -75.366 -81.841 -73.72 C -85.797 -72.341 -89.649 -70.673 -93.575 -69.206 C -94.607 -68.82 -95.73 -68.616 -96.832 -68.49 C -98.373 -68.312 -99.53 -69.852 -99.74 -70.914 C -99.92 -71.847 -99.99 -72.817 -99.99 -73.771 C -100.01 -92.169 -100.02 -110.57 -99.97 -128.97 C -99.97 -130.23 -99.64 -131.53 -99.25 -132.75 C -98.829 -134.05 -96.981 -134.68 -95.181 -134.05 C -91.343 -132.69 -87.594 -131.09 -83.776 -129.68 C -74.777 -126.34 -65.593 -123.59 -56.258 -121.38 C -52.115 -120.39 -47.913 -119.65 -43.723 -118.88 C -39.9 -118.18 -36.066 -117.52 -32.219 -116.97 C -29.657 -116.61 -27.063 -116.47 -24.484 -116.22 C -21.551 -115.95 -18.617 -115.67 -15.478 -115.37 C -15.603 -117.43 -15.692 -119.3 -15.838 -121.17 C -15.929 -122.34 -16.096 -123.51 -16.243 -124.67 C -16.798 -129.09 -17.352 -133.51 -17.92 -137.92 C -19.004 -146.35 -20.833 -154.65 -23.038 -162.83 C -24.846 -169.55 -27.141 -176.14 -29.378 -182.73 C -30.722 -186.69 -32.468 -190.52 -33.853 -194.47 C -35.081 -197.97 -33.554 -199.53 -30.363 -199.98 C -30.128 -200.01 -29.884 -199.99 -29.644 -199.99 C -10.806 -199.99 8.032 -200 26.871 -199.96 C 27.854 -199.96 28.877 -199.71 29.813 -199.38 C 31.322 -198.86 31.858 -196.83 31.422 -195.51 C 30.652 -193.18 29.68 -190.92 28.86 -188.6 C 26.767 -182.7 24.594 -176.81 22.67 -170.85 C 20.453 -163.98 18.67 -156.99 17.347 -149.88 C 16.667 -146.23 15.829 -142.6 15.228 -138.93 C 14.698 -135.69 14.357 -132.42 14.009 -129.16 C 13.639 -125.68 13.362 -122.2 13.036 -118.72 C 12.94 -117.7 12.817 -116.69 12.686 -115.49 C 14.674 -115.58 16.515 -115.63 18.35 -115.77 C 19.596 -115.86 20.832 -116.07 22.073 -116.23 C 25.871 -116.71 29.681 -117.11 33.465 -117.68 C 38.227 -118.4 42.993 -119.14 47.709 -120.11 C 52.205 -121.03 56.676 -122.12 61.09 -123.38 C 66.823 -125.02 72.525 -126.78 78.172 -128.7 C 82.718 -130.24 87.162 -132.08 91.653 -133.78 C 93.041 -134.31 94.466 -134.66 95.695 -133.51 C 96.249 -132.99 96.768 -132.3 96.985 -131.59 C 97.255 -130.71 97.267 -129.73 97.267 -128.79 C 97.282 -110.71 97.292 -92.632 97.25 -74.554 C 97.247 -73.144 97.055 -71.659 96.578 -70.345 C 95.971 -68.677 94.386 -68.047 92.706 -68.613 C 90.417 -69.383 88.183 -70.314 85.905 -71.121 C 79.998 -73.212 74.146 -75.497 68.147 -77.285 C 61.612 -79.234 54.953 -80.786 48.314 -82.366 C 44.322 -83.315 40.278 -84.077 36.23 -84.756 C 32.996 -85.298 29.724 -85.629 26.46 -85.977 C 22.985 -86.347 19.5 -86.624 16.021 -86.95 C 15.004 -87.046 13.99 -87.171 12.784 -87.303 C 12.876 -85.322 12.925 -83.482 13.058 -81.648 C 13.154 -80.323 13.357 -79.005 13.519 -77.685 C 13.914 -74.466 14.278 -71.243 14.719 -68.03 C 15.158 -64.829 15.62 -61.629 16.175 -58.447 C 16.654 -55.702 17.206 -52.965 17.853 -50.255 C 19.082 -45.115 20.288 -39.965 21.718 -34.88 C 22.947 -30.513 24.477 -26.231 25.931 -21.833 Z"
})
})
}),
Cr: e => le(Mr, {
...e,
strokeWidth: "2.5"
})
}, Rr = ({onMouseDown: e, version: t}) => le("div", {
className: "titlebar",
onMouseDown(t) {
e(t);
},
children: [ le(Sr.Mr, {
className: "menu-icon"
}), t && le("div", {
className: "version-text",
children: t
}), le("div", {
className: "title",
children: "Surplus+"
}), le("div", {
className: "credit",
children: "customized by shiroko"
}) ]
}), Or = ({activeTab: e, onTabChange: t, zr: n}) => le("div", {
className: "navbar",
children: [ le("div", {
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
} ].map(n => le("button", {
className: "nav-tab " + (e === n.id ? "active" : ""),
"data-tab": n.id,
onClick: () => t(n.id),
children: n.label
}, n.id))
}), le("button", {
className: "close-btn",
onClick: n,
children: "×"
}) ]
}), Pr = ({id: e, label: t, checked: n, onChange: r, style: o = {}, warning: a = !1}) => {
const [i, l] = B(!1);
return le("div", {
className: "checkbox-item",
style: {
...o,
transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
...i && {
boxShadow: "0 0 12px rgba(110, 219, 114, 0.3)"
}
},
onClick(e) {
"checkbox" !== e.target.type && r(!n);
},
children: [ le("div", {
className: "checkbox-wrapper",
children: [ le("input", {
type: "checkbox",
id: e,
checked: n,
onChange(e) {
e.stopPropagation(), r(e.target.checked);
},
onFocus: () => l(!0),
onBlur: () => l(!1),
className: "checkbox " + (n ? "checkbox-checked" : "")
}), le("div", {
className: "checkbox-visual",
children: n && le("svg", {
className: "checkbox-checkmark",
viewBox: "0 0 24 24",
fill: "none",
stroke: "currentColor",
strokeWidth: "3",
children: le("path", {
d: "M20 6L9 17L4 12",
strokeLinecap: "round",
strokeLinejoin: "round"
})
})
}) ]
}), le("label", {
htmlFor: e,
className: "checkbox-item-label",
onClick: e => e.stopPropagation(),
children: t
}), a && le("span", {
className: "risky-label",
style: {
marginLeft: "0.5rem"
},
children: "⚠ RISKY"
}) ]
});
}, Ar = e => {
const t = e.checked;
return le(Pr, {
...e,
warning: e.shouldWarning?.(t) ?? !1
});
}, Tr = ({id: e, label: t, value: n, min: r = 0, max: o = 100, warning: a = !1, onChange: i}) => {
const [l, c] = B(!1), s = W(null), d = (n - r) / (o - r) * 100, u = {
background: `linear-gradient(to right, #6edb72 0%, #58c05c ${d}%, #333 ${d}%, #333 100%)`
}, h = e => {
e.stopPropagation(), i(parseInt(e.target.value));
}, f = e => {
e.stopPropagation();
}, b = K(() => c(!0), []), p = K(() => c(!1), []), g = K(e => {
e.stopPropagation(), b();
}, [ b ]), m = K(e => {
e.stopPropagation(), b();
}, [ b ]), y = K(e => {
e && e.stopPropagation(), p();
}, [ p ]), v = K(e => {
e && e.stopPropagation(), p();
}, [ p ]);
return le("div", {
className: "checkbox-item slider-container",
onClick: f,
children: [ le("label", {
htmlFor: e,
style: {
color: "#ddd",
fontSize: "0.8125rem",
cursor: "default",
pointerEvents: "none"
},
children: t
}), le("input", {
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
}), a && le("span", {
className: "risky-label",
style: {
marginLeft: "0.5rem"
},
children: "RISKY!!!"
}) ]
});
}, Lr = e => {
const t = e.value;
return le(Tr, {
...e,
value: t,
warning: e.shouldWarning?.(t) ?? !1
});
}, Dr = ({keybind: e, mode: t = "single", style: n = {}, onClick: r, editable: o = !1}) => {
const [a, i] = B(!1);
if ("multiple" === t && Array.isArray(e)) return le("div", {
className: "keybind-slot-container",
style: n,
children: e.map((t, n) => le(Qe, {
children: [ le("div", {
className: "keybind-slot",
children: t
}), e.length - 1 > n && le("span", {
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
return le("div", {
className: `keybind-slot ${o ? "keybind-slot-editable" : ""} ${a ? "keybind-slot-waiting" : ""}`,
style: n,
onClick(e) {
if (!o || !r) return;
e.stopPropagation(), i(!0);
const t = e => {
e.preventDefault(), e.stopPropagation(), r(e.code), i(!1), Reflect.apply(Ct, at, [ "keydown", t, !0 ]);
};
Reflect.apply(Mt, at, [ "keydown", t, !0 ]);
},
children: [ l, o && !a && le(Sr.Cr, {
className: "keybind-pen-icon"
}) ]
});
}, Er = ({icon: e, label: t, keybind: n, keybindMode: r, keybindEditable: o, onKeybindChange: a, enabled: i, onEnabledChange: l, warning: c = !1}) => le("div", {
className: "section-title",
children: [ e && le(e, {
size: 16
}), le("div", {
className: "section-title-container",
children: [ t, c && le("span", {
className: "risky-label",
style: {
marginLeft: "0.5rem"
},
children: "RISKY!!!"
}) ]
}), n && le(Dr, {
keybind: n,
mode: r,
editable: o,
onClick: a
}), le(Pr, {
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
}), Ir = ({Sr: e, Nr: t}) => le("div", {
className: "section",
children: [ le(Er, {
icon: Sr.ur,
label: "Aimbot",
keybind: e.wn.kn,
keybindEditable: !0,
onKeybindChange: e => t(t => t.wn.kn = e),
enabled: e.it.Ne,
onEnabledChange: e => t(t => t.it.Ne = e)
}), le("div", {
className: "group " + (e.it.Ne ? "" : "hidden"),
children: [ le(Lr, {
id: "aim-smooth",
label: "Smooth",
value: e.it.kt,
onChange: e => t(t => t.it.kt = e),
shouldWarning: e => 20 >= e
}), le(Pr, {
id: "target-knocked",
label: "Target Knocked",
checked: e.it.dt,
onChange: e => t(t => t.it.dt = e)
}), le("div", {
style: {
display: "flex",
alignItems: "center",
gap: "0.625rem"
},
children: [ le(Pr, {
id: "sticky-target",
label: "Sticky Target",
checked: e.it.un,
onChange: e => t(t => t.it.un = e)
}), le(Dr, {
keybind: e.wn.xn,
editable: !0,
onClick: e => t(t => t.wn.xn = e)
}) ]
}), le(Pr, {
id: "aimbot-show-dot",
label: "Aimbot Dot",
checked: e.it.hn,
onChange: e => t(t => t.it.hn = e)
}), le(Ar, {
id: "aimbot-wallcheck",
label: "Wallcheck",
checked: e.it.ft,
onChange: e => t(t => t.it.ft = e),
shouldWarning: e => !e
}), le(Pr, {
id: "aimbot-prediction",
label: "Prediction",
checked: e.it.wt,
onChange: e => t(t => t.it.wt = e)
}), le(Tr, {
id: "aimbot-prediction-strength",
label: "Prediction Strength",
value: e.it._t,
onChange: e => t(t => t.it._t = e),
min: 0,
max: 100
}) ]
}), le(Er, {
icon: Sr.hr,
label: "Melee Lock",
enabled: e.lt.Ne,
onEnabledChange: e => t(t => t.lt.Ne = e),
warning: !0
}), le("div", {
className: "group " + (e.lt.Ne ? "" : "hidden"),
children: le(Pr, {
id: "auto-melee",
label: "Auto Melee",
checked: e.lt.ut,
onChange: e => t(t => t.lt.ut = e)
})
}), le(Er, {
icon: Sr.br,
label: "Auto Switch",
enabled: e.yn.Ne,
onEnabledChange: e => t(t => t.yn.Ne = e)
}), le("div", {
className: "group " + (e.yn.Ne ? "" : "hidden"),
children: le(Pr, {
id: "useonegun",
label: "Use One Gun",
checked: e.yn.vn,
onChange: e => t(t => t.yn.vn = e)
})
}), le(Er, {
icon: Sr.gr,
label: "SemiAuto",
enabled: e.fn.Ne,
onEnabledChange: e => t(t => t.fn.Ne = e)
}) ]
}), Br = ({Sr: e, Nr: t}) => le("div", {
className: "section",
children: [ le(Er, {
icon: Sr.pr,
label: "X-Ray",
enabled: e.je.Ne,
onEnabledChange: e => t(t => t.je.Ne = e)
}), le("div", {
className: "group " + (e.je.Ne ? "" : "hidden"),
children: [ le(Pr, {
id: "remove-ceilings",
label: "Remove Ceilings",
checked: e.je.Pe,
onChange: e => t(t => t.je.Pe = e)
}), le(Pr, {
id: "darker-smokes",
label: "Darker Smokes",
checked: e.je.Oe,
onChange: e => t(t => t.je.Oe = e)
}), le(Tr, {
id: "smoke-opacity",
label: "Smoke Opacity",
value: e.je.Re,
onChange: e => t(t => t.je.Re = e)
}), le(Tr, {
id: "tree-opacity",
label: "Tree Opacity",
value: e.je.Ae,
onChange: e => t(t => t.je.Ae = e)
}) ]
}), le(Er, {
icon: Sr.mr,
label: "ESP",
enabled: e.Ze.Ne,
onEnabledChange: e => t(t => t.Ze.Ne = e)
}), le("div", {
className: "group " + (e.Ze.Ne ? "" : "hidden"),
children: [ le(Pr, {
id: "visible-nametags",
label: "Visible Nametags",
checked: e.Ze.Ve,
onChange: e => t(t => t.Ze.Ve = e)
}), le(Pr, {
id: "player-esp",
label: "Player Lines",
checked: e.Ze.Ue,
onChange: e => t(t => t.Ze.Ue = e)
}), le(Pr, {
id: "player-boxes",
label: "Player Boxes",
checked: e.Ze.qe,
onChange: e => t(t => t.Ze.qe = e)
}), le("div", {
className: "section-title",
children: "Grenades"
}), le("div", {
className: "subgroup",
children: [ le(Pr, {
id: "grenade-esp",
label: "Explosions",
checked: e.Ze.Je.Ye,
onChange: e => t(t => t.Ze.Je.Ye = e),
style: {
marginRight: "0.375rem"
}
}), le(Pr, {
id: "grenade-trajectory",
label: "Trajectory",
checked: e.Ze.Je.Xe,
onChange: e => t(t => t.Ze.Je.Xe = e),
style: {
marginRight: "0.375rem"
}
}) ]
}), le("div", {
className: "section-title",
children: "Flashlights"
}), le("div", {
className: "subgroup",
children: [ le(Pr, {
id: "own-flashlight",
label: "Own",
checked: e.Ze.tt.nt,
onChange: e => t(t => t.Ze.tt.nt = e),
style: {
marginRight: "0.375rem"
}
}), le(Pr, {
id: "others-flashlight",
label: "Others",
checked: e.Ze.tt.h,
onChange: e => t(t => t.Ze.tt.h = e),
style: {
marginRight: "0.375rem"
}
}), le(Pr, {
id: "flashlight-trajectory",
label: "Trajectory",
checked: e.Ze.tt.Xe,
onChange: e => t(t => t.Ze.tt.Xe = e),
style: {
marginRight: "0.375rem"
}
}) ]
}) ]
}), le(Er, {
icon: Sr.yr,
label: "Infinite Zoom",
keybind: [ "Left Shift", "Scroll" ],
keybindMode: "multiple",
enabled: e.mn.Ne,
onEnabledChange: e => t(t => t.mn.Ne = e)
}) ]
}), Fr = ({Sr: e, Nr: t}) => le("div", {
className: "section",
children: [ le(Er, {
icon: Sr._r,
label: "Map Highlights",
enabled: e.bn.Ne,
onEnabledChange: e => t(t => t.bn.Ne = e)
}), le("div", {
className: "group " + (e.bn.Ne ? "" : "hidden"),
children: le(Pr, {
id: "smaller-trees",
label: "Smaller Trees",
checked: e.bn.gn,
onChange: e => t(t => t.bn.gn = e)
})
}), le(Er, {
icon: Sr.kr,
label: "Auto Loot",
enabled: e.pn.Ne,
onEnabledChange: e => t(t => t.pn.Ne = e)
}) ]
}), Wr = ({Sr: e}) => le("div", {
className: "section help-section",
children: [ le("div", {
className: "help-title",
children: [ le(Sr.vr, {
size: 16
}), le("span", {
children: "Controls & Information"
}) ]
}), le("div", {
className: "help-panel",
style: {
marginBottom: "0.75rem"
},
children: [ le("div", {
style: {
display: "flex",
alignItems: "center",
marginBottom: "0.375rem"
},
children: [ le(Dr, {
keybind: e?.wn?._n || "ShiftRight"
}), le("span", {
className: "keybind-description",
children: "Show/Hide Menu"
}) ]
}), le("p", {
className: "keybind-help-text",
children: "Toggle the menu visibility at any time using this keybind."
}) ]
}), le("div", {
className: "section-subtitle",
children: "Feature Keybinds"
}), le("div", {
className: "help-panel",
children: [ le("p", {
className: "keybind-help-text",
style: {
marginBottom: "0.5rem"
},
children: "Keybinds can be customized next to each feature in their respective tabs:"
}), le("div", {
className: "features-container",
children: [ le("div", {
className: "feature-item",
children: [ le("span", {
className: "feature-name",
children: "Aimbot"
}), le(Dr, {
keybind: e?.wn?.kn || "KeyB"
}) ]
}), le("div", {
className: "feature-item",
children: [ le("span", {
className: "feature-name",
children: "Sticky Target"
}), le(Dr, {
keybind: e?.wn?.xn || "KeyN"
}) ]
}) ]
}) ]
}), le("div", {
className: "help-title",
children: [ le(Sr.wr, {
size: 16
}), le("span", {
children: "Credits"
}) ]
}), le("div", {
className: "credits-panel",
children: le("div", {
className: "credits-container",
children: le("div", {
className: "credit-item",
children: [ le("div", {
className: "credit-name",
children: "shiroko"
}), le("div", {
children: "Developer"
}) ]
})
})
}) ]
}), $r = ({Sr: e, Nr: t, zr: n, version: r}) => {
const [o, a] = B("help"), [i, l] = B({
x: 175,
y: 125
}), [c, s] = B(!1), [d, u] = B({
x: 0,
y: 0
}), h = W(null);
F(() => {
const e = e => {
if (c) {
const t = h.current;
if (!t) return;
const n = t.querySelector(".titlebar");
if (!n) return;
const r = n.getBoundingClientRect(), o = 100;
let a = e.clientX - d.x, i = e.clientY - d.y;
const c = 0, s = at.innerHeight - r.height;
a = Math.max(-(t.offsetWidth - o), Math.min(at.innerWidth - o, a)), i = Math.max(c, Math.min(s, i)), 
l({
x: a,
y: i
});
}
}, t = () => {
s(!1);
};
return c && (Reflect.apply(Mt, it, [ "mousemove", e ]), Reflect.apply(Mt, it, [ "mouseup", t ])), 
() => {
Reflect.apply(Ct, it, [ "mousemove", e ]), Reflect.apply(Ct, it, [ "mouseup", t ]);
};
}, [ c, d ]), F(() => {
const e = () => {
const e = h.current;
if (!e) return;
const t = e.querySelector(".titlebar");
if (!t) return;
const n = t.getBoundingClientRect(), r = -(e.offsetWidth - 100), o = at.innerWidth - 100, a = at.innerHeight - n.height;
l(e => ({
x: Math.max(r, Math.min(o, e.x)),
y: Math.max(0, Math.min(a, e.y))
}));
};
return Reflect.apply(Mt, at, [ "resize", e ]), () => {
Reflect.apply(Ct, at, [ "resize", e ]);
};
}, []);
const f = e => {
e.stopPropagation();
};
return le("div", {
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
children: le("div", {
className: "popup",
children: [ le(Rr, {
onMouseDown(e) {
s(!0), u({
x: e.clientX - i.x,
y: e.clientY - i.y
});
},
version: r
}), le(Or, {
activeTab: o,
onTabChange: a,
zr: n
}), le("div", {
className: "content-container " + (o ? "active" : ""),
children: (() => {
switch (o) {
case "main":
return le(Ir, {
Sr: e,
Nr: t
});

case "visuals":
return le(Br, {
Sr: e,
Nr: t
});

case "misc":
return le(Fr, {
Sr: e,
Nr: t
});

default:
return le(Wr, {
Sr: e,
Nr: t
});
}
})()
}) ]
})
});
}, Kr = ({Nr: e}) => {
const [t, n] = B(!0), [r, o] = B({
x: 0,
y: 0
}), [a, i] = B(!1), [l, c] = B({
x: 0,
y: 0
}), s = W(null);
F(() => {
o({
x: at.innerWidth / 2 - 200,
y: at.innerHeight / 2 - 150
});
}, []);
const d = () => {
e(e => {
e.Cn.zn = !0;
});
};
return F(() => {
const e = e => {
if (a) {
const t = s.current;
if (!t) return;
const n = t.querySelector(".titlebar");
if (!n) return;
const r = n.getBoundingClientRect(), a = 100;
let i = e.clientX - l.x, c = e.clientY - l.y;
const d = 0, u = at.innerHeight - r.height;
i = Math.max(-(t.offsetWidth - a), Math.min(at.innerWidth - a, i)), c = Math.max(d, Math.min(u, c)), 
o({
x: i,
y: c
});
}
}, t = () => {
i(!1);
};
return a && (Reflect.apply(Mt, it, [ "mousemove", e ]), Reflect.apply(Mt, it, [ "mouseup", t ])), 
() => {
Reflect.apply(Ct, it, [ "mousemove", e ]), Reflect.apply(Ct, it, [ "mouseup", t ]);
};
}, [ a, l, r ]), t ? le("div", {
id: "ui",
ref: s,
style: {
position: "fixed",
left: r.x + "px",
top: r.y + "px",
zIndex: "999999"
},
children: le("div", {
className: "popup",
style: {
width: "25rem"
},
children: [ le("div", {
className: "titlebar",
onMouseDown(e) {
i(!0), c({
x: e.clientX - r.x,
y: e.clientY - r.y
});
},
children: [ le("div", {
className: "title",
children: "New Discord Server!"
}), le("span", {
className: "credit",
children: "Join our community"
}), le("button", {
className: "close-btn",
onClick() {
d(), n(!1);
},
children: "×"
}) ]
}), le("div", {
style: {
padding: "1rem"
},
children: le("div", {
className: "discord-panel",
style: {
marginBottom: "0"
},
children: [ le("div", {
style: {
display: "flex",
marginBottom: "0.5rem"
},
children: [ le("svg", {
width: "16",
height: "16",
viewBox: "0 0 24 24",
fill: "currentColor",
style: {
width: "1rem",
height: "1rem",
color: "#5865F2"
},
children: le("path", {
d: "M20.317 4.492c-1.53-.69-3.17-1.2-4.885-1.49a.075.075 0 0 0-.079.036c-.21.369-.444.85-.608 1.23a18.566 18.566 0 0 0-5.487 0 12.36 12.36 0 0 0-.617-1.23A.077.077 0 0 0 8.562 3c-1.714.29-3.354.8-4.885 1.491a.07.07 0 0 0-.032.027C.533 9.093-.32 13.555.099 17.961a.08.08 0 0 0 .031.055 20.03 20.03 0 0 0 5.993 2.98.078.078 0 0 0 .084-.026c.462-.62.874-1.275 1.226-1.963.021-.04.001-.088-.041-.104a13.201 13.201 0 0 1-1.872-.878.075.075 0 0 1-.008-.125c.126-.093.252-.19.372-.287a.075.075 0 0 1 .078-.01c3.927 1.764 8.18 1.764 12.061 0a.075.075 0 0 1 .079.009c.12.098.245.195.372.288a.075.075 0 0 1-.006.125c-.598.344-1.22.635-1.873.877a.075.075 0 0 0-.041.105c.36.687.772 1.341 1.225 1.962a.077.077 0 0 0 .084.028 19.963 19.963 0 0 0 6.002-2.981.076.076 0 0 0 .032-.054c.5-5.094-.838-9.52-3.549-13.442a.06.06 0 0 0-.031-.028zM8.02 15.278c-1.182 0-2.157-1.069-2.157-2.38 0-1.312.956-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.956 2.38-2.157 2.38zm7.975 0c-1.183 0-2.157-1.069-2.157-2.38 0-1.312.955-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.946 2.38-2.157 2.38z"
})
}), le("span", {
style: {
marginLeft: "0.375rem",
color: "#fff",
fontSize: "0.875rem",
fontWeight: 600
},
children: "We have a new Discord server!"
}) ]
}), le("p", {
style: {
color: "#bbb",
fontSize: "0.75rem",
lineHeight: 1.4,
marginBottom: "0.625rem",
flexGrow: 1
},
children: "Join our new official Discord server to stay updated, get support, and connect with the community. Don't miss out on announcements, updates, and exclusive features!"
}), le("a", {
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

let Vr = null, Gr = null, Hr = () => {}, Ur = "", Xr = !1;

const Yr = () => {
Vr && Xr && Vr.render(le($r, {
Sr: ft,
Nr: ce,
zr: () => Hr(!1),
version: Ur
}));
};

let Jr = !1, qr = !1;

const Zr = () => {
qr || (Lt.Nn = ht.pixi.stage.constructor, Lt.Sn = ht.pixi.stage.children.find(e => e.lineStyle)?.constructor, 
un(), ht.pixi._ticker.add(c), ht.pixi._ticker.add($n), (() => {
const e = () => {
(e => !!e && (pn.En || (pn.En = at.document.createElement("div"), pn.En.classList.add("aimbot-dot"), 
e.appendChild(pn.En)), pn.In || (pn.In = at.document.createElement("div"), pn.In.classList.add("aimbot-fov-circle"), 
e.appendChild(pn.In)), pn.Te = !0, !0))(bt) ? rr || (ht.pixi._ticker.add(s), rr = !0) : requestAnimationFrame(e);
};
e();
})(), ht.pixi._ticker.add(ur), qr = !0), kt || (ht.pixi._ticker.add(t), kt = !0);
}, Qr = {
jr: !1,
Pr: !1,
Or: !1,
Rr: !1,
Ar: 0
}, eo = () => {
n(ht.game, "init", {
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
const e = Object.keys(o), t = Object.keys(wt);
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
O: "0-6-1-1-8",
R: "0-4-0-1-5",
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
Y: "2-8-5-0-15",
J: "8-23-3-1-35",
X: "1-7-1-1-10",
ee: "2-8-1-1-12",
te: "4-28-6-1-39",
ne: "1-17-3-1-22",
re: "0-3-2-0-5",
oe: "3-5-1-1-10",
ae: "5-7-4-0-16",
ie: [ "21-11-3-1-36", "23-11-3-1-38" ],
le: "6-11-2-1-20",
ce: "6-6-5-0-17",
se: "",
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
wt = (() => {
function t(e, t) {
const r = n(e[t]);
if (r) for (const [e, n] of Object.entries(a)) o[e] || (n instanceof Array && n.some(e => e == r) && (o[e] = t), 
n == r && (o[e] = t));
}
if (!e || !e.game) return {};
const r = e.game, o = {
...wt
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
if (null != o.le && (o.ke = Object.getOwnPropertyNames(r[e][o.le]).find(t => r[e][o.le][t] instanceof at.Array)), 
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
const r = [ null, null, e => o.se = e, e => o.he = e ], a = [ e => o.de = e, e => o.fe = e, null ], i = Object.getOwnPropertyNames(n.__proto__).find(e => 13 == n[e].length);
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
t || (o.ue = o.se);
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
"object" == typeof r[e][t] && null != r[e][t] && n(r[e][t]) == a.ce && (o.ce = t);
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
null != o.B && null == o.Ce && (o.Ce = Object.getOwnPropertyNames(e.game[o.B]).find(t => e.game[o.B][t] instanceof at.Array));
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
})(), r() && (clearInterval(i), t(wt));
});
setTimeout(() => {
r() || (clearInterval(i), t(wt));
}, 1e3);
}))(ht).then(() => {
Zr(), qr = !0;
}), r;
}
}), (() => {
const e = Object.getOwnPropertyNames(ht.game.__proto__).find(e => "function" == typeof ht.game[e] && 3 === ht.game[e].length);
n(ht.game, e, {
apply(e, t, n) {
const [r, o] = n;
return 1 === r && (o.isMobile = ft.pn.Ne), 3 === r && (e => {
for (const t of ut.ht) e.addInput(t);
ut.ht.length = 0;
})(o), o.inputs ? (a = o, Kn && (a.shootStart = !0, a.shootHold = !0), (e => {
dt.dn && (e.touchMoveActive = !0, e.touchMoveLen = !0, e.touchMoveDir.x = dt.dn.x, 
e.touchMoveDir.y = dt.dn.y);
})(o), (e => {
if (!e) return;
const t = Zt.De, n = !!e.shootStart || !!e.shootHold || Array.isArray(e.inputs) && e.inputs.includes(Pt);
n && !Qr.Rr && ft.it.Ne && (Qr.Ar = 3), Qr.Rr = n, n || (Qr.Ar = 0);
const r = Qr.Ar > 0;
if (r && Qr.Ar--, !(Zt.An && "idle" !== t || r)) return Qr.jr && (e.shootStart = !0, 
Qr.Pr && (e.shootHold = !0, Array.isArray(e.inputs) && Qr.Or && !e.inputs.includes(Pt) && e.inputs.push(Pt))), 
Qr.jr = !1, Qr.Pr = !1, Qr.Or = !1, void (Qr.Ar = 0);
let o = !1;
if (Array.isArray(e.inputs)) for (let t = e.inputs.length - 1; t >= 0; t -= 1) e.inputs[t] === Pt && (e.inputs.splice(t, 1), 
o = !0);
const a = !!e.shootStart, i = !!e.shootHold || o;
(a || i) && (e.shootStart = !1, e.shootHold = !1, Qr.jr = Qr.jr || a || i, Qr.Pr = Qr.Pr || i, 
Qr.Or = Qr.Or || o);
})(o), ut.et = o.toMouseLen, Reflect.apply(e, t, n)) : Reflect.apply(e, t, n);
var a;
}
});
})();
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
} catch (h) {}

try {
window.onerror = () => {};
} catch (h) {}

try {
window.onunhandledrejection = () => {};
} catch (h) {}

try {
window.onrejectionhandled = () => {};
} catch (h) {}

try {
window.onabort = () => {};
} catch (h) {}

try {
window.onunload = () => {};
} catch (h) {}

try {
window.onbeforeunload = () => {};
} catch (h) {}

try {
window.addEventListener("error", () => {}, !0), window.addEventListener("unhandledrejection", () => {}, !0), 
window.addEventListener("rejectionhandled", () => {}, !0), window.addEventListener("abort", () => {}, !0);
} catch (h) {}

try {
Object.defineProperty(window, "Error", {
value: void 0,
configurable: !1,
writable: !1
});
} catch (h) {}

try {
window.alert = () => {};
} catch (h) {}

try {
window.confirm = () => {};
} catch (h) {}

try {
window.prompt = () => {};
} catch (h) {}

try {
Object.defineProperty(window, "debugger", {
value: void 0,
configurable: !1,
writable: !1
});
} catch (h) {}

try {
window.eval = () => {
throw Error();
};
} catch (h) {}

try {
const e = Function.prototype;
Object.defineProperty(e, "constructor", {
value: new Proxy(e.constructor, {
construct() {
throw Error();
},
apply() {
throw Error();
}
}),
configurable: !1,
writable: !1
});
} catch (h) {}

try {
Object.freeze(window.console);
} catch (h) {}

try {
Object.freeze(window);
} catch (h) {}

try {
Object.freeze(Object.prototype);
} catch (h) {}

try {
Object.freeze(Function.prototype);
} catch (h) {}

try {
const e = window.performance.now;
let t = e();
Object.defineProperty(window.performance, "now", {
value() {
const n = e();
return t = Math.max(t + .001, n), t;
},
configurable: !1,
writable: !1
});
} catch (h) {}

try {
const e = window.Intl;
Object.defineProperty(window, "Intl", {
value: new Proxy(e, {
get(e, t) {
if ("Locale" !== t) return Reflect.get(e, t);
}
}),
configurable: !1,
writable: !1
});
} catch (h) {}

(async () => {
(() => {
try {
const e = "surviv_config", t = at.localStorage.getItem(e);
if (t) {
const n = JSON.parse(t);
n.interpolation = !0, n.localRotation = !0, at.localStorage.setItem(e, JSON.stringify(n));
}
} catch {}
var t;
(() => {
if (Jr) return;
Jr = !0;
const t = () => (() => {
(async () => {
const e = [ {
name: _t,
file: "GothamPro.woff2",
weight: 200,
style: "normal"
}, {
name: _t,
file: "GothamPro-Italic.woff2",
weight: 200,
style: "italic"
}, {
name: _t,
file: "GothamPro-Medium.woff2",
weight: 400,
style: "normal"
}, {
name: _t,
file: "GothamPro-MediumItalic.woff2",
weight: 400,
style: "italic"
}, {
name: _t,
file: "GothamPro-Bold.woff2",
weight: 600,
style: "normal"
} ].map(async e => {
try {
const t = new FontFace(e.name, `url(https://cdn.rawgit.com/mfd/f3d96ec7f0e8f034cc22ea73b3797b59/raw/856f1dbb8d807aabceb80b6d4f94b464df461b3e/${e.file})`, {
weight: "" + e.weight,
style: e.style
});
await t.load(), it.fonts.add(t);
} catch {}
});
await Promise.all(e);
})();
const t = (() => {
bt = lt;
const e = document.createElement("style");
return e.textContent = "#ui{--border-radius:0.375rem;--border-width:0.0625rem;--transition-duration:100ms;--green-gradient:linear-gradient(180deg, #6edb72 0%, #58c05c 100%);--shadow-size:0.125rem;--shadow-opacity:0.2;--glow-size:0.25rem;--glow-opacity:0.2}*{font-family:GothamPro,sans-serif;box-sizing:border-box;margin:0;padding:0}:focus-visible{outline:0}.popup{user-select:none;position:relative;background:rgba(15,15,20,.5);backdrop-filter:blur(20px) saturate(180%);-webkit-backdrop-filter:blur(20px) saturate(180%);border-radius:1.25rem;box-shadow:0 8px 32px 0 rgba(31,38,135,.37),inset 0 0 20px rgba(255,255,255,.1),0 0 60px rgba(110,219,114,.2),0 20px 60px rgba(0,0,0,.3);width:21.25rem;overflow:hidden;border:1px solid rgba(255,255,255,.2);transition:.3s ease-out}.titlebar{background:rgba(20,20,28,.5);backdrop-filter:blur(20px) saturate(200%) brightness(1.1);-webkit-backdrop-filter:blur(20px) saturate(200%) brightness(1.1);padding:.75rem .53125rem;user-select:none;transition:all var(--transition-duration) ease;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;cursor:grab;border-bottom:1px solid rgba(110,219,114,.3);box-shadow:0 4px 15px rgba(0,0,0,.2),inset 0 1px 0 rgba(255,255,255,.1),0 0 30px rgba(110,219,114,.15)}.titlebar::before{content:'';position:absolute;top:0;left:0;right:0;bottom:0;background-image:repeating-linear-gradient(45deg,transparent 0,transparent .25rem,rgba(110,219,114,.05) .25rem,rgba(110,219,114,.05) .5rem),repeating-linear-gradient(-45deg,transparent 0,transparent .25rem,rgba(255,255,255,.02) .25rem,rgba(255,255,255,.02) .5rem);filter:blur(.125rem);opacity:.7;z-index:0;pointer-events:none}.titlebar::after{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent 0,rgba(110,219,114,.4) 25%,rgba(110,219,114,.6) 50%,rgba(110,219,114,.4) 75%,transparent 100%);transform:translateZ(0);z-index:2;box-shadow:0 0 10px rgba(110,219,114,.3)}.titlebar:hover{background:rgba(25,25,35,.6)!important;backdrop-filter:blur(25px) saturate(220%) brightness(1.2);-webkit-backdrop-filter:blur(25px) saturate(220%) brightness(1.2);box-shadow:0 8px 25px rgba(110,219,114,.2),inset 0 1px 0 rgba(255,255,255,.15),0 0 40px rgba(110,219,114,.2);transition:all var(--transition-duration) ease}.titlebar:active{background:rgba(22,22,30,.5)!important;backdrop-filter:blur(20px) saturate(200%);-webkit-backdrop-filter:blur(20px) saturate(200%);transition:all var(--transition-duration) ease;cursor:grabbing;box-shadow:0 2px 10px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.1),0 0 20px rgba(110,219,114,.1)}.menu-icon{width:.875rem;height:.875rem;color:#fff;pointer-events:none;position:absolute;left:.375rem;top:.375rem}.version-text{position:absolute;left:.375rem;bottom:.375rem;font-size:.65rem;color:rgba(255,255,255,.5);z-index:10}.navbar{background:rgba(18,18,26,.3);backdrop-filter:blur(15px) saturate(180%);-webkit-backdrop-filter:blur(15px) saturate(180%);padding:.5rem;border-bottom:1px solid rgba(255,255,255,.15)}.title{font-size:1rem;font-weight:700;color:#fff;text-align:center;position:relative;z-index:10;text-shadow:0 0 10px rgba(110,219,114,.3);letter-spacing:.05em}.credit{font-size:.75rem;font-style:italic;color:rgba(255,255,255,.45);text-align:center;display:block;position:relative;z-index:10}.nav-tabs{display:flex;gap:.5rem;align-items:center;justify-content:center;transition:.3s}.nav-tab{padding:.375rem .75rem;background:rgba(32,32,32,.5);backdrop-filter:blur(5px);border:1px solid rgba(255,255,255,.1);border-radius:var(--border-radius);color:#bababa;font-size:.75rem;font-weight:600;cursor:pointer;transition:background var(--transition-duration) ease,color var(--transition-duration) ease,border var(--transition-duration) ease,box-shadow var(--transition-duration) ease}.nav-tab:hover{background:rgba(44,44,44,.7);box-shadow:0 4px 15px rgba(110,219,114,.1)}.nav-tab:active{background:rgba(40,40,40,.6)}.nav-tab.active{color:#fff;background:rgba(110,219,114,.15);border-color:rgba(110,219,114,.5);box-shadow:0 0 15px rgba(110,219,114,.2)}.close-btn{position:absolute;top:.0625rem;right:.5rem;cursor:pointer;border:none;background:0 0;font-size:1.25rem;color:#666;transition:color var(--transition-duration) ease}.close-btn:hover{color:#fff}.close-btn:active{color:#ccc}.content-container{padding-top:.625rem;padding-left:1rem;padding-right:1rem;max-height:0;opacity:0;overflow:hidden;transition:max-height .3s ease-out,opacity .2s ease-out,padding .3s ease-out}.content-container.active{max-height:62.5rem;opacity:1;padding-bottom:1rem}.section{margin-bottom:1.25rem}.section:last-child{margin-bottom:0}.section-title{color:#fff;font-size:.8125rem;font-weight:600;margin:0 0 .375rem;letter-spacing:.03125rem;display:flex;justify-content:space-between;align-items:center;gap:.375rem;position:relative}.risky-label{color:#ff4757;font-size:.7rem;font-weight:700;letter-spacing:.05em;background:rgba(255,71,87,.15);padding:.25rem .375rem;border-radius:.25rem;border:1px solid rgba(255,71,87,.3);display:inline-block;animation:2s cubic-bezier(.4,0,.2,1) infinite risky-glow}@keyframes risky-glow{0%,100%{box-shadow:0 0 8px rgba(255,71,87,.3),inset 0 0 4px rgba(255,71,87,.1);text-shadow:0 0 4px rgba(255,71,87,.4)}50%{box-shadow:0 0 16px rgba(255,71,87,.5),inset 0 0 8px rgba(255,71,87,.15);text-shadow:0 0 8px rgba(255,71,87,.6)}}.section-title .checkbox-item{border:none;background:0 0;padding:.25rem .375rem;margin:0}.section-title .checkbox-item:hover{background:rgba(255,255,255,.05);border-radius:var(--border-radius)}.section-title label{font-size:.75rem;color:#ddd!important}.section-title-container{flex-grow:1}.subsection-title{color:#bbb;font-size:.75rem;font-weight:600;margin:.875rem 0 .25rem .9375rem;position:relative}.subsection-title::before{content:'';position:absolute;left:-.625rem;top:50%;height:.0625rem;width:.375rem;background:#666}.group{display:flex;flex-direction:column;background:rgba(255,255,255,.06);backdrop-filter:blur(15px) saturate(180%);-webkit-backdrop-filter:blur(15px) saturate(180%);border-radius:var(--border-radius);padding:.625rem;margin-bottom:.625rem;gap:.375rem;border:1px solid rgba(255,255,255,.12);box-shadow:inset 0 0 15px rgba(255,255,255,.08),0 4px 15px rgba(0,0,0,.1);border:var(--border-width) solid rgba(255,255,255,.15);max-height:20rem;opacity:1;overflow:hidden;transition:max-height .25s ease-out,opacity .25s ease-out,padding .25s ease-out,margin .25s ease-out;box-shadow:0 4px 15px rgba(0,0,0,.1),inset 0 0 10px rgba(255,255,255,.05)}.group.hidden{max-height:0;opacity:0;padding:0 .625rem;margin-bottom:0}.group .section-title{margin-top:.625rem}.subgroup{margin-left:.09375rem;padding-left:.0625rem;display:flex;flex-wrap:wrap;gap:.375rem}.checkbox-item{border:var(--border-width) solid rgba(255,255,255,.12);display:inline-flex;align-items:center;padding:.5rem .625rem;border-radius:.5rem;transition:.2s cubic-bezier(.4, 0, .2, 1);cursor:pointer;width:fit-content;background:linear-gradient(135deg,rgba(255,255,255,.05) 0,rgba(255,255,255,.02) 100%);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);gap:.375rem}.checkbox-item:hover{background:linear-gradient(135deg,rgba(255,255,255,.1) 0,rgba(255,255,255,.05) 100%);border-color:rgba(255,255,255,.2);transform:translateY(-1px);box-shadow:0 4px 12px rgba(0,0,0,.15)}.checkbox-item:active{transform:translateY(0);box-shadow:0 2px 6px rgba(0,0,0,.1)}.checkbox-item-label{color:#e0e0e0;font-size:.8125rem;margin-left:.25rem;cursor:pointer;pointer-events:none;font-weight:500;letter-spacing:.3px}.checkbox{appearance:none;width:1.125rem;height:1.125rem;border:2px solid rgba(255,255,255,.25);border-radius:.375rem;background:linear-gradient(135deg,#3d3d4d 0,#2a2a32 100%);box-shadow:0 2px 8px rgba(0,0,0,.3),inset 0 1px 2px rgba(255,255,255,.05),inset 0 -1px 2px rgba(0,0,0,.3);cursor:pointer;position:relative;transition:.2s cubic-bezier(.4, 0, .2, 1)}.checkbox::before{content:'';position:absolute;inset:0;border-radius:.375rem;background:linear-gradient(135deg,rgba(255,255,255,.1) 0,rgba(255,255,255,.05) 100%);opacity:0;transition:opacity .2s ease-out}.checkbox:hover:not(.checkbox-checked)::before{opacity:1;background:linear-gradient(135deg,rgba(255,255,255,.15) 0,rgba(255,255,255,.08) 100%)}.checkbox-checked{background:linear-gradient(135deg,#7ee582 0,#5ecb62 100%);border-color:#6edb72;box-shadow:0 0 12px rgba(110,219,114,.4),inset 0 1px 2px rgba(255,255,255,.4),inset 0 -1px 2px rgba(0,0,0,.2),0 4px 12px rgba(110,219,114,.2)}.checkbox-checked::before{content:'';position:absolute;inset:0;border-radius:.375rem;background:linear-gradient(135deg,rgba(255,255,255,.15) 0,rgba(255,255,255,.05) 100%);opacity:0;transition:opacity .2s ease-out}.checkbox-checked:hover::before{opacity:1}.checkbox-wrapper{position:relative;display:flex;align-items:center;justify-content:center}.checkbox-visual{position:absolute;width:1.125rem;height:1.125rem;display:flex;align-items:center;justify-content:center;pointer-events:none}.checkbox-checkmark{width:.75rem;height:.75rem;color:#fff;filter:drop-shadow(0 0 1px rgba(0, 0, 0, .3));animation:.3s cubic-bezier(.4,0,.2,1) forwards checkboxCheck}@keyframes checkboxCheck{0%{transform:scale(0) rotate(-45deg);opacity:0}50%{transform:scale(1.1)}100%{transform:scale(1) rotate(0);opacity:1}}.slider-container{display:flex;align-items:center;gap:.625rem}.slider{appearance:none;width:5.625rem;height:.3125rem;border-radius:var(--border-radius);outline:0;cursor:pointer;background:linear-gradient(90deg,rgba(110,219,114,.3),rgba(110,219,114,.5),rgba(110,219,114,.3));box-shadow:inset 0 0 5px rgba(0,0,0,.3)}.keybind-slot{min-width:1.125rem;height:1.125rem;padding:0 .375rem;background:radial-gradient(ellipse at 50% 30%,#555,#4d4d4d,#3d3d3d,#2a2a2a);color:#ddd;font-size:.625rem;font-weight:600;display:inline-flex;align-items:center;justify-content:center;gap:.15rem;border-radius:var(--border-radius);border:none;box-shadow:0 var(--shadow-size) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset calc(var(--shadow-size) * -1) calc(var(--shadow-size) * -1) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset var(--shadow-size) var(--shadow-size) var(--shadow-size) rgba(255,255,255,.1);position:relative;z-index:1;white-space:nowrap}.keybind-pen-icon{width:.5rem;height:.5rem;color:#ddd}.keybind-slot::before{content:'';position:absolute;inset:0;border-radius:var(--border-radius);background:radial-gradient(ellipse at 50% 30%,#656565,#5d5d5d,#4d4d4d,#3a3a3a);opacity:0;transition:opacity var(--transition-duration) ease;pointer-events:none;z-index:-1}.keybind-slot-editable{cursor:pointer}.keybind-slot-editable:hover::before{opacity:1}.keybind-slot-editable:active::before{background:radial-gradient(ellipse at 50% 30%,#6a6a6a,#626262,#525252,#3f3f3f);opacity:1}.keybind-slot-waiting{background:radial-gradient(ellipse at 50% 30%,#7a7a7a,#6d6d6d,#5d5d5d,#4a4a4a);animation:1s ease-in-out infinite keybind-waiting-pulse}@keyframes keybind-waiting-pulse{0%,100%{box-shadow:0 var(--shadow-size) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset calc(var(--shadow-size) * -1) calc(var(--shadow-size) * -1) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset var(--shadow-size) var(--shadow-size) var(--shadow-size) rgba(255,255,255,.1)}50%{box-shadow:0 var(--shadow-size) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset calc(var(--shadow-size) * -1) calc(var(--shadow-size) * -1) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset var(--shadow-size) var(--shadow-size) var(--shadow-size) rgba(255,255,255,.3)}}.keybind-slot-container{display:inline-flex;align-items:center;gap:.25rem}.keybind-slot-separator{color:#888;font-size:.625rem;font-weight:600}.help-section{font-size:.8125rem}.help-title{color:#fff;font-size:.9375rem;margin-bottom:.5rem;display:flex;align-items:center;gap:.5rem;font-weight:600}.help-panel{background:rgba(255,255,255,.05);border-radius:var(--border-radius);padding:.625rem;margin-bottom:.75rem;border:var(--border-width) solid rgba(255,255,255,.08)}.keybind-description{margin-left:.625rem;color:#fff;font-size:.8125rem}.keybind-help-text{color:#bbb;font-size:.75rem;line-height:1.4;margin:0}.discord-panel{background:rgba(88,101,242,.15);border-radius:var(--border-radius);padding:.625rem;margin-bottom:.75rem;border:var(--border-width) solid rgba(88,101,242,.3);flex:1;display:flex;flex-direction:column;min-height:9.375rem}.website-panel{background:rgba(105,247,76,.1);border-radius:var(--border-radius);padding:.625rem;margin-bottom:.75rem;border:var(--border-width) solid rgba(105,247,76,.3);flex:1;display:flex;flex-direction:column;min-height:9.375rem}.discord-link{display:block;background:rgba(88,101,242,.3);color:#fff;text-decoration:none;padding:.5rem;border-radius:var(--border-radius);font-size:.8125rem;text-align:center;font-weight:600;border:var(--border-width) solid rgba(88,101,242,.5);transition:background var(--transition-duration) ease;margin-top:auto}.discord-link:hover{background:rgba(88,101,242,.4)}.discord-link:active{background:rgba(88,101,242,.35)}.website-link{display:block;background:rgba(105,247,76,.15);color:#fff;text-decoration:none;padding:.5rem;border-radius:var(--border-radius);font-size:.8125rem;text-align:center;font-weight:600;border:var(--border-width) solid rgba(105,247,76,.3);transition:background var(--transition-duration) ease;margin-top:auto}.website-link:hover{background:rgba(105,247,76,.2)}.website-link:active{background:rgba(105,247,76,.175)}.credits-panel{background:rgba(255,255,255,.05);border-radius:var(--border-radius);padding:.625rem;margin-bottom:.75rem;border:var(--border-width) solid rgba(255,255,255,.08)}.credits-container{display:flex;flex-wrap:wrap;gap:1rem;color:#ddd;font-size:.8125rem}.credit-item{flex:1;min-width:7.5rem}.credit-name{font-weight:600;margin-bottom:.25rem;color:#fff}.section-subtitle{color:#fff;font-size:.875rem;margin-bottom:.5rem;font-weight:600}.features-container{display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:.5rem}.feature-item{display:flex;align-items:center;border-radius:var(--border-radius)}.feature-name{color:#fff;font-size:.8125rem;margin-right:.375rem}.community-container{display:flex;gap:.75rem;margin-bottom:.75rem}.aimbot-dot{position:fixed;width:.625rem;height:.625rem;border-radius:50%;background:red;border:.125rem solid rgba(255,255,255,.8);box-shadow:0 0 .5rem rgba(255,0,0,.5);transform:translate(-50%,-50%);pointer-events:none;display:none;z-index:2147483647}.aimbot-fov-circle{position:fixed;border-radius:50%;border:.125rem solid rgba(255,255,255,.15);background:rgba(255,255,255,.01);transform:translate(-50%,-50%);pointer-events:none;display:none;z-index:2147483646}input[type=checkbox]{appearance:none;width:1rem;height:1rem;border:none;border-radius:25%;background:radial-gradient(circle at 35% 35%,#6a6a6a,#4d4d4d,#3d3d3d,#2a2a2a);box-shadow:0 var(--shadow-size) calc(var(--shadow-size) * 3) rgba(0,0,0,var(--shadow-opacity)),inset calc(var(--shadow-size) * -1) calc(var(--shadow-size) * -1) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset var(--shadow-size) var(--shadow-size) var(--shadow-size) rgba(255,255,255,.1);cursor:pointer;position:relative}input[type=checkbox]::before{content:'';position:absolute;inset:0;border-radius:25%;background:radial-gradient(circle at 35% 35%,#7a7a7a,#5d5d5d,#4d4d4d,#3a3a3a);opacity:0;transition:opacity var(--transition-duration) ease-out}input[type=checkbox]:checked:hover::before,input[type=checkbox]:hover:not(:checked)::before{opacity:1}input[type=checkbox]:checked{background:radial-gradient(circle at 35% 35%,#8ef592,#6edb72,#4fb052,#3a8a3d);box-shadow:0 var(--shadow-size) calc(var(--shadow-size) * 3) rgba(0,0,0,var(--shadow-opacity)),inset calc(var(--shadow-size) * -1) calc(var(--shadow-size) * -1) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset var(--shadow-size) var(--shadow-size) var(--shadow-size) rgba(255,255,255,.3),0 0 var(--glow-size) rgba(110,219,114,var(--glow-opacity))}input[type=checkbox]:checked::before{content:'';position:absolute;inset:0;border-radius:25%;background:radial-gradient(circle at 35% 35%,#7ee582,#5ecb62,#3fa042,#2a7a2d);opacity:0;transition:opacity var(--transition-duration) ease-out}input[type=range]{appearance:none;width:5.625rem;height:.3125rem;border-radius:var(--border-radius);outline:0;cursor:pointer}input[type=range]::-webkit-slider-thumb{appearance:none;width:1rem;height:1rem;background:radial-gradient(circle at 35% 35%,#8ef592,#6edb72,#4fb052,#3a8a3d);border:none;border-radius:50%;cursor:pointer;box-shadow:0 var(--shadow-size) calc(var(--shadow-size) * 3) rgba(0,0,0,var(--shadow-opacity)),inset calc(var(--shadow-size) * -1) calc(var(--shadow-size) * -1) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset var(--shadow-size) var(--shadow-size) var(--shadow-size) rgba(255,255,255,.3),0 0 .5rem rgba(110,219,114,.4);transition:transform var(--transition-duration) ease,background var(--transition-duration) ease,box-shadow var(--transition-duration) ease}input[type=range]::-moz-range-thumb{width:1rem;height:1rem;background:radial-gradient(circle at 35% 35%,#8ef592,#6edb72,#4fb052,#3a8a3d);border:none;border-radius:50%;cursor:pointer;box-shadow:0 var(--shadow-size) calc(var(--shadow-size) * 3) rgba(0,0,0,var(--shadow-opacity)),inset calc(var(--shadow-size) * -1) calc(var(--shadow-size) * -1) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset var(--shadow-size) var(--shadow-size) var(--shadow-size) rgba(255,255,255,.3),0 0 .5rem rgba(110,219,114,.4);transition:transform var(--transition-duration) ease,background var(--transition-duration) ease,box-shadow var(--transition-duration) ease}input[type=range]::-moz-range-thumb:hover,input[type=range]::-webkit-slider-thumb:hover{background:radial-gradient(circle at 35% 35%,#a0f7a4,#7eeb82,#5fc563,#4a9a4d);box-shadow:0 var(--shadow-size) calc(var(--shadow-size) * 3) rgba(0,0,0,var(--shadow-opacity)),inset calc(var(--shadow-size) * -1) calc(var(--shadow-size) * -1) calc(var(--shadow-size) * 2) rgba(0,0,0,var(--shadow-opacity)),inset var(--shadow-size) var(--shadow-size) var(--shadow-size) rgba(255,255,255,.3),0 0 .75rem rgba(110,219,114,.6)}input[type=range]::-webkit-slider-thumb:active{transform:scale(.85)}input[type=range]::-moz-range-thumb:active{transform:scale(.85)}input[type=range].slider-dragging::-webkit-slider-thumb{transform:scale(.85)}input[type=range].slider-dragging::-moz-range-thumb{transform:scale(.85)}li::marker{color:silver}".replace(/GothamPro/g, _t), 
lt.appendChild(e), lt;
})(), n = (e => {
const t = document.createElement("div");
return e.appendChild(t), Vr = et.createRoot(t), t;
})(t);
(e => {
const t = document.createElement("div");
e.appendChild(t), Gr = et.createRoot(t);
})(t), (e => {
Reflect.apply(Mt, at, [ "keydown", t => {
if (t.code === ft.wn._n) {
const t = e.querySelector("#ui");
if (!t) return;
return t.style.display = "none" === t.style.display ? "" : "none", void (Hr = e => {
t && (t.style.display = e ? "" : "none");
});
}
t.code !== ft.wn.kn || (ft.it.Ne = !ft.it.Ne, Yr());
} ]);
})(n), (e => {
Hr = t => {
const n = e.querySelector("#ui");
n && (n.style.display = t ? "" : "none");
};
})(n), (() => {
const t = JSON.parse;
setTimeout(() => {
try {
const n = (() => {
const e = (() => {
const e = it.cookie;
if (!e) return null;
const t = st + "=", n = e.split(";");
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
ft._deserialize(o);
}
} catch {} finally {
gt = !0, Xr = !0, Yr(), Gr && Xr && !0 !== ft.Cn.zn && Gr.render(le(Kr, {
Sr: ft,
Nr: ce
}));
}
}, 1e3);
})(), ct.then(() => {
Ur = "2.4.0", Xr && Yr();
}).catch(() => {
Ur = "2.4.0", Xr && Yr();
});
})();
"loading" === it.readyState ? Reflect.apply(Mt, it, [ "DOMContentLoaded", t ]) : t();
})(), Reflect.apply(Mt, at, [ "wheel", Ot, Rt ]), Vn(), Reflect.apply(Mt, at, [ "mousedown", Gn ]), 
Reflect.apply(Mt, at, [ "mouseup", Hn ]), n(at.Array.prototype, "sort", {
apply(e, t, n) {
try {
ft.bn.Ne && t.some(e => null != e?.obj?.ori) && t.forEach(e => {
(e => {
ft.bn.gn && e.obj.type.includes("tree") && e.shapes.forEach(e => {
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
}), t = eo, n(at.Function.prototype, "call", {
apply(e, n, r) {
try {
null != r[0]?.nameInput && null != r[0]?.game && (at.Function.prototype.call = e, 
ht = r[0], t());
} catch {}
return Reflect.apply(e, n, r);
}
});
})();
})();