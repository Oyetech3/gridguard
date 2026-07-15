# GridGuard relay server

The piece that sits between the ESP32 and the dashboard. See the comment at the top of
`index.js` for the full picture.

## What your hardware engineer is actually sending

His firmware sends:

```json
{ "device_id": "main_power_monitor", "power_active": true, "status_msg": "Grid Power ON" }
```

The relay translates that into the app's internal shape (`nodeId`, `status`, `timestamp`)
before broadcasting/persisting — you don't need him to change anything, and `status_msg`
is just logged for your own debugging, not stored anywhere. Already wired up in `index.js`.

## Run it locally

```bash
cd server
npm install
cp .env.example .env
npm start
```

## Deploying it — the honest comparison

You're right to avoid Render's free tier for this: it sleeps after 15 minutes idle and
takes 30–60s to wake on the next connection (not 5–10 minutes, but still a real problem if
your ESP32 reconnects and the first message gets dropped while it's waking up). Checked
current options — as of now, **Fly.io and Railway no longer have real ongoing free
tiers** (Fly requires a paid card and bills ~$5+/month even for a tiny always-on app;
Railway only gives a one-time $5 trial credit). For something that needs to run 24/7 for
free with no sleep, a small VPS you control is genuinely the best option — and Oracle
Cloud's Always Free tier is the most generous one that still exists.

### Option A (recommended): Oracle Cloud Always Free — genuinely free forever, no cold starts

You get a real Ubuntu VM that never sleeps. More setup than a PaaS, but it's a one-time
cost and everything below is scripted.

1. **Create the VM.**
   - Sign up at [cloud.oracle.com/free](https://www.oracle.com/cloud/free/) (a card is
     required for identity verification only — nothing is charged as long as you stay in
     the Always Free shapes).
   - Console → Compute → Instances → Create Instance.
   - Image: **Ubuntu** (22.04 or 24.04). Shape: click "Change shape" → **Ampere → 
     VM.Standard.A1.Flex** with 1 OCPU / 6GB (Always Free eligible), or the AMD
     **VM.Standard.E2.1.Micro** if you hit "out of capacity" on Ampere in your region — a
     relay this small runs fine on either.
   - Add your SSH key (or let Oracle generate one and download it).
   - Create. Note the **public IP address** shown once it's running.

2. **Open the firewall in the console too** (this is in addition to what the setup script
   does on the VM itself): Instance → attached VCN → Security Lists → default security
   list → Add Ingress Rules → allow TCP ports **80** and **443** from `0.0.0.0/0`.

3. **Get a free domain pointing at the VM** (needed for HTTPS/WSS — Let's Encrypt can't
   issue a certificate for a bare IP). Go to [duckdns.org](https://www.duckdns.org), sign
   in, create a subdomain (e.g. `oyekola-gridguard.duckdns.org`), and point it at your
   VM's public IP.

4. **SSH in and run the setup script:**

   ```bash
   ssh ubuntu@<your-vm-ip>
   ```

   Then, either `git clone` your repo on the VM and run `server/deploy/setup.sh`, or copy
   `server/deploy/setup.sh` up manually. **Before running it**, edit the three variables
   at the top of the script: your DuckDNS domain, your GitHub repo URL, and your deployed
   Vercel URL (see main README for deploying the Next.js app itself first, so you have
   that URL ready).

   ```bash
   chmod +x setup.sh
   ./setup.sh
   ```

   This installs Node, installs Caddy (handles HTTPS automatically via Let's Encrypt),
   opens the two most common Oracle gotchas (`ufw` *and* the underlying `iptables` rules —
   Oracle's Ubuntu images block traffic at the iptables level even after you open ports in
   `ufw`, which trips up almost everyone doing this for the first time), and sets the relay
   up as a systemd service so it restarts automatically on crash or reboot.

5. **Verify:**
   ```bash
   sudo systemctl status gridguard-relay
   sudo journalctl -u gridguard-relay -f   # live logs
   ```
   Your public relay URL is now `wss://oyekola-gridguard.duckdns.org` (use your actual
   DuckDNS domain).

To push updates later: `git pull` in `~/gridguard` on the VM, then
`sudo systemctl restart gridguard-relay`.

### Option B (fallback): Render — faster to set up, but has the cold-start issue above

Only use this if you're pressed for time before the defense and can live with a ~30-60s
wake-up delay on the first connection after idle:

1. Push this repo to GitHub.
2. On [render.com](https://render.com): New → Web Service → connect your repo.
3. **Root Directory**: `server` · **Build Command**: `npm install` · **Start Command**: `npm start`
4. Env var: `NEXT_API_URL` = your deployed Vercel URL.
5. Public URL will be `wss://<your-service>.onrender.com`.

## What to give your hardware engineer

Whichever option you deploy: give him the `wss://...` URL. He points the ESP32's
WebSocket client at that instead of a local IP — no more needing to be on the same Wi-Fi
as your laptop. Payload shape is exactly what he's already sending, nothing to change.

## Wiring it to the dashboard

In Vercel's project settings (Environment Variables):

```
NEXT_PUBLIC_WS_URL=wss://oyekola-gridguard.duckdns.org
```

Redeploy the Next.js app after adding it.

## Local development note

While iterating locally, point `NEXT_PUBLIC_WS_URL` (in `.env.local`) at
`ws://localhost:8080` for a locally-running relay, or leave it unset to use the built-in
simulator. Only the deployed `wss://` URL needs to go to your hardware engineer.
