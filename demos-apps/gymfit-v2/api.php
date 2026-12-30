<?php
/* GymFit, entrada de socios (demostración). Cada visita recibe su propia copia de la lista inventada ("sala"). */
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');
header('X-Content-Type-Options: nosniff');
date_default_timezone_set('America/Costa_Rica');
ini_set('display_errors', '0');

function sal(array $o, int $c = 200): never { http_response_code($c); echo json_encode($o, JSON_UNESCAPED_UNICODE); exit; }
function mal(string $e, array $x = [], int $c = 200): never { sal(['error' => $e] + $x, $c); }
set_exception_handler(function ($e) { error_log('gymfit: ' . $e->getMessage()); if (!headers_sent()) mal('Algo falló. Pruebe otra vez', ['cod' => $e->getLine()], 500); });

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') mal('Solo POST', [], 405);
if (!str_starts_with($_SERVER['CONTENT_TYPE'] ?? '', 'application/json')) mal('Formato', [], 415);
$crudo = file_get_contents('php://input', false, null, 0, 4097);
if (strlen($crudo) > 4096) mal('Muy largo', [], 413);
$E = json_decode($crudo, true);
if (!is_array($E)) mal('Formato', [], 400);
$ent = fn(string $k): string => isset($E[$k]) && is_scalar($E[$k]) ? trim((string)$E[$k]) : '';

/* ---- datos fuera de la carpeta pública si se puede ---- */
function carpeta(): string {
  $a = dirname(__DIR__, 3) . '/gymfit-datos';
  if (getenv('GYMFIT_DATOS')) $a = getenv('GYMFIT_DATOS');
  if (@is_dir($a) || @mkdir($a, 0700)) if (@is_writable($a)) return $a;
  $b = __DIR__ . '/datos';
  if (!is_dir($b)) mkdir($b, 0700);
  if (!is_file("$b/.htaccess")) file_put_contents("$b/.htaccess", "Require all denied\n");
  return $b;
}
$dir = carpeta();
$pf = "$dir/pimienta.php";
if (!is_file($pf) && ($fh = @fopen($pf, 'x'))) { fwrite($fh, "<?php return '" . bin2hex(random_bytes(32)) . "';"); fclose($fh); @chmod($pf, 0600); }
define('PIM', require $pf);
if (!is_string(PIM) || strlen(PIM) !== 64) mal('Algo falló. Pruebe otra vez', [], 500);
/* el nombre lleva parte de la pimienta: aunque la carpeta quedara visible, no se adivina */
$db = new PDO("sqlite:$dir/g-" . substr(hash('sha256', PIM . 'db'), 0, 24) . '.sqlite', null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, PDO::ATTR_TIMEOUT => 5]);
$db->exec('CREATE TABLE IF NOT EXISTS sala(id INTEGER PRIMARY KEY, llave TEXT UNIQUE, reg TEXT UNIQUE, uso INTEGER);
CREATE TABLE IF NOT EXISTS socio(id INTEGER PRIMARY KEY, sala INTEGER, num TEXT, n TEXT, tel TEXT, ced TEXT, clave TEXT, nueva INTEGER, plan TEXT, vence TEXT, ingreso TEXT, v INTEGER, w TEXT, ant INTEGER, pts INTEGER, gana INTEGER, meses INTEGER, est TEXT, f REAL, peso TEXT, marcas TEXT, rut TEXT, dia TEXT, sem INTEGER, pago INTEGER DEFAULT 0, link TEXT, lexp INTEGER, UNIQUE(sala,tel), UNIQUE(sala,num));
CREATE INDEX IF NOT EXISTS sl ON socio(link);
CREATE TABLE IF NOT EXISTS ses(t TEXT PRIMARY KEY, socio INTEGER, exp INTEGER);
CREATE TABLE IF NOT EXISTS freno(k TEXT PRIMARY KEY, n INTEGER, hasta INTEGER)');
$q = function (string $s, array $p = []) use ($db) { $r = $db->prepare($s); $r->execute($p); return $r; };
$H = fn(string $s): string => hash_hmac('sha256', $s, PIM);
$tk = fn(): string => rtrim(strtr(base64_encode(random_bytes(16)), '+/', '-_'), '=');
$hoy = date('Y-m-d'); $ya = time();

function tope(string $k, int $max, int $seg): void {
  global $q, $ya;
  $q('INSERT INTO freno VALUES(?,1,?) ON CONFLICT(k) DO UPDATE SET n=CASE WHEN hasta<? THEN 1 ELSE n+1 END, hasta=CASE WHEN hasta<? THEN ? ELSE hasta END', [$k, $ya + $seg, $ya, $ya, $ya + $seg]);
  if ($q('SELECT n FROM freno WHERE k=?', [$k])->fetchColumn() > $max) mal('Muchos intentos seguidos. Espere unos minutos', [], 429);
}
$ip = substr($H('ip' . ($_SERVER['REMOTE_ADDR'] ?? '')), 0, 20);
tope("t$ip", 900, 600);

/* ---- lista inventada ---- */
function semilla(): array {
  $m = fn(int $d): string => date('Y-m-d', strtotime(($d < 0 ? $d : "+$d") . ' days'));
  $i = fn(int $me): string => date('Y-m-d', strtotime("-$me months"));
  $x = is_file(__DIR__ . '/ejemplo.php') ? require __DIR__ . '/ejemplo.php' : ['tel' => '88880004', 'ced' => '0004', 'clave' => '1234'];
  /* num, nombre, plan, visitas, semana, estado, vence, ingreso, mes pasado, puntos, canjeado, meses seguidos, fuerza, peso, tel, cédula, clave */
  return [
    ['04812', 'Andrés Vargas', 'Mensual', 16, '0111110', 'ok', $m(3), $i(33), 12, 640, 0, 9, 1.0, [84, 82.6, 81.5, 80.2, 79.6, 78.4], $x['tel'], $x['ced'], $x['clave']],
    ['04790', 'Laura Solís', 'Mensual', 20, '1101111', 'hoy', $m(0), $i(14), 17, 900, 300, 7, .6, null, '88880003', '0003', '1234'],
    ['04655', 'Esteban Rojas', 'Mensual', 9, '0100100', 'hoy', $m(0), $i(19), 11, 260, 0, 4, .9, null, '88880002', '4321', null],
    ['04411', 'Kevin Rojas', 'Mensual', 2, '0000000', 'debe', $m(-12), $i(22), 8, 120, 0, 0, .8, null, '88880005', '0005', null],
    ['04702', 'Pablo Mora', '3 meses', 18, '1110110', 'ok', $m(40), $i(17), 18, 820, 500, 11, 1.3, null, '88880006', '0006', null],
    ['04901', 'Sofía Méndez', 'Prueba', 4, '0010110', 'pru', $m(0), $m(-6), 0, 80, 0, 0, .4, null, '88880007', '0007', null],
    ['04388', 'María Peña', 'Mensual', 22, '1111101', 'ok', $m(21), $i(26), 20, 1140, 800, 26, .7, [66, 65.2, 64.8, 64.1, 63.5, 63], '88880001', '0001', '1234'],
    ['04533', 'Rosa Quirós', 'Mensual', 7, '0010010', 'hoy', $m(0), $i(20), 9, 180, 0, 3, .5, null, '88880008', '0008', null],
    ['04820', 'Diego Castro', '3 meses', 13, '1010110', 'ok', $m(50), $i(5), 10, 420, 0, 5, 1.1, null, '88880009', '0009', null],
    ['04599', 'Daniela Brenes', 'Mensual', 3, '0000000', 'debe', $m(-9), $i(18), 9, 140, 0, 0, .5, null, '88880010', '0010', null],
  ];
}
function sembrar(int $sala): void {
  global $q, $H, $hoy;
  foreach (semilla() as $k => $s) $q('INSERT INTO socio(sala,num,n,plan,v,w,est,vence,ingreso,ant,pts,gana,meses,f,peso,tel,ced,clave,nueva,marcas,rut,dia,sem) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,1,?,?,?,?)',
    [$sala, $s[0], $s[1], $s[2], $s[3], $s[4], $s[5], $s[6], $s[7], $s[8], $s[9], $s[10], $s[11], $s[12], json_encode($s[13]), $s[14], $H("c$sala|{$s[14]}|{$s[15]}"), $s[16] === null ? null : $H("k$sala|{$s[14]}|{$s[16]}"), '{}', '', $hoy, $k]);
}
/* al cambiar el día: la lista de ejemplo se mantiene fresca y los registrados corren su semana */
function alDia(int $sala): void {
  global $q, $hoy;
  $S = semilla();
  foreach ($q('SELECT * FROM socio WHERE sala=? AND dia<>?', [$sala, $hoy])->fetchAll() as $s) {
    $d = max(1, (int)round((strtotime($hoy) - strtotime($s['dia'])) / 86400));
    if ($s['sem'] !== null) $q('UPDATE socio SET w=?, vence=?, dia=? WHERE id=?', [$S[$s['sem']][4], $s['pago'] ? $s['vence'] : $S[$s['sem']][6], $hoy, $s['id']]);
    else $q('UPDATE socio SET w=?, v=?, ant=?, dia=? WHERE id=?', [substr($s['w'] . str_repeat('0', min(7, $d)), -7), substr($s['dia'], 0, 7) === substr($hoy, 0, 7) ? $s['v'] : 0, substr($s['dia'], 0, 7) === substr($hoy, 0, 7) ? $s['ant'] : $s['v'], $hoy, $s['id']]);
  }
}
function est(array $s): string {
  global $hoy;
  if ($s['vence'] < $hoy) return 'debe';
  if ($s['plan'] === 'Prueba') return 'pru';
  return $s['vence'] === $hoy ? 'hoy' : 'ok';
}
function cara(array $s): array {
  global $q, $hoy;
  $r = $q('SELECT reg FROM sala WHERE id=?', [$s['sala']])->fetchColumn();
  return ['n' => $s['n'], 'num' => $s['num'], 'plan' => $s['plan'], 'vence' => $s['vence'], 'ingreso' => $s['ingreso'], 'v' => (int)$s['v'], 'w' => $s['w'], 'ant' => (int)$s['ant'], 'pts' => (int)$s['pts'], 'gana' => (int)$s['gana'], 'meses' => (int)$s['meses'], 'est' => est($s), 'f' => (float)$s['f'], 'peso' => json_decode($s['peso'] ?? 'null'), 'marcas' => json_decode($s['marcas'] ?: '{}'), 'rut' => $s['rut'] === $hoy, 'reg' => $r,
    'pos' => 1 + (int)$q('SELECT COUNT(*) FROM socio WHERE sala=? AND v>?', [$s['sala'], $s['v']])->fetchColumn()];
}
function lista(int $sala): array {
  global $q; $o = [];
  foreach ($q('SELECT * FROM socio WHERE sala=? ORDER BY (sem IS NULL) DESC, CASE WHEN sem IS NULL THEN -id ELSE sem END', [$sala]) as $s) $o[] = ['n' => $s['n'], 's' => $s['num'], 'p' => $s['plan'], 'v' => (int)$s['v'], 'w' => $s['w'], 'e' => est($s), 'i' => $s['ingreso'], 'nu' => $s['sem'] === null];
  return $o;
}
$salaDe = function () use ($ent, $q, $H, $ya): array {
  $r = null;
  if ($ent('llave') !== '') $r = $q('SELECT * FROM sala WHERE llave=?', [$H($ent('llave'))])->fetch();
  elseif ($ent('reg') !== '') $r = $q('SELECT * FROM sala WHERE reg=?', [$ent('reg')])->fetch();
  if (!$r) mal('sala');
  $q('UPDATE sala SET uso=? WHERE id=?', [$ya, $r['id']]); alDia((int)$r['id']);
  return $r;
};
$duenno = function () use ($ent, $salaDe): array { if ($ent('llave') === '') mal('sala'); return $salaDe(); };
$yo = function () use ($ent, $q, $H, $ya): array {
  $s = $q('SELECT s.* FROM ses JOIN socio s ON s.id=ses.socio WHERE ses.t=? AND ses.exp>?', [$H('s' . $ent('ses')), $ya])->fetch();
  if (!$s) mal('sesion');
  alDia((int)$s['sala']); $q('UPDATE sala SET uso=? WHERE id=?', [$ya, $s['sala']]);
  return $q('SELECT * FROM socio WHERE id=?', [$s['id']])->fetch();
};
$abre = function (int $id) use ($q, $H, $tk, $ya): string { $t = $tk(); $q('INSERT INTO ses VALUES(?,?,?)', [$H("s$t"), $id, $ya + 90 * 86400]); return $t; };
$tel = preg_replace('/\D/', '', $ent('tel')); if (strlen($tel) === 11 && str_starts_with($tel, '506')) $tel = substr($tel, 3);
$pin = $ent('pin');
$pinOk = fn() => preg_match('/^\d{4}$/D', $pin) === 1;
$vuelve = fn(int $id): array => cara($q('SELECT * FROM socio WHERE id=?', [$id])->fetch());

$db->exec('BEGIN IMMEDIATE');
register_shutdown_function(function () use ($db) { try { $db->exec('COMMIT'); } catch (Throwable $e) {} });

switch ($ent('a')) {
  case 'abrir': /* el dueño de esta copia */
    if ($ent('llave') !== '') { $r = $q('SELECT * FROM sala WHERE llave=?', [$H($ent('llave'))])->fetch(); if ($r) { $q('UPDATE sala SET uso=? WHERE id=?', [$ya, $r['id']]); sal(['reg' => $r['reg']]); } }
    tope("n$ip", 60, 3600);
    if (random_int(0, 9) === 0) { $v = $ya - 45 * 86400; $q('DELETE FROM ses WHERE exp<? OR socio IN(SELECT id FROM socio WHERE sala IN(SELECT id FROM sala WHERE uso<?))', [$ya, $v]); $q('DELETE FROM socio WHERE sala IN(SELECT id FROM sala WHERE uso<?)', [$v]); $q('DELETE FROM sala WHERE uso<?', [$v]); $q('DELETE FROM freno WHERE hasta<?', [$ya]); }
    $l = $tk(); $r = substr(strtr($tk(), '-_', 'xy'), 0, 14);
    $q('INSERT INTO sala(llave,reg,uso) VALUES(?,?,?)', [$H($l), $r, $ya]); sembrar((int)$db->lastInsertId());
    sal(['llave' => $l, 'reg' => $r]);
  case 'entrar':
    $r = $salaDe();
    if (strlen($tel) !== 8) mal('Escriba su número de 8 dígitos');
    if (!$pinOk()) mal('La clave son 4 números');
    tope("e$ip", 80, 600);
    $k = substr($H("i{$r['id']}|$tel"), 0, 24);
    $f = $q('SELECT * FROM freno WHERE k=?', [$k])->fetch();
    if ($f && $f['hasta'] > $ya && $f['n'] >= 5) mal('bloqueo', ['seg' => $f['hasta'] - $ya]);
    $s = $q('SELECT * FROM socio WHERE sala=? AND tel=?', [$r['id'], $tel])->fetch();
    $a = $H("k{$r['id']}|$tel|$pin"); $b = $H("c{$r['id']}|$tel|$pin");
    $c1 = $s && $s['clave'] !== null && hash_equals($s['clave'], $a); $c2 = $s && $s['nueva'] && $s['ced'] !== null && hash_equals($s['ced'], $b);
    /* el socio de ejemplo siempre abre con sus datos de muestra, aunque ya haya creado otra clave */
    if ($s && $s['sem'] !== null && (int)$s['sem'] === 0) { $x = semilla()[0]; if (hash_equals($x[16], $pin)) $c1 = true; elseif (!$c1 && hash_equals($x[15], $pin)) $c2 = true; }
    if (!$c1 && !$c2) {
      $n = $f && $f['hasta'] > $ya ? $f['n'] + 1 : 1;
      $q('INSERT INTO freno VALUES(?,?,?) ON CONFLICT(k) DO UPDATE SET n=excluded.n, hasta=excluded.hasta', [$k, $n, $ya + 300]);
      if ($n >= 5) mal('bloqueo', ['seg' => 300]);
      mal('no', ['quedan' => 5 - $n]);
    }
    $q('DELETE FROM freno WHERE k=?', [$k]);
    sal(['ses' => $abre((int)$s['id']), 's' => $vuelve((int)$s['id']), 'crear' => !$c1]);
  case 'clave':
    $s = $yo(); if (!$pinOk()) mal('La clave son 4 números');
    if ($s['ced'] !== null && hash_equals($s['ced'], $H("c{$s['sala']}|{$s['tel']}|$pin"))) mal('Escoja otra, esa es la de su cédula');
    $q('UPDATE socio SET clave=?, nueva=0 WHERE id=?', [$H("k{$s['sala']}|{$s['tel']}|$pin"), $s['id']]);
    $q('DELETE FROM ses WHERE socio=? AND t<>?', [$s['id'], $H('s' . $ent('ses'))]);
    sal(['ok' => 1]);
  case 'registrar':
    $r = $salaDe(); tope("r$ip", 40, 3600);
    $n = preg_replace('/\s+/u', ' ', $ent('n')) ?? '';
    if (!preg_match("/^[\\p{L}][\\p{L} .'’-]{1,39}$/uD", $n)) mal('Escriba su nombre, solo letras');
    if (strlen($tel) !== 8) mal('Escriba su número de 8 dígitos');
    if (!$pinOk()) mal('La clave son 4 números');
    if ($q('SELECT 1 FROM socio WHERE sala=? AND tel=?', [$r['id'], $tel])->fetch()) mal('Ese número ya está registrado. Entre con su clave', ['ya' => 1]);
    if ($q('SELECT COUNT(*) FROM socio WHERE sala=?', [$r['id']])->fetchColumn() >= 60) mal('La lista de ejemplo ya está llena');
    $num = sprintf('%05d', 1 + (int)$q('SELECT MAX(CAST(num AS INTEGER)) FROM socio WHERE sala=?', [$r['id']])->fetchColumn());
    $q("INSERT INTO socio(sala,num,n,plan,v,w,vence,ingreso,ant,pts,gana,meses,f,peso,tel,clave,nueva,marcas,rut,dia) VALUES(?,?,?,'Prueba',0,'0000000',?,?,0,0,0,0,0,'null',?,?,0,'{}','',?)", [$r['id'], $num, $n, date('Y-m-d', strtotime('+7 days')), $hoy, $tel, $H("k{$r['id']}|$tel|$pin"), $hoy]);
    $id = (int)$db->lastInsertId(); sal(['ses' => $abre($id), 's' => $vuelve($id)]);
  case 'porlink':
    tope("l$ip", 80, 600);
    $s = $q('SELECT * FROM socio WHERE link=? AND lexp>?', [$H('l' . $ent('t')), $ya])->fetch();
    if (!$s) mal('Este link ya no sirve. Pida uno nuevo en recepción');
    alDia((int)$s['sala']);
    sal(['ses' => $abre((int)$s['id']), 's' => $vuelve((int)$s['id'])]);
  case 'link':
    $r = $duenno(); $s = $q('SELECT id FROM socio WHERE sala=? AND num=?', [$r['id'], $ent('num')])->fetch(); if (!$s) mal('No encontramos ese socio');
    $t = $tk(); $q('UPDATE socio SET link=?, lexp=? WHERE id=?', [$H("l$t"), $ya + 30 * 86400, $s['id']]); sal(['t' => $t]);
  case 'lista': $r = $duenno(); sal(['l' => lista((int)$r['id'])]);
  case 'yo': $s = $yo(); sal(['s' => cara($s)]);
  case 'rutina':
    $s = $yo(); if ($s['rut'] === $hoy) mal('Hoy ya terminó su rutina');
    $m = json_decode($s['marcas'] ?: '{}', true) ?: []; $k = date('Y-m-d', strtotime('monday this week')); $L = [];
    foreach (array_slice(is_array($E['kg'] ?? null) ? array_values($E['kg']) : [], 0, 5) as $x) $L[] = is_numeric($x) ? max(0, min(400, round((float)$x, 1))) : 0;
    $L = array_pad($L, 5, 0); foreach ($m[$k] ?? [] as $i => $x) $L[$i] = max($L[$i], $x); $m[$k] = $L; ksort($m); $m = array_slice($m, -8, null, true);
    $q('UPDATE socio SET pts=pts+20, rut=?, marcas=?, v=v+?, w=? WHERE id=?', [$hoy, json_encode($m), $s['w'][6] === '1' ? 0 : 1, substr($s['w'], 0, 6) . '1', $s['id']]);
    sal(['s' => $vuelve((int)$s['id'])]);
  case 'canje':
    $s = $yo(); $P = [300, 500, 800, 1200]; $i = (int)$ent('i'); if (!isset($P[$i])) mal('Premio');
    if ($s['pts'] < $P[$i]) mal('Todavía no le alcanza');
    $q('UPDATE socio SET pts=pts-?, gana=gana+? WHERE id=?', [$P[$i], $P[$i], $s['id']]);
    sal(['s' => $vuelve((int)$s['id']), 'cod' => (string)random_int(1000, 9999)]);
  case 'pagar': /* demostración: no se cobra nada */
    $s = $yo(); $P = [[1, 0, 'Mensual'], [3, 7, '3 meses'], [12, 0, '1 año']]; $p = $P[(int)$ent('pl')] ?? mal('Plan');
    $d = new DateTime($s['vence']); $di = (int)$d->format('d'); $d->modify('first day of this month')->modify("+{$p[0]} months"); $d->setDate((int)$d->format('Y'), (int)$d->format('m'), min($di, (int)$d->format('t'))); $d->modify("+{$p[1]} days");
    if ($d->format('Y') > (int)date('Y') + 6) mal('Ya tiene varios años pagados');
    $q('UPDATE socio SET vence=?, plan=?, meses=meses+?, pago=1 WHERE id=?', [$d->format('Y-m-d'), $p[2], $p[0], $s['id']]);
    sal(['s' => $vuelve((int)$s['id'])]);
  case 'salir': $q('DELETE FROM ses WHERE t=?', [$H('s' . $ent('ses'))]); sal(['ok' => 1]);
}
mal('Acción', [], 400);
