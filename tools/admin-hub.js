// 관리자 허브(admin.html) 목록 암호화 도구. 비밀번호는 저장소에 두지 않고 HUBPW 환경변수로만 전달합니다.
// 복호화: HUBPW=... node tools/admin-hub.js dec admin.html /tmp/hub.html   (평문은 저장소 밖에 두세요)
// 암호화: HUBPW=... node tools/admin-hub.js enc admin.html /tmp/hub.html   (새 salt·iv로 다시 암호화)
const fs = require('fs'), {webcrypto:{subtle}, randomBytes} = require('crypto');
const [,, mode, file, out] = process.argv; const pw = process.env.HUBPW;
const html = fs.readFileSync(file, 'utf8');
const m = html.match(/const P = (\{[^\n]*\});/); const P = JSON.parse(m[1]);
const key = async (salt, use) => subtle.deriveKey({name:'PBKDF2', salt, iterations:150000, hash:'SHA-256'},
  await subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']), {name:'AES-GCM', length:256}, false, [use]);
(async () => {
  if (mode === 'dec') {
    const pt = await subtle.decrypt({name:'AES-GCM', iv:Buffer.from(P.i,'base64')}, await key(Buffer.from(P.s,'base64'), 'decrypt'), Buffer.from(P.c,'base64'));
    fs.writeFileSync(out, Buffer.from(pt));
  } else {
    const s = randomBytes(16), i = randomBytes(12);
    const ct = await subtle.encrypt({name:'AES-GCM', iv:i}, await key(s, 'encrypt'), fs.readFileSync(out));
    const NP = JSON.stringify({s:s.toString('base64'), i:i.toString('base64'), c:Buffer.from(ct).toString('base64')});
    fs.writeFileSync(file, html.replace(m[0], 'const P = ' + NP + ';'));
  }
  console.log('ok');
})().catch(e => { console.error('fail', e.message); process.exit(1); });
