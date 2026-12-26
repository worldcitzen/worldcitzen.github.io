<?php
/* Contas dos jogadores para hospedagem comum com PHP 7.4+ e SQLite. Faz o mesmo que o /api/conta do _worker.js.
   O banco fica fora da pasta pública quando a hospedagem deixa; senão, numa pasta fechada com nome sorteado.
   O que chega aqui já não é a senha: é uma chave feita no navegador, que ainda é embaralhada antes de guardar. */
declare(strict_types=1);
const DIAS = 60, MAIOR = 900000, TENTA = 10, CASTIGO = 900000;
function sai(array $o, int $s = 200): void { http_response_code($s); header('Content-Type: application/json; charset=utf-8'); header('Cache-Control: no-store'); header('X-Content-Type-Options: nosniff'); echo json_encode($o, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_FORCE_OBJECT); exit; }
function erro(string $m, int $s = 400): void { sai(['erro' => $m], $s); }
$https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https';
$tem = extension_loaded('pdo_sqlite');
if ($_SERVER['REQUEST_METHOD'] === 'GET') sai(['contas' => $tem]);
if (!$tem) erro('As contas estão desligadas neste site.', 503);
if ($_SERVER['REQUEST_METHOD'] !== 'POST' || ($_SERVER['HTTP_X_WORLD_CITIZEN'] ?? '') !== '1' || strpos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) erro('Pedido inválido.');
$o = $_SERVER['HTTP_ORIGIN'] ?? ''; if ($o && (parse_url($o, PHP_URL_HOST) . (($p = parse_url($o, PHP_URL_PORT)) ? ':' . $p : '')) !== ($_SERVER['HTTP_HOST'] ?? '')) erro('Pedido de outro site.', 403);
$t = (string) file_get_contents('php://input', false, null, 0, MAIOR + 3000); if (strlen($t) > MAIOR + 2000) erro('O jogo ficou grande demais para a conta.', 413);
$d = json_decode($t, true); if (!is_array($d)) erro('Pedido inválido.');
$agora = (int) floor(microtime(true) * 1000);
function pasta(): string {
  $acima = dirname(__DIR__) . '/world-citizen-dados';
  if (is_dir($acima) || @mkdir($acima, 0700)) if (is_writable($acima)) return $acima . '/contas.sqlite';
  $p = __DIR__ . '/dados'; if (!is_dir($p)) { @mkdir($p, 0700); @file_put_contents($p . '/.htaccess', "Require all denied\nDeny from all\n"); @file_put_contents($p . '/index.html', ''); }
  $n = $p . '/nome.php'; if (!is_file($n)) @file_put_contents($n, "<?php return '" . bin2hex(random_bytes(16)) . "';");
  return $p . '/' . (include $n) . '.sqlite';
}
try {
  $db = new PDO('sqlite:' . pasta(), null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, PDO::ATTR_TIMEOUT => 5]);
  $db->exec('PRAGMA journal_mode=WAL;CREATE TABLE IF NOT EXISTS contas(id TEXT PRIMARY KEY,email TEXT UNIQUE NOT NULL,usuario TEXT NOT NULL,ulow TEXT UNIQUE NOT NULL,sal TEXT NOT NULL,sal2 TEXT NOT NULL,chave TEXT NOT NULL,rsal TEXT NOT NULL,rec TEXT NOT NULL,criada INTEGER NOT NULL,jogo TEXT,quando INTEGER DEFAULT 0);CREATE TABLE IF NOT EXISTS sessoes(tok TEXT PRIMARY KEY,id TEXT NOT NULL,vence INTEGER NOT NULL);CREATE TABLE IF NOT EXISTS falhas(k TEXT PRIMARY KEY,n INTEGER NOT NULL,ate INTEGER NOT NULL);CREATE TABLE IF NOT EXISTS segredo(v TEXT)');
} catch (Throwable $e) { erro('O servidor não conseguiu abrir o banco de contas.', 500); }
$q = function (string $s, ...$a) use ($db) { $r = $db->prepare($s); $r->execute($a); return $r; };
$sha = fn(string $t): string => hash('sha256', $t);
$H = function ($t, int $n): string { if (!is_string($t) || !preg_match('/^[0-9a-f]{' . $n . '}$/D', $t)) erro('Pedido incompleto.'); return $t; };
try {
  $s = $q('SELECT v FROM segredo')->fetchColumn(); if (!$s) { $s = bin2hex(random_bytes(24)); $q('INSERT INTO segredo(v) VALUES(?)', $s); }
  $ck = $_COOKIE['wc_s'] ?? ''; $tok = is_string($ck) && preg_match('/^[0-9a-f]{64}$/D', $ck) ? $sha($ck) : '';
  $eu = $tok ? ($q('SELECT c.* FROM sessoes s JOIN contas c ON c.id=s.id WHERE s.tok=? AND s.vence>?', $tok, $agora)->fetch() ?: null) : null;
  $bolo = function (string $v, int $n) use ($https) { setcookie('wc_s', $v, ['expires' => $n ? time() + $n : 1, 'path' => '/', 'httponly' => true, 'samesite' => 'Strict', 'secure' => $https]); };
  $abre = function (array $c) use ($q, $sha, $agora, $bolo) { $n = bin2hex(random_bytes(32)); $q('DELETE FROM sessoes WHERE vence<?', $agora); $q('INSERT INTO sessoes(tok,id,vence) VALUES(?,?,?)', $sha($n), $c['id'], $agora + DIAS * 86400000); $bolo($n, DIAS * 86400); sai(['usuario' => $c['usuario']]); };
  $quem = is_string($d['quem'] ?? null) ? substr(strtolower(trim($d['quem'])), 0, 120) : ''; $acha = fn() => $q('SELECT * FROM contas WHERE email=? OR ulow=?', $quem, $quem)->fetch() ?: null;
  $ip = 'i' . substr($sha($s . ($_SERVER['REMOTE_ADDR'] ?? '') . gmdate('Y-m-d')), 0, 32); $alvo = 'c' . substr($sha($s . ($eu ? $eu['id'] : $quem)), 0, 32);
  $freio = function (array $L) use ($q, $agora) { foreach ($L as $k) { $f = $q('SELECT n,ate FROM falhas WHERE k=?', $k)->fetch(); if ($f && $f['ate'] > $agora && $f['n'] >= ($k[0] === 'i' ? TENTA * 3 : TENTA)) erro('Tentativas demais. Espere 15 minutos.', 429); } };
  $falha = function () use ($q, $ip, $alvo, $agora) { $q('DELETE FROM falhas WHERE ate<?', $agora); foreach ([$ip, $alvo] as $k) { $f = $q('SELECT n FROM falhas WHERE k=?', $k)->fetchColumn(); $q('REPLACE INTO falhas(k,n,ate) VALUES(?,?,?)', $k, (int) $f + 1, $agora + CASTIGO); } };
  $certa = fn($c, $k): bool => $c && hash_equals($c['chave'], $sha($c['sal2'] . '|' . $H($k, 64)));
  $logado = function () use ($eu): array { if (!$eu) erro('Entre na conta de novo.', 401); return $eu; };
  switch ($d['acao'] ?? '') {
    case 'sal': $freio([$ip]); $c = $acha(); sai($c ? ['sal' => $c['sal'], 'rsal' => $c['rsal']] : ['sal' => substr($sha($s . '|a|' . $quem), 0, 32), 'rsal' => substr($sha($s . '|b|' . $quem), 0, 32)]);
    case 'criar':
      $freio([$ip]); $e = strtolower(trim((string) ($d['email'] ?? ''))); $u = trim((string) ($d['usuario'] ?? ''));
      if (strlen($e) > 120 || !filter_var($e, FILTER_VALIDATE_EMAIL)) erro('Esse e-mail não parece certo.');
      if (!preg_match('/^[A-Za-z0-9_.]{3,20}$/D', $u)) erro('O nome de usuário tem de 3 a 20 letras, números, ponto ou _.');
      $ja = $q('SELECT ulow FROM contas WHERE email=? OR ulow=?', $e, strtolower($u))->fetch(); if ($ja) { $falha(); erro($ja['ulow'] === strtolower($u) ? 'Esse nome de usuário já tem dono.' : 'Esse e-mail já tem conta. Use Entrar.', 409); }
      $s2 = bin2hex(random_bytes(16)); $c = ['id' => bin2hex(random_bytes(12)), 'usuario' => $u];
      try { $q('INSERT INTO contas(id,email,usuario,ulow,sal,sal2,chave,rsal,rec,criada) VALUES(?,?,?,?,?,?,?,?,?,?)', $c['id'], $e, $u, strtolower($u), $H($d['sal'] ?? '', 32), $s2, $sha($s2 . '|' . $H($d['chave'] ?? '', 64)), $H($d['rsal'] ?? '', 32), $sha($s2 . '|r|' . $H($d['rec'] ?? '', 64)), $agora); } catch (PDOException $x) { erro('Esse e-mail ou nome já tem conta.', 409); }
      $abre($c);
    case 'entrar': $freio([$ip, $alvo]); $c = $acha(); if (!$certa($c, $d['chave'] ?? '')) { $falha(); erro('E-mail, usuário ou senha errados.', 401); } $q('DELETE FROM falhas WHERE k=?', $alvo); $abre($c);
    case 'recuperar': $freio([$ip, $alvo]); $c = $acha(); if (!$c || !hash_equals($c['rec'], $sha($c['sal2'] . '|r|' . $H($d['rec'] ?? '', 64)))) { $falha(); erro('O código ou o usuário não bate.', 401); }
      $s2 = bin2hex(random_bytes(16)); $q('UPDATE contas SET sal=?,sal2=?,chave=?,rsal=?,rec=? WHERE id=?', $H($d['sal'] ?? '', 32), $s2, $sha($s2 . '|' . $H($d['chave'] ?? '', 64)), $H($d['rsal2'] ?? '', 32), $sha($s2 . '|r|' . $H($d['rec2'] ?? '', 64)), $c['id']); $q('DELETE FROM sessoes WHERE id=?', $c['id']); $q('DELETE FROM falhas WHERE k=?', $alvo); $abre($c);
    case 'eu': sai($eu ? ['usuario' => $eu['usuario']] : []);
    case 'sair': if ($tok) $q('DELETE FROM sessoes WHERE tok=?', $tok); $bolo('', 0); sai(['ok' => 1]);
    case 'carregar': $c = $logado(); sai(['jogo' => $c['jogo'] ?? '', 'quando' => (int) $c['quando']]);
    case 'salvar': $c = $logado(); $g = $d['jogo'] ?? ''; if (!is_string($g) || $g === '' || strlen($g) > MAIOR) erro('O jogo ficou grande demais para a conta.', 413); if (empty($d['forca']) && $c['quando'] && (int) ($d['base'] ?? 0) !== (int) $c['quando']) erro('Tem um jogo mais novo na conta.', 409); $q('UPDATE contas SET jogo=?,quando=? WHERE id=?', $g, $agora, $c['id']); sai(['quando' => $agora]);
    case 'trocar': $c = $logado(); $freio([$ip, $alvo]); if (!$certa($c, $d['chave'] ?? '')) { $falha(); erro('A senha atual está errada.', 401); } $q('UPDATE contas SET sal=?,chave=? WHERE id=?', $H($d['sal2'] ?? '', 32), $sha($c['sal2'] . '|' . $H($d['chave2'] ?? '', 64)), $c['id']); $q('DELETE FROM sessoes WHERE id=? AND tok<>?', $c['id'], $tok); sai(['ok' => 1]);
    case 'apagar': $c = $logado(); $freio([$ip, $alvo]); if (!$certa($c, $d['chave'] ?? '')) { $falha(); erro('A senha está errada.', 401); } $q('DELETE FROM sessoes WHERE id=?', $c['id']); $q('DELETE FROM contas WHERE id=?', $c['id']); $bolo('', 0); sai(['ok' => 1]);
  }
  erro('Pedido inválido.');
} catch (Throwable $e) { erro('O servidor tropeçou. Tente de novo.', 500); }
