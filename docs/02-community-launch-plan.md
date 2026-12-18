# Hub City Roleplay — Community Launch Plan
*Overnight build for Lucas / M. Bravo, 2026-12-18. Read this after DoorDash — it tells you what was built, what decisions were made for you, and exactly what only you can do next.*

---

## 1. The name

**Chosen: Hub City Roleplay (HCRP)**
Tagline: *Hattiesburg · Petal · Oak Grove — ER:LC, done the Pine Belt way.*

Why it works:
- "Hub City" is Hattiesburg's real nickname (railroad junction, 1912), so locals get it instantly and outsiders can learn it.
- Short, searchable, and it doesn't box you into one department or one town — Petal and Oak Grove fit under it.
- Clean initials for callsigns, liveries, and a Discord tag: **HCRP**.

Alternatives if you want a different feel (easy to rename everywhere — just say the word):
- **Pine Belt Roleplay** — broader region, less Hattiesburg-specific.
- **Twin Forks Roleplay** — Leaf River + Bouie River fork at Hattiesburg; unique, more lore-heavy.
- **Forrest–Lamar Roleplay** — literal two-county name; clear but plain.
- **Hub City Emergency Roleplay** — same brand, more descriptive.

## 2. The concept (what goes on the homepage)

Hub City Roleplay is a private ER:LC community that recreates the Hattiesburg metro — Hattiesburg as River City, Petal as Springfield, Oak Grove/west Hattiesburg as Fairview, and unincorporated Forrest/north Lamar as the county. Real departments, real jurisdictions, real boundaries: city police inside city limits, sheriffs in the county, volunteer fire in the districts, Troop J on the highways, MDOT District 6 on the roads.

The selling point is **jurisdiction RP**: where you are determines who responds, who has primary, and who you call for mutual aid. That is what makes this different from a generic ER:LC server.

## 3. What was built tonight

### Website (Vercel)
- **Home** — who we are, what we're based on, the River City/Springfield/Fairview map translation, how to join.
- **Staff** — interactive staff page with ranks. You (M. Bravo) are listed as Founder; every other seat is shown as vacant/applications-open. No invented people.
- **Departments** — filterable department cards (Law / Fire & EMS / DOT & Civilian), each showing its ER:LC team, jurisdiction, and application status: **Open / Interest / Closed / Whitelisted**. Apply buttons jump to the application form with the department pre-selected.
- **Apply** — general community application + department application in one form. It builds a clean application summary you can copy/download. See the honest limitation in Section 6.
- **Admin panel** — password-protected (password sent to you privately in chat — it is not in the code or this document). From there you can flip any department between Open / Interest / Closed / Whitelisted, edit the announcement banner, and export/import the site config.
- **Research** — a readable summary of the department research, linked to the full document.

### Documents (in this folder)
1. `01-departments-and-rank-structures.md` — the full real-department list for Hattiesburg, Petal, and Oak Grove/north Lamar, with verified vs. proposed rank ladders and sources.
2. `02-community-launch-plan.md` — this file.

## 4. Staff structure (proposed)

| Rank | Role | Seats at launch |
|---|---|---|
| Founder | Owns the community, final call | M. Bravo |
| Co-Founder | Second-in-command | Vacant |
| Community Director | Day-to-day operations, department heads report here | Vacant |
| Head Administrator | Staff discipline, appeals, server settings | Vacant |
| Senior Administrator | Session hosting, major incidents | Vacant |
| Administrator | Moderation, application review | Vacant |
| Senior Moderator | In-session moderation, training new mods | Vacant |
| Moderator | In-session moderation | Vacant |
| Trial Moderator | Probationary staff | Applications open |
| Department Head | Runs one department (Chief/Sheriff/Director in-character) | Per department |
| Training Staff | Academies, FTO program | Vacant |

Rules of thumb: staff rank and in-character department rank are separate ladders. A Moderator can be a patrol officer in-character; a Department Head is not automatically an Admin. Keep them separate or every promotion becomes a staff fight.

## 5. Department launch order

Full reasoning is in document 01, Section 6. Short version:
- **Open now:** HPD, Forrest County SO, HFD, AAA EMS, MDOT District 6, Civilian Ops, Dispatch.
- **Interest-based:** Petal PD, Petal FD, Lamar County SO, Oak Grove VFD.
- **Whitelisted:** MHP Troop J.
- **Cut 2026-12-18 (researched, but won't work in ER:LC):** Southern Miss PD, Forrest General Hospital Police, School Police, 12th Circuit Task Force, Rescue 7 air ambulance, Camp Shelby, Northeast Lamar Fire-Rescue, and ASAP Ambulance. ER:LC has no campus/hospital/school jurisdiction, no helicopter, and no military base, and a second EMS provider would split a small roster. Detective work lives inside HPD/FCSO CID instead of a separate task force.

Do not open a department until it has a head, a uniform/livery plan, and a callsign block. An empty "open" department kills momentum faster than a closed one.

### Callsign blocks (proposed)
- HPD: 100-series · Petal PD: 200-series
- FCSO: 400-series · LCSO: 500-series · MHP Troop J: J-series (J-1, J-2…)
- HFD: Engine/Ladder/Battalion numbers by station · Petal FD: 200-series apparatus · Oak Grove VFD: 300-series
- AAA EMS: Medic numbers
- MDOT: DOT numbers · Dispatch: "Hub City Dispatch" / "Forrest County" / "Lamar County" by channel

## 6. Honest limitations of tonight's build (read this)

1. **Admin changes and applications are browser-local in v1.** The site is a static Vercel site with no database yet. When you flip a department open/closed in the admin panel, it saves in *your* browser and you can export the config — but visitors won't see the change until that config is committed to the site (I can do that for you, or we add a backend). Same for applications: the form builds the application and saves a copy in the applicant's browser; it does not land in an inbox by itself yet.
2. **The fix is one decision from you:** connect a Discord webhook, a Google Form, or a small database (Supabase/Firebase) and applications + department status become live for everyone. My recommendation: Discord webhook for applications first (fastest, where your community will live anyway), database later if the admin panel needs to be truly multi-admin.
3. **The admin password is a client-side lock.** It keeps casual visitors out; it is not bank-grade security. Don't reuse a personal password for it, and change it before you share admin access. (Only a hash of it is in the site code.)
4. **No Discord, server code, liveries, or uniforms were touched** — you said the server and packs are already bought. Those need your accounts and your choices, listed next.

## 7. Your checklist for tomorrow (in order)

1. **Pick the name** — keep Hub City Roleplay or choose an alternative above.
2. **Send me:** Discord invite link (or say "make the Discord structure"), ER:LC private server code/name, and any logo/colors you want.
3. **Decide the application route** — Discord webhook (recommended), Google Form, or keep copy/paste for now.
4. **Confirm launch departments** — approve or edit the open/interest/whitelisted list; I will flip the site to match.
5. **Staff seats** — tell me who (if anyone) is Co-Founder/Director/Admins, or leave vacant and open staff applications.
6. **Liveries/uniforms** — which departments get custom liveries first (suggest HPD, FCSO, HFD), and do you have someone making them?
7. **Rules pass** — approve/edit the starter rules below.
8. **Change the admin password** once you've logged in and seen the panel.

## 8. Starter rules (draft — edit freely)

1. Roleplay first. No random deathmatch, vehicle deathmatch, or cop-baiting.
2. Jurisdiction matters. City units stay primary in the city, deputies in the county, unless dispatched or requested for mutual aid.
3. Use your department uniform, livery, and callsign. No impersonating departments you're not in, and never impersonate real-life personnel.
4. New Life Rule: if your character dies, that scene is over for that character.
5. No exploiting, glitching, or abusing ER:LC mechanics to win scenes.
6. Dispatch is in charge of the radio. Keep transmissions short; priority traffic breaks in.
7. Staff decisions in-session are final; appeal afterward in Discord, not mid-scene.
8. Be decent. No harassment, slurs, or drama carried in from other communities.
9. This is a fictional roleplay community. Nothing here is affiliated with any real agency, and real emergencies go to 911, never to this server.

## 9. Session structure (proposed)

- **Patrol nights:** scheduled sessions with dispatch staffed, departments in jurisdiction, civilian jobs running.
- **Training nights:** academy/FTO for new department members.
- **Event nights:** structure fire, major crash on I-59/US-49, severe weather/EMA activation, multi-agency mutual-aid operation.
- Keep a simple session log: date, host, departments staffed, major scenes. It becomes your community history and your recruiting material.

---

*Next step when you're home: reply with the name decision + Discord/server details, and Ghost will wire the site to them and flip departments to your launch list.*
