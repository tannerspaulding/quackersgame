import re,pathlib
b=pathlib.Path(__file__).parent
css=(b/"base.css").read_text()
drop=re.compile(r'^(\.wrap|header|h1\{|h2\{|h1 span|\.banner|\.panel|\.jump|\.caption|\.pair|\.shot|\.lineup|\.changes)\b')
css="\n".join(l for l in css.splitlines() if not drop.match(l))+"\n"+(b/"extra.css").read_text()+"\n"+(b/"mini.css").read_text()+"\n"+(b/"board.css").read_text()+"\n"+(b/"home.css").read_text()+"\n"+(b/"social.css").read_text()+"\n"+(b/"monster.css").read_text()+"\n"+(b/"motion.css").read_text()+"\n"+(b/"goose.css").read_text()+"\n"+(b/"daily.css").read_text()+"\n"+(b/"share.css").read_text()+"\n"+(b/"shiny.css").read_text()+"\n"+(b/"night.css").read_text()+"\n"+(b/"pond.css").read_text()+"\n"+(b/"pest.css").read_text()+"\n"+(b/"shadow.css").read_text()+"\n"+(b/"hosp.css").read_text()+"\n"+(b/"silk.css").read_text()+"\n"+(b/"studio.css").read_text()
worlds=",\n".join(x.read_text().rstrip().rstrip(",") for x in [b/"yard.js",b/"manor.js",b/"sea.js",b/"snow.js",b/"theater.js",b/"city.js",b/"mall.js",b/"space.js",b/"castle.js",b/"gameland.js",b/"antique.js",b/"market.js",b/"weather.js",b/"museum.js",b/"pocket.js",b/"school.js",b/"sports.js",b/"sketch.js",b/"flock.js",b/"hospital.js",b/"silk.js",b/"studio.js"])
soon=(b/"soon.js").read_text().rstrip().rstrip(",")
game=(b/"game.js").read_text().replace("/*WORLDS*/",worlds).replace("/*SOON*/",soon).replace("/*MINI*/",(b/"mini.js").read_text()+"\n"+(b/"board.js").read_text()+"\n"+(b/"social.js").read_text()+"\n"+(b/"monster.js").read_text()+"\n"+(b/"goose.js").read_text()+"\n"+(b/"homescreen.js").read_text()+"\n"+(b/"daily.js").read_text()+"\n"+(b/"share.js").read_text()+"\n"+(b/"shiny.js").read_text()+"\n"+(b/"pond.js").read_text()+"\n"+(b/"pest.js").read_text()+"\n"+(b/"shadow.js").read_text()+"\n"+(b/"hospcure.js").read_text())
js=(b/"name-check.js").read_text()+"\n"+(b/"quackers-stats.js").read_text()+"\n"+(b/"art.js").read_text()+"\n"+(b/"accs.js").read_text()+"\n"+(b/"spaceart.js").read_text()+"\n"+(b/"castleart.js").read_text()+"\n"+(b/"gameart.js").read_text()+"\n"+(b/"antiqueart.js").read_text()+"\n"+(b/"marketart.js").read_text()+"\n"+(b/"weatherart.js").read_text()+"\n"+(b/"museumart.js").read_text()+"\n"+(b/"pocketart.js").read_text()+"\n"+(b/"schoolart.js").read_text()+"\n"+(b/"sportsart.js").read_text()+"\n"+(b/"sketchart.js").read_text()+"\n"+(b/"flockart.js").read_text()+"\n"+(b/"hospitalart.js").read_text()+"\n"+(b/"silkart.js").read_text()+"\n"+(b/"studioart.js").read_text()+"\n"+(b/"courtyard.js").read_text()+"\n"+(b/"night.js").read_text()+"\n"+(b/"motion.js").read_text()+"\n"+game
# Mitchell's recorded lines: every voice/<line id>.mp3 replaces the built-in voice for that line. The short code after "?" makes phones fetch a new recording.
import json,hashlib
clips={f.stem:"voice/"+f.name+"?"+hashlib.sha1(f.read_bytes()).hexdigest()[:8] for f in sorted((b.parent/"voice").glob("*.mp3"))}
assert js.count("/*CLIPS*/{}")==1
js=js.replace("/*CLIPS*/{}",json.dumps(clips,separators=(",",":")))
html=(b/"shell.html").read_text().replace("/*CSS*/",css).replace("/*JS*/",js+"\n"+(b/"qr.js").read_text()+"\n"+(b/"save.js").read_text())

# Stamp the build day and time (Eastern) so Settings can show which version a phone is running.
import datetime,zoneinfo
t=datetime.datetime.now(zoneinfo.ZoneInfo("America/New_York"))
html=html.replace("/*BUILD*/",t.strftime("%b ")+str(t.day)+", "+str(t.hour%12 or 12)+t.strftime(":%M %p"))
(b.parent/"index.html").write_text(html)
print(len(html))

# Write voice/lines.json, the list of Mitchell's spoken lines, so the voice booth in the admin area shows new and changed lines by itself. Commit it with the build.
import subprocess
try: subprocess.run(["node",str(b/"voice-lines.mjs")],check=True)
except FileNotFoundError: print("WARNING: Node isn't here, so voice/lines.json was not updated. Run: node src/voice-lines.mjs")
