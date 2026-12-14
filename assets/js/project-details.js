window.PROJECT_DETAILS = {
  "az": {
    "ui": {
      "backToProjects": "Bütün layihələrə qayıt",
      "backHome": "Ana səhifə",
      "specsLabel": "Texniki Pasport",
      "overviewTitle": "Layihənin Məqsədi və Yanaşma",
      "featuresTitle": "Əsas Modullar və Funksiyalar",
      "architectureTitle": "Arxitektura, Təhlükəsizlik və Məxfilik",
      "limitationsTitle": "Testlər və Məlum Məhdudiyyətlər",
      "stackTitle": "Texnologiya və Alətlər",
      "nextProject": "Növbəti layihə",
      "prevProject": "Əvvəlki layihə"
    },
    "projects": {
      "legaldesk": {
        "slug": "legaldesk",
        "eyebrow": "Layihə 01 — Chrome Genişlənməsi · v1.2.4",
        "title": "LegalDesk — e-Məhkəmə Bildiriş Köməkçisi",
        "subtitle": "Hüquqşünasın gündəlik məhkəmə işlərini bir yerdə, yalnız öz kompüterində idarə edən lokal-öncəlikli Chrome MV3 genişlənməsi.",
        "image": "../assets/images/projects/legaldesk.jpg",
        "specs": [
          { "label": "Platforma", "value": "Chrome Extension (MV3, min. 116)" },
          { "label": "Versiya", "value": "v1.2.4" },
          { "label": "Məlumat Saxlama", "value": "IndexedDB + File System Access" },
          { "label": "Şifrələmə", "value": "AES-256-GCM (PBKDF2 600k)" },
          { "label": "Testlər", "value": "282+ test (Node / jsdom)" }
        ],
        "overview": [
          "LegalDesk e-Məhkəmə portalından gələn bildirişləri toplayaraq onları strukturlaşdırılmış iş profillərinə, qərarlara, sənədlərə, müddətlərə, iclaslara, qeydlərə, tapşırıqlara və xatırlatmalara çevirir.",
          "Genişlənmə həm tam ekran idarəetmə paneli (app.html + Ctrl/Cmd+K axtarış palitrası), həm də e-Məhkəmə səhifəsi açıq ikən işin kontekstini tanıyan daimi Chrome Side Panel (320–400px) təqdim edir. Bütün interfeys FOUC-suz Açıq, Tünd və Sistem temaları ilə işləyir."
        ],
        "features": [
          {
            "title": "Case Manager & 8-Tab İş Profili",
            "desc": "Hər iş üçün vahid profil (nömrə, məhkəmə, hakim, tərəflər, status, etiketlər). Bildirişdən iş avtomatik yaranır, dublikatların qarşısı alınır və fərqli nömrələr səhvən birləşdirilmir."
          },
          {
            "title": "Case Radar Dashboard",
            "desc": "Real lokal məlumatlar əsasında təcili müddətləri, yaxınlaşan iclasları, yeni qərarları və diqqət tələb edən işləri risk rəngləri ilə göstərən idarəetmə paneli."
          },
          {
            "title": "Decision & Document Archive",
            "desc": "Qərarın növü, təqdim/qüvvəyə minmə tarixləri və şikayət statusu izlənir. Sənədlər File System Access API ilə istifadəçinin seçdiyi qovluğa yazılır və SHA-256 ilə geri oxunub təsdiqlənir."
          },
          {
            "title": "Xatırlatma Mühərriki & Gmail",
            "desc": "MV3 service worker + chrome.alarms ilə iclas (1 gün / 3 saat / 30 dəq) və müddət (3/2/1 gün) bildirişləri. İstəyə görə istifadəçinin öz OAuth Client ID-si ilə Gmail xatırlatmaları."
          },
          {
            "title": "İstinad Linkləyici (e-Qanun)",
            "desc": "Səhifədəki 'MPM 77.1', 'MM-nin 21.1-ci maddəsi' kimi istinadları tanıyaraq e-Qanun aktlarına keçid yaradır; popup və side panel-də məcəllə siyahısı saxlayır."
          },
          {
            "title": "Şifrəli Backup & Bərpa",
            "desc": "Seçilmiş işlər və ya bütün baza üçün ZIP backup (istəyə görə PBKDF2-SHA256 + AES-256-GCM parol şifrələməsi), Merge və ya təhlükəsiz Replace rejimi."
          }
        ],
        "architecture": [
          "Məxfi istifadəçi mətnləri (qeydlər, tapşırıqlar, qərar/müddət qeydləri) IndexedDB-də AES-256-GCM ilə şifrələnir; iş nömrələri və tarixlər isə filtr/axtarış üçün açıq saxlanılır.",
          "Sərt CSP (script-src 'self'), sıfır telemetriya və sıfır kənar CDN. Yalnız e-mehkeme.gov.az, e-qanun.az və (istifadəçi qoşarsa) gmail.googleapis.com ilə əlaqə.",
          "Bütün istifadəçi mətnləri DOM-a təhlükəsiz üsulla yazılır (innerHTML qadağası statik testlə yoxlanır); ZIP bərpasında zip-slip və zip-bomb qorunması tətbiq edilib."
        ],
        "limitations": [
          "282+ unit və inteqrasiya testi Node.js + fake-indexeddb + jsdom mühitində keçib; real Chrome brauzerində və canlı e-Məhkəmə portalında E2E sınağı aparılmayıb.",
          "e-Qanun bağlantılarında 14 aktdan 4-ü (MM, ƏM, MPM, AM) URL ilə təmin edilib; digərləri üçün istifadəçi öz linkini əlavə edə bilər.",
          "Chrome və kompüter tam bağlı olduqda yerli xatırlatmalar və e-poçtlar işə düşmür; oyananda buraxılmış xatırlatmalar cari vəziyyətə uyğun yenidən hesablanır."
        ],
        "stack": ["Chrome MV3", "Vanilla JS", "IndexedDB", "Web Crypto (AES-256-GCM)", "File System Access API", "Gmail API (OAuth)", "Shadow DOM", "Node.js Test Runner", "jsdom"],
        "prev": "iddia-hazirlayici",
        "next": "normacheck"
      },
      "normacheck": {
        "slug": "normacheck",
        "eyebrow": "Layihə 02 — Masaüstü Tətbiq · v0.7.3",
        "title": "NormaCheck — Hüquqi İstinad Yoxlayıcısı",
        "subtitle": "Hüquqi sənədlərdəki qanun və maddə istinadlarını istifadəçinin təsdiqlədiyi lokal SQLite bazasına qarşı deterministik qaydalarla yoxlayan masaüstü proqram.",
        "image": "../assets/images/projects/normacheck.jpg",
        "specs": [
          { "label": "Platforma", "value": "Windows Desktop (PySide6 / EXE)" },
          { "label": "Versiya", "value": "v0.7.3" },
          { "label": "Baza", "value": "Lokal SQLite" },
          { "label": "Analiz Modeli", "value": "100% Deterministik (LLM-siz)" },
          { "label": "Testlər", "value": "143 avtomatlaşdırılmış test" }
        ],
        "overview": [
          "NormaCheck iddia ərizələri, apellyasiya şikayətləri, etirazlar və digər hüquqi sənədlərdəki maddə/hissə/bənd istinadlarını və dırnaq içi sitatları lokal qanunvericilik bazası ilə tutuşdurur.",
          "Proqram tamamilə deterministik qayda mühərriki üzərində qurulub: heç bir LLM və ya bulud servisi tələb etmir. Hər hansı sənəd bazaya daxil edilməzdən əvvəl istifadəçiyə tam struktur ilkin baxışı və xəbərdarlıqlar göstərilir."
        ],
        "features": [
          {
            "title": "Vahid PDF & Sənəd Parseri",
            "desc": "Üstündən xətt çəkilmiş köhnə redaksiyaları kənarlaşdırır, dəyişiklik siyahılarını ayırır, 98¹ / 47.2-1 tipli əlavə maddələri tanıyır (390 səhifəlik CM PDF-də 2,177 struktur vahidi uğurla çıxarılıb)."
          },
          {
            "title": "45 Rəsmi Mənbə Monitorinqi",
            "desc": "20 e-Qanun məcəllə səhifəsi, 16 rəsmi PDF/HTML alternativi, 8 dövlət kataloqu və aviasiya mənbəsi üzərində HEAD/Range yoxlaması və SHA-256 dəyişiklik izləməsi."
          },
          {
            "title": "Kontekstual İstinad Tanıma",
            "desc": "İddia, apellyasiya və etiraz sənədlərini tanıyır; 'həmin Məcəllə', 'bu Qanun' kimi istinadları cari bölmədəki əvvəlki qanun kontekstinə bağlayır."
          },
          {
            "title": "4 Statuslu Dəqiq Hesabat",
            "desc": "Hər istinadı 'Təsdiqləndi', 'Səhv istinad', 'Uyğunsuzluq' və ya 'Yoxlama mümkün olmadı' kimi kateqoriyalaşdırır; nəticəni DOCX və PDF kimi ixrac edir."
          },
          {
            "title": "İdxal İlkin Baxışı (Preview)",
            "desc": "Heç bir sənəd istifadəçi təsdiqi olmadan bazaya düşmür. Tam ad, qısa ad, aliaslar, redaksiya tarixi və mənbə etibarlılığı əvvəlcədən yoxlanır."
          },
          {
            "title": "Performans və Klaviatura Axını",
            "desc": "95 ms debounce axtarışı, toplu SQL sorğuları, 165 ms səhifə keçidləri, Ctrl+1..4 / Ctrl+O / F5 qısayolları və yarım-ekran responsive düzən."
          }
        ],
        "architecture": [
          "Əsas istinad yoxlaması tam oflayn rejimdə lokal SQLite bazası (%LOCALAPPDATA%\\NormaCheck\\normacheck.db) üzərində işləyir.",
          "Online mənbə monitoru yalnız .gov.az, president.az və e-qanun.az HTTPS hostlarını qəbul edir; IP, lokal şəbəkə və qeyri-standart portları rədd edir.",
          "Mənbə etibarı interfeysdə ayrıca işarələnir (e-Qanun əsas reyestri, arxiv formatlı səhifə, rəsmi dövlət ehtiyat nüsxəsi); arxiv nüsxələri avtomatik cari redaksiya kimi qəbul edilmir."
        ],
        "limitations": [
          "143 avtomatlaşdırılmış test uğurla keçib; build mühitində PySide6 GUI runtime və şəbəkə çıxışı olmadığı üçün canlı Windows GUI və real mənbə scan-i ayrıca sınanmalıdır.",
          "Skan edilmiş PDF-lər və köhnə .doc formatı dəstəklənmir; qanun adı göstərilməyən və kontekstə bağlanmayan tək maddə istinadları naməlum qalır.",
          "Proqram yalnız istifadəçinin təsdiqlədiyi lokal mətnlərə əsaslanır və hüquqi rəy və ya rəsmi qüvvədə olma təsdiqi vermir."
        ],
        "stack": ["Python 3.11–3.13", "PySide6 (Qt)", "SQLite", "PyMuPDF / PDF Parser", "python-docx", "SHA-256", "PyInstaller", "pytest"],
        "prev": "legaldesk",
        "next": "contract-checker"
      },
      "contract-checker": {
        "slug": "contract-checker",
        "eyebrow": "Layihə 03 — Lokal Veb Tətbiq & EXE · v4.5.3",
        "title": "Müqavilə Yoxlayıcı (Contract Checker)",
        "subtitle": "Azərbaycan dilində və ikidilli müqavilələri göndərməzdən əvvəl lokal analiz edən, Word şərhləri və izlənən dəyişikliklər yazan hüquqi nəzarət proqramı.",
        "image": "../assets/images/projects/contract-checker.jpg",
        "specs": [
          { "label": "Platforma", "value": "Flask Lokal Veb + Windows EXE" },
          { "label": "Versiya", "value": "v4.5.3" },
          { "label": "Dəstəklənən Formatlar", "value": ".docx, .pdf, .txt, .doc" },
          { "label": "Şəbəkə / Bulud", "value": "0 sorğu (100% Lokal)" },
          { "label": "Çıxış", "value": "Şərhli DOCX, Track Changes, HTML" }
        ],
        "overview": [
          "Müqavilə Yoxlayıcı hüquqşünasların müqavilə yoxlama prosesini sürətləndirmək üçün hazırlanmış tam lokal tətbiqdir. Heç bir sənəd xarici API-yə və ya bulud servisinə göndərilmir.",
          "Yalnız Python tələb etməyən Windows EXE (və ya developer rejimində Flask lokal serveri) vasitəsilə brauzerdə açılır; təhlil nəticələrini üç səviyyədə (Xəta, Xəbərdarlıq, Məlumat) göstərir və birbaşa Word sənədinə yazır."
        ],
        "features": [
          {
            "title": "Dərin Müqavilə Auditi",
            "desc": "Məcburi müddəalar, bənd nömrələməsi (NUM-JUMP), rəqəm↔yazı uyğunluğu, cədvəl hesabları (ƏDV, cəmi, yekun), tarixlər, VÖEN/IBAN/SWIFT və Kiril/Latın qarışığını yoxlayır."
          },
          {
            "title": "Word Şərhləri & İzlənən Dəyişiklik",
            "desc": "Tapıntıları aid olduğu paraqraf və ya cədvəl xanasına Word şərhi (w:comment) kimi əlavə edir. Mexaniki düzəlişləri (boşluq, durğu, cədvəl cəmi) re-analizlə doğrulayıb Track Changes (w:del/w:ins) kimi yazır."
          },
          {
            "title": "Qaydalarım (Playbook Engine)",
            "desc": "Kod yazmadan şirkət standartları yaradın: müddəa tələbi, say/faiz həddi (məs. cərimə ≤ 0.1%), icazə verilən siyahı, şərti qaydalar və canlı sınaq qutusu."
          },
          {
            "title": "İkidilli Uyğunluq Yoxlaması",
            "desc": "AZ/RU/EN bloklarını cütləndirərək məbləğ, valyuta, faiz, gün növü (iş/təqvim), tarix, VÖEN/IBAN/SWIFT və bənd sayının dillər arası uyğunluğunu yoxlayır."
          },
          {
            "title": "Orfoqrafiya Yoxlaması (BETA)",
            "desc": "~84 min sözdən ibarət lüğət, şəkilçi qaydaları (q→ğ, k→y, ahəng qanunu) və istifadəçinin öz hüquqi terminləri üçün istisna siyahısı."
          },
          {
            "title": "PDF, Lokal OCR & Reyestr Müqayisəsi",
            "desc": "Mətn qatlı PDF-lərlə yanaşı skan PDF-lər üçün razılıqla lokal Tesseract OCR (aze/rus/eng) dəstəyi və rəsmi qanun reyestri faylı (CSV/JSON) ilə fərq cədvəli."
          }
        ],
        "architecture": [
          "Analiz nüvəsi (contract_checker.py) veb qabığından (ccapp/) tam ayrıdır və həm CLI, həm də Python kitabxanası kimi istifadə oluna bilir.",
          "Flask serveri yalnız 127.0.0.1 üzərində işləyir; Host/Origin yoxlaması (DNS-rebinding qorunması), sessiya tokeni və sərt CSP tətbiq edilib.",
          "Orijinal .docx faylı heç vaxt dəyişdirilmir; nəticə yeni fayl ('… - şərhli.docx') kimi yaradılır. PDF-lərdəki JavaScript/yerləşdirilmiş fayllar icra edilmir."
        ],
        "limitations": [
          "Hüquqi mühakimə tələb edən sahələr (rəqəm↔yazı uyğunsuzluğu, tarix, tərəf adları, qanun istinadları) heç vaxt avtomatik düzəldilmir — yalnız şərh kimi bildirilir.",
          "İkidilli yoxlama tərcümənin hüquqi mənasını deyil, dil-müstəqil dəyərləri (məbləğ, tarix, rekvizit) müqayisə edir; rus dilində söz-rəqəmlər oxunmur.",
          "Orfoqrafiya lüğətinin geniş yayımı üçün nəşriyyat icazəsi tələb olunur; hazırda BETA açarı ilə istəyə bağlı aktivləşdirilir."
        ],
        "stack": ["Python", "Flask", "OOXML (w:comment / Track Changes)", "Tesseract OCR", "LibreOffice CLI", "Playwright", "PyInstaller", "pytest"],
        "prev": "normacheck",
        "next": "iddia-hazirlayici"
      },
      "iddia-hazirlayici": {
        "slug": "iddia-hazirlayici",
        "eyebrow": "Layihə 04 — Lokal Veb Tətbiq & EXE · v1.3.0",
        "title": "İddia Ərizəsi Hazırlayıcı",
        "subtitle": "Mülki iddia ərizələrini 9 bölməli forma, canlı A4 önbaxış, fakt–sübut matrisi və maliyyə hesablamaları ilə tərtib edib Word/PDF çıxaran lokal proqram.",
        "image": "../assets/images/projects/iddia-hazirlayici.jpg",
        "specs": [
          { "label": "Platforma", "value": "Flask Lokal Veb + Windows EXE" },
          { "label": "Versiya", "value": "v1.3.0" },
          { "label": "Sənəd Növləri", "value": "Mülki iddia, Nikah, Məktub, Sorğu" },
          { "label": "Çıxış Formatları", "value": "DOCX, PDF, TXT, Paket (.zip)" },
          { "label": "Testlər", "value": "112 pytest testi" }
        ],
        "overview": [
          "İddia Ərizəsi Hazırlayıcı məhkəməyə müraciət sənədlərinin hazırlanmasını sistemləşdirən, çatışmazlıqları əvvəlcədən aşkarlayan və formatlanmış Word/PDF sənədləri yaradan tam lokal tətbiqdir.",
          "Hüquqşünas solda 9 bölməli strukturlaşdırılmış formanı doldurduqca sağda Word standartlarına (Times New Roman 14, səhifə nömrəsi, sağ yarı başlıq) uyğun canlı A4 önbaxış formalaşır."
        ],
        "features": [
          {
            "title": "9 Bölməli Forma & Canlı A4 Önbaxış",
            "desc": "Məhkəmə, tərəflər, faktiki hallar, hüquqi əsaslar, tələblər, məhkəməyə qədər cəhd və əlavələr. İş növü şablonları (borc, ödəniş, əmək haqqı, işə bərpa, ziyan, icarə, nikah)."
          },
          {
            "title": "Fakt–Sübut Matrisi",
            "desc": "Hər faktı konkret əlavələrə çox-çoxa əlaqə ilə bağlayır; mətndə '(Əlavə № 1, 2)' avtomatik yazılır və əlavə sırası dəyişdikdə nömrələr dinamik yenilənir."
          },
          {
            "title": "Maliyyə & Dövlət Rüsumu Mühərriki",
            "desc": "Əsas borc, qismən ödənişlər, müqavilə/qanuni/cərimə faizləri (illik/365, illik/360, gündəlik), dövlət rüsumu hesablaması və məbləğin Azərbaycan dilində düzgün sözlə yazılışı."
          },
          {
            "title": "Prosessual Yoxlama & İddia Müddəti",
            "desc": "12 bəndlik prosessual yoxlama siyahısı, iddia müddətinin başlanğıc/dayandırma/kəsilmə/29 fevral hesablaması və doldurulmamış '[...]' yerlərin aşkarlanması."
          },
          {
            "title": "Vahid Layihə & Versiya Sistemi",
            "desc": "Avtosaxlama, versiya tarixçəsi, müqayisə, zibil qutusu, tərəf kitabçası və SHA-256 manifestli AES-256-GCM şifrəli ehtiyat nüsxə."
          },
          {
            "title": "DOCX / PDF / ZIP Paket İxracı",
            "desc": "Hər ixracdan əvvəl Yekun Yoxlama icra olunur. İxrac edilən faylın açılması, Azərbaycan simvolları və 'Səhifə k / n' strukturu faktiki yoxlanılır."
          }
        ],
        "architecture": [
          "Yalnız 127.0.0.1 üzərində işləyir; Host/Origin yoxlaması, sessiya tokeni və sərt CSP (inline skript/stil yoxdur) tətbiq olunub. Heç bir məlumat xarici serverə göndərilmir.",
          "Azərbaycan dili qrammatika modulu (azwords.py) rəqəm→söz çevirməsini və illərə düzgün sait şəkilçisini (2026-cı, 2025-ci, 2024-cü) avtomatik tətbiq edir.",
          "Hüquqi mənbələr reyestri (/menbeler) hər normanın e-qanun.az keçidini və 180 günlük yoxlama statusunu izləyir."
        ],
        "limitations": [
          "melumat.json-dakı rüsum cədvəli və MPM istinadları nümunə kimi daxil edilib; rəsmi mənbə ilə təsdiqlənməyənədək rüsum ərizəyə avtomatik yazılmır ('[məbləğ təsdiqlənməlidir]').",
          "Nikah, məktub və sorğu şablonlarında hələ matris və maliyyə hesablaması yoxdur; proqram hüquqi məsləhət vermir, yurisdiksiya və sübutlara vəkil cavabdehdir.",
          "112 pytest testi və Chromium UI yoxlaması aparılıb; Windows EXE build-i ilk buraxılışdan sonra Windows mühitində ayrıca sınanmalıdır."
        ],
        "stack": ["Python", "Flask", "python-docx", "PDF Generation (Liberation Fonts)", "Web Crypto / AES-256-GCM", "Playwright", "PyInstaller", "pytest"],
        "prev": "contract-checker",
        "next": "legaldesk"
      }
    }
  },
  "en": {
    "ui": {
      "backToProjects": "Back to all projects",
      "backHome": "Home",
      "specsLabel": "Technical Brief",
      "overviewTitle": "Purpose & Approach",
      "featuresTitle": "Key Modules & Capabilities",
      "architectureTitle": "Architecture, Security & Privacy",
      "limitationsTitle": "Testing & Known Limitations",
      "stackTitle": "Tech Stack",
      "nextProject": "Next project",
      "prevProject": "Previous project"
    },
    "projects": {
      "legaldesk": {
        "slug": "legaldesk",
        "eyebrow": "Project 01 — Chrome Extension · v1.2.4",
        "title": "LegalDesk — e-Court Case Assistant",
        "subtitle": "A local-first Chrome MV3 extension that organizes a lawyer's daily court workflow on their own machine.",
        "image": "../assets/images/projects/legaldesk.jpg",
        "specs": [
          { "label": "Platform", "value": "Chrome Extension (MV3, min. 116)" },
          { "label": "Version", "value": "v1.2.4" },
          { "label": "Storage", "value": "IndexedDB + File System Access" },
          { "label": "Encryption", "value": "AES-256-GCM (PBKDF2 600k)" },
          { "label": "Tests", "value": "282+ automated (Node / jsdom)" }
        ],
        "overview": [
          "LegalDesk collects notifications from Azerbaijan's e-Məhkəmə portal and converts them into structured case profiles, decisions, documents, deadlines, hearings, notes, tasks, and reminders.",
          "It provides both a full-screen desktop workspace (with a Ctrl/Cmd+K global command palette) and a responsive Chrome Side Panel (320–400px) that recognizes the active e-Məhkəmə case in real time, complete with Light, Dark, and System themes."
        ],
        "features": [
          {
            "title": "Case Manager & 8-Tab Profile",
            "desc": "Creates unified profiles (case number, court, judge, parties, status, tags) automatically from notifications while preventing duplicates and unsafe merges."
          },
          {
            "title": "Case Radar Dashboard",
            "desc": "Surfaces urgent deadlines, upcoming hearings, newly issued decisions, and items requiring attention with management risk indicators."
          },
          {
            "title": "Decision & Document Archive",
            "desc": "Tracks decision types, delivery/effective dates, and appeal status. Saves files to a user-selected local folder via File System Access API with SHA-256 read-back verification."
          },
          {
            "title": "Reminder Engine & Gmail",
            "desc": "MV3 service worker + chrome.alarms for hearings (1d / 3h / 30m) and deadlines (3/2/1d), plus optional Gmail OAuth reminders sent from the user's own account."
          },
          {
            "title": "e-Qanun Citation Linker",
            "desc": "Detects statutory references (e.g., Civil Procedure Code Art. 77.1) on portal pages and links directly to e-Qanun legislative acts."
          },
          {
            "title": "Encrypted Backup & Restore",
            "desc": "Exports full or per-case ZIP backups with optional PBKDF2-SHA256 + AES-256-GCM password encryption, supporting Merge and safe Replace modes."
          }
        ],
        "architecture": [
          "Sensitive user-authored fields (note titles/bodies, tasks, decision/deadline notes) are encrypted in IndexedDB using AES-256-GCM, while case numbers and dates remain indexed for search.",
          "Enforces strict CSP (script-src 'self'), zero telemetry, and zero external CDNs. Network access is restricted to e-mehkeme.gov.az, e-qanun.az, and optional gmail.googleapis.com.",
          "All user text is rendered without innerHTML (enforced by static tests), and ZIP restore includes zip-slip and zip-bomb protections."
        ],
        "limitations": [
          "282+ unit and integration tests pass in Node.js + fake-indexeddb + jsdom; live end-to-end testing in Chrome against the live e-Məhkəmə portal has not yet been performed.",
          "4 of 14 statutory codes (Civil, Labour, Civil Procedure, Family) include verified/sourced e-Qanun URLs; users can add custom URLs for the remaining acts.",
          "Local notifications and Gmail reminders do not fire when Chrome or the computer is completely powered off; missed reminders are recalculated on wake."
        ],
        "stack": ["Chrome MV3", "Vanilla JS", "IndexedDB", "Web Crypto (AES-256-GCM)", "File System Access API", "Gmail API (OAuth)", "Shadow DOM", "Node.js Test Runner", "jsdom"],
        "prev": "iddia-hazirlayici",
        "next": "normacheck"
      },
      "normacheck": {
        "slug": "normacheck",
        "eyebrow": "Project 02 — Desktop Application · v0.7.3",
        "title": "NormaCheck — Legal Citation Verifier",
        "subtitle": "Deterministic desktop software that verifies statutory and article references in legal filings against a user-confirmed local SQLite legal database.",
        "image": "../assets/images/projects/normacheck.jpg",
        "specs": [
          { "label": "Platform", "value": "Windows Desktop (PySide6 / EXE)" },
          { "label": "Version", "value": "v0.7.3" },
          { "label": "Database", "value": "Local SQLite" },
          { "label": "Engine", "value": "100% Deterministic (No LLM)" },
          { "label": "Tests", "value": "143 automated tests" }
        ],
        "overview": [
          "NormaCheck audits claims, appeals, and objections by verifying every statutory citation and quoted provision against a local legislative database curated and confirmed by the user.",
          "Built with a strictly deterministic rule engine—requiring zero LLMs or cloud services—it parses PDF, DOCX, Markdown, and HTML laws into an Article → Part → Item hierarchy with mandatory pre-import preview."
        ],
        "features": [
          {
            "title": "Unified PDF & Law Parser",
            "desc": "Filters out strikethrough repealed text, separates amendment histories, and handles superscript/hyphenated articles (extracted 2,177 structural units from a 390-page Criminal Code PDF)."
          },
          {
            "title": "45 Official Source Entry Points",
            "desc": "Monitors 20 e-Qanun code pages, 16 official PDF/HTML alternatives, 8 government catalogs, and aviation sources using lightweight HEAD/Range checks and SHA-256."
          },
          {
            "title": "Contextual Reference Resolution",
            "desc": "Recognizes claim, appeal, and objection sections and resolves relative references ('the same Code', 'this Law') within the active section context."
          },
          {
            "title": "4-Tier Verification Report",
            "desc": "Classifies every citation as Verified, Invalid Reference, Mismatch, or Unverifiable, with clean DOCX and PDF report export."
          },
          {
            "title": "Pre-Import Structural Preview",
            "desc": "No statute enters the database without user review of full/short names, aliases, edition dates, completeness flags, and parser warnings."
          },
          {
            "title": "Keyboard-Driven Qt UI",
            "desc": "95 ms debounced search, batched SQL queries, smooth 165 ms view transitions, Ctrl+1..4 / Ctrl+O / F5 shortcuts, and half-screen responsive layout."
          }
        ],
        "architecture": [
          "Core citation checking runs 100% offline against a local SQLite store (%LOCALAPPDATA%\\NormaCheck\\normacheck.db).",
          "The online source monitor strictly whitelists HTTPS hosts under .gov.az, president.az, and e-qanun.az, rejecting IPs, LAN addresses, and non-standard ports.",
          "Source trust levels (primary e-Qanun registry, archive page, official backup) are explicitly surfaced so archive copies are never silently treated as current law."
        ],
        "limitations": [
          "143 automated tests and Python compileall pass; live Windows PySide6 GUI rendering and live network scans require testing in a Windows runtime.",
          "Scanned PDFs and legacy .doc files are not supported; standalone article numbers without a named law or clear section context are flagged as unverifiable.",
          "Verification reflects only the user's confirmed local texts and does not constitute formal legal advice or official validation of legal force."
        ],
        "stack": ["Python 3.11–3.13", "PySide6 (Qt)", "SQLite", "PDF Parser", "python-docx", "SHA-256", "PyInstaller", "pytest"],
        "prev": "legaldesk",
        "next": "contract-checker"
      },
      "contract-checker": {
        "slug": "contract-checker",
        "eyebrow": "Project 03 — Local Web App & EXE · v4.5.3",
        "title": "Contract Checker (Müqavilə Yoxlayıcı)",
        "subtitle": "Local contract review suite for Azerbaijani and bilingual agreements that exports findings directly as Word comments and safe tracked changes.",
        "image": "../assets/images/projects/contract-checker.jpg",
        "specs": [
          { "label": "Platform", "value": "Flask Local Web + Windows EXE" },
          { "label": "Version", "value": "v4.5.3" },
          { "label": "Formats", "value": ".docx, .pdf, .txt, .doc" },
          { "label": "Network Calls", "value": "Zero (100% Local)" },
          { "label": "Outputs", "value": "Word Comments, Track Changes, HTML" }
        ],
        "overview": [
          "Contract Checker automates pre-signature contract quality control on the user's local machine—no document ever leaves the computer or touches external APIs.",
          "Packaged as a zero-dependency Windows EXE (or Flask app for developers), it classifies findings into Errors, Warnings, and Info with actionable recommendations and writes them straight into .docx files."
        ],
        "features": [
          {
            "title": "Comprehensive Contract Audit",
            "desc": "Checks mandatory clauses, clause numbering jumps (NUM-JUMP), number-vs-words consistency, table math (VAT/totals), dates, Tax ID/IBAN/SWIFT, and Cyrillic/Latin mix-ups."
          },
          {
            "title": "Word Comments & Track Changes",
            "desc": "Inserts anchored Word comments (w:comment) on paragraphs/table cells and writes mechanical fixes (spacing, punctuation, table totals) as re-verified Track Changes (w:del/w:ins)."
          },
          {
            "title": "No-Code Playbook Engine",
            "desc": "Define corporate standards via forms: mandatory/prohibited clauses, numeric/percentage caps (e.g. penalty ≤ 0.1%/day), allowed venue lists, and live test boxes."
          },
          {
            "title": "Bilingual Consistency",
            "desc": "Pairs AZ/RU/EN blocks to verify language-independent values—amounts, currencies, percentages, business vs. calendar days, dates, and clause counts."
          },
          {
            "title": "Azerbaijani Spellchecker (BETA)",
            "desc": "Morphological analyzer backed by an ~84,000-word dictionary, suffix/harmony rules (q→ğ, k→y), and a user-managed legal terminology whitelist."
          },
          {
            "title": "PDF, Local OCR & Law Registry",
            "desc": "Supports text PDFs, opt-in local Tesseract OCR (aze/rus/eng) for scanned PDFs, and CSV/JSON statutory registry diffing with atomic backups."
          }
        ],
        "architecture": [
          "Core analysis logic (contract_checker.py) is completely decoupled from the Flask web shell (ccapp/), allowing standalone CLI or library usage.",
          "The Flask server binds strictly to 127.0.0.1 with Host/Origin validation (DNS-rebinding protection), session tokens, and strict CSP.",
          "Original .docx files are never overwritten; outputs are saved as new files ('… - şərhli.docx'). Embedded PDF JavaScript/attachments are never executed."
        ],
        "limitations": [
          "Substantive legal items (number-to-words mismatches, dates, party names, statutory references) are never auto-edited—only flagged for lawyer review.",
          "Bilingual checking compares structured values rather than legal translation semantics; Russian number-words are not parsed.",
          "Full redistribution of the base dictionary requires publisher clearance; the spellchecker ships behind a BETA opt-in toggle."
        ],
        "stack": ["Python", "Flask", "OOXML (w:comment / Track Changes)", "Tesseract OCR", "LibreOffice CLI", "Playwright", "PyInstaller", "pytest"],
        "prev": "normacheck",
        "next": "iddia-hazirlayici"
      },
      "iddia-hazirlayici": {
        "slug": "iddia-hazirlayici",
        "eyebrow": "Project 04 — Local Web App & EXE · v1.3.0",
        "title": "Claim Statement Builder (İddia Hazırlayıcı)",
        "subtitle": "Local civil claim drafting application with a 9-section form, live A4 preview, fact–evidence matrix, financial math, and Word/PDF/ZIP export.",
        "image": "../assets/images/projects/iddia-hazirlayici.jpg",
        "specs": [
          { "label": "Platform", "value": "Flask Local Web + Windows EXE" },
          { "label": "Version", "value": "v1.3.0" },
          { "label": "Document Types", "value": "Civil Claim, Family, Letter, Inquiry" },
          { "label": "Exports", "value": "DOCX, PDF, TXT, Bundle (.zip)" },
          { "label": "Tests", "value": "112 pytest tests" }
        ],
        "overview": [
          "Claim Statement Builder streamlines civil litigation drafting on a local machine, catching procedural omissions early and producing court-ready Word and PDF filings.",
          "As the lawyer fills out the 9-section guided form on the left, a live A4 preview formatted to court standards (Times New Roman 14pt, right-aligned header, page numbering) updates on the right."
        ],
        "features": [
          {
            "title": "9-Section Form & Live A4 Preview",
            "desc": "Covers court, parties, facts, legal grounds, claims, pre-trial steps, and exhibits, with templates for debt, unpaid invoices, wages, reinstatement, damages, lease, and family claims."
          },
          {
            "title": "Fact–Evidence Matrix",
            "desc": "Links each factual allegation to supporting exhibits in a many-to-many grid; automatically inserts '(Exhibit No. 1, 2)' and renumbers dynamically when exhibits are reordered."
          },
          {
            "title": "Financial & State Fee Engine",
            "desc": "Computes principal balance after partial payments, contractual/statutory interest (daily, /365, /360), state duty tiers, and Azerbaijani number-to-words formatting."
          },
          {
            "title": "Procedural Checklist & Limitation",
            "desc": "12-item procedural checklist, statute of limitations calculator (start, suspension, interruption, Feb 29 handling), and detection of unfilled '[...]' placeholders."
          },
          {
            "title": "Unified Project & Version Store",
            "desc": "Autosave, version history, diffing, trash bin, reusable party address book, and SHA-256 + optional AES-256-GCM encrypted backups."
          },
          {
            "title": "DOCX / PDF / ZIP Bundle Export",
            "desc": "Runs a pre-export Final Check and verifies the generated file (readability, Azerbaijani characters, 'Page k / n') before bundling claim, exhibits, and calculations."
          }
        ],
        "architecture": [
          "Runs strictly on 127.0.0.1 with Host/Origin checks, session tokens, and strict CSP (no inline scripts or styles). Zero external network calls.",
          "Includes a custom Azerbaijani grammar module (azwords.py) for currency-to-words conversion and vowel-harmonized year suffixes (e.g. 2026-cı, 2025-ci, 2024-cü).",
          "Built-in Legal Sources Registry (/menbeler) tracks official e-qanun.az links and flags verifications older than 180 days."
        ],
        "limitations": [
          "Default fee tiers and procedural constants in melumat.json are sample data; computed state fees are held as '[amount must be verified]' until the user confirms the official table.",
          "Family, letter, and inquiry templates do not yet include the fact–evidence matrix or financial calculator; the tool does not provide legal advice.",
          "Verified by 112 pytest tests and Chromium UI checks; the Windows PyInstaller EXE build should be smoke-tested on Windows after packaging."
        ],
        "stack": ["Python", "Flask", "python-docx", "PDF Export (Liberation Fonts)", "AES-256-GCM", "Playwright", "PyInstaller", "pytest"],
        "prev": "contract-checker",
        "next": "legaldesk"
      }
    }
  }
};
