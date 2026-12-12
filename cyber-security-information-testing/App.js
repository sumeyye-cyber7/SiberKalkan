import React from "react";
import { SafeAreaView, StatusBar, StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";

// Supabase bilgilerini aşağıdaki yer tutucularla değiştir.
// YALNIZCA Publishable Key kullan. service_role / secret key kullanma.
const SUPABASE_URL = "https://axwaaelkzdgecgltfvwv.supabase.co"; 
const SUPABASE_KEY = "sb_publishable_TCrevfpRlRBCcDuPaVa79Q_U_Hmfn5A";

const html = `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
<title>SiberKalkan</title>
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<style>
:root{--bg:#08111f;--panel:#111e30;--panel2:#172840;--text:#f2f6ff;--muted:#9fb0c7;--cyan:#55e0d0;--blue:#6d8cff;--line:#263b56;--good:#4bd39a;--bad:#ff7d89}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(circle at 80% 0%,#18385a 0,#08111f 42%);color:var(--text);font-family:Arial,sans-serif;min-height:100vh;padding:22px 16px 36px}
.wrap{max-width:520px;margin:auto}.top{display:flex;align-items:center;justify-content:space-between;margin-bottom:22px}.brand{font-weight:900;font-size:21px;letter-spacing:.4px}.brand span{color:var(--cyan)}.pill{font-size:11px;color:var(--cyan);border:1px solid #2b766f;border-radius:30px;padding:7px 10px}
.hero{padding:23px;border:1px solid #28415e;border-radius:22px;background:linear-gradient(140deg,#172c46,#101c2d);box-shadow:0 14px 40px #0005}
.kicker{font-size:11px;color:var(--cyan);font-weight:800;letter-spacing:1.6px}.hero h1{font-size:29px;line-height:1.12;margin:12px 0}.hero p{color:var(--muted);line-height:1.55;font-size:14px;margin:0 0 18px}
input{width:100%;padding:15px 14px;border-radius:12px;border:1px solid #38516f;background:#091625;color:white;font-size:15px;outline:none;margin:5px 0 12px}
button{border:0;border-radius:12px;padding:14px 16px;font-weight:800;font-size:14px;cursor:pointer}
.primary{background:var(--cyan);color:#06201e;width:100%}.secondary{background:#203653;color:#eaf2ff;width:100%;margin-top:10px}
.section{margin-top:22px}.sectionhead{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}.sectionhead h2{font-size:17px;margin:0}.small{font-size:12px;color:var(--muted)}
.card{background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:18px;margin-top:12px}
.stats{display:flex;gap:10px}.stat{flex:1;background:#0c1929;border-radius:13px;padding:12px}.stat b{display:block;font-size:21px;color:var(--cyan)}.stat small{color:var(--muted);font-size:11px}
.progress{height:7px;background:#26384f;border-radius:20px;overflow:hidden;margin:15px 0}.bar{height:100%;background:linear-gradient(90deg,var(--cyan),var(--blue));width:0%;transition:.2s}
.question{font-size:19px;line-height:1.4;font-weight:800;margin:14px 0 18px}.option{display:block;width:100%;text-align:left;margin:9px 0;background:#172940;border:1px solid #2b4360;color:#eaf2ff;line-height:1.35}.option:active{transform:scale(.99)}.option:disabled{opacity:.8}.feedback{padding:12px;border-radius:12px;margin-top:12px;font-size:13px;line-height:1.45}.correct{background:#10372f;color:#9cf0cf}.wrong{background:#3c202b;color:#ffc1c7}
.hidden{display:none!important}.table{width:100%;border-collapse:collapse;font-size:13px}.table td{padding:11px 5px;border-bottom:1px solid #26384f}.table td:last-child{text-align:right;color:var(--cyan);font-weight:800}.rank{color:var(--muted);width:28px}.notice{font-size:12px;color:var(--muted);line-height:1.5;margin-top:12px}.status{font-size:12px;color:var(--muted);min-height:18px;margin-top:8px}
.footer{text-align:center;color:#7388a4;font-size:11px;margin:24px 0 0}
</style>
</head>
<body>
<div class="wrap">
 <div class="top"><div class="brand">◈ SİBER<span>KALKAN</span></div><div class="pill">BİLGİNİ TEST ET</div></div>
 <section id="home">
  <div class="hero">
   <div class="kicker">DİJİTAL GÜVENLİK GÖREVİ</div>
   <h1>Tehditleri fark et.<br>Doğru kararı ver.</h1>
   <p>Günlük dijital hayattan senaryoları çöz, puanını yükselt ve skor tablosunda yerini al.</p>
   <label class="small" for="player">Oyuncu adın</label>
   <input id="player" maxlength="18" placeholder="Bir kullanıcı adı yaz..." />
   <button class="primary" onclick="startGame()">GÖREVE BAŞLA →</button>
   <div id="configStatus" class="status"></div>
  </div>
  <div class="section">
   <div class="sectionhead"><h2>Nasıl oynanır?</h2><span class="small">3 adım</span></div>
   <div class="card"><b>01 · Senaryoyu oku</b><p class="small">Karşına çıkan dijital güvenlik durumunu değerlendir.</p></div>
   <div class="card"><b>02 · En güvenli seçeneği seç</b><p class="small">Her doğru cevap 10 puan kazandırır.</p></div>
   <div class="card"><b>03 · Skorunu kaydet</b><p class="small">Oyun sonunda puanın çevrimiçi skor tablosuna eklenir.</p></div>
  </div>
 </section>
 <section id="game" class="hidden">
  <div class="sectionhead"><h2>Güvenlik görevi</h2><span id="counter" class="small">1 / 8</span></div>
  <div class="card">
   <div class="stats"><div class="stat"><b id="score">0</b><small>PUAN</small></div><div class="stat"><b id="streak">0</b><small>DOĞRU CEVAP</small></div></div>
   <div class="progress"><div id="bar" class="bar"></div></div>
   <div id="category" class="kicker">E-POSTA GÜVENLİĞİ</div>
   <div id="question" class="question"></div>
   <div id="options"></div>
   <div id="feedback" class="feedback hidden"></div>
   <button id="next" class="primary hidden" onclick="nextQuestion()">SONRAKİ SORU →</button>
  </div>
  <button class="secondary" onclick="goHome()">ANA SAYFAYA DÖN</button>
 </section>
 <section id="result" class="hidden">
  <div class="hero">
   <div class="kicker">GÖREV TAMAMLANDI</div><h1 id="resultTitle">Güzel iş!</h1>
   <p id="resultText">Sonucun hazır.</p>
   <div class="stats"><div class="stat"><b id="finalScore">0</b><small>TOPLAM PUAN</small></div><div class="stat"><b id="finalCorrect">0/8</b><small>DOĞRU</small></div></div>
   <button class="primary" style="margin-top:17px" onclick="goHome()">YENİDEN OYNA</button>
  </div>
  <div class="section card"><div class="sectionhead"><h2>En iyi skorlar</h2><span class="small">Supabase</span></div><div id="leaderboard"><p class="small">Skorlar yükleniyor...</p></div><div id="saveStatus" class="status"></div></div>
 </section>
 <div class="footer">SİBERKALKAN · Güvenli dijital yaşam için öğren</div>
</div>
<script>
const SUPABASE_URL = "__SUPABASE_URL__";
const SUPABASE_KEY = "__SUPABASE_KEY__";
let db = null;
try {
 if (window.supabase && SUPABASE_URL.startsWith("https://") && SUPABASE_KEY.startsWith("sb_publishable_")) {
   db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
 } else {
   document.getElementById("configStatus").textContent = "Supabase bağlantısı için App.js içindeki iki yer tutucuyu doldur.";
 }
} catch(e) { document.getElementById("configStatus").textContent = "Supabase başlatılamadı: " + e.message; }

const questions = [
 {c:"E-POSTA GÜVENLİĞİ",q:"Bankandan geldiğini söyleyen bir e-posta, hesabının kapatılacağını belirterek hemen bağlantıya tıklamanı istiyor. Ne yaparsın?",a:["E-postadaki bağlantıya hemen tıklarım.","Gönderen adresini ve bağlantıyı kontrol eder, bankanın resmî uygulamasından doğrularım.","E-postayı arkadaşlarıma iletirim."],ok:1,why:"Acele ettiren mesajlar oltalama işareti olabilir. Bağlantı yerine kurumun resmî uygulamasını veya adresini kendin aç."},
 {c:"PAROLA GÜVENLİĞİ",q:"Birden fazla hesabında aynı parolayı kullanıyorsun. En iyi güvenlik adımı hangisi?",a:["Aynı parolayı kullanmaya devam etmek.","Parolayı yalnızca bir karakter değiştirerek kullanmak.","Her hesap için benzersiz ve güçlü parola kullanmak."],ok:2,why:"Bir hesabın parolası açığa çıkarsa diğer hesapların da etkilenmesini önlemek için her hesapta farklı parola kullan."},
 {c:"AÇIK WI-FI",q:"Bir kafede ücretsiz Wi-Fi ağına bağlanacaksın. Hangisi daha güvenli bir davranıştır?",a:["Ağın adını görevliye doğrulatıp hassas işlemlerden kaçınırım.","Aynı isimli tüm ağların güvenli olduğunu varsayarım.","Banka bilgilerimi her açık ağda rahatça girerim."],ok:0,why:"Sahte erişim noktaları olabilir. Ağ adını doğrula ve güvenmediğin ağlarda hassas işlemler yapma."},
 {c:"ÇOK FAKTÖRLÜ KİMLİK DOĞRULAMA",q:"Birisi telefonuna gelen doğrulama kodunu senden istiyor. Ne yapmalısın?",a:["Güvendiğini söylerse kodu paylaşırım.","Kodları kimseyle paylaşmam; destek ekibi olduğunu söylese bile doğrularım.","Kodu sosyal medya hesabımda paylaşırım."],ok:1,why:"Tek kullanımlık doğrulama kodları hesabına erişim sağlayabilir. Kimseyle paylaşma."},
 {c:"GÜNCELLEME",q:"Telefonun işletim sistemi için güvenlik güncellemesi bildirimi geldi. En doğru yaklaşım nedir?",a:["Güncellemeyi sürekli ertelerim.","Yalnızca bilinmeyen sitelerden güncelleme indiririm.","Resmî güncellemeyi uygun zamanda yüklerim."],ok:2,why:"Güncellemeler bilinen güvenlik açıklarını kapatabilir. Güncellemeleri resmî kanallardan yükle."},
 {c:"SOSYAL MÜHENDİSLİK",q:"Kendini teknik destek görevlisi olarak tanıtan biri, sorunu çözmek için uzaktan erişim vermeni istiyor. Ne yaparsın?",a:["Kimliğini doğrulamadan erişim vermem; kurumun resmî kanalından iletişim kurarım.","Hemen erişim izni veririm.","Parolamı da mesajla gönderirim."],ok:0,why:"Kimlik doğrulaması yapmadan cihazına erişim verme. Kurumun bilinen resmî iletişim kanalını kullan."},
 {c:"DOSYA GÜVENLİĞİ",q:"Tanımadığın birinden beklemediğin bir ek dosya geldi. Nasıl davranırsın?",a:["Merak edip hemen açarım.","Göndereni ayrı bir kanaldan doğrular, şüpheliyse eki açmam.","Dosyayı başka kişilere gönderirim."],ok:1,why:"Beklenmeyen ekler zararlı içerik taşıyabilir. Göndereni doğrulamadan dosyayı açma."},
 {c:"GİZLİLİK",q:"Bir uygulama, sunduğu işle ilgisiz izinler istiyor. Ne yapmalısın?",a:["Tüm izinleri sorgulamadan kabul ederim.","Uygulamanın istediği her iznin zorunlu olduğunu düşünürüm.","İzinleri değerlendirir, gereksiz olanları reddederim."],ok:2,why:"Uygulamaya yalnızca işlevi için gerekli izinleri vermek gizliliğini korumaya yardımcı olur."}
];
let index=0, score=0, correct=0, locked=false, playerName="";
const $ = id => document.getElementById(id);
function show(id){["home","game","result"].forEach(x=>$(x).classList.toggle("hidden",x!==id));}
function startGame(){
 playerName=$("player").value.trim();
 if(!playerName){$("configStatus").textContent="Devam etmek için bir oyuncu adı yaz.";return;}
 index=0;score=0;correct=0;locked=false;show("game");renderQuestion();
}
function renderQuestion(){
 locked=false;const q=questions[index];
 $("counter").textContent=(index+1)+" / "+questions.length;
 $("score").textContent=score;$("streak").textContent=correct;
 $("bar").style.width=(index/questions.length*100)+"%";
 $("category").textContent=q.c;$("question").textContent=q.q;
 $("feedback").className="feedback hidden";$("next").classList.add("hidden");
 $("options").innerHTML="";
 q.a.forEach((answer,i)=>{const b=document.createElement("button");b.className="option";b.textContent=String.fromCharCode(65+i)+". "+answer;b.onclick=()=>choose(i);$("options").appendChild(b);});
}
function choose(choice){
 if(locked)return;locked=true;const q=questions[index];const buttons=$("options").querySelectorAll("button");
 buttons.forEach(b=>b.disabled=true);
 const good=choice===q.ok;
 if(good){score+=10;correct++;buttons[choice].style.borderColor="#4bd39a";}
 else {buttons[choice].style.borderColor="#ff7d89";buttons[q.ok].style.borderColor="#4bd39a";}
 $("score").textContent=score;$("streak").textContent=correct;
 $("feedback").textContent=(good?"✓ Doğru cevap! ":"✕ Bu kez olmadı. ")+q.why;
 $("feedback").className="feedback "+(good?"correct":"wrong");
 $("next").textContent=index===questions.length-1?"SONUÇLARI GÖR →":"SONRAKİ SORU →";
 $("next").classList.remove("hidden");
}
function nextQuestion(){index++;if(index>=questions.length)finishGame();else renderQuestion();}
async function finishGame(){
 $("bar").style.width="100%";show("result");$("finalScore").textContent=score;$("finalCorrect").textContent=correct+"/8";
 $("resultTitle").textContent=score>=60?"Harika iş, "+playerName+"!": "Görev tamamlandı, "+playerName+"!";
 $("resultText").textContent="Dijital güvenlik görevini bitirdin. Her doğru cevap 10 puan kazandırdı.";
 $("saveStatus").textContent="";$("leaderboard").innerHTML='<p class="small">Skorlar yükleniyor...</p>';
 if(!db){$("saveStatus").textContent="Supabase ayarlanmamış. App.js içindeki URL ve Publishable Key alanlarını doldur."; $("leaderboard").innerHTML='<p class="small">Skor tablosu için bağlantı gerekli.</p>';return;}
 const {error:insertError}=await db.from("siber_skorlar").insert([{oyuncu_adi:playerName,puan:score,tamamlanan_soru:questions.length}]);
 if(insertError){$("saveStatus").textContent="Kayıt hatası: "+insertError.message;}
 else {$("saveStatus").textContent="Skorun Supabase'e kaydedildi.";}
 await loadLeaderboard();
}
async function loadLeaderboard(){
 if(!db)return;
 const {data,error}=await db.from("siber_skorlar").select("oyuncu_adi,puan,tamamlanan_soru,created_at").order("puan",{ascending:false}).limit(10);
 if(error){$("leaderboard").innerHTML='<p class="small">Skorlar okunamadı: '+escapeHtml(error.message)+'</p>';return;}
 if(!data.length){$("leaderboard").innerHTML='<p class="small">Henüz kayıt yok. İlk skor senin olabilir!</p>';return;}
 $("leaderboard").innerHTML='<table class="table">'+data.map((r,i)=>'<tr><td class="rank">'+(i+1)+'.</td><td>'+escapeHtml(r.oyuncu_adi)+'<br><small class="small">'+r.tamamlanan_soru+' soru</small></td><td>'+r.puan+' puan</td></tr>').join("")+'</table>';
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function goHome(){show("home");}
</script>
</body></html>`;

const finalHtml = html
  .replace("__SUPABASE_URL__", SUPABASE_URL)
  .replace("__SUPABASE_KEY__", SUPABASE_KEY);

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#08111f" />
      <WebView
        originWhitelist={["*"]}
        source={{ html: finalHtml }}
        javaScriptEnabled
        domStorageEnabled
        onMessage={() => {}}
        style={styles.webview}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#08111f" },
  webview: { flex: 1, backgroundColor: "#08111f" }
});
