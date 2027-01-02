
(function () {
  try { if (window.top !== window.self) window.top.location = window.self.location; } catch (e) {}
  /* ====================== TERJEMAHAN / TRANSLATIONS ====================== */
  var T = {
    id: {
      skip:"Lewati ke konten utama",nav_about:"Tentang", nav_exp:"Pengalaman", nav_process:"Proses PU", nav_skills:"Keahlian", nav_projects:"Proyek", nav_vision:"Visi", nav_contact:"Kontak",
      li_note:"CV & profil lengkap", wa_note:"Ketuk untuk chat langsung", wc_note:"Ketuk untuk menampilkan kode QR", wc_title:"Tambahkan saya di WeChat", wc_hint:"Pindai kode ini dari perangkat lain. Di HP ini, simpan gambarnya lalu pilih dari album lewat fitur Pindai WeChat. Atau cari ID di atas: Kontak → Tambah Teman.", wc_close:"Tutup", em_title:"Kirim email ke saya", em_gmail:"Buka di Gmail", em_outlook:"Buka di Outlook", em_yahoo:"Buka di Yahoo Mail", em_app:"Aplikasi email di perangkat", em_copy:"Salin alamat email", em_copied:"Tersalin ✓", em_copy_failed:"Gagal menyalin", em_subject:"Halo Tarhadi", wc_idlabel:"ID WeChat", wc_copy:"Salin ID", nav_cv:"CV", pf_h:"Profil singkat", pf1_l:"Identitas profesional", pf1_v:"Mahasiswa Teknik Informatika · Praktisi manufaktur", pf2_l:"Pengalaman industri", pf2_v:"Manufaktur produk pendingin dan proses busa poliuretan", pf3_l:"Lokasi", pf3_v:"Jawa Tengah, Indonesia", pf4_l:"Area produksi", pf4_v:"Foaming/premixing, perakitan elektronik, painting, dan packaging", pf5_l:"Bahasa situs", pf5_v:"Indonesia · English · 中文", ta1:"Sistem kontrol proses", ta2:"Monitoring parameter", ta3:"Penanganan bahan kimia", tb1:"Perakitan komponen", tb2:"Ketelitian", tb3:"Instruksi kerja", tc1:"Kualitas permukaan", tc2:"Finishing", tc3:"Konsistensi hasil", td1:"Pengemasan produk", td2:"Standar pengiriman", td3:"Ketertiban kerja", cv_eb:"Latar belakang", cv_h:"Pendidikan, sertifikasi, dan bahasa", cv_sub:"Ringkasan latar belakang formal dan kemampuan pendukung.", cv_edu:"Pendidikan", cv_cert:"Sertifikasi dan pelatihan", cv_lang:"Bahasa", cv_ach:"Pencapaian", os_note:"Koleksi NFT saya", nav_menu:"Menu", nav_strength:"Kekuatan", str_eb:"Nilai tambah", str_h:"Kebiasaan kerja yang saya bawa ke dalam tim", str_sub:"Pengalaman manufaktur membentuk disiplin operasional; pembelajaran teknologi melatih pemecahan masalah, dokumentasi, dan iterasi.", sg1_t:"Disiplin pada prosedur", sg1_d:"Mengikuti SOP dan instruksi kerja, memahami batas proses, serta menjaga konsistensi pelaksanaan tugas.", sg2_t:"Teliti terhadap parameter", sg2_d:"Memperhatikan perubahan kondisi proses, mencatat temuan, dan menyampaikan penyimpangan sesuai alur kerja.", sg3_t:"Adaptif lintas fungsi", sg3_d:"Memiliki pengalaman di beberapa area produksi dan terbiasa menyesuaikan diri dengan kebutuhan pekerjaan.", sg4_t:"Terbuka terhadap evaluasi", sg4_d:"Mau menerima masukan, mempelajari pendekatan baru, dan memperbaiki hasil secara bertahap.", hero_greet:"Selamat datang 👋", sf_prog:"Pemrograman dan rekayasa perangkat lunak (sedang dikembangkan)", vis_eb:"Visi & misi", vis_h:"Membangun jembatan antara proses industri dan teknologi", vis_sub:"Pengalaman operasional memberi konteks terhadap masalah nyata; pendidikan dan proyek teknologi menjadi ruang untuk mengembangkan cara menyelesaikannya.", vis_q:"Menjadi software engineer yang teliti, bertanggung jawab, dan berorientasi pada kualitas—dengan pemahaman terhadap proses kerja nyata, kebiasaan menguji asumsi, serta komitmen untuk terus belajar.", ms1_t:"Keselamatan dan tanggung jawab", ms1_d:"Memahami risiko kerja, mengikuti prosedur, dan tidak mengabaikan standar keselamatan maupun kualitas.", ms2_t:"Belajar dengan praktik", ms2_d:"Mengubah materi yang dipelajari menjadi latihan, eksperimen, dan proyek yang dapat diperiksa.", ms3_t:"Berpikir menyeluruh", ms3_d:"Melihat hubungan antara proses, manusia, sistem, dan hasil akhir sebelum menentukan perbaikan.", ms4_t:"Teknologi yang berguna", ms4_d:"Mempelajari teknologi untuk menyelesaikan masalah secara terukur, bukan sekadar mengikuti tren.", rd_h:"Arah perjalanan saya", rd1_l:"Sekarang", rd1_t:"Memperkuat fondasi", rd1_d:"Memperdalam pemahaman manufaktur, dasar pemrograman, struktur data, dan praktik pengembangan perangkat lunak.", rd2_l:"Berikutnya", rd2_t:"Membangun dan menguji", rd2_d:"Mengembangkan proyek kecil-menengah, menulis dokumentasi, menggunakan version control, serta memperbaiki kualitas melalui pengujian.", rd3_l:"Tujuan", rd3_t:"Berkembang sebagai engineer", rd3_d:"Menggabungkan pemahaman proses, kemampuan teknis, dan kolaborasi untuk membangun solusi yang dapat diandalkan.", c_phone:"Telepon", c_wa:"WhatsApp", c_mail:"Email", c_gh:"GitHub", wa_msg:"Halo Tarhadi, saya melihat portofolio Anda dan ingin berkenalan.", hero_tag:"Terbuka untuk peluang dan kolaborasi",
      hero_hi:"Halo, saya",
      roles:["Mahasiswa Teknik Informatika","Pengalaman Manufaktur & Proses PU","Software Engineering in Progress"],
      hero_lead:"Mahasiswa Teknik Informatika dengan pengalaman langsung di lingkungan manufaktur. Saya memahami pentingnya keselamatan, disiplin proses, dan konsistensi kualitas; di luar pekerjaan operasional, saya terus membangun kemampuan software engineering melalui praktik pemrograman, Git, GitHub, Rust, dan pengujian perangkat lunak.",
      hero_cta1:"Jelajahi perjalanan saya",
      st1_t:"Lintas area produksi", st1_d:"Foaming, elektronik, painting, dan packaging",
      st2_t:"Keselamatan proses", st2_d:"Disiplin prosedur dan penanganan material industri",
      st3_t:"Fondasi teknologi", st3_d:"Git, GitHub, Rust, dan pengujian perangkat lunak",
      st4_t:"Arah pengembangan", st4_d:"Software engineering yang berangkat dari masalah nyata",
      about_eb:"Tentang saya", about_h:"Menghubungkan pengalaman manufaktur dengan rekayasa perangkat lunak",
      about_sub:"Saya membangun karier dari pengalaman nyata di lantai produksi sekaligus memperkuat fondasi teknologi melalui pembelajaran terstruktur dan proyek mandiri. Tujuan saya adalah menjadi engineer yang memahami masalah nyata dan mampu merancang solusi yang dapat diuji, dipelihara, serta dikembangkan.",
      v1_t:"Keselamatan lebih dulu", v1_d:"Bahan di area foaming mudah terbakar dan berbahaya bagi kesehatan. Disiplin prosedur adalah bagian inti pekerjaan, bukan tambahan.",
      v2_t:"Konsistensi proses", v2_d:"Kualitas busa ditentukan oleh parameter yang tepat. Saya memantau, mencatat, dan mengoreksi saat angka bergeser dari standar.",
      v3_t:"Belajar berkelanjutan", v3_d:"Pengalaman lintas bagian produksi membentuk cara pandang menyeluruh. Kini saya memperluasnya ke teknologi dan pemrograman.",
      exp_eb:"Pengalaman", exp_h:"Pengalaman kerja di lingkungan manufaktur",
      exp_sub:"Pengalaman lintas bagian membantu saya memahami keterkaitan antarproses, pentingnya instruksi kerja, dan konsistensi mutu. Rincian berikut menggambarkan area pekerjaan yang pernah saya jalani.",
      e1_t:"Foaming dan premixing busa PU", e1_w:"Peran terbaru",
      e1_a:"Mengoperasikan sistem kontrol proses serta memantau parameter produksi sesuai instruksi dan standar kerja.",
      e1_b:"Menangani material proses seperti R600a, R600, cyclopentane, isocyanate, dan polyol dengan mengikuti prosedur keselamatan yang berlaku.",
      e1_c:"Mendukung konsistensi proses dan kualitas isolasi pada produk pendingin.",
      e_w:"Bagian produksi",
      e2_t:"Elektronik: perakitan", e2_d:"Melakukan perakitan komponen elektronik dengan teliti serta mengikuti instruksi kerja dan pemeriksaan yang ditetapkan.",
      e3_t:"Painting dan finishing", e3_d:"Mendukung proses painting dan finishing dengan memperhatikan kualitas permukaan serta konsistensi hasil.",
      e4_t:"Packaging", e4_d:"Menyiapkan dan mengemas produk secara rapi sesuai ketentuan penanganan dan standar pengiriman.",
      pr_eb:"Mengenal pekerjaan saya", pr_h:"Bagaimana busa PU untuk pendingin dibuat",
      pr_sub:"Gambaran umum yang disederhanakan. Formula dan parameter sebenarnya berbeda di setiap pabrik dan tidak dibahas di sini.",
      p1_t:"Penyiapan bahan", p1_d:"Polyol (beserta aditif) dan isocyanate disimpan terpisah. Keduanya baru bertemu saat proses injeksi.",
      p2_t:"Premixing", p2_d:"Polyol dicampur dengan bahan peniup (blowing agent) seperti cyclopentane sampai homogen. Takaran dan suhu dipantau lewat sistem kontrol.",
      p3_t:"Pencampuran dan injeksi", p3_d:"Campuran polyol bertemu isocyanate dalam rasio yang tepat, lalu disuntikkan ke rongga dinding produk pendingin.",
      p4_t:"Mengembang dan mengeras", p4_d:"Reaksi kimia membentuk busa yang mengisi rongga lalu mengeras menjadi isolasi termal.",
      p5_t:"Pengendalian mutu", p5_d:"Hasil diperiksa. Penyimpangan parameter dicatat dan dikoreksi agar produk berikutnya tetap sesuai standar.",
      s_eb:"Keahlian", s_h:"Kompetensi dan area pengembangan", s_f:"Pengalaman manufaktur", s_t:"Teknologi dan software engineering",
      sf1:"Operasi sistem kontrol proses", sf2:"Monitoring parameter produksi", sf4:"Penanganan bahan kimia", sf5:"Perakitan elektronik", sf6:"Painting & finishing", sf7:"Packaging",
      s_leg:"Label belajar = area yang masih aktif dipelajari; bukan klaim kemahiran profesional.",
      c_eb:"Kontak", c_h:"Mari terhubung", c_sub:"Terbuka untuk diskusi profesional, kolaborasi, masukan teknis, dan peluang pengembangan. Silakan hubungi saya melalui kanal berikut.", f_top:"Ke atas ↑", f_built:"Dibuat dengan penuh dedikasi. Seluruh hak cipta dilindungi.", project_eb:"Proyek dan praktik", project_h:"Belajar dengan membangun dan menguji", project_sub:"Beberapa pekerjaan yang menunjukkan proses belajar, praktik rekayasa perangkat lunak, dan perhatian pada dokumentasi serta validasi.", project_1_t:"AEGIS Zero", project_1_d:"Repositori eksplorasi rekayasa perangkat lunak berbasis Rust. Lihat kode dan dokumentasi proyek untuk memahami implementasi serta batasan yang tercatat.", project_1_meta:"Proyek pengembangan · Status dan validasi mengikuti repositori", project_1_link:"Lihat repositori", project_2_t:"Portfolio Engineering", project_2_d:"Website portofolio statis dengan dukungan tiga bahasa, desain responsif, tema adaptif, validasi HTML, dan pengujian browser otomatis.", project_2_meta:"HTML · CSS · JavaScript · GitHub Actions · Playwright", project_2_link:"Lihat kode website"
    },
    en: {
      skip:"Skip to main content",nav_about:"About", nav_exp:"Experience", nav_process:"PU Process", nav_skills:"Skills", nav_projects:"Projects", nav_vision:"Direction", nav_contact:"Contact",
      li_note:"CV & full profile", wa_note:"Tap to chat directly", wc_note:"Tap to show QR code", wc_title:"Add me on WeChat", wc_hint:"Scan this code from another device. On this phone, save the image and pick it from the album in WeChat Scan. Or search the ID above: Contacts → Add Friends.", wc_close:"Close", em_title:"Email me", em_gmail:"Open in Gmail", em_outlook:"Open in Outlook", em_yahoo:"Open in Yahoo Mail", em_app:"Device mail app", em_copy:"Copy email address", em_copied:"Copied ✓", em_copy_failed:"Copy failed", em_subject:"Hello Tarhadi", wc_idlabel:"WeChat ID", wc_copy:"Copy ID", nav_cv:"CV", pf_h:"Quick profile", pf1_l:"Professional profile", pf1_v:"Informatics student · Manufacturing professional", pf2_l:"Industry experience", pf2_v:"Refrigeration manufacturing and polyurethane foam processes", pf3_l:"Location", pf3_v:"Central Java, Indonesia", pf4_l:"Production areas", pf4_v:"Foaming/premixing, electronics assembly, painting, and packaging", pf5_l:"Site languages", pf5_v:"Indonesian · English · 中文", ta1:"Process control systems", ta2:"Parameter monitoring", ta3:"Chemical handling", tb1:"Component assembly", tb2:"Precision", tb3:"Work instructions", tc1:"Surface quality", tc2:"Finishing", tc3:"Consistent results", td1:"Product packing", td2:"Shipping standards", td3:"Work orderliness", cv_eb:"Background", cv_h:"Education, certifications, and languages", cv_sub:"A summary of formal background and supporting skills.", cv_edu:"Education", cv_cert:"Certifications and training", cv_lang:"Languages", cv_ach:"Achievements", os_note:"My NFT collection", nav_menu:"Menu", nav_strength:"Strengths", str_eb:"What I bring", str_h:"Work habits I bring to a team", str_sub:"Manufacturing experience has shaped my operational discipline; technology learning strengthens problem-solving, documentation, and iteration.", sg1_t:"Procedural discipline", sg1_d:"Follow SOPs and work instructions, understand process limits, and perform tasks consistently.", sg2_t:"Attention to parameters", sg2_d:"Watch for process changes, record observations, and report deviations through the proper workflow.", sg3_t:"Adaptable across functions", sg3_d:"Experience in several production areas has helped me adapt to different operational needs.", sg4_t:"Open to feedback", sg4_d:"Welcome feedback, explore new approaches, and improve outcomes step by step.", hero_greet:"Welcome 👋", sf_prog:"Programming and software engineering (developing)", vis_eb:"Vision & mission", vis_h:"Building a bridge between industrial processes and technology", vis_sub:"Operational experience provides context for real-world problems; education and technology projects create space to develop practical solutions.", vis_q:"To become a thoughtful, responsible, quality-driven software engineer—grounded in real work processes, careful about testing assumptions, and committed to continuous learning.", ms1_t:"Safety and responsibility", ms1_d:"Understand workplace risks, follow procedures, and respect safety and quality standards.", ms2_t:"Learning through practice", ms2_d:"Turn learning materials into exercises, experiments, and projects that can be reviewed.", ms3_t:"Systems thinking", ms3_d:"Consider the relationships between processes, people, systems, and outcomes before proposing improvements.", ms4_t:"Useful technology", ms4_d:"Learn technology to solve measurable problems rather than simply follow trends.", rd_h:"My journey ahead", rd1_l:"Now", rd1_t:"Strengthen the foundations", rd1_d:"Deepen manufacturing knowledge, programming fundamentals, data structures, and software development practices.", rd2_l:"Next", rd2_t:"Build and test", rd2_d:"Develop practical projects, write documentation, use version control, and improve quality through testing.", rd3_l:"Goal", rd3_t:"Grow as an engineer", rd3_d:"Combine process knowledge, technical skills, and collaboration to build dependable solutions.", c_phone:"Phone", c_wa:"WhatsApp", c_mail:"Email", c_gh:"GitHub", wa_msg:"Hello Tarhadi, I saw your portfolio and would like to get in touch.", hero_tag:"Open to opportunities and collaboration",
      hero_hi:"Hello, I'm",
      roles:["Informatics Student","Manufacturing & PU Process Experience","Developing Software Engineering Skills"],
      hero_lead:"An Informatics student with hands-on experience in manufacturing. I understand the importance of safety, process discipline, and consistent quality. Alongside operational work, I am building software engineering foundations through programming practice, Git, GitHub, Rust, and software testing.",
      hero_cta1:"Explore my journey",
      st1_t:"Cross-functional production", st1_d:"Foaming, electronics, painting, and packaging",
      st2_t:"Process safety", st2_d:"Procedure discipline and industrial material handling",
      st3_t:"Technology foundations", st3_d:"Git, GitHub, Rust, and software testing",
      st4_t:"Development direction", st4_d:"Software engineering grounded in real problems",
      about_eb:"About me", about_h:"Connecting manufacturing experience with software engineering",
      about_sub:"I am building my career through practical experience on the production floor while strengthening my technology foundations through structured learning and independent projects. My goal is to become an engineer who understands real problems and can design solutions that are testable, maintainable, and ready to evolve.",
      v1_t:"Safety first", v1_d:"Materials in the foaming area are flammable and hazardous to health. Following procedure is the core of the job, not an add-on.",
      v2_t:"Process consistency", v2_d:"Foam quality depends on the right parameters. I monitor, record, and correct when readings drift from standard.",
      v3_t:"Continuous learning", v3_d:"Working across production areas gave me an end-to-end view. Now I'm extending it into technology and programming.",
      exp_eb:"Experience", exp_h:"Work experience in manufacturing",
      exp_sub:"Working across production areas has helped me understand process dependencies, the value of work instructions, and consistent quality. The following describes areas in which I have worked.",
      e1_t:"Polyurethane premixing and foaming", e1_w:"Most recent role",
      e1_a:"Operate process control systems and monitor production parameters in line with work instructions and operating standards.",
      e1_b:"Handle process materials such as R600a, R600, cyclopentane, isocyanate, and polyol in accordance with applicable safety procedures.",
      e1_c:"Support process consistency and insulation quality in refrigeration products.",
      e_w:"Production area",
      e2_t:"Electronics: assembly", e2_d:"Assemble electronic components carefully while following established work instructions and inspection requirements.",
      e3_t:"Painting and finishing", e3_d:"Support painting and finishing operations with attention to surface quality and consistent results.",
      e4_t:"Packaging", e4_d:"Prepare and pack products neatly in accordance with handling requirements and shipping standards.",
      pr_eb:"What I do", pr_h:"How PU foam for refrigeration is made",
      pr_sub:"A simplified overview. Actual formulas and parameters differ by factory and are not covered here.",
      p1_t:"Material preparation", p1_d:"Polyol (with additives) and isocyanate are stored separately. They only meet during injection.",
      p2_t:"Premixing", p2_d:"Polyol is blended with a blowing agent such as cyclopentane until homogeneous. Dosing and temperature are monitored through the control system.",
      p3_t:"Mixing and injection", p3_d:"The polyol blend meets isocyanate in the correct ratio and is injected into the cavity of the refrigeration product.",
      p4_t:"Expansion and curing", p4_d:"The chemical reaction forms foam that fills the cavity and cures into thermal insulation.",
      p5_t:"Quality control", p5_d:"Results are inspected. Parameter deviations are logged and corrected so the next product stays in spec.",
      s_eb:"Skills", s_h:"Competencies and learning areas", s_f:"Manufacturing experience", s_t:"Technology and software engineering",
      sf1:"Process control system operation", sf2:"Production parameter monitoring", sf4:"Chemical handling", sf5:"Electronics assembly", sf6:"Painting & finishing", sf7:"Packaging",
      s_leg:"Learning label = an area I am actively developing, not a claim of professional mastery.",
      c_eb:"Contact", c_h:"Let's connect", c_sub:"Open to professional discussions, collaboration, technical feedback, and development opportunities. Feel free to reach out through the channels below.", f_top:"Back to top ↑", f_built:"Crafted with care. All rights reserved.", project_eb:"Projects and practice", project_h:"Learning by building and testing", project_sub:"Selected work that reflects my learning process, software engineering practice, and focus on documentation and validation.", project_1_t:"AEGIS Zero", project_1_d:"A Rust-based software engineering exploration repository. Review the project code and documentation for its implementation and stated limitations.", project_1_meta:"Development project · Status and validation are documented in the repository", project_1_link:"View repository", project_2_t:"Portfolio Engineering", project_2_d:"A static portfolio website with three-language support, responsive design, adaptive themes, HTML validation, and automated browser testing.", project_2_meta:"HTML · CSS · JavaScript · GitHub Actions · Playwright", project_2_link:"View website code"
    },
    zh: {
      skip:"跳到主要内容",nav_about:"关于", nav_exp:"经历", nav_process:"PU 工艺", nav_skills:"技能", nav_projects:"项目", nav_vision:"发展方向", nav_contact:"联系",
      li_note:"简历与完整资料", wa_note:"点击直接聊天", wc_note:"点击显示二维码", wc_title:"添加我的微信", wc_hint:"请用另一台设备扫描此二维码。若用本机，请先保存图片，再在微信“扫一扫”中从相册选取。也可搜索上方微信号：通讯录 → 添加朋友。", wc_close:"关闭", em_title:"给我发邮件", em_gmail:"用 Gmail 打开", em_outlook:"用 Outlook 打开", em_yahoo:"用 Yahoo 邮箱打开", em_app:"设备自带邮件应用", em_copy:"复制邮箱地址", em_copied:"已复制 ✓", em_copy_failed:"复制失败", em_subject:"你好，Tarhadi", wc_idlabel:"微信号", wc_copy:"复制微信号", nav_cv:"履历", pf_h:"简要档案", pf1_l:"个人定位", pf1_v:"信息技术专业学生 · 制造业从业者", pf2_l:"行业经验", pf2_v:"制冷产品制造与聚氨酯发泡工艺", pf3_l:"所在地", pf3_v:"印度尼西亚 中爪哇", pf4_l:"生产岗位", pf4_v:"发泡/预混、电子装配、喷涂和包装", pf5_l:"网站语言", pf5_v:"印尼语 · English · 中文", ta1:"过程控制系统", ta2:"参数监控", ta3:"化学品处理", tb1:"元件装配", tb2:"细致精准", tb3:"作业指导书", tc1:"表面质量", tc2:"表面处理", tc3:"结果稳定", td1:"产品包装", td2:"出货标准", td3:"现场整洁有序", cv_eb:"背景", cv_h:"教育、证书与语言", cv_sub:"正式背景与辅助能力概览。", cv_edu:"教育经历", cv_cert:"证书与培训", cv_lang:"语言", cv_ach:"成就", os_note:"我的 NFT 系列", nav_menu:"菜单", nav_strength:"优势", str_eb:"我的价值", str_h:"我能带给团队的工作习惯", str_sub:"制造业经验培养了我的现场纪律；技术学习则加强问题分析、文档记录与持续迭代能力。", sg1_t:"遵守流程", sg1_d:"遵循 SOP 和作业指导，理解流程边界，并保持工作一致性。", sg2_t:"关注参数变化", sg2_d:"留意流程变化、记录观察结果，并按照规定流程报告异常。", sg3_t:"适应不同岗位", sg3_d:"多个生产岗位的经历让我能够适应不同的现场需求。", sg4_t:"乐于接受反馈", sg4_d:"愿意听取建议、学习新方法，并逐步改善工作成果。", hero_greet:"欢迎光临 👋", sf_prog:"编程与软件工程（持续学习中）", vis_eb:"愿景与使命", vis_h:"连接工业流程与技术", vis_sub:"现场工作经验帮助我理解实际问题；专业学习和技术项目则让我探索可行的解决方式。", vis_q:"成为认真负责、重视质量的软件工程师：理解真实工作流程，谨慎验证假设，并坚持持续学习。", ms1_t:"安全与责任", ms1_d:"理解工作风险、遵守流程，并重视安全和质量标准。", ms2_t:"通过实践学习", ms2_d:"将学习内容转化为练习、实验和可供检查的项目。", ms3_t:"系统化思考", ms3_d:"提出改进方案前，先理解流程、人员、系统与结果之间的联系。", ms4_t:"技术解决实际问题", ms4_d:"学习技术是为了可衡量地解决问题，而不是盲目追随趋势。", rd_h:"我的前进方向", rd1_l:"现在", rd1_t:"夯实基础", rd1_d:"深入学习制造流程、编程基础、数据结构和软件开发实践。", rd2_l:"下一步", rd2_t:"开发与测试", rd2_d:"开发实践项目、编写文档、使用版本控制，并通过测试持续改进质量。", rd3_l:"目标", rd3_t:"成长为工程师", rd3_d:"结合流程知识、技术能力与协作，构建可靠的解决方案。", c_phone:"电话", c_wa:"WhatsApp", c_mail:"邮箱", c_gh:"GitHub", wa_msg:"你好 Tarhadi，我看了您的作品集，想和您联系。", hero_tag:"欢迎交流与合作",
      hero_hi:"你好，我是",
      roles:["信息技术专业学生","制造业与 PU 工艺经验","持续提升软件工程能力"],
      hero_lead:"我是一名信息技术专业学生，拥有制造业一线工作经验。我重视安全、流程纪律与稳定质量，并通过编程练习、Git、GitHub、Rust 和软件测试持续建立软件工程基础。",
      hero_cta1:"了解我的成长方向",
      st1_t:"跨生产岗位经验", st1_d:"发泡、电子、喷涂与包装",
      st2_t:"流程安全", st2_d:"遵守操作规程并规范处理工业材料",
      st3_t:"技术基础", st3_d:"Git、GitHub、Rust 与软件测试",
      st4_t:"发展方向", st4_d:"从实际问题出发的软件工程",
      about_eb:"关于我", about_h:"连接制造业经验与软件工程",
      about_sub:"我通过生产现场的实践积累职业经验，同时借助系统学习和个人项目夯实技术基础。我的目标是成为理解实际问题、能够设计可测试、易维护并可持续改进方案的工程师。",
      v1_t:"安全第一", v1_d:"发泡区域的物料易燃且对健康有害。遵守规程是工作的核心，而不是额外要求。",
      v2_t:"工艺稳定", v2_d:"泡沫质量取决于准确的参数。数值偏离标准时，我会监控、记录并及时纠正。",
      v3_t:"持续学习", v3_d:"跨岗位的经历让我具备全流程视角。现在我把它延伸到技术与编程领域。",
      exp_eb:"工作经历", exp_h:"制造业工作经验",
      exp_sub:"跨生产岗位的经历让我理解流程之间的联系、作业指导的重要性以及质量一致性。以下为曾参与的工作领域。",
      e1_t:"PU 发泡与预混", e1_w:"最近岗位",
      e1_a:"根据作业指导和操作标准运行过程控制系统并监控生产参数。",
      e1_b:"按照适用的安全规程处理 R600a、R600、环戊烷、异氰酸酯和多元醇等工艺材料。",
      e1_c:"支持制冷产品发泡流程稳定性与保温质量。",
      e_w:"生产岗位",
      e2_t:"电子：装配", e2_d:"按照作业指导和检查要求，认真完成电子元件装配。",
      e3_t:"喷涂与表面处理", e3_d:"参与喷涂与表面处理，关注表面质量和结果一致性。",
      e4_t:"包装", e4_d:"按照搬运要求和出货标准，整齐、安全地准备并包装产品。",
      pr_eb:"我的工作", pr_h:"制冷产品用 PU 泡沫是如何制成的",
      pr_sub:"这是简化后的概述。具体配方和参数因工厂而异，此处不作说明。",
      p1_t:"原料准备", p1_d:"多元醇（含助剂）与异氰酸酯分开存放，只在注料时才会接触。",
      p2_t:"预混", p2_d:"将多元醇与发泡剂（如环戊烷）混合至均匀。用量和温度通过控制系统监控。",
      p3_t:"混合与注料", p3_d:"多元醇混合料按准确比例与异氰酸酯混合，然后注入制冷产品的箱体夹层。",
      p4_t:"发泡与固化", p4_d:"化学反应生成泡沫，充满夹层并固化为保温层。",
      p5_t:"质量控制", p5_d:"检查结果。参数偏差会被记录并纠正，确保后续产品符合标准。",
      s_eb:"技能", s_h:"能力与学习方向", s_f:"制造业经验", s_t:"技术与软件工程",
      sf1:"过程控制系统操作", sf2:"生产参数监控", sf4:"化学品处理", sf5:"电子装配", sf6:"喷涂与表面处理", sf7:"包装",
      s_leg:"学习中表示正在持续提升的领域，并不代表已达到专业熟练水平。",
      c_eb:"联系", c_h:"保持联系", c_sub:"欢迎专业交流、合作、技术建议与发展机会。您可以通过以下方式联系我。", f_top:"回到顶部 ↑", f_built:"用心打造。版权所有。", project_eb:"项目与实践", project_h:"通过构建与测试来学习", project_sub:"以下项目体现我的学习过程、软件工程实践，以及对文档和验证的重视。", project_1_t:"AEGIS Zero", project_1_d:"一个基于 Rust 的软件工程探索仓库。具体实现与已记录的限制请参阅项目代码和文档。", project_1_meta:"开发项目 · 状态与验证信息以仓库记录为准", project_1_link:"查看仓库", project_2_t:"Portfolio Engineering", project_2_d:"一个静态个人作品集网站，支持三种语言、响应式布局、自适应主题、HTML 验证和自动化浏览器测试。", project_2_meta:"HTML · CSS · JavaScript · GitHub Actions · Playwright", project_2_link:"查看网站代码"
    }
  };

  var LANGS = ['id','en','zh'];
  var htmlLang = {id:'id', en:'en', zh:'zh-CN'};
  var lang = 'id';
  
  var $role = document.getElementById('role');
  function tr(k){ return (T[lang] && T[lang][k]) || T.id[k] || ''; }
  function esc(s){ return s.replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }

  function pickLang(){
    try { var s = localStorage.getItem('lang'); if (LANGS.indexOf(s) > -1) return s; } catch(e){}
    var n = (navigator.language || 'id').toLowerCase();
    if (n.indexOf('zh') === 0) return 'zh';
    if (n.indexOf('id') === 0 || n.indexOf('ms') === 0) return 'id';
    return 'en';
  }

  /* ---------- CV: ISI DI SINI ----------
     Isi hanya yang Anda punya; bagian yang kosong otomatis disembunyikan.
     Teks boleh satu bahasa saja ("..."), atau tiga bahasa: {id:"...", en:"...", zh:"..."}.
     periods: rentang waktu tiap peran, mis. "2023 - 2025". */
  var CV = {
    periods:      { foaming: "", electronics: "", painting: "", packaging: "" },
    education:    [ /* {school:"", major:"", period:""} */ ],
    certificates: [ /* {name:"", issuer:"", year:""} */ ],
    languages:    [ /* {name:"Bahasa Indonesia", level:"Penutur asli"} */ ],
    achievements: [ /* "Contoh pencapaian" */ ]
  };

  function LV(v){ if (v && typeof v === 'object') return String(v[lang] || v.id || ''); return String(v == null ? '' : v); }
  function el(tag, cls, text){ var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function joinNice(a){ return a.filter(function(x){ return x; }).join(' · '); }

  function renderCV(){
    document.querySelectorAll('.when[data-role]').forEach(function(w){
      var per = LV(CV.periods && CV.periods[w.getAttribute('data-role')]);
      if (per) w.textContent = per + ' · ' + tr(w.getAttribute('data-i18n'));
    });
    var any = false;
    function fillList(id, rows, build){
      var box = document.getElementById(id), host = box.querySelector('.cvlist, ul');
      host.textContent = '';
      var list = (rows || []).filter(Boolean);
      list.forEach(function(r){ host.appendChild(build(r)); });
      box.hidden = !list.length; if (list.length) any = true;
    }
    fillList('cvEdu', CV.education, function(r){
      var d = el('div', 'cvitem'); d.appendChild(el('b', null, LV(r.school)));
      d.appendChild(el('span', null, joinNice([LV(r.major), LV(r.period)]))); return d; });
    fillList('cvCert', CV.certificates, function(r){
      var d = el('div', 'cvitem'); d.appendChild(el('b', null, LV(r.name)));
      d.appendChild(el('span', null, joinNice([LV(r.issuer), LV(r.year)]))); return d; });
    fillList('cvLang', CV.languages, function(r){ return el('li', null, joinNice([LV(r.name), LV(r.level)]).replace(' · ', ': ')); });
    fillList('cvAch', CV.achievements, function(r){ return el('li', null, LV(r)); });
    document.getElementById('cv').hidden = !any;
    var link = document.querySelector('.links a[href="#cv"]'); if (link) link.hidden = !any;
  }

  function apply(l){
    lang = l;
    document.documentElement.lang = htmlLang[l];
    document.querySelectorAll('[data-i18n]').forEach(function(el){ el.textContent = tr(el.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-aria]').forEach(function(el){ el.setAttribute('aria-label', tr(el.getAttribute('data-i18n-aria'))); });
    document.querySelectorAll('.lang button').forEach(function(b){ b.setAttribute('aria-pressed', b.getAttribute('data-lang') === l ? 'true' : 'false'); });
    try { localStorage.setItem('lang', l); } catch(e){}
    updateWa();
    restartRole();
    renderCV();
  }

  /* ---------- role typewriter ---------- */
  var roleTimer = null;
  function restartRole(){
    clearTimeout(roleTimer);
    var roles = tr('roles'), ri = 0, ci = 0, del = false;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { $role.textContent = roles[0]; return; }
    (function tick(){
      var w = roles[ri];
      ci += del ? -1 : 1;
      $role.textContent = w.slice(0, ci);
      var d = del ? 35 : 75;
      if (!del && ci === w.length) { d = 1600; del = true; }
      else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; d = 350; }
      roleTimer = setTimeout(tick, d);
    })();
  }

  /* ---------- KONTAK / CONTACT ----------
     ISI DI SINI. Kosongkan ("") untuk menyembunyikan.
     Telepon/WhatsApp: tulis nomor, mis. "0812 3456 7890" atau "+62 812 3456 7890".
     Media sosial: cukup nama pengguna (tanpa @) atau tautan lengkap (https://...). */
  var CONTACT = {
    phone:     "",
    whatsapp:  atob("NjI4MTMzMDM3OTQzNA=="),   /* nomor disimpan terenkode agar tidak mudah dipanen bot */
    email:     atob("dGFyaGFkaTNAZ21haWwuY29t"),   /* terenkode agar tidak mudah dipanen bot */
    wechat:    "qr",   /* "qr" = tampilkan WeChat; kosongkan untuk menyembunyikan */
    wechatId:  "Tarhadi97",                 /* "qr" = tampilkan kode QR WeChat; kosongkan untuk menyembunyikan */
    instagram: "tarhadi97",
    linkedin:  "https://www.linkedin.com/in/tarhadi97/",
    facebook:  "",
    tiktok:    "",
    youtube:   "",
    opensea:   "https://opensea.io/collection/therealhadinft97",
    github:    "Tarhadi97"
  };

  function isUrl(v){ return /^https?:\/\//i.test(v); }
  function handle(v){ return v.replace(/^@/, ''); }
  function shortUrl(v){ return v.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, ''); }
  function waDigits(v){ var d = v.replace(/\D/g, ''); return d.charAt(0) === '0' ? '62' + d.slice(1) : d; }

  function contactItems(){
    var c = {}; Object.keys(CONTACT).forEach(function(k){ c[k] = String(CONTACT[k] || '').trim(); });
    var L = [];
    if (c.email)     L.push({i:'@', k:'c_mail', v:c.email, h:'mailto:' + c.email, ext:false, modal:'emailbox'});
    if (c.github)    L.push({i:'GH', k:'c_gh', v:isUrl(c.github) ? shortUrl(c.github) : c.github, h:isUrl(c.github) ? c.github : 'https://github.com/' + c.github, ext:true});
    if (c.linkedin)  L.push({i:'in', lbl:'LinkedIn', vk:'li_note', h:isUrl(c.linkedin) ? c.linkedin : 'https://www.linkedin.com/in/' + c.linkedin, ext:true});
    if (c.whatsapp)  L.push({i:'WA', k:'c_wa', vk:'wa_note', h:'https://wa.me/' + waDigits(c.whatsapp), ext:true, lbl:'WhatsApp'});
    if (c.wechat)    L.push({i:'WC', lbl:'WeChat', vk:'wc_note', h:'#wechat', modal:'wechat', ext:false});
    if (c.instagram) L.push({i:'IG', lbl:'Instagram', v:isUrl(c.instagram) ? shortUrl(c.instagram) : '@' + handle(c.instagram), h:isUrl(c.instagram) ? c.instagram : 'https://instagram.com/' + handle(c.instagram), ext:true});
    if (c.opensea)   L.push({i:'OS', lbl:'OpenSea', vk:'os_note', h:isUrl(c.opensea) ? c.opensea : 'https://opensea.io/collection/' + c.opensea, ext:true});
    if (c.facebook)  L.push({i:'f', lbl:'Facebook', v:isUrl(c.facebook) ? shortUrl(c.facebook) : c.facebook, h:isUrl(c.facebook) ? c.facebook : 'https://facebook.com/' + c.facebook, ext:true});
    if (c.tiktok)    L.push({i:'♪', lbl:'TikTok', v:isUrl(c.tiktok) ? shortUrl(c.tiktok) : '@' + handle(c.tiktok), h:isUrl(c.tiktok) ? c.tiktok : 'https://www.tiktok.com/@' + handle(c.tiktok), ext:true});
    if (c.youtube)   L.push({i:'▶', lbl:'YouTube', v:isUrl(c.youtube) ? shortUrl(c.youtube) : '@' + handle(c.youtube), h:isUrl(c.youtube) ? c.youtube : 'https://youtube.com/@' + handle(c.youtube), ext:true});
    if (c.phone)     L.push({i:'☎', k:'c_phone', v:c.phone, h:'tel:' + c.phone.replace(/[^\d+]/g, ''), ext:false});
    return L;
  }

  function waLink(){
    var d = waDigits(String(CONTACT.whatsapp || ''));
    return d ? 'https://wa.me/' + d + '?text=' + encodeURIComponent(tr('wa_msg')) : '';
  }
  /* WhatsApp: di Android buka aplikasi langsung (whatsapp://), cadangan ke wa.me.
     Di iPhone dan komputer, tautan wa.me biasa sudah membuka aplikasi/WhatsApp Web. */
  function waGo(e){
    if (!/Android/i.test(navigator.userAgent)) return;
    var d = waDigits(String(CONTACT.whatsapp || '')); if (!d) return;
    var msg = encodeURIComponent(tr('wa_msg'));
    e.preventDefault();
    var fallbackUrl = 'https://wa.me/' + d + '?text=' + msg;
    var timer = null;
    function cleanup(){
      if (timer !== null) { clearTimeout(timer); timer = null; }
      document.removeEventListener('visibilitychange', onVisibilityChange);
    }
    function onVisibilityChange(){
      if (document.hidden) cleanup();
    }
    document.addEventListener('visibilitychange', onVisibilityChange);
    timer = setTimeout(function(){
      cleanup();
      if (!document.hidden) window.location.href = fallbackUrl;
    }, 1500);
    window.location.href = 'whatsapp://send?phone=' + d + '&text=' + msg;
  }
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href*="wa.me"]');
    if (a) waGo(e);
  });

  function updateWa(){
    var link = waLink();
    document.querySelectorAll('a.ccard[data-wa]').forEach(function(a){ if (link) a.href = link; });
  }

  var dlg = null, dlgFrom = null, dlgPreviousOverflow = '';
  function openDlg(id, from){
    var m = document.getElementById(id); if (!m) return;
    dlg = m; dlgFrom = from || null; dlgPreviousOverflow = document.body.style.overflow; m.hidden = false; document.body.style.overflow = 'hidden';
    var f = m.querySelector('button, a'); if (f) f.focus();
  }
  function closeDlg(){
    if (!dlg) return;
    dlg.hidden = true; document.body.style.overflow = dlgPreviousOverflow; dlgPreviousOverflow = '';
    if (dlgFrom) dlgFrom.focus();
    dlg = null;
  }
  document.querySelectorAll('.wcmodal').forEach(function(m){
    m.addEventListener('click', function(e){ if (e.target === m || e.target.hasAttribute('data-close')) closeDlg(); });
  });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape') closeDlg();
    if (e.key === 'Tab' && dlg) {
      var f = Array.prototype.filter.call(
        dlg.querySelectorAll('a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, object, embed, [contenteditable="true"], [tabindex]:not([tabindex="-1"])'),
        function(el){
          return !el.hidden && el.getAttribute('aria-hidden') !== 'true' && el.getClientRects().length > 0;
        }
      );
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      else if (!dlg.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    }
  });

  function copyText(t, btn){
    var key = btn.getAttribute('data-i18n');
    var originalText = tr(key);
    function showResult(success){
      btn.textContent = success ? tr('em_copied') : tr('em_copy_failed');
      btn.setAttribute('aria-live', 'polite');
      window.setTimeout(function(){ btn.textContent = originalText; }, 1800);
    }
    function fallback(){
      var ta = document.createElement('textarea');
      var copied = false;
      ta.value = String(t);
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      try {
        ta.focus();
        ta.select();
        ta.setSelectionRange(0, ta.value.length);
        copied = document.execCommand('copy') === true;
      } catch (e) {
        copied = false;
      } finally {
        document.body.removeChild(ta);
      }
      showResult(copied);
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(String(t)).then(function(){ showResult(true); }, fallback);
    } else {
      fallback();
    }
  }

  function fillEmail(){
    var e = String(CONTACT.email || '').trim(); if (!e) return;
    var to = encodeURIComponent(e), su = encodeURIComponent(tr('em_subject'));
    document.getElementById('emAddr').textContent = e;
    document.getElementById('emGmail').href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + to + '&su=' + su;
    document.getElementById('emOutlook').href = 'https://outlook.live.com/mail/0/deeplink/compose?to=' + to + '&subject=' + su;
    document.getElementById('emYahoo').href = 'https://compose.mail.yahoo.com/?to=' + to + '&subject=' + su;
    document.getElementById('emApp').href = 'mailto:' + e + '?subject=' + su;
    document.getElementById('emCopy').onclick = function(){ copyText(e, this); };
  }
  function fillWc(){
    var id = String(CONTACT.wechatId || '').trim();
    document.getElementById('wcIdRow').hidden = !id;
    if (id) {
      document.getElementById('wcIdVal').textContent = id;
      document.getElementById('wcCopy').onclick = function(){ copyText(id, this); };
    }
  }

  /* Ikon resmi: tempel data path SVG (atribut d, viewBox 24x24) dari kit merek resmi / Simple Icons.
     Kosong = memakai ikon sederhana bawaan. Kunci: email, github, linkedin, whatsapp, wechat, instagram, opensea */
  var ICON_PATHS = { email:"", github:"", linkedin:"", whatsapp:"", wechat:"", instagram:"", opensea:"" };

  function buildContacts(){
    var box = document.getElementById('contacts');
    contactItems().forEach(function(it){
      var a = document.createElement('a');
      a.className = 'ccard';
      a.href = it.h;
      if (it.ext) { a.target = '_blank'; a.rel = 'noopener'; }
      if (it.i === 'WA') a.setAttribute('data-wa', '1');
      var BR = {'@':'email','GH':'github','in':'linkedin','WA':'whatsapp','WC':'wechat','IG':'instagram','OS':'opensea','f':'facebook','♪':'tiktok','▶':'youtube','☎':'phone'};
      if (BR[it.i]) a.setAttribute('data-brand', BR[it.i]);
      a.addEventListener('click', function(){ a.classList.remove('pop'); void a.offsetWidth; a.classList.add('pop', 'seen'); });
      if (it.modal) a.addEventListener('click', function(e){ e.preventDefault(); if (it.modal === 'emailbox') fillEmail(); if (it.modal === 'wechat') fillWc(); openDlg(it.modal, a); });
      var badge = document.createElement('span'); badge.className = 'cbadge'; var ICO = {
        '@':'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg>',
        'GH':'<svg viewBox="0 0 24 24"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14"/></svg>',
        'WA':'<svg viewBox="0 0 24 24"><path d="M4 20l1.4-4.2A8 8 0 1 1 8.2 18.6z"/><path d="M9 9c0 3 3 6 6 6l1.2-1.6-2-1-1 .8c-1-.4-1.8-1.2-2.2-2.2l.8-1-1-2z" class="f"/></svg>',
        'WC':'<svg viewBox="0 0 24 24"><path d="M10 4C6 4 3 6.6 3 9.8c0 1.8 1 3.4 2.6 4.4L5 16.5l2.4-1.3c.8.2 1.6.3 2.6.3"/><path d="M21 14c0-2.6-2.4-4.6-5.500-4.600S10 11.400 10 14s2.400 4.600 5.500 4.600c.8 0 1.600-.1 2.300-.4L20 19.400l-.6-2.300c1-.8 1.600-1.800 1.600-3.100z"/></svg>',
        'IG':'<svg viewBox="0 0 24 24"><rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1.200" class="f"/></svg>',
        'OS':'<svg viewBox="0 0 24 24"><path d="M12 3l8 5v8l-8 5-8-5V8z"/><path d="M12 8l4 2.500v3L12 16l-4-2.500v-3z" class="f"/></svg>',
        '☎':'<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
        '▶':'<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="4"/><path d="M10 9.500v5l4.500-2.500z" class="f"/></svg>'
      };
      var cp = (typeof ICON_PATHS === 'object' && ICON_PATHS[BR[it.i]]) || '';
      if (/^[MmLlHhVvCcSsQqTtAaZz0-9 .,\\-]+$/.test(cp) && cp) {
        var customSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        customSvg.setAttribute('viewBox', '0 0 24 24');
        var customPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        customPath.setAttribute('class', 'f');
        customPath.setAttribute('d', cp);
        customSvg.appendChild(customPath);
        badge.appendChild(customSvg);
      } else if (ICO[it.i]) {
        // Without the namespace DOMParser builds plain XML elements, which draw nothing.
        var source = ICO[it.i].replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
        var parsedIcon = new DOMParser().parseFromString(source, 'image/svg+xml');
        var svgIcon = parsedIcon.documentElement;
        if (svgIcon && svgIcon.localName === 'svg' && !parsedIcon.querySelector('parsererror')) {
          badge.appendChild(document.importNode(svgIcon, true));
        } else {
          badge.textContent = it.i;
        }
      } else {
        badge.textContent = it.i;
      }
      badge.setAttribute('aria-hidden', 'true');
      var wrap = document.createElement('span'); wrap.className = 'ctext';
      var lb = document.createElement('b');
      if (it.k) lb.setAttribute('data-i18n', it.k); else lb.textContent = it.lbl;
      var val = document.createElement('span'); if (it.vk) val.setAttribute('data-i18n', it.vk); else val.textContent = it.v;
      wrap.appendChild(lb); wrap.appendChild(val);
      a.appendChild(badge); a.appendChild(wrap);
      box.appendChild(a);
    });
  }

  /* ---------- misc ---------- */
  document.querySelectorAll('.lang button').forEach(function(b){ b.addEventListener('click', function(){ apply(b.getAttribute('data-lang')); }); });
  document.getElementById('yr').textContent = new Date().getFullYear();

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, {threshold:.12});
    document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });
  } else { document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('in'); }); }

  buildContacts();
  apply(pickLang());

  /* ---------- 3D: tilt cards, hero cube, progress bar, mobile menu ---------- */
  (function(){
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;

    /* tilt cards on mouse devices */
    if (fine && !reduce) {
      document.querySelectorAll('.card,.stat,.profile,.road li,.steps li,.cvblock,.ccard,.vision').forEach(function(el){
        el.classList.add('tilt');
        el.addEventListener('pointermove', function(e){
          var r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          el.style.setProperty('--ry', ((px - .5) * 12).toFixed(2) + 'deg');
          el.style.setProperty('--rx', ((.5 - py) * 10).toFixed(2) + 'deg');
          el.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
          el.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
        });
        el.addEventListener('pointerleave', function(){ el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
      });
    }

    /* hero cube: follows the pointer, can be dragged on touch and mouse */
    var scene = document.getElementById('scene'), wrap = document.getElementById('cubewrap');
    if (scene && wrap) {
      var ax = -18, ay = 0, drag = false, sx = 0, sy = 0, bx = 0, by = 0;
      function paint(){ wrap.style.setProperty('--cx', ax.toFixed(1) + 'deg'); wrap.style.setProperty('--cy', ay.toFixed(1) + 'deg'); }
      scene.addEventListener('pointerdown', function(e){ drag = true; sx = e.clientX; sy = e.clientY; bx = ay; by = ax; try { scene.setPointerCapture(e.pointerId); } catch (x) {} });
      scene.addEventListener('pointermove', function(e){
        if (!drag) return;
        ay = bx + (e.clientX - sx) * .6; ax = Math.max(-75, Math.min(75, by - (e.clientY - sy) * .5)); paint();
      });
      function end(){ drag = false; }
      scene.addEventListener('pointerup', end); scene.addEventListener('pointercancel', end);
      var hero = document.querySelector('header.hero');
      if (hero && fine && !reduce) hero.addEventListener('pointermove', function(e){
        if (drag) return;
        var r = hero.getBoundingClientRect();
        ay = ((e.clientX - r.left) / r.width - .5) * 60; ax = -18 - ((e.clientY - r.top) / r.height - .5) * 36; paint();
      });
      paint();
    }


    /* 3D on touch screens: cards lean with scroll position, no mouse needed */
    var cardsSel = '.card,.stat,.profile,.road li,.steps li,.cvblock,.ccard,.vision';
    if (!fine && !reduce) {
      var tcards = Array.prototype.slice.call(document.querySelectorAll(cardsSel));
      tcards.forEach(function(el){ el.classList.add('tilt'); });
      var tt = false;
      function lean(){
        tt = false;
        var vh = window.innerHeight, vw = window.innerWidth;
        tcards.forEach(function(el){
          var r = el.getBoundingClientRect();
          if (r.bottom < -40 || r.top > vh + 40) return;
          var cy = (r.top + r.height / 2) / vh - .5, cx = (r.left + r.width / 2) / vw - .5;
          el.style.setProperty('--rx', (-cy * 9).toFixed(2) + 'deg');
          el.style.setProperty('--ry', (cx * 8 + (r.top < vh/2 ? 1.5 : -1.5)).toFixed(2) + 'deg');
        });
      }
      function qlean(){ if (!tt) { tt = true; requestAnimationFrame(lean); } }
      window.addEventListener('scroll', qlean, {passive: true}); window.addEventListener('resize', qlean); lean();
    }

    /* floating background shapes move at different speeds (depth) */
    var shapes = Array.prototype.slice.call(document.querySelectorAll('.sh')), st = false;
    function parallax(){
      st = false; var y = window.pageYOffset || 0;
      shapes.forEach(function(el, i){ var z = parseFloat(el.dataset.z); el.style.setProperty('--py', (Math.sin(y / (900 - z * 1200) + i * 1.3) * 140 * (z + .6)).toFixed(1) + 'px'); });
    }
    if (!reduce) { window.addEventListener('scroll', function(){ if (!st) { st = true; requestAnimationFrame(parallax); } }, {passive: true}); parallax(); }


    /* pause animations when the tab is hidden or the cube is off screen (battery) */
    document.addEventListener('visibilitychange', function(){ document.documentElement.classList.toggle('idle', document.hidden); });
    if (scene && 'IntersectionObserver' in window) new IntersectionObserver(function(en){ scene.classList.toggle('off', !en[0].isIntersecting); }).observe(scene);

    /* highlight the current section in the nav */
    if ('IntersectionObserver' in window) {
      var navA = {}; document.querySelectorAll('#navlinks a[href^="#"]').forEach(function(a){ navA[a.getAttribute('href').slice(1)] = a; });
      var spy = new IntersectionObserver(function(en){
        en.forEach(function(x){ if (x.isIntersecting) { Object.keys(navA).forEach(function(k){ navA[k].removeAttribute('aria-current'); }); if (navA[x.target.id]) navA[x.target.id].setAttribute('aria-current', 'true'); } });
      }, {rootMargin: '-45% 0px -50% 0px'});
      document.querySelectorAll('main section[id]').forEach(function(sec){ spy.observe(sec); });
    }

    /* scroll progress */
    var bar = document.getElementById('progress'), tick = false;
    function onScroll(){
      if (tick) return; tick = true;
      requestAnimationFrame(function(){
        var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
        bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, h.scrollTop / max) : 0) + ')'; tick = false;
      });
    }
    window.addEventListener('scroll', onScroll, {passive: true}); onScroll();

    /* mobile menu */
    var btn = document.getElementById('menuBtn'), links = document.getElementById('navlinks');
    function setMenu(open){ links.classList.toggle('open', open); btn.setAttribute('aria-expanded', open ? 'true' : 'false'); btn.firstElementChild.textContent = open ? '✕' : '☰'; }
    btn.addEventListener('click', function(e){ e.stopPropagation(); setMenu(!links.classList.contains('open')); });
    links.addEventListener('click', function(e){ if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('click', function(e){ if (!e.target.closest('nav')) setMenu(false); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape') setMenu(false); });
  })();

})();
