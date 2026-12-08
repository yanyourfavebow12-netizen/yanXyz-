# yanXyz AI

Website chat AI dengan tampilan komik kotak-kotak dan backend Google Gemini untuk Vercel.

## Struktur
- `index.html` — antarmuka chat
- `api/chat.js` — endpoint serverless Gemini
- `package.json` — dependensi

## Deploy ke Vercel
1. Upload seluruh isi folder ini ke repository GitHub.
2. Import repository tersebut ke Vercel lalu deploy.
3. Di Vercel, buka **Project Settings → Environment Variables**.
4. Tambahkan:
   - `GEMINI_API_KEY` = API key dari Google AI Studio
   - `GEMINI_MODEL` = `gemini-2.5-flash` (opsional; bisa dibiarkan kosong untuk memakai default)
5. Redeploy project.

API key hanya disimpan di Environment Variables Vercel. Jangan menaruhnya di `index.html` atau membagikannya.

## Catatan
- Website memerlukan koneksi internet.
- Endpoint `/api/chat` berjalan sebagai Vercel Function; membuka `index.html` langsung dari file manager tidak akan menjalankan backend.
- Penggunaan Gemini API tunduk pada kuota dan ketentuan Google.
