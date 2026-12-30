# Billing Software (Python + SQLite + HTML/CSS/JS)

## Chalane ka tarika (VS Code)
1. Python 3.9+ install karein (install karte waqt "Add Python to PATH" tick karein).
2. ZIP extract karein, VS Code me File > Open Folder > `billing_software` kholein.
3. Terminal > New Terminal:

       python -m pip install -r requirements.txt
       python app.py

4. Browser me http://127.0.0.1:5000 khulega. Band karne ke liye Ctrl+C.

## Vercel par deploy
1. Project ko GitHub par push karein aur Vercel me **Add New Project** se repository import karein.
2. **Root Directory** me `billing_software` set karein (agar repository root me isi naam ka folder hai).
3. Neon (ya kisi PostgreSQL provider) par database banayein aur uska connection string copy karein.
4. Vercel project ke **Settings > Environment Variables** me `DATABASE_URL` naam se connection string add karein. Is value ko secret rakhein; Production environment select karein.
5. Vercel me `BILLING_USERNAME`, `BILLING_PASSWORD` aur `SECRET_KEY` environment variables bhi set karein. `SECRET_KEY` banane ke liye local terminal me `python -c "import secrets; print(secrets.token_urlsafe(32))"` chalayein. Password aur secret ko kisi ke saath share na karein.
6. Framework Preset ko **Flask** rakhein (ya Vercel ko Flask auto-detect karne dein), phir **Deploy** karein. Vercel root `app.py` ko Flask entrypoint ke roop me use karega; tables pehli request par ban jayengi.

Vercel par `DATABASE_URL`, login credentials aur stable `SECRET_KEY` zaroori hain. Bills managed PostgreSQL me save honge aur login karne wale users ke beech share rahenge. Local development me app SQLite (`billing.db`) use karta rahega. Local SQLite ke purane bills PostgreSQL me apne aap copy nahi honge.

## Use
Item add karein > discount / payment mode chunein > Print Bill (save + print).
New Bill / Clear Bill se screen saaf hoti hai; save hue bills delete nahi hote.

## Thermal printer
Printer driver install karein. Print window me printer chunein, Margins = None,
"Headers and footers" band karein. 58mm roll ke liye static/style.css me 72mm ko 48mm karein.

## Dukaan ka naam
app.py ke upar SHOP_NAME, SHOP_ADDRESS, SHOP_PHONE badlein. Data billing.db me rehta hai.
