(() => {
  'use strict';

  const App = (window.ExpositionApp = window.ExpositionApp || {});

  App.sectionsHtml = {
    home: `
      <div class="wrap">
        <div class="hero">
          <div>
            <span class="tag">English Subject · Exposition Text</span>
            <h1>Learn <b>Exposition Text</b> Easily and Interactively</h1>
            <p class="sub">Read. Understand. Play. Share your opinion with strong arguments.</p>
            <p class="mu">ExpositionLearn explains the definition, purpose, types, generic structure and language features of Exposition Text, then lets you practice with a real example, flashcards and a point-based quiz — on your phone or laptop.</p>
            <div class="row">
              <a class="btn" href="#material">Start Learning →</a>
              <a class="btn ghost" href="#flow">See How It Works</a>
            </div>
          </div>
          <svg viewBox="0 0 420 340" role="img" aria-label="Exposition Text structure diagram with Thesis, Arguments, Conclusion and a persuasion megaphone">
            <!-- Soft background glow -->
            <circle cx="220" cy="170" r="135" fill="var(--pl)" opacity="0.7" />

            <!-- Structured Essay Document (Thesis -> Arguments -> Conclusion) -->
            <rect x="60" y="34" width="265" height="272" rx="22" fill="var(--card)" stroke="var(--pr)" stroke-width="3.5" />

            <!-- Thesis Block -->
            <rect x="84" y="58" width="90" height="22" rx="11" fill="var(--pr)" />
            <text x="129" y="73" text-anchor="middle" fill="#ffffff" font-family="Poppins, sans-serif" font-size="11" font-weight="700">THESIS</text>
            <rect x="84" y="90" width="215" height="10" rx="5" fill="var(--bd)" />
            <rect x="84" y="108" width="175" height="10" rx="5" fill="var(--bd)" />

            <!-- Arguments Block -->
            <rect x="84" y="138" width="215" height="44" rx="12" fill="var(--bl)" stroke="var(--bd)" stroke-width="1.5" />
            <circle cx="104" cy="160" r="11" fill="var(--okl)" />
            <path d="M99 160l3.5 3.5 7-7" stroke="var(--ok)" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
            <rect x="124" y="151" width="145" height="8" rx="4" fill="var(--pr)" opacity="0.75" />
            <rect x="124" y="165" width="110" height="7" rx="3.5" fill="var(--bd)" />

            <rect x="84" y="192" width="215" height="44" rx="12" fill="var(--bl)" stroke="var(--bd)" stroke-width="1.5" />
            <circle cx="104" cy="214" r="11" fill="var(--okl)" />
            <path d="M99 214l3.5 3.5 7-7" stroke="var(--ok)" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
            <rect x="124" y="205" width="155" height="8" rx="4" fill="var(--pr)" opacity="0.75" />
            <rect x="124" y="219" width="125" height="7" rx="3.5" fill="var(--bd)" />

            <!-- Reiteration / Conclusion Seal -->
            <rect x="84" y="252" width="126" height="26" rx="13" fill="var(--pl)" stroke="var(--pr)" stroke-width="1.5" />
            <text x="147" y="269" text-anchor="middle" fill="var(--pd)" font-family="Poppins, sans-serif" font-size="10.5" font-weight="700">REITERATION</text>

            <!-- Persuasion Megaphone Badge -->
            <g transform="translate(328 195)">
              <circle r="48" fill="var(--card)" stroke="var(--pr)" stroke-width="3.5" />
              <circle r="38" fill="var(--pl)" />
              <path d="M-20 -6 L6 -16 L6 16 L-20 6 Z" fill="var(--pr)" />
              <rect x="-12" y="6" width="8" height="14" rx="3" fill="var(--pd)" />
              <path d="M13 -10 Q22 0 13 10" fill="none" stroke="var(--pd)" stroke-width="3.5" stroke-linecap="round" />
              <path d="M19 -16 Q31 0 19 16" fill="none" stroke="var(--pr)" stroke-width="3" stroke-linecap="round" />
            </g>
          </svg>
        </div>

        <div id="flow" class="head">
          <span class="tag">Learning Flow</span>
          <h2>What You Will Do Here</h2>
          <p class="mu">Four simple steps, from theory to a fun quiz.</p>
        </div>
        <div class="grid">
          <a class="card step" href="#material">
            <div class="ic" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                <path d="M8 7h8M8 11h6" />
              </svg>
            </div>
            <h3>1. Material</h3>
            <p class="mu">Learn the definition, purpose, types and structure.</p>
          </a>
          <a class="card step" href="#example">
            <div class="ic" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="8" y1="13" x2="16" y2="13" />
                <line x1="8" y1="17" x2="13" y2="17" />
              </svg>
            </div>
            <h3>2. Example</h3>
            <p class="mu">Read a real text with every part labeled.</p>
          </a>
          <a class="card step" href="#vocabulary">
            <div class="ic" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="5" width="14" height="14" rx="3" />
                <path d="M7 14l2.5-6 2.5 6M8 12h3" />
                <path d="M17 9h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-2" />
              </svg>
            </div>
            <h3>3. Vocabulary</h3>
            <p class="mu">Flip flashcards of useful opinion words.</p>
          </a>
          <a class="card step" href="#quiz">
            <div class="ic" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M9.5 9.5a2.5 2.5 0 0 1 4.5 1.5c0 1.5-2 2-2 3.5" />
                <circle cx="12" cy="17.5" r="0.8" fill="currentColor" />
              </svg>
            </div>
            <h3>4. Quiz</h3>
            <p class="mu">Answer 20 questions, build a streak, and get a score report.</p>
          </a>
        </div>
      </div>
    `,

    material: `
      <div class="wrap">
        <div class="head">
          <span class="tag">Module 1</span>
          <h1>Exposition Text Material</h1>
          <p class="mu">Every part of Exposition Text, explained in English and Indonesian.</p>
        </div>
        <div class="stack">
          <div class="card">
            <h3>Definition</h3>
            <div class="bi">
              <div class="blk">
                <span>English</span>
                <p>Exposition text is a text that presents the writer’s idea, opinion or point of view about an issue, and supports it with logical arguments.</p>
              </div>
              <div class="blk id">
                <span>Bahasa Indonesia</span>
                <p>Teks eksposisi adalah teks yang memaparkan ide, pendapat, atau sudut pandang penulis tentang suatu isu, lalu mendukungnya dengan argumen yang logis.</p>
              </div>
            </div>
          </div>

          <div class="card">
            <h3>Purpose / Social Function</h3>
            <div class="bi">
              <div class="blk">
                <span>English</span>
                <p>The purpose is to persuade the reader that the writer’s point of view is reasonable, important, and true, supported by logical arguments, facts, data, or real examples.</p>
              </div>
              <div class="blk id">
                <span>Bahasa Indonesia</span>
                <p>Tujuannya adalah memaparkan pendapat secara terstruktur dan meyakinkan pembaca bahwa topik atau isu yang dibahas memang penting serta masuk akal melalui argumen logis.</p>
              </div>
            </div>
          </div>

          <div class="card">
            <h3>Types of Exposition Text</h3>
            <p class="mu">Ada dua jenis teks eksposisi dalam bahasa Inggris (keduanya bersifat argumentatif dari satu sudut pandang):</p>
            <div class="bi">
              <div class="blk">
                <span>Analytical Exposition</span>
                <p>Analyzes an issue from one point of view and persuades the reader that the idea is important. It does <strong>not</strong> urge the reader to act.</p>
                <p class="mu mt-sm">Mengupas suatu isu secara mendalam dari satu sudut pandang untuk meyakinkan pembaca, tanpa bermaksud mengajak pembaca bertindak.</p>
              </div>
              <div class="blk id">
                <span>Hortatory Exposition</span>
                <p>Gives an opinion and also urges the reader to do, or not do, something through a clear recommendation.</p>
                <p class="mu mt-sm">Menyampaikan opini sekaligus mengajak/mendorong pembaca bertindak lewat saran (<em>recommendation</em>).</p>
              </div>
            </div>
          </div>

          <div class="card">
            <h3>Generic Structure</h3>
            <p class="mu">Keduanya diawali <strong>Thesis</strong> dan <strong>Arguments</strong>; perbedaannya ada pada bagian penutup:</p>
            <span class="chip">Analytical Exposition</span>
            <div class="flow">
              <div><b>1. Thesis</b>Terletak di paragraf awal; memperkenalkan isu dan posisi/sudut pandang penulis.</div>
              <div><b>2. Arguments</b>Paragraf isi berisi alasan logis, fakta, atau bukti; makin valid, pembaca makin yakin.</div>
              <div><b>3. Reiteration / Conclusion</b>Paragraf akhir yang menegaskan kembali (<em>restate</em>) posisi penulis di awal.</div>
            </div>
            <span class="chip">Hortatory Exposition</span>
            <div class="flow">
              <div><b>1. Thesis</b>Introduces the issue and the writer’s position.</div>
              <div><b>2. Arguments</b>Reasons and evidence that support the position.</div>
              <div><b>3. Recommendation</b>Says what should or should not be done.</div>
            </div>
            <div class="ex"><small>Thesis example</small><br>“I strongly believe that taking care of our mental health is just as crucial as maintaining our physical well-being.”</div>
            <div class="ex"><small>Reiteration example (Analytical)</small><br>“In conclusion, mental health is not something that should be taken lightly.”</div>
            <div class="ex"><small>Recommendation example (Hortatory)</small><br>“Therefore, the school should install refill stations in every building.”</div>
          </div>

          <div class="card">
            <h3>Analytical Exposition Text (Deep Dive)</h3>
            <p class="mu">Ringkasan lengkap pengertian, fungsi sosial, dan kaidah kebahasaan Analytical Exposition:</p>
            <div class="bi">
              <div class="blk">
                <span>Pengertian &amp; Tujuan (Social Function)</span>
                <p>Teks argumentatif yang memaparkan pandangan atau ide penulis tentang suatu isu agar pembaca yakin bahwa topik tersebut <strong>penting dan masuk akal</strong>—tanpa menyuruh pembaca melakukan tindakan tertentu.</p>
              </div>
              <div class="blk id">
                <span>Detail Struktur (Generic Structure)</span>
                <p><strong>1. Thesis</strong> (paragraf awal): Memperkenalkan isu &amp; posisi penulis.<br><strong>2. Arguments</strong>: Alasan logis disertai fakta, data, atau contoh.<br><strong>3. Reiteration / Conclusion</strong> (paragraf akhir): Menegaskan kembali (<em>restate</em>) posisi penulis.</p>
              </div>
            </div>
          </div>

          <div class="card">
            <h3>Kaidah Kebahasaan (Language Features)</h3>
            <p class="mu">Ciri-ciri kebahasaan yang dominan digunakan dalam Analytical &amp; Hortatory Exposition Text:</p>
            <div class="list">
              <div><strong>Simple present tense</strong><small>Membahas fakta, kebenaran umum, &amp; opini saat ini (<em>is, care, think, prevent</em>).</small></div>
              <div><strong>Internal conjunctions</strong><small>Menghubungkan argumen di dalam teks agar koheren (<em>firstly, furthermore, besides, in addition, meanwhile, therefore</em>).</small></div>
              <div><strong>Causal conjunctions</strong><small>Kata hubung sebab-akibat (<em>because, because of, due to, by, as a result, consequently</em>).</small></div>
              <div><strong>Mental verbs</strong><small>Mengekspresikan pikiran, perasaan, atau persepsi (<em>realize, feel, notice, think, believe, expect</em>).</small></div>
              <div><strong>Evaluative words</strong><small>Kata sifat untuk menilai/mengevaluasi sesuatu (<em>important, valuable, trustworthy, significant, crucial, harmful</em>).</small></div>
              <div><strong>Formal grammar &amp; modals</strong><small>Bahasa lugas, objektif, tanpa bahasa gaul; Hortatory memakai modals (<em>should, must, ought to</em>).</small></div>
            </div>
          </div>

          <div class="card">
            <h3>Langkah Menulis Analytical Exposition</h3>
            <p class="mu">Panduan ringkas menyusun paragraf Analytical Exposition Text:</p>
            <div class="flow">
              <div><b>Step 1 · Tentukan Isu</b>Pilih topik yang jelas dan tentukan satu sudut pandang (pro atau kontra).</div>
              <div><b>Step 2 · Susun Thesis</b>Perkenalkan topik beserta pendapat utama Anda di paragraf pertama.</div>
              <div><b>Step 3 · Kembangkan Arguments</b>Berikan 2–3 alasan logis dengan fakta serta <em>internal/causal conjunctions</em>.</div>
              <div><b>Step 4 · Tutup dengan Reiteration</b>Simpulkan dengan menegaskan ulang pendapat awal tanpa kalimat ajakan.</div>
            </div>
          </div>

          <div class="center">
            <a class="btn" href="#example">Continue to Example →</a>
          </div>
        </div>
      </div>
    `,

    example: `
      <div class="wrap">
        <div class="head">
          <span class="tag">Module 2</span>
          <h1>Example of Exposition Text</h1>
          <p class="mu">Each part is labeled with its generic structure. Words with a dotted underline are new vocabulary — hover or tap to see the meaning.</p>
        </div>

        <div class="paper">
          <h2>Why Students Should Read Every Day</h2>
          <p class="center mu paper-subtitle">An original hortatory exposition example</p>
          <div class="sb">
            <span class="st t1">Thesis</span>
            <p>Reading is one of the most <span class="v" tabindex="0" data-m="penting sekali">essential</span> habits a student can have. In my opinion, every student <span class="v" tabindex="0" data-m="sebaiknya">should</span> read for at least twenty minutes a day.</p>
          </div>
          <div class="sb">
            <span class="st t2">Argument 1</span>
            <p>First, reading <span class="v" tabindex="0" data-m="memperluas">expands</span> our vocabulary. Students who read often meet new words in context, so they <span class="v" tabindex="0" data-m="mengingat">remember</span> them more easily.</p>
          </div>
          <div class="sb">
            <span class="st t2">Argument 2</span>
            <p>Moreover, reading improves concentration. A student who finishes a chapter learns to focus for a long time, which is a <span class="v" tabindex="0" data-m="manfaat">benefit</span> in every school subject.</p>
          </div>
          <div class="sb">
            <span class="st t2">Argument 3</span>
            <p>Finally, reading is cheap and easy. School libraries <span class="v" tabindex="0" data-m="menyediakan">provide</span> hundreds of books for free.</p>
          </div>
          <div class="sb">
            <span class="st t3">Recommendation</span>
            <p>Therefore, students should make reading a daily routine. Schools should also <span class="v" tabindex="0" data-m="mendorong">encourage</span> this habit by giving students quiet time to read.</p>
          </div>
        </div>

        <div class="paper mt-lg">
          <h2>The Importance of Eating Breakfast</h2>
          <p class="center mu paper-subtitle">An analytical exposition example (Thesis → Arguments → Reiteration)</p>
          <div class="sb">
            <span class="st t1">Thesis</span>
            <p>Many people prefer to skip breakfast in the morning. However, eating breakfast is actually an <span class="v" tabindex="0" data-m="sangat penting">essential</span> habit before starting daily activities. There are several reasons why breakfast is important for our body.</p>
          </div>
          <div class="sb">
            <span class="st t2">Argument 1</span>
            <p>Firstly, breakfast <span class="v" tabindex="0" data-m="menyediakan">provides</span> energy after a long night of fasting while sleeping. When we wake up, our blood sugar level is typically low. Eating a healthy meal helps <span class="v" tabindex="0" data-m="mengisi ulang">refuel</span> our energy so we can concentrate better at school or work.</p>
          </div>
          <div class="sb">
            <span class="st t2">Argument 2</span>
            <p>Secondly, regular breakfast helps <span class="v" tabindex="0" data-m="menjaga">maintain</span> a healthy weight. People who skip breakfast tend to feel excessively hungry later in the day, which often leads to <span class="v" tabindex="0" data-m="makan berlebihan">overeating</span> unhealthy food during lunch.</p>
          </div>
          <div class="sb">
            <span class="st t3">Reiteration / Conclusion</span>
            <p>In conclusion, eating breakfast is definitely not something we should ignore. Considering its great <span class="v" tabindex="0" data-m="manfaat">benefits</span> for energy and weight management, making time for a healthy morning meal is <span class="v" tabindex="0" data-m="krusial / penting sekali">crucial</span> for our overall well-being.</p>
          </div>
          <div class="ex"><small>Analisis Kaidah Kebahasaan pada Teks di Atas</small><br>• <strong>Simple Present Tense:</strong> <em>prefer, is, provides, helps, tend</em><br>• <strong>Internal Conjunctions:</strong> <em>However, Firstly, Secondly, In conclusion</em><br>• <strong>Causal Conjunction:</strong> <em>so</em> (menunjukkan akibat)<br>• <strong>Evaluative Words:</strong> <em>essential, healthy, unhealthy, great, crucial</em></div>
        </div>

        <div class="center mt-lg">
          <a class="btn" href="#vocabulary">Continue to Vocabulary →</a>
        </div>
      </div>
    `
  };
})();
