"""One-time import of Unseen Hand ideas from Google Drive (Dec 10, 2026).

Sources: "Production Order (Nov 2026 Briefs)", "0. Idea Ranking - Nov 9, 2026",
"~ Upload Test Log", "~ Audience Profile". Production Order wins where sources disagree.
"""
import os, re, json

OUT = os.path.join(os.path.dirname(__file__), "..", "ideas")
D = "https://drive.google.com/drive/folders/"

def slug(s):
    return re.sub(r"-+", "-", re.sub(r"[^a-z0-9]+", "-", s.lower())).strip("-")[:60]

ideas = []
def add(**k):
    k.setdefault("framework", "unassigned")
    k.setdefault("audience_fit", "unrated")
    ideas.append(k)

# --- Published (order = by lifetime views, NOT publish date) ---
pub = [
 ("How Good Was Billy Graham Actually?","D","Pulpit & Scandal",4016),
 ("The Massive Lie You Were Taught About the Constitution","B","Faith & Power",880),
 ("He Talked to Puppets. The U.S. Government Was Afraid of Him","C","Famous Faith",690),
 ("Billy Graham Tried To Warn You","B","Faith & Power",447),
 ("How Jim Bakker Lost Everything In Three Weeks","E","Pulpit & Scandal",379),
 ("Why You're Wrong About \"Christian\" OnlyFans Girls","F","Faith Under Pressure",350),
 ("Ayaan Hirsi Ali Reached Her Breaking Point","B","Faith Under Pressure",302),
 ("Ryan Garcia's Arrest Wasn't a Breakdown, It Was a Turning Point","B","Famous Faith",253),
 ("The Christian Who Became Hitler's Worst Nightmare","B","Faith & Power",112),
 ("One Book, One King, One Terrifying Gamble That Backfired","B","Faith & Power",109),
 ("Isaac Newton Predicted the World Ends in 2060","B","Faith Under Pressure",109),
 ("The Christian Who Took Down the Slave Trade","B","Faith & Power",99),
 ("C.S. Lewis: The Atheist Who Killed Atheism.","A","Faith Under Pressure",93),
 ("The Soviet Union Didn't Run Out of Money. It Ran Out of Souls.","C","Faith & Power",88),
 ("He Let Apartheid's Killers Go Free. It Saved South Africa.","C","Faith & Power",52),
 ("The Fastest Man on Earth Refused to Run for Gold","B","Famous Faith",47),
 ("Johnny Cash Rewrote the Worst Night of His Life. Why?","C","Famous Faith",34),
 ("Remembering the Golden Age of Cliff Knechtle","B","Faith Under Pressure",31),
 ("NASA Ordered Him to Hide What He Did First on the Moon","B","Famous Faith",29),
 ("We need to talk about what Wes Huff is doing","B","Faith Under Pressure",22),
]
for t, sh, ln, v in pub:
    add(title=t, status="published", shape=sh, lane=ln, views=v)

# --- Production queue (Production Order, Nov 27) ---
F = {
 23:"1-zOEQLZd--LxYMgbB4aPA9MRpRF8zsBf",24:"1WPfVIQRG4Xf1NHb40xbh-HVwQt3pzppi",25:"1ReIKqt8VXM_ILw6ZQFAQT7qaPzwqZMhY",
 26:"118OtYO_yoO8OIaeEapRQa9bbGf1pG4g0",27:"1prddAFiS-SAOR_LRXJmmkeFCRNBf6oad",28:"1arr0_k9IO6yrv6VhIkDhi7JY8G99raJU",
 29:"1knssB-dYPdFzqF8-idGhtQSWMQPo89kR",30:"1-Jq1EUSz0nD2l5bJ5SDsMeXAqreKL6fL",31:"1Ktj5dmMHOj3NLOb2zY7lGNWdULQUOZsX",
 32:"1fUmAM8uiGHW61f6lTm5kI7PFfxqg7YXj",33:"19MUXXHVlRCzpy5NlWeQYCJimoH46r9KU",34:"1x1DGHabrWQQNU0pylUPxjnnd8M-tws_-",
 35:"1ytOsd9Rh-8uRxGn30sywLxZ6YL4ELmkX",36:"10JQoLXEbhb4D9byDI0h61JLdi1iaLvgs",37:"1Fs8LHeHYam4evV0VPChxuJ8P3NNwQ2UQ",
 38:"1QTSevqjs_NuOTICr2ddaF0_e7N8F80sE",39:"15V9R1MRw-Dgk3cy62G494x68_JBIh6hH",40:"1OVLTgzPeYqyH1280zVZ733l3Xt1az4kL",
 41:"19KbZQgHHw14M02LuRo34yAfjJSbvnto7",42:"1svynaBeZoDB6b2JBaiq0MDm8IHY3KkwU",
}
q = [
 (23,"Aimee Semple McPherson: Presumed Dead for 36 Days","Pulpit & Scandal","A",None,None,"moderate","Cloud of Witnesses 150,433 (3.3x). Unsolved-disappearance framing untried by competitors.","Scripted, VO narration done."),
 (24,"Sailors Stole the Real Santa's Bones in 1087","Saints & Relics","B",None,"2026-12-06","moderate","Twinkl 115.3K (42x, kids explainer); EWTN 23.7K (20x); CBN 34.1K (3.7x).","Feast day Dec 6."),
 (25,"Oral Roberts Needed $8M. A Dog Track Owner Gave $1.3M","Pulpit & Scandal","C",None,None,"weak","Cloud of Witnesses 87,660 (1.9x); HeavenLight 20,027 (below median). Oct gap analysis said skip.","Nov 9 ranking: move to back."),
 (26,"What Did Mother Teresa's Secret Letters Say?","Faith Under Pressure","D",None,None,"moderate","Peaked Interest 138.3K (6x); Ashley B 49.9K (9.8x). Exact angle open.","Nov 9 ranking: move up."),
 (27,"How Elvis Won Three Grammys Without a Rock Song","Famous Faith","E",None,"2027-01-08","weak","Only gospel-music compilations (ElvisMixer 103.3K, 12x).",""),
 (28,"Why the FBI Mailed Martin Luther King Jr. a Tape","Faith & Power","F",None,"2027-01-18","weak","Only news clips (NBC Chicago 84.2K, 97x). Biggest name on the list.","MLK Day."),
 (29,"Jimmy Swaggart: Exposed by the Preacher He Exposed","Pulpit & Scandal","A",None,None,"weak","HeavenLight 7,548 vs 21,750 median.","Nov 9 ranking: move to back."),
 (30,"The Church Put a Dead Pope on Trial","Saints & Relics","B",None,None,"weak","Wiseman Mission 19.4K (259x, 1-min clip); Remnants of Time 4.7K.","Pre-photo visuals rule. Brief written."),
 (31,"Henry VIII Defended the Church. Then He Broke With Rome.","Faith & Power","C",None,None,"unchecked","","" ),
 (32,"How Elisabeth Elliot Moved In With Her Husband's Killers","Faith Under Pressure","E",None,None,"weak","Best result a sermon re-upload, 20.4K.",""),
 (33,"Did Kathryn Kuhlman Heal Anyone? A Surgeon Checked.","Pulpit & Scandal","D",None,None,"moderate","Cloud of Witnesses 89,690 (2x); Revival Stories 718.","Nov 9 ranking: move ahead."),
 (34,"Why Harriet Tubman Saw Visions After an Overseer's Blow","Faith & Power","F","2027-02-01","2027-02-28","unchecked","","Publish during February."),
 (35,"Saint Patrick: Kidnapped at 16 and Enslaved in Ireland","Saints & Relics","A",None,"2027-03-17","moderate","Biographies of the Saints 41K (9.3x); Learn Bright 215K (19x, kids).","Pre-photo visuals rule. Brief written."),
 (36,"Bob Dylan's Fans Booed Him for Singing About Jesus","Famous Faith","B",None,None,"unchecked","",""),
 (37,"Billy Sunday Left Pro Baseball. Then He Drew Millions.","Pulpit & Scandal","C","2027-03-20","2027-03-31","unchecked","","MLB opening day."),
 (38,"Was Joan of Arc a Heretic or a Saint?","Saints & Relics","D",None,None,"unchecked","","Pre-photo visuals rule. Brief written."),
 (39,"How a King Ended Up Whipped at Thomas Becket's Tomb","Faith & Power","E",None,None,"unchecked","","Pre-photo visuals rule. Brief written."),
 (40,"Why Charles Spurgeon Almost Quit Preaching at 22","Pulpit & Scandal","F",None,None,"unchecked","",""),
 (41,"Savonarola: Burned in the Square Where He Held His Bonfire","Saints & Relics","A",None,None,"unchecked","","Pre-photo visuals rule. Brief written."),
 (42,"A Catholic Priest Came Up With the Big Bang","Faith Under Pressure","B",None,None,"unchecked","","Smallest search demand."),
]
for n,t,ln,sh,start,end,pr,ev,notes in q:
    add(title=t, status="queued", queue=n, lane=ln, shape=sh, window_start=start, window_end=end,
        proof=pr, evidence=ev, drive=D+F[n], notes=notes)

# --- Backlog (not in the production queue) ---
bk = [
 ("How A Christmas Carol Reinvented Christmas","moderate","KET 120K (152x); Patristix 208K (14x). Frame as Christmas almost dying in 1843.","2026-12-25",D+"1lM6X6XBooUCbqkqPhJBLhd11idcRfqqA","backlog"),
 ("St. Augustine: The Sinner Who Shaped the West","moderate","Seeking Heaven Studios 118K (21x); The Holy Calm 89K (8.4x).",None,None,"backlog"),
 ("Why You're Wrong About Jeffrey Dahmer's Fate","moderate","True Crime Uncut 219.4K (426x) on the name; prison-baptism angle unproven.",None,D+"1LOt16ybPnPi6krgyyrrZ_Sopbew6HNQY","backlog"),
 ("Van Gogh, the Failed Preacher","moderate","Christian Way 77.4K (7.9x). Verify facts.",None,None,"backlog"),
 ("Russell Brand's Conversion","moderate","Professor Tim Wilson 47.4K (10x); Just Some Geezer 283.2K (4.3x). Trial ongoing.",None,None,"hold"),
 ("America's Absence From the Bible Is Worse Than You Thought","moderate","Saturated with ministry channels (Tiff Shuttlesworth 63.4K, 4.3x).",None,D+"1Hjq5D6upfgls2ZYLlsmdgddImtmZAQ5d","backlog"),
 ("Harvard Is Worse Than You Thought","unchecked","Institution, not a person.",None,D+"1YwbFYMlTyRx6wm8JXK6AtYZ9MmhhoFkk","backlog"),
 ("The Hidden Architecture of Washington D.C.","unchecked","Secret-history format, far from core.",None,D+"1bPoUu3QnaPEfs4hQEoEhTVKa9RJr4EpS","backlog"),
 ("Louis Zamperini","weak","No relevant outliers. Retest with \"Unbroken\".",None,None,"backlog"),
 ("William Tyndale","unchecked","Overlaps the published KJV video.",None,None,"backlog"),
 ("Ruby Bridges","unchecked","Could pair with February.",None,None,"backlog"),
 ("Rick Rescorla","unchecked","9/11 hero; faith pivot thin.",None,None,"backlog"),
 ("The Whiskey Wars","unchecked","Temperance and the home-distilling ban; Supreme Court ruling due by June 2027.",None,None,"backlog"),
 ("The Gospel of Wealth (Carnegie and Rockefeller)","unchecked","",None,None,"backlog"),
 ("The Story Behind \"This Is My Father's World\"","unchecked","Maltbie Babcock. Could seed a hymn series.",None,None,"backlog"),
 ("Evangelicals in American Politics","unchecked","Only if strictly non-partisan.",None,None,"backlog"),
 ("Kanye West (Ye)","unchecked","Contemporary, no history angle.",None,None,"backlog"),
 ("Daddy Yankee","unchecked","Clear retirement-for-faith pivot.",None,None,"backlog"),
 ("Shia LaBeouf","unchecked","Real conversion story, contemporary.",None,None,"backlog"),
 ("Jordan Peterson","unchecked","Contemporary commentary, not history.",None,None,"backlog"),
 ("Kendrick Lamar","unchecked","Contemporary, no history angle.",None,None,"backlog"),
 ("The Saudi \"Tower of Babel\"","unchecked","News peg aging; off-format.",None,None,"backlog"),
 ("The Giants of Genesis","unchecked","Biblical mystery, not a figure.",None,None,"backlog"),
 ("Abdu Murray","unchecked","Apologist videos are the channel's weakest.",None,None,"skip"),
 ("Steven Bartlett","unchecked","Weak faith pivot.",None,None,"skip"),
 ("Theo Von","unchecked","Weak faith pivot.",None,None,"skip"),
 ("Grimes","unchecked","Weak fit.",None,None,"skip"),
 ("Khloe Kardashian","unchecked","Weak fit.",None,None,"skip"),
 ("Lily Phillips","unchecked","Overlaps a published video.",None,None,"skip"),
 ("Nala Ray","unchecked","Overlaps a published video.",None,None,"skip"),
 ("Kurt Godel","weak","Curt Jaimungal 152K (3.2x) but on math, not faith.",None,None,"skip"),
 ("Houdini vs. the Spirit World","unchecked","Oct 31 centennial has passed.",None,None,"skip"),
]
for t,pr,ev,end,drive,st in bk:
    add(title=t, status=st, proof=pr, evidence=ev, window_end=end, drive=drive)

os.makedirs(OUT, exist_ok=True)
def yv(v):
    if v is None: return "null"
    if isinstance(v,int): return str(v)
    return json.dumps(v, ensure_ascii=False)
ORDER = ["title","status","queue","lane","shape","framework","audience_fit","proof","window_start","window_end","views","drive"]
for i in ideas:
    pre = f"{i['queue']:02d}-" if i.get("queue") else ""
    path = os.path.join(OUT, pre + slug(i["title"]) + ".md")
    lines = ["---"] + [f"{k}: {yv(i.get(k))}" for k in ORDER if k in i] + ["---", "", f"# {i['title']}", ""]
    if i.get("evidence"): lines += ["## Proof", "", i["evidence"], ""]
    if i.get("notes"): lines += ["## Notes", "", i["notes"], ""]
    open(path, "w").write("\n".join(lines))
print(len(ideas), "ideas written")
