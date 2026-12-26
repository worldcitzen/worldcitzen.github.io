<?php
/* World Citizen em hospedagem comum com PHP (HostGator, Hostinger e parecidas).
   Faz o mesmo que o _worker.js do Cloudflare: lê o texto de uma página para os moradores.
   Só atende o próprio jogo, só lê texto e não guarda nada. Sem PHP no servidor, pode apagar este arquivo. */
const MAXIMO = 1500000;
header('Content-Type: text/plain; charset=utf-8'); header('X-Content-Type-Options: nosniff');
header("Content-Security-Policy: default-src 'none'; sandbox"); header('Referrer-Policy: no-referrer');
function sai($t, $s = 200) { http_response_code($s); echo $t; exit; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'GET') sai('só GET', 405);
$u = $_GET['u'] ?? '';
if (!is_string($u)) sai('endereço ruim', 400);
if ($u === 'ping') { header('Cache-Control: no-store'); sai(function_exists('curl_init') ? 'pong' : 'sem curl'); }
$eu = strtolower($_SERVER['HTTP_HOST'] ?? ''); $s = $_SERVER['HTTP_SEC_FETCH_SITE'] ?? '';
$r = parse_url($_SERVER['HTTP_REFERER'] ?? ''); $ref = strtolower(($r['host'] ?? '') . (isset($r['port']) ? ':' . $r['port'] : ''));
if (!($s !== '' ? $s === 'same-origin' : ($ref !== '' && $ref === $eu))) sai('só o jogo usa este leitor', 403);
/* devolve [endereço, host, porta, ip] só se for um site público de verdade */
function confere($u, $eu) {
  $p = parse_url($u); if (!$p || !in_array(strtolower($p['scheme'] ?? ''), ['http', 'https'], true) || isset($p['user']) || isset($p['pass'])) return null;
  $h = strtolower(rtrim($p['host'] ?? '', '.')); $porta = $p['port'] ?? (strtolower($p['scheme']) === 'https' ? 443 : 80);
  if (!in_array($porta, [80, 443], true) || strpos($h, '.') === false || !preg_match('/^[a-z0-9.-]+$/', $h) || preg_match('/^[\d.]+$/', $h) || $h === explode(':', $eu)[0]) return null;
  if (preg_match('/(^|\.)(localhost|local|internal|intranet|lan|home|corp|test|invalid|onion)$/', $h)) return null;
  $ips = gethostbynamel($h); if (!$ips) return null;
  foreach ($ips as $ip) if (!filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE)) return null;
  return [$u, $h, $porta, $ips[0]];
}
for ($volta = 0; $volta < 5; $volta++) {
  $a = confere($u, $eu); if (!$a) sai('endereço ruim', 400);
  $corpo = ''; $c = curl_init($a[0]);
  curl_setopt_array($c, [CURLOPT_FOLLOWLOCATION => false, CURLOPT_CONNECTTIMEOUT => 5, CURLOPT_TIMEOUT => 9, CURLOPT_ENCODING => '', CURLOPT_PROTOCOLS => CURLPROTO_HTTP | CURLPROTO_HTTPS,
    CURLOPT_RESOLVE => ["$a[1]:$a[2]:$a[3]"], CURLOPT_USERAGENT => 'Mozilla/5.0 (compatible; WorldCitizen/1.0; leitor de jogo)', CURLOPT_HTTPHEADER => ['Accept: text/html,application/xhtml+xml,text/plain;q=0.9,*/*;q=0.5', 'Accept-Language: pt-BR,pt;q=0.9,en;q=0.5'],
    CURLOPT_WRITEFUNCTION => function ($c, $d) use (&$corpo) { $corpo .= $d; return strlen($corpo) > MAXIMO ? 0 : strlen($d); }]);
  curl_exec($c); $cod = curl_getinfo($c, CURLINFO_RESPONSE_CODE); $tipo = (string) curl_getinfo($c, CURLINFO_CONTENT_TYPE); $vai = curl_getinfo($c, CURLINFO_REDIRECT_URL); curl_close($c);
  if ($cod >= 300 && $cod < 400 && $vai) { $u = $vai; continue; }
  if ($cod < 200 || $cod > 299) sai($cod ? "o site respondeu $cod" : 'não deu para abrir', $cod ? 502 : 504);
  if ($tipo !== '' && !preg_match('#^(text/|application/(xhtml\+xml|xml|json|ld\+json|rss\+xml|atom\+xml))#i', $tipo)) sai('não é texto', 415);
  $corpo = substr($corpo, 0, MAXIMO);
  if (preg_match('/charset=["\']?([\w-]+)/i', $tipo, $m) || preg_match('/<meta[^>]+charset=["\']?([\w-]+)/i', substr($corpo, 0, 2048), $m)) if (strcasecmp($m[1], 'utf-8') && function_exists('iconv')) $corpo = @iconv($m[1], 'UTF-8//IGNORE', $corpo) ?: $corpo;
  header('Cache-Control: public, max-age=900'); sai($corpo);
}
sai('voltas demais', 502);
