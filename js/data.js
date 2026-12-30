// İletişim bilgileri CV'den alındı. Telefon numarası herkese açık sitede yer almıyor.
const contact = {
  email: 'kayralya@gmail.com',
  github: 'Tweditz',
  linkedin: 'kayra-oral-84b043157'
};

const profile = {
  name: 'Kayra Oral',
  session: 'kayra@portfolio:~',
  school: 'OSTİM Teknik Üniversitesi',
  commands: ['help', 'whoami', 'projects', 'skills', 'labs', 'contact', 'clear']
};

// Her projede başlık, amaç, uygulama ve kazanım aynı sırada.
const projects = [
  {
    category: 1, icon: 'pulse', tools: ['Python', 'TCP/IP', 'CSV'],
    tr: ['NetWatch · Ağ İzleme Aracı', 'Ağ izleme dersinde trafik, TCP bağlantıları, DNS, ICMP ve HTTP için 20 metriği tek bir komut satırı uygulamasında bir araya getirdim.',
      'Python ile ağ verilerini terminalde okunabilecek biçimde düzenledim. Eşik değerlerini aşan metrikler için uyarı üretiyor, sonuçları zaman damgalı CSV dosyasına kaydediyor.',
      'Bir ağ değerini anlamlandırmak için değişken adının ve çıktının düzeninin ne kadar önemli olduğunu gördüm.'],
    en: ['NetWatch · Network Monitoring Tool', 'I brought 20 metrics covering traffic, TCP connections, DNS, ICMP and HTTP together in a command-line tool for my network monitoring course.',
      'I used Python to organise network data for display in a text terminal. The tool raises alerts when a metric crosses its threshold and saves results to a timestamped CSV file.',
      'I learned how variable names and output layout help a reader interpret network values.']
  },
  {
    category: 1, icon: 'shield', tools: ['Python', 'SHA-256', 'Linux', 'JSON'],
    tr: ['Dosya Bütünlüğü İzleyici (FIM)', 'Bir klasördeki dosyaların eklenme, silinme veya içerik değişikliğini fark eden bir izleme aracı geliştirdim.',
      'Dosyaların SHA-256 özetlerini referans kayıtlarla karşılaştırıyor. Bulguları risk derecesi ve önerilerle birlikte JSON dosyasına yazıyor.',
      'Bir dosyanın değiştiğini kanıtlamak için içeriğin özetini karşılaştırmanın yeterli olduğunu, bulgunun ise risk derecesiyle anlam kazandığını gördüm.'],
    en: ['File Integrity Monitor (FIM)', 'I built a monitoring tool that detects added, deleted and modified files in a folder.',
      'It compares SHA-256 hashes against reference records and writes its findings, with a risk level and recommendations, to a JSON file.',
      'I learned that comparing content hashes is enough to prove a file changed, and that a finding only becomes useful once it carries a risk level.']
  },
  {
    category: 1, icon: 'log', tools: ['MariaDB', 'SQL', 'Web'],
    tr: ['Log ve Uyarı Sistemi', 'IP adreslerine göre kayıt tutan ve eşik aşıldığında uyarı veren bir izleme sistemi üzerinde çalıştım.',
      'Kayıtları MariaDB üzerinde IP tabanlı olarak sakladım. Web tabanlı bir izleme paneli ve eşik tabanlı uyarı mekanizması ekledim.',
      'Ham log satırlarının, sorgulanabilir ve izlenebilir bir yapıya dönüştüğünde nasıl işe yaradığını deneyimledim.'],
    en: ['Log and Alert System', 'I worked on a monitoring system that records activity per IP address and raises alerts when a threshold is crossed.',
      'I stored the records in MariaDB by IP address and added a web-based monitoring panel with a threshold-based alert mechanism.',
      'I saw how raw log lines become useful once they are stored in a queryable, easy-to-monitor structure.']
  },
  {
    category: 2, icon: 'web', tools: ['ASP.NET Core Razor Pages', 'SQLite'],
    tr: ['OSTİM Siber Güvenlik Topluluğu Web Portalı', 'Topluluğun web portalı üzerinde çalıştım, etkinlikler için afiş ve logo tasarımına katkı sundum.',
      'Sayfa yapısını Razor Pages ile kurdum. Uygulama verileri için SQLite kullandım.',
      'Bir topluluğun kimliğini afişten web arayüzüne taşırken tipografi ve görsel tutarlılık üzerine çalıştım.'],
    en: ['OSTİM Cybersecurity Club Web Portal', 'I worked on the club website and contributed to poster and logo design for events.',
      'I built the pages with Razor Pages and used SQLite for application data.',
      'I practised keeping typography and visual identity consistent across posters and the website.']
  },
  {
    category: 3, icon: 'file', tools: ['Python', 'Tkinter', 'PyInstaller'],
    tr: ['Dosya Uzantısı Doğrulayıcı', 'Dosya uzantılarını masaüstü arayüzünden kontrol edebilmek için bir yardımcı araç geliştirdim.',
      'Python ile doğrulama işlemini, Tkinter ile arayüzü hazırladım. PyInstaller ile tek bir Windows .exe dosyası oluşturdum.',
      'Python betiğinden dağıtılabilir bir masaüstü uygulamasına geçişi deneyimledim.'],
    en: ['File Extension Validator', 'I built a desktop utility for checking file extensions.',
      'I used Python for validation and Tkinter for the interface, then packaged a single Windows .exe with PyInstaller.',
      'I learned how to take a Python script through to a distributable desktop application.']
  },
  {
    category: 3, icon: 'key', tools: ['AES-CTR', 'GPG'],
    tr: ['Kriptografi & GPG Anahtar Yönetimi Projesi', 'Dosya şifreleme ve anahtar imzalama süreçlerini uygulama üzerinden anlattım.',
      'Dosya başlığı ile gövdesini ayrı ele aldım. AES-CTR ile şifrelemeyi ve GPG ile asimetrik anahtar imzalamayı inceledim.',
      'Şifreleme ile imzalamanın farklı amaçlarını dosya yapısı üzerinden açıklamayı öğrendim.'],
    en: ['Cryptography & GPG Key Management', 'I demonstrated file encryption and key signing through practical examples.',
      'I treated the file header and body separately and explored AES-CTR encryption and asymmetric key signing with GPG.',
      'I learned to explain the different purposes of encryption and signing through file structure.']
  },
  {
    category: 4, icon: 'lab', tools: ['Kali Linux', 'Nmap', 'Wireshark', 'VirtualBox'],
    tr: ['İzole Ağ Güvenliği Laboratuvarı', 'Yetkili ve izole bir sanal ortamda ağ keşfi, port ve servis taraması ile trafik analizi çalışmaları yaptım.',
      'VirtualBox üzerinde Kali Linux kullandım. Nmap ile port ve servis keşfi yaptım, Wireshark ile ağ trafiğini inceledim.',
      'Bir ağı taramanın ve trafiği okumanın yalnızca yetkili, izole bir ortamda yapılması gerektiğini içselleştirdim.'],
    en: ['Isolated Network Security Lab', 'In an authorised, isolated virtual environment I practised network discovery, port and service scanning and traffic analysis.',
      'I used Kali Linux on VirtualBox, ran port and service discovery with Nmap and inspected network traffic with Wireshark.',
      'I learned that scanning a network and reading its traffic belongs in an authorised, isolated environment.']
  },
  {
    category: 4, icon: 'shell', tools: ['Linux', 'SSH', 'Netcat', 'TryHackMe'],
    tr: ['Bandit & TryHackMe Lab Günlüğü', 'Bandit 0–14 seviyelerini ve TryHackMe üzerindeki Python Basics ile Passive Reconnaissance çalışmalarını tamamladım.',
      'Yetkili lab ortamlarında find, grep, strings ve base64 ile çalıştım. Arşiv katmanlarını, SSH ve Netcat kullanımını inceledim.',
      'Komut seçerken önce verinin biçimini ve aradığım bilgiyi tanımlama alışkanlığı kazandım.'],
    en: ['Bandit & TryHackMe Lab Journal', 'I completed Bandit levels 0–14 and the Python Basics and Passive Reconnaissance exercises on TryHackMe.',
      'In authorised labs I used find, grep, strings and base64, and explored nested archives, SSH and Netcat.',
      'I learned to identify the data format and the information I need before choosing a command.']
  },
  {
    category: 4, icon: 'cpu', tools: ['Ollama', 'Open Interpreter', 'Ghidra'],
    tr: ['Yerel AI Destekli Kod Analiz Akışı', 'Yazılım yapısını anlamak için kendi bilgisayarımda çalışan dil modelleriyle denemeler yaptım.',
      'Ollama üzerinde qwen-coder-14b ile çalıştım. Open Interpreter ve Ghidra’yı deneysel öğrenme sürecime dahil ettim.',
      'Kod hakkında modele sorduğum soruları küçük, incelenebilir parçalara ayırmayı öğrendim.'],
    en: ['Local AI-Assisted Code Analysis', 'I experimented with local language models to understand software structure.',
      'I ran qwen-coder-14b with Ollama and explored Open Interpreter and Ghidra as part of this learning workflow.',
      'I learned to break questions about code into smaller parts that I could examine independently.']
  }
];

const toolsByLevel = [
  ['Python 3.12 / 3.14', 'Bash (temel)', 'Linux CLI', 'HTML', 'CSS', 'JavaScript', 'VS Code', 'Linux (Ubuntu, Kali Linux, Pardus)', 'Windows', 'PowerShell', 'SSH'],
  ['TCP/IP', 'Subnetting', 'Nmap', 'Wireshark', 'Log analizi', 'MariaDB / SQL', 'ASP.NET Core Razor Pages', 'SQLite', 'SQL Server', 'Tkinter', 'PyInstaller', 'Docker', 'VirtualBox', 'GPG', 'AES-CTR'],
  ['Sızma testi temelleri', 'WHOIS', 'nslookup', 'DNSDumpster', 'Shodan', 'Ollama (qwen-coder-14b)', 'Open Interpreter', 'Ghidra']
];

// CV'deki eğitim ve kurs belgeleri. Tarih biçimi: GG.AA.YYYY.
const certificates = [
  ['Network Technician Career Path Exam', 'Cisco Networking Academy / CyberRise Collective', '23.02.2026'],
  ['Introduction to Cybersecurity', 'Cisco Networking Academy', '28.02.2026']
];

const translations = {
  tr: {
    nav: ['Ana Sayfa', 'Hakkımda', 'Projeler', 'Yetkinlikler', 'Topluluk & Lab', 'İletişim'],
    headings: ['Hakkımda', 'Seçilmiş Projeler', 'Yetkinlik Haritası', 'Topluluk, Lab & Sertifikalar', 'İletişim'],
    skip: 'İçeriğe geç', menu: 'Gezinme menüsü', theme: ['Açık temaya geç', 'Koyu temaya geç'],
    language: 'Switch to English', location: 'Ankara, Türkiye',
    role: 'Bilişim Güvenliği Teknolojisi Öğrencisi & Geliştirici',
    intro: 'Ağ trafiğini inceliyor, Python ile güvenlik araçları geliştiriyor ve öğrendiklerimi lab çalışmalarında deniyorum.',
    explore: 'Projeleri İncele', reach: 'İletişime Geç', cv: 'CV’yi İndir',
    local: 'Yerel', cmd: 'Komut yaz veya aşağıdan seç', run: 'Komutu çalıştır',
    fields: ['İsim', 'Alan', 'Eğitim', 'Konum'], field: 'Bilişim güvenliği & yazılım',
    unknown: 'Bilinmeyen komut. Liste için help yaz.', help: ['Komutlar', 'Profil', 'Proje listesi', 'Teknik araçlar', 'Lab günlüğü', 'İletişim', 'Ekranı temizle'],
    bio: 'Ankara’da OSTİM Teknik Üniversitesi Bilişim Güvenliği Teknolojisi ön lisans programında 2. sınıf öğrencisiyim. Ağ güvenliği, sızma testi temelleri, Linux ve Python üzerine uygulamalı çalışmalar yapıyorum. Bir konuyu öğrenirken önce terminalde küçük bir deneme yapmayı seviyorum. Kurumsal ağ güvenliği, sistem yönetimi ve teknik bulgu raporlama becerilerimi geliştirmek istiyorum.',
    focus: [['Ağ izleme', 'Trafik ve ağ verileri'], ['Geliştirme', 'Python ve web'], ['Kriptografi', 'Dosya ve anahtarlar']],
    timeline: [['Eğitim', profile.school, 'Bilişim Güvenliği Teknolojisi · Ön lisans, 2. sınıf'], ['Staj', 'Demir Export A.Ş.', 'BT Stajyeri · Ankara · Ekim 2026’dan beri'], ['Deneyim', 'VISIOTT', 'BT Teknisyeni · Ankara · Ağustos 2026'], ['Dil eğitimi', 'Almanca', 'A1 · Devam ediyor']],
    categories: ['Tümü', 'Ağ & Güvenlik', 'Web', 'Araç & Kriptografi', 'Lab & Analiz'],
    filter: 'Projeleri kategoriye göre filtrele', close: 'Detayı kapat',
    details: ['Amaç', 'Teknik yapı', 'Araçlar', 'Kazanımlar'],
    levels: ['Aktif Kullanım', 'Proje Bazlı', 'Öğrenme Süreci'],
    languages: ['Türkçe · Anadil', 'İngilizce · B1', 'Almanca · A1 (devam ediyor)'],
    club: 'OSTİM Teknik Üniversitesi Siber Güvenlik Öğrenci Topluluğu',
    contribution: 'Topluluğun saymanı olarak görev yapıyorum. Web portalının geliştirilmesine katkı sunuyor, etkinliklerin afiş ve logo tasarımlarında da görev alıyorum.', certsTitle: 'Sertifikalar',
    portal: 'Portalı incele', steps: [['OverTheWire Bandit · 0–14', 'Dosya arama, metin işleme, arşiv katmanları, SSH ve Netcat'], ['TryHackMe · Python Basics', 'Python temelleri'], ['TryHackMe · Passive Reconnaissance', 'Pasif bilgi toplama ve OSINT']],
    sample: 'Örnek iletişim bilgileri', copy: 'E-posta adresini kopyala', copied: 'Adres kopyalandı.', failed: 'Kopyalamak için adresi seçin.',
    demo: 'Demo formu tarayıcıda çalışır. Bilgiler kaydedilmez ve mesaj gönderilmez.',
    person: 'Ad soyad', email: 'E-posta', message: 'Mesaj', validate: 'Formu kontrol et',
    errors: ['En az 2 karakter yazın.', 'Geçerli bir e-posta adresi girin.', 'En az 10 karakter yazın.'],
    ok: 'Geçerli', success: 'Tüm alanlar geçerli. Demo tamamlandı, mesaj gönderilmedi.', top: 'Yukarı dön'
  },
  en: {
    nav: ['Home', 'About', 'Projects', 'Skills', 'Community & Labs', 'Contact'],
    headings: ['About Me', 'Selected Projects', 'Skills Map', 'Community, Labs & Certificates', 'Contact'],
    skip: 'Skip to content', menu: 'Navigation menu', theme: ['Use light theme', 'Use dark theme'],
    language: 'Türkçeye geç', location: 'Ankara, Türkiye',
    role: 'Information Security Technology Student & Developer',
    intro: 'I study network traffic, build security tools with Python and put what I learn into practice in training labs.',
    explore: 'Explore Projects', reach: 'Get in Touch', cv: 'Download CV',
    local: 'Local', cmd: 'Type a command or choose below', run: 'Run command',
    fields: ['Name', 'Focus', 'School', 'Location'], field: 'Information security & software',
    unknown: 'Unknown command. Type help for the list.', help: ['Commands', 'Profile', 'Project list', 'Technical tools', 'Lab journal', 'Contact', 'Clear screen'],
    bio: 'I am a second-year associate degree student in Information Security Technology at OSTİM Technical University in Ankara. I do hands-on work in network security, penetration testing fundamentals, Linux and Python. When I learn something new, I like to start with a small experiment in the terminal. I want to build my skills in enterprise network security, system administration and technical finding reports.',
    focus: [['Networks', 'Traffic and data'], ['Development', 'Python and web'], ['Cryptography', 'Files and keys']],
    timeline: [['Education', 'OSTİM Technical University', 'Information Security Technology · Associate degree, year 2'], ['Internship', 'Demir Export A.Ş.', 'IT Intern · Ankara · Since October 2026'], ['Experience', 'VISIOTT', 'IT Technician · Ankara · August 2026'], ['Language study', 'German', 'A1 · In progress']],
    categories: ['All', 'Network & Security', 'Web', 'Tools & Cryptography', 'Labs & Analysis'],
    filter: 'Filter projects by category', close: 'Close details', details: ['Purpose', 'Implementation', 'Tools', 'Takeaways'],
    levels: ['Active Use', 'Project Experience', 'Learning'],
    languages: ['Turkish · Native', 'English · B1', 'German · A1 (in progress)'],
    club: 'OSTİM Technical University Cybersecurity Student Club',
    contribution: 'I serve as the club treasurer, contribute to the club website and help design posters and logos for events.', certsTitle: 'Certificates',
    portal: 'Explore the portal', steps: [['OverTheWire Bandit · 0–14', 'File search, text processing, nested archives, SSH and Netcat'], ['TryHackMe · Python Basics', 'Python fundamentals'], ['TryHackMe · Passive Reconnaissance', 'Passive information gathering and OSINT']],
    sample: 'Sample contact details', copy: 'Copy email address', copied: 'Address copied.', failed: 'Select the address to copy it.',
    demo: 'This demo runs in your browser. It does not store data or send messages.',
    person: 'Full name', email: 'Email', message: 'Message', validate: 'Check form',
    errors: ['Enter at least 2 characters.', 'Enter a valid email address.', 'Enter at least 10 characters.'],
    ok: 'Valid', success: 'All fields are valid. Demo complete. No message was sent.', top: 'Back to top'
  }
};
