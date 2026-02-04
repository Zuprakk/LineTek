import type { Language } from '@/contexts/language-context';

type LocalizedContent<T> = {
  [key in Language]: T;
}

export const navContent = {
  en: {
    services: 'Services',
    portfolio: 'Portfolio',
    materials: 'Materials',
    about: 'About Us',
    faq: 'FAQ',
    contact: 'Contact',
    getQuote: 'Get a Quote',
  },
  tr: {
    services: 'Hizmetler',
    portfolio: 'Portfolyo',
    materials: 'Materyaller',
    about: 'Hakkımızda',
    faq: 'SSS',
    contact: 'İletişim',
    getQuote: 'Teklif Alın',
  },
};

export const footerContent: LocalizedContent<{
  tagline: string;
  badges: {
    ip: string;
    shipping: string;
    payment: string;
    quality: string;
  };
  headers: {
    quickLinks: string;
    services: string;
    legal: string;
  };
  legal: {
    privacy: string;
    terms: string;
  };
  services: {
    pcb: string;
    prototyping: string;
    system: string;
    production: string;
  }
}> = {
  en: {
    tagline: "Bringing Ideas to Life with 3D Precision.",
    badges: {
      ip: "IP Protection (NDA Available)",
      shipping: "Global Shipping (DHL/UPS)",
      payment: "Secure Payment",
      quality: "ISO 9001 Compliant Process",
    },
    headers: {
      quickLinks: "Quick Links",
      services: "Services",
      legal: "Legal",
    },
    legal: {
      privacy: "Privacy Policy",
      terms: "Terms of Service",
    },
    services: {
        pcb: 'PCB Design',
        prototyping: '3D Prototyping & Printing',
        system: 'System Design',
        production: 'Production & Assembly',
    }
  },
  tr: {
    tagline: "Fikirlerinizi 3 Boyutlu Hassasiyetle Gerçeğe Dönüştürüyoruz.",
    badges: {
      ip: "Fikri Mülkiyet Koruması (NDA Mevcut)",
      shipping: "Global Kargo (DHL/UPS)",
      payment: "Güvenli Ödeme",
      quality: "ISO 9001 Uyumlu Süreç",
    },
    headers: {
      quickLinks: "Hızlı Bağlantılar",
      services: "Hizmetler",
      legal: "Yasal",
    },
    legal: {
      privacy: "Gizlilik Politikası",
      terms: "Hizmet Şartları",
    },
    services: {
        pcb: 'PCB Tasarımı',
        prototyping: '3D Prototipleme & Baskı',
        system: 'Sistem Tasarımı',
        production: 'Üretim ve Montaj',
    }
  },
};

export const homeContent = {
  common: {
    services: [
      {
        title: { en: 'Industrial 3D Printing', tr: 'Endüstriyel 3D Baskı' },
        description: { en: 'Advanced FDM, SLA, and SLS printing with high-strength materials like Carbon Fiber and Nylon composites for functional prototypes and end-use parts.', tr: 'Karbon Fiber ve Naylon kompozitler gibi yüksek dayanımlı malzemelerle işlevsel prototipler ve son kullanım parçaları için gelişmiş FDM, SLA ve SLS baskısı.' },
      },
      {
        title: { en: 'Rapid Prototyping', tr: 'Hızlı Prototipleme' },
        description: { en: 'Turn your designs into physical models in less than 48 hours with our advanced 3D printing capabilities and post-processing services.', tr: 'Gelişmiş 3D baskı yeteneklerimiz ve son işlem hizmetlerimizle tasarımlarınızı 48 saatten kısa sürede fiziksel modellere dönüştürün.' },
      },
      {
        title: { en: '3D Design & Engineering', tr: '3D Tasarım & Mühendislik' },
        description: { en: 'Specialized engineering support for CAD conversion, design optimization, and material selection to ensure your 3D printed parts meet functional requirements.', tr: '3D baskı yapılmış parçalarınızın işlevsel gereksinimleri karşılamasını sağlamak için CAD dönüşümü, tasarım optimizasyonu ve malzeme seçimi konularında uzman mühendislik desteği.' },
      },
      {
        title: { en: 'Multi-layer PCB Design', tr: 'Çok Katmanlı PCB Tasarımı' },
        description: { en: 'Advanced 6-layer and above PCB design with signal integrity analysis, EMI/EMC compliance, and embedded firmware development for complex electronic systems.', tr: 'Sinyal bütünlüğü analizi, EMI/EMC uyumu ve karmaşık elektronik sistemler için gömülü firmware geliştirme ile 6 katman ve üzeri gelişmiş PCB tasarımı.' },
      },
      {
        title: { en: 'System Design & Integration', tr: 'Sistem Tasarımı & Entegrasyonu' },
        description: { en: 'Complete turn-key engineering solutions combining hardware, firmware, and software to create integrated systems for IoT, automation, and control applications.', tr: 'IoT, otomasyon ve kontrol uygulamaları için donanım, firmware ve yazılımı birleştiren eksiksiz turn-key mühendislik çözümleri.' },
      },
      {
        title: { en: 'Embedded Systems & Firmware', tr: 'Gömülü Sistemler & Firmware' },
        description: { en: 'Comprehensive embedded systems development with custom firmware, real-time control algorithms, and connectivity solutions for industrial applications.', tr: 'Sanayi uygulamaları için özel firmware, gerçek zamanlı kontrol algoritmaları ve bağlantı çözümleriyle kapsamlı gömülü sistem geliştirme.' },
      }
    ],
    differentiators: [
      {
        title: { en: 'Full-Service Engineering', tr: 'Tam Hizmetli Mühendislik' },
        description: { en: 'Our comprehensive engineering services span from concept to production, combining 3D printing, electronics, and system integration expertise.', tr: '3D baskı, elektronik ve sistem entegrasyonu uzmanlığını birleştiren kapsamlı mühendislik hizmetlerimiz, konseptten üretime kadar uzanır.' },
      },
      {
        title: { en: 'Uncompromising Quality', tr: 'Ödünsüz Kalite' },
        description: { en: 'Our ISO-certified processes and rigorous testing guarantee your products perform reliably in the real world.', tr: 'ISO sertifikalı süreçlerimiz ve titiz testlerimiz, ürünlerinizin gerçek dünyada güvenilir bir şekilde performans göstermesini garanti eder.' },
      },
      {
        title: { en: 'Dedicated Partnership', tr: 'Adanmış Ortaklık' },
        description: { en: 'We integrate with your team, providing transparent communication and expert guidance to navigate challenges and accelerate your timeline.', tr: 'Ekibinizle bütünleşerek zorlukların üstesinden gelmek ve zaman çizelgenizi hızlandırmak için şeffaf iletişim ve uzman rehberliği sağlıyoruz.' },
      }
    ]
  },
  en: {
    hero: {
      title: 'From Idea to Reality with 3D Precision',
      subtitle: 'We deliver innovative, reliable, and production-ready 3D printed solutions in mechanical engineering. Let\'s build the future, together.',
      cta1: 'Start a Project',
      cta2: 'Explore Our Expertise',
    },
    services: {
      title: 'Integrated 3D Services for Ambitious Projects',
      subtitle: 'One partner, one seamless workflow. We handle the entire 3D product lifecycle to ensure your vision is realized without compromise.',
    },
    differentiators: {
      title: 'The LineTek Advantage: Speed, Precision, and Partnership.',
      subtitle: 'We combine deep technical expertise with a commitment to excellence, ensuring your project\'s success from start to finish.',
    },
    processFlow: {
      title: 'Our Process: Simple, Transparent, and Efficient',
      subtitle: 'We\'ve streamlined our workflow to ensure clarity and quality from the moment you submit your files to the day your 3D printed parts arrive.',
      steps: [
        {
          title: '1. File Upload & Quote',
          description: 'Upload your CAD files (e.g., STEP, STL, IGES) securely. We\'ll provide a detailed, confidential quote within one business day.',
        },
        {
          title: '2. DFM Analysis',
          description: 'Our engineers perform a free Design for Manufacturability (DFM) check to identify potential issues before 3D printing begins.',
        },
        {
          title: '3. 3D Printing & Post-Processing',
          description: 'Your parts are manufactured using our industrial FDM/SLA/SLS machines, followed by any required painting, sanding, and assembly for production-ready parts.',
        },
        {
          title: '4. QC & Delivery',
          description: 'Every 3D printed part undergoes a final dimensional and visual quality control check before being securely packaged and shipped to your facility.',
        },
      ],
    },
    caseStudies: {
      title: 'Proven Success in Every 3D Printed Project',
      subtitle: 'Explore our portfolio of successful 3D printing projects and see how we\'ve helped businesses like yours innovate and grow.',
      cta: 'View Our Portfolio',
    },
    finalCta: {
      title: 'Ready to bring your 3D vision to life?',
      subtitle: 'Let\'s collaborate. Discuss your 3D printing project with our engineers and discover how we can bring your vision to life.',
      cta: 'Start Your Project',
    },
  },
  tr: {
    hero: {
      title: 'Fikirlerinizi 3 Boyutlu Hassasiyetle Gerçeğe Dönüştürüyoruz',
      subtitle: 'Mekanik mühendislik alanında yenilikçi, güvenilir ve üretime hazır 3D baskı çözümleri sunuyoruz. Geleceği birlikte inşa edelim.',
      cta1: 'Projeye Başla',
      cta2: 'Uzmanlığımızı Keşfedin',
    },
    services: {
      title: 'İddialı Projeler İçin Entegre 3D Hizmetler',
      subtitle: 'Tek bir ortak, tek bir kusursuz iş akışı. Vizyonunuzun ödün vermeden gerçekleştirilmesini sağlamak için tüm 3D ürün yaşam döngüsünü yönetiyoruz.',
    },
    differentiators: {
      title: 'LineTek Avantajı: Hız, Hassasiyet ve Ortaklık.',
      subtitle: 'Derin teknik uzmanlığı mükemmellik taahhüdüyle birleştirerek projenizin baştan sona başarısını sağlıyoruz.',
    },
    processFlow: {
      title: 'Sürecimiz: Basit, Şeffaf ve Verimli',
      subtitle: 'Dosyalarınızı gönderdiğiniz andan 3D baskı yapılmış parçalarınızın size ulaştığı güne kadar netlik ve kalite sağlamak için iş akışımızı optimize ettik.',
      steps: [
        {
          title: '1. Dosya Yükleme ve Teklif',
          description: 'CAD dosyalarınızı (örn. STEP, STL, IGES) güvenli bir şekilde yükleyin. Bir iş günü içinde ayrıntılı, gizli bir teklif sunacağız.',
        },
        {
          title: '2. DFM Analizi',
          description: 'Mühendislerimiz, 3D yazdırmaya başlamadan önce olası sorunları belirlemek için ücretsiz bir Üretilebilirlik için Tasarım (DFM) kontrolü gerçekleştirir.',
        },
        {
          title: '3. 3D Baskı ve Son İşlemler',
          description: 'Parçalarınız, endüstriyel FDM/SLA/SLS makinelerimiz kullanılarak üretilir ve ardından üretim-ön parçalar için boya, zımpara ve montaj dahil gerekli son işlemler yapılır.',
        },
        {
          title: '4. Kalite Kontrol ve Teslimat',
          description: 'Her 3D baskı yapılmış parça, tesisinize güvenli bir şekilde paketlenip gönderilmeden önce son bir boyutsal ve görsel kalite kontrolünden geçer.',
        },
      ],
    },
    caseStudies: {
      title: 'Her 3D Baskılı Projede Kanıtlanmış Başarı',
      subtitle: 'Başarılı 3D baskı projelerinden oluşan portföyümüzü keşfedin ve sizinki gibi işletmelerin yenilik yapmasına ve büyümesine nasıl yardımcı olduğumuzu görün.',
      cta: 'Portfolyomuzu Görüntüleyin',
    },
    finalCta: {
      title: '3D vizyonunuzu hayata geçirmeye hazır mısınız?',
      subtitle: 'İşbirliği yapalım. 3D baskı projenizi mühendislerimizle görüşün ve vizyonunuzu nasıl hayata geçirebileceğimizi keşfedin.',
      cta: 'Projenize Başlayın',
    },
  },
};

export const servicesPageContent: LocalizedContent<{
  title: string;
  subtitle: string;
  services: {
    title: string;
    description: string;
    details: string;
    targetAudience: string;
    techHighlights: string[];
  }[];
}> = {
  en: {
    title: "Our Expertise: Full-Service Engineering Solutions",
    subtitle: "We offer a comprehensive suite of specialized engineering services designed to de-risk your project, accelerate development, and ensure manufacturing success across multiple disciplines.",
    services: [
      {
        title: "Industrial 3D Printing: High-Strength Materials & Advanced Technologies",
        description: "Our industrial-grade 3D printing services utilize high-strength materials like Carbon Fiber, Nylon composites, and advanced resins. We employ FDM, SLA, and SLS technologies to produce functional prototypes and end-use parts that meet your exact specifications.",
        details: "Our 3D printing process starts with a deep dive into your requirements. We select optimal materials, optimize print settings, and perform quality checks to ensure performance. We specialize in high-strength parts using Carbon Fiber and Nylon composites that are reliable, durable, and optimized for your application.",
        targetAudience: "Startups, R&D departments, and established companies in automotive, aerospace, and manufacturing needing advanced 3D printing solutions.",
        techHighlights: ["High-strength Carbon Fiber and Nylon composites", "Advanced FDM, SLA, and SLS printing", "Functional prototyping materials", "End-use production parts"]
      },
      {
        title: "Multi-layer PCB Design: Signal Integrity & Embedded Systems",
        description: "Our advanced PCB design services encompass 6-layer and above boards with specialized focus on signal integrity, EMI/EMC compliance, and thermal management for complex electronic systems.",
        details: "We provide comprehensive PCB design services from schematic capture to layout and manufacturing files. Our expertise includes high-frequency design, controlled impedance routing, and embedded firmware development to ensure your electronic systems perform flawlessly.",
        targetAudience: "Companies developing IoT devices, industrial automation systems, and complex electronic products requiring high-reliability PCBs.",
        techHighlights: ["Multi-layer PCB design (6+ layers)", "Signal integrity analysis", "EMI/EMC compliance", "Embedded firmware development"]
      },
      {
        title: "Rapid Prototyping: From Idea to Tangible in Less Than 48 Hours",
        description: "Accelerate your development cycle and validate your designs with fast, precise prototypes for mechanical parts and enclosures.",
        details: "Quickly validate your mechanical designs with our rapid prototyping services. We utilize advanced 3D printing technologies to create functional prototypes and custom enclosures from a variety of high-strength materials, ensuring a perfect fit and form for your projects.",
        targetAudience: "Teams needing to quickly iterate on mechanical designs and create custom-fit parts for their systems.",
        techHighlights: ["Sub-48 hour turnaround", "High-resolution FDM and SLA printing", "Functional prototyping materials", "Fast iteration cycles"]
      },
      {
        title: "System Design & Integration: Turn-key Engineering Solutions",
        description: "Complete end-to-end engineering solutions that combine mechanical, electrical, and software components into integrated systems for industrial applications.",
        details: "Our system integration services bring together mechanical design, electronics, firmware, and software to create complete solutions. We handle everything from concept to production, ensuring seamless integration and reliable performance of your complex engineering systems.",
        targetAudience: "Businesses requiring complete engineering solutions combining multiple technologies for automation, IoT, and control systems.",
        techHighlights: ["Multi-disciplinary engineering", "Hardware-software integration", "Industrial automation", "End-to-end project management"]
      },
      {
        title: "3D Design & Modeling: Engineering Support for Complex Assemblies",
        description: "We provide specialized engineering support for CAD conversion, design optimization, and complex mechanical assemblies.",
        details: "Our design team works closely with you to convert existing designs, optimize for 3D printing, and create complex mechanical assemblies. We ensure your 3D models are print-ready and optimized for the chosen material and technology.",
        targetAudience: "Businesses with existing designs needing conversion to 3D printable formats or complex assemblies requiring optimization.",
        techHighlights: ["CAD conversion services", "Design optimization for 3D printing", "Complex mechanical assemblies", "Print-readiness optimization"]
      },
      {
        title: "Embedded Systems & Firmware Development",
        description: "Comprehensive embedded systems development with custom firmware, real-time control algorithms, and connectivity solutions for industrial applications.",
        details: "We develop complete embedded solutions from microcontroller selection to firmware implementation. Our services include real-time control systems, communication protocols, and IoT connectivity for seamless integration with your existing infrastructure.",
        targetAudience: "Companies developing smart devices, industrial controllers, and connected systems requiring custom embedded solutions.",
        techHighlights: ["Custom firmware development", "Real-time control algorithms", "IoT connectivity", "Industrial communication protocols"]
      },
      {
        title: "Post-Processing & Assembly: Production-Ready Parts",
        description: "Complete post-processing services including painting, sanding, and assembly to deliver production-ready parts.",
        details: "Our post-processing capabilities include surface finishing, painting, sanding, and assembly to deliver parts that are ready for use or integration into larger assemblies. We ensure your 3D printed parts meet production standards.",
        targetAudience: "Companies requiring finished parts ready for immediate use or integration.",
        techHighlights: ["Surface finishing", "Painting and coating", "Precision assembly", "Production-ready parts"]
      }
    ]
  },
  tr: {
    title: "Uzmanlığımız: Tam Hizmetli Mühendislik Çözümleri",
    subtitle: "Projenizin risklerini azaltmak, geliştirmeyi hızlandırmak ve üretim başarısını sağlamak için çoklu disiplinlerde tasarlanmış eksiksiz bir özel mühendislik hizmeti paketi sunuyoruz.",
    services: [
      {
        title: "Endüstriyel 3D Baskı: Yüksek Dayanımlı Malzemeler & Gelişmiş Teknolojiler",
        description: "Endüstriyel sınıf 3D baskı hizmetlerimiz, Karbon Fiber, Naylon kompozitler ve gelişmiş reçineler gibi yüksek dayanımlı malzemeleri kullanır. Fonksiyonel prototipler ve son kullanım parçaları üretmek için FDM, SLA ve SLS teknolojilerini kullanıyoruz.",
        details: "3D baskı sürecimiz, gereksinimlerinizi derinlemesine anlamakla başlar. Performansı sağlamak için optimal malzemeleri seçer, baskı ayarlarını optimize eder ve kalite kontrolleri yaparız. Uygulamanız için güvenilir, dayanıklı ve optimize edilmiş Karbon Fiber ve Naylon kompozitler kullanan yüksek dayanımlı parçalarda uzmanız.",
        targetAudience: "Otomotiv, havacılık ve imalatta gelişmiş 3D baskı çözümlerine ihtiyaç duyan startup'lar, Ar-Ge departmanları ve köklü şirketler.",
        techHighlights: ["Yüksek dayanımlı Karbon Fiber ve Naylon kompozitler", "Gelişmiş FDM, SLA ve SLS baskı", "Fonksiyonel prototipleme malzemeleri", "Son kullanım üretim parçaları"]
      },
      {
        title: "Çok Katmanlı PCB Tasarımı: Sinyal Bütünlüğü & Gömülü Sistemler",
        description: "Gelişmiş PCB tasarım hizmetlerimiz, karmaşık elektronik sistemler için sinyal bütünlüğü, EMI/EMC uyumu ve termal yönetim üzerine uzmanlaşmış 6 katman ve üzeri kartları kapsar.",
        details: "Şematik yakalama부터 yerleşime ve üretim dosyalarına kadar eksiksiz PCB tasarım hizmetleri sunuyoruz. Uzmanlık alanlarımıza yüksek frekanslı tasarım, kontrollü empedans yönlendirmesi ve gömülü firmware geliştirme dahildir, böylece elektronik sistemleriniz kusursuz şekilde çalışır.",
        targetAudience: "Yüksek güvenilirlikli PCB'ye ihtiyaç duyan IoT cihazları, endüstriyel otomasyon sistemleri ve karmaşık elektronik ürünler geliştiren şirketler.",
        techHighlights: ["Çok katmanlı PCB tasarımı (6+ katman)", "Sinyal bütünlüğü analizi", "EMI/EMC uyumu", "Gömülü firmware geliştirme"]
      },
      {
        title: "Hızlı Prototipleme: Fikirden Somuta 48 Saatten Az",
        description: "Geliştirme döngünüzü hızlandırın ve mekanik parçalar ve kasalar için hızlı, hassas prototiplerle tasarımlarınızı doğrulayın.",
        details: "Hızlı prototipleme hizmetlerimizle mekanik tasarımlarınızı hızla doğrulayın. Elektronik bileşenleriniz için mükemmel bir uyum ve form sağlayarak, çeşitli yüksek dayanımlı malzemelerden fonksiyonel prototipler ve özel kasalar oluşturmak için gelişmiş 3D baskı teknolojilerini kullanıyoruz.",
        targetAudience: "Mekanik tasarımları hızla yinelemek ve sistemleri için özel uyumlu parçalar oluşturmak isteyen ekipler.",
        techHighlights: ["48 saatten kısa teslim", "Yüksek çözünürlüklü FDM ve SLA baskı", "Fonksiyonel prototipleme malzemeleri", "Hızlı yineleme döngüleri"]
      },
      {
        title: "Sistem Tasarımı & Entegrasyonu: Turn-key Mühendislik Çözümleri",
        description: "Endüstriyel uygulamalar için mekanik, elektriksel ve yazılım bileşenlerini entegre sistemler halinde birleştiren eksiksiz uçtan uca mühendislik çözümleri.",
        details: "Sistem entegrasyon hizmetlerimiz, mekanik tasarım, elektronik, firmware ve yazılımı komple çözümler oluşturmak için bir araya getirir. Konseptten üretime kadar her şeyi yöneterek karmaşık mühendislik sistemlerinizin sorunsuz entegrasyonunu ve güvenilir performansını sağlarız.",
        targetAudience: "Otomasyon, IoT ve kontrol sistemleri için çoklu teknolojileri birleştiren eksiksiz mühendislik çözümlerine ihtiyaç duyan işletmeler.",
        techHighlights: ["Çok disiplinli mühendislik", "Donanım-yazılım entegrasyonu", "Endüstriyel otomasyon", "Uçtan uca proje yönetimi"]
      },
      {
        title: "3D Tasarım & Modelleme: Karmaşık Montajlar İçin Mühendislik Desteği",
        description: "CAD dönüşümü, tasarım optimizasyonu ve karmaşık mekanik montajlar için uzman mühendislik desteği sunuyoruz.",
        details: "Tasarım ekibimiz, mevcut tasarımları dönüştürmek, 3D yazdırmaya optimize etmek ve karmaşık mekanik montajlar oluşturmak için sizinle yakın çalışır. 3D modellerinizin yazdırılmaya hazır ve seçilen malzeme ve teknoloji için optimize edildiğinden emin oluruz.",
        targetAudience: "Mevcut tasarımları 3D yazdırılabilir formatlara dönüştürmeye veya optimizasyon gerektiren karmaşık montajlara ihtiyaç duyan işletmeler.",
        techHighlights: ["CAD dönüştürme hizmetleri", "3D yazdırma için tasarım optimizasyonu", "Karmaşık mekanik montajlar", "Yazdırılmaya hazır optimizasyon"]
      },
      {
        title: "Gömülü Sistemler & Firmware Geliştirme",
        description: "Sanayi uygulamaları için özel firmware, gerçek zamanlı kontrol algoritmaları ve bağlantı çözümleriyle kapsamlı gömülü sistem geliştirme.",
        details: "Mikrokontrolcü seçiminden firmware uygulamasına kadar eksiksiz gömülü çözümler geliştiriyoruz. Hizmetlerimiz arasında mevcut altyapınızla sorunsuz entegrasyon için gerçek zamanlı kontrol sistemleri, iletişim protokolleri ve IoT bağlantısı yer alır.",
        targetAudience: "Akıllı cihazlar, endüstriyel kontrolörler ve özel gömülü çözümlere ihtiyaç duyan bağlı sistemler geliştiren şirketler.",
        techHighlights: ["Özel firmware geliştirme", "Gerçek zamanlı kontrol algoritmaları", "IoT bağlantısı", "Endüstriyel iletişim protokolleri"]
      },
      {
        title: "Son İşleme & Montaj: Üretime Hazır Parçalar",
        description: "Boya, zımpara ve montaj dahil eksiksiz son işleme hizmetleri ile üretime hazır parçalar sunarız.",
        details: "Son işleme yeteneklerimiz, yüzey kaplama, boya, zımpara ve montajı içerir ve kullanımı veya daha büyük montajlara entegrasyonu hazır parçalar sunarız. 3D baskı yapılmış parçalarınızın üretim standartlarını karşıladığından emin oluruz.",
        targetAudience: "Hemen kullanıma veya entegrasyona hazır parçalara ihtiyaç duyan şirketler.",
        techHighlights: ["Yüzey kaplama", "Boya ve kaplama", "Hassas montaj", "Üretime hazır parçalar"]
      }
    ]
  }
};

export const portfolioPageContent: LocalizedContent<{
  title: string;
  subtitle: string;
  projects: {
    title: string;
    category: '3D Printing' | 'PCB Design' | 'System Integration';
    challenge: string;
    solution: string;
    impact: string;
    technologies: string[];
    imageUrl: string;
  }[];
}> = {
  en: {
    title: 'Proven Results: Our Portfolio of Engineering Excellence',
    subtitle: 'We deliver comprehensive engineering solutions. Explore how we\'ve solved complex challenges for clients across multiple disciplines.',
    projects: [
      {
        title: 'Smart IoT Gateway for Industrial Sensors',
        category: 'PCB Design',
        challenge: 'A manufacturing client needed a rugged, multi-protocol IoT gateway that could aggregate sensor data from various industrial equipment while maintaining signal integrity in harsh electromagnetic environments.',
        solution: 'We developed a 6-layer PCB with advanced routing for mixed-signal applications, integrating Wi-Fi, LoRa, and RS-485 protocols. Our design included specialized EMI shielding, optimized power distribution, and embedded firmware for edge computing capabilities.',
        impact: 'The solution achieved 99.8% uptime in industrial environments and reduced maintenance costs by 45%. The gateway processes 10,000+ sensor readings per minute with sub-50ms latency, enabling predictive maintenance and reducing unplanned downtime by 30%.',
        technologies: ['Multi-layer PCB Design', 'Signal Integrity Analysis', 'Embedded Firmware', 'EMI/EMC Compliance', 'Edge Computing'],
        imageUrl: 'https://images.unsplash.com/photo-1587620962725-abab7fe5e2f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxpbyUyMGdhdGV3YXl8ZW58MHx8fHwxNzY4NzQzMjU0fDA&ixlib=rb-4.1.0&q=80&w=1080'
      },
      {
        title: 'High-Performance Drone Frame',
        category: '3D Printing',
        challenge: 'An aerial imaging company required an ultra-lightweight, high-strength drone frame that could maintain structural integrity during aggressive maneuvers while supporting heavy camera payloads.',
        solution: 'We designed and 3D printed a carbon-fiber composite frame using topology optimization algorithms. The design incorporated vibration dampening features and precision-machined mounting points. We utilized SLS printing with carbon-fiber reinforced nylon for maximum strength-to-weight ratio.',
        impact: 'The new frame reduced overall weight by 32% while increasing payload capacity by 25%. Flight endurance improved by 18%, and the frame passed rigorous drop tests and vibration analysis. The client reported 40% improvement in image stabilization quality.',
        technologies: ['SLS 3D Printing', 'Carbon Fiber Composite', 'Topology Optimization', 'Finite Element Analysis', 'Vibration Testing'],
        imageUrl: 'https://images.unsplash.com/photo-1550355928-f8005cb1f5c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHhkcm9uZSUyMGZyYW1lfGVufDB8fHx8MTc2ODc0MzI1NHww&ixlib=rb-4.1.0&q=80&w=1080'
      },
      {
        title: 'Automated Quality Control Station',
        category: 'System Integration',
        challenge: 'An automotive supplier needed a turn-key quality control solution that could inspect machined components with sub-millimeter accuracy while integrating seamlessly with their existing production line.',
        solution: 'We engineered a complete system combining computer vision cameras, custom illumination, precision sensors, and a 3D printed enclosure housing custom electronics. Our solution integrated with their MES system and featured automated reject mechanisms with detailed defect classification.',
        impact: 'The station achieved 99.7% detection accuracy and reduced manual inspection time by 80%. Defect rates dropped by 35%, saving $2.3M annually in quality-related recalls. The system operates 24/7 with only 4 hours of scheduled maintenance per month.',
        technologies: ['Computer Vision', 'Custom Electronics', 'MES Integration', '3D Printed Enclosures', 'Automated Testing'],
        imageUrl: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxhc3NlbWJseSUyMHJvYm90fGVufDB8fHx8MTc2ODc0MzI1NHww&ixlib=rb-4.1.0&q=80&w=1080'
      }
    ]
  },
  tr: {
    title: 'Kanıtlanmış Sonuçlar: Mühendislik Mükemmelliği Portfolyomuz',
    subtitle: 'Kapsamlı mühendislik çözümleri sunuyoruz. Müşterilerimiz için çeşitli disiplinlerde nasıl karmaşık zorlukları çözdüğümüzü keşfedin.',
    projects: [
      {
        title: 'Endüstriyel Sensörler İçin Akıllı IoT Geçidi',
        category: 'PCB Design',
        challenge: 'Bir imalat müşterisi, endüstriyel ortamlarda sinyal bütünlüğünü koruyarak çeşitli endüstriyel ekipmanlardan sensör verilerini toplayabilen sağlam, çoklu protokollü bir IoT geçidine ihtiyaç duydu.',
        solution: 'Karışık-sinyal uygulamaları için gelişmiş yönlendirme ile 6 katmanlı bir PCB geliştirdik, Wi-Fi, LoRa ve RS-485 protokollerini entegre ettik. Tasarımımıza özel EMI kalkanı, optimize edilmiş güç dağıtımı ve kenar bilişim kapasitesi için gömülü firmware dahil edildi.',
        impact: 'Çözüm, endüstriyel ortamlarda %99,8 çalışır durumda kalma oranı sağladı ve bakım maliyetlerini %45 azalttı. Geçit dakikada 10.000\'den fazla sensör okuması işleyerek 50 ms\'den düşük gecikmeyle tahmini bakım sağladı ve planlanmamış duruş süresini %30 azalttı.',
        technologies: ['Çok Katmanlı PCB Tasarımı', 'Sinyal Bütünlüğü Analizi', 'Gömülü Firmware', 'EMI/EMC Uyumu', 'Kenar Bilişim'],
        imageUrl: 'https://images.unsplash.com/photo-1587620962725-abab7fe5e2f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxpbyUyMGdhdGV3YXl8ZW58MHx8fHwxNzY4NzQzMjU0fDA&ixlib=rb-4.1.0&q=80&w=1080'
      },
      {
        title: 'Yüksek Performanslı İha Gövdesi',
        category: '3D Printing',
        challenge: 'Bir hava görüntüleme şirketi, agresif manevralar sırasında yapısal bütünlüğü korurken ağır kamera yüklerini taşıyabilen ultra-hafif, yüksek dayanımlı bir iha gövdesine ihtiyaç duydu.',
        solution: 'Topoloji optimizasyon algoritmalarını kullanarak bir karbon lifli kompozit gövde tasarladık ve 3D yazdırdık. Tasarım, titreşim sönümleme özellikleri ve hassas işlenmiş montaj noktalarını içeriyordu. Maksimum dayanıklılık-ağırlık oranı için karbon lif takviyeli naylonla SLS baskıyı kullandık.',
        impact: 'Yeni gövde genel ağırlığı %32 azaltırken yük taşıma kapasitesini %25 artırdı. Uçuş süresi %18 arttı ve gövde sert düşürme testlerini ve titreşim analizini geçti. Müşteri, görüntü istikrarında %40 iyileşme bildirdi.',
        technologies: ['SLS 3D Baskı', 'Karbon Lifli Kompozit', 'Topoloji Optimizasyonu', 'Sonlu Elemanlar Analizi', 'Titreşim Testi'],
        imageUrl: 'https://images.unsplash.com/photo-1550355928-f8005cb1f5c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHhkcm9uZSUyMGZyYW1lfGVufDB8fHx8MTc2ODc0MzI1NHww&ixlib=rb-4.1.0&q=80&w=1080'
      },
      {
        title: 'Otomatik Kalite Kontrol İstasyonu',
        category: 'System Integration',
        challenge: 'Bir otomotiv tedarikçisi, mevcut üretim hattıyla sorunsuz entegre olabilen ve milimetre altı doğrulukla işlenmiş bileşenleri inceleyebilen bir turn-key kalite kontrol çözümüne ihtiyaç duydu.',
        solution: 'Bilgisayarla görü kameralarını, özel aydınlatmayı, hassas sensörleri ve özel elektronikleri barındıran 3D baskı gövdeyi birleştiren tam bir sistem mühendisliği yaptık. Çözümümüz onları MES sistemleriyle entegre etti ve detaylı kusur sınıflandırmasıyla otomatik reddetme mekanizmaları içerdi.',
        impact: 'İstasyon %99,7 tespit doğruluğu elde etti ve manuel inceleme süresini %80 azalttı. Kusur oranları %35 düştü, bu da kaliteyle ilgili geri çağırmalarda yıllık 2,3 milyon dolar tasarruf sağladı. Sistem ayda sadece 4 saat planlı bakım süresiyle 7/24 çalışmaktadır.',
        technologies: ['Bilgisayarla Görü', 'Özel Elektronik', 'MES Entegrasyonu', '3D Baskılı Gövde', 'Otomatik Test'],
        imageUrl: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxhc3NlbWJseSUyMHJvYm90fGVufDB8fHx8MTc2ODc0MzI1NHww&ixlib=rb-4.1.0&q=80&w=1080'
      }
    ]
  }
};

export const quotePageContent: LocalizedContent<{
  title: string;
  subtitle: string;
  form: {
    name: { label: string; placeholder: string; };
    email: { label: string; placeholder: string; };
    company: { label: string; placeholder: string; };
    service: { label: string; placeholder: string; options: string[]; };
    projectDescription: { label: string; placeholder: string; };
    file: {
      label: string;
      description: string;
      dropzone: string;
      dropzoneHover: string;
      remove: string;
    };
    submit: string;
    submitting: string;
    success: {
      title: string;
      description: string;
      descriptionWithFile: string;
    };
    error: { title: string; description: string; };
  };
}> = {
  en: {
    title: 'Let\'s Bring Your 3D Vision to Life',
    subtitle: 'Provide us with your 3D project details below. Our engineers will personally review your request and provide a detailed, confidential quote within 2 business days.',
    form: {
      name: { label: 'Full Name', placeholder: 'e.g., John Doe' },
      email: { label: 'Work Email', placeholder: 'e.g., john.doe@example.com' },
      company: { label: 'Company Name (Optional)', placeholder: 'e.g., Example Inc.' },
      service: { label: '3D Service of Interest', placeholder: 'Select a service', options: ['Industrial 3D Printing', 'Rapid Prototyping', '3D Design & Modeling', 'Post-Processing & Assembly', 'Other'] },
      projectDescription: { label: 'Project Description', placeholder: 'Describe your 3D printing project, core requirements, timeline, and goals...' },
      file: {
        label: 'Attach 3D Project Files',
        description: 'Supported formats: STL, STEP, IGES, PDF, ZIP. Max size: 25MB.',
        dropzone: 'Drag & drop 3D files here, or click to browse',
        dropzoneHover: 'Release to upload 3D file',
        remove: 'Remove file',
      },
      submit: 'Send 3D Project for Quoting',
      submitting: 'Sending...',
      success: {
        title: '3D Request Sent!',
        description: 'Thank you for your interest. We will review your 3D submission and get back to you shortly.',
        descriptionWithFile: "Thank you! We've received your 3D file '{fileName}' and will review it shortly.",
      },
      error: { title: '3D Submission Failed', description: 'Something went wrong. Please try again or contact us directly.' },
    },
  },
  tr: {
    title: '3D Vizyonunuzu Hayata Geçirelim',
    subtitle: 'Aşağıda 3D proje detaylarınızı bize bildirin. Mühendislerimiz talebinizi bizzat inceleyecek ve 2 iş günü içinde size ayrıntılı, gizli bir teklif sunacaktır.',
    form: {
      name: { label: 'Tam Adınız', placeholder: 'örn. Ahmet Yılmaz' },
      email: { label: 'İş E-postanız', placeholder: 'örn. ahmet.yilmaz@ornek.com' },
      company: { label: 'Şirket Adı (İsteğe Bağlı)', placeholder: 'örn. Örnek A.Ş.' },
      service: { label: 'İlgilenilen 3D Hizmet', placeholder: 'Bir hizmet seçin', options: ['Endüstriyel 3D Baskı', 'Hızlı Prototipleme', '3D Tasarım & Modelleme', 'Son İşleme & Montaj', 'Diğer'] },
      projectDescription: { label: 'Proje Açıklaması', placeholder: '3D baskı projenizi, temel gereksinimlerinizi, zaman çizelgenizi ve hedeflerinizi açıklayın...' },
      file: {
        label: '3D Proje Dosyalarını Ekle',
        description: 'Desteklenen formatlar: STL, STEP, IGES, PDF, ZIP. Maksimum boyut: 25MB.',
        dropzone: '3D dosyaları buraya sürükleyip bırakın veya seçmek için tıklayın',
        dropzoneHover: '3D dosyayı yüklemek için bırakın',
        remove: 'Dosyayı kaldır',
      },
      submit: '3D Projeyi Fiyatlandırma İçin Gönder',
      submitting: 'Gönderiliyor...',
      success: {
        title: '3D Talep Gönderildi!',
        description: 'İlginiz için teşekkür ederiz. 3D gönderinizi inceleyip en kısa sürede size geri döneceğiz.',
        descriptionWithFile: "'{fileName}' adlı 3D dosyanızı aldık. İnceleyip en kısa sürede size geri döneceğiz.",
      },
      error: { title: '3D Gönderim Başarısız', description: 'Bir şeyler ters gitti. Lütfen tekrar deneyin veya doğrudan bizimle iletişime geçin.' },
    },
  },
};

export const contactPageContent: LocalizedContent<{
    title: string;
    subtitle: string;
    office: { title: string; address: string[]; };
    contact: { title: string; phone: string; email: string; };
    hours: { title: string; days: string; time: string; };
    cta: string;
}> = {
    en: {
        title: "Get in Touch",
        subtitle: "Have a question about 3D printing or prototyping? We're here to help. Reach out and a member of our engineering team will get back to you within one business day.",
        office: { title: "Our Office", address: ["OSB İş Merkezi", "İvedik OSB, 1354. Cadde", "06378 Yenimahalle/Ankara, Turkey"] },
        contact: { title: "Contact Us", phone: "+90 216 123 45 67", email: "linetekco@gmail.com" },
        hours: { title: "Business Hours", days: "Monday - Friday", time: "9:00 AM - 6:00 PM (GMT+3)" },
        cta: "Connect on WhatsApp",
    },
    tr: {
        title: "İletişime Geçin",
        subtitle: "3D baskı veya prototipleme hakkında bir sorunuz mu var? Yardımcı olmak için buradayız. Bize ulaşın, mühendis ekibimizden bir üye bir iş günü içinde size geri dönecektir.",
        office: { title: "Ofisimiz", address: ["OSB İş Merkezi", "İvedik OSB, 1354. Cadde", "06378 Yenimahalle/Ankara, Türkiye"] },
        contact: { title: "Bize Ulaşın", phone: "+90 216 123 45 67", email: "linetekco@gmail.com" },
        hours: { title: "Çalışma Saatleri", days: "Pazartesi - Cuma", time: "09:00 - 18:00 (GMT+3)" },
        cta: "WhatsApp'tan Bağlanın",
    }
};

export const faqPageContent: LocalizedContent<{
  title: string;
  subtitle: string;
  faqs: {
    question: string;
    answer: string;
  }[];
}> = {
  en: {
    title: "Frequently Asked Questions",
    subtitle: "Find quick answers to common questions about our 3D printing services, processes, and client partnerships.",
    faqs: [
      {
        question: "Do you sign Non-Disclosure Agreements (NDAs)?",
        answer: "Absolutely. We treat all client information with the utmost confidentiality and are happy to sign an NDA before any project discussions begin. Protecting your intellectual property is our priority."
      },
      {
        question: "What file formats do you accept for 3D printing?",
        answer: "We work with a wide range of 3D formats. For 3D printing, we typically accept STL, STEP, IGES, and OBJ files. We also accept PDF and ZIP archives for documentation."
      },
      {
        question: "What 3D printing technologies do you offer?",
        answer: "We offer FDM (Fused Deposition Modeling), SLA (Stereolithography), and SLS (Selective Laser Sintering) technologies. Each technology has unique benefits for different applications, from rapid prototyping to functional end-use parts."
      },
      {
        question: "What materials do you use for 3D printing?",
        answer: "We offer a wide range of materials including high-strength plastics like ABS and Nylon, flexible materials like TPU, composite materials with Carbon Fiber reinforcement, and specialized resins for SLA printing."
      },
      {
        question: "What is your standard lead time for 3D printing projects?",
        answer: "For rapid prototyping, we can deliver within 48 hours. More complex projects with multiple parts or extensive post-processing typically take 5-7 business days. We provide a detailed timeline after reviewing your project scope."
      },
      {
        question: "Do you ship internationally?",
        answer: "Yes, we work with clients worldwide and can ship 3D printed prototypes and finished products globally. We handle all necessary logistics to ensure your hardware arrives safely and on time."
      }
    ]
  },
  tr: {
    title: "Sıkça Sorulan Sorular",
    subtitle: "3D baskı hizmetlerimiz, süreçlerimiz ve müşteri ortaklıklarımız hakkında sıkça sorulan sorulara hızlı yanıtlar bulun.",
    faqs: [
      {
        question: "Gizlilik Sözleşmesi (NDA) imzalıyor musunuz?",
        answer: "Kesinlikle. Tüm müşteri bilgilerini en üst düzeyde gizlilikle ele alıyoruz ve herhangi bir proje görüşmesi başlamadan önce bir NDA imzalamaktan memnuniyet duyarız. Fikri mülkiyetinizi korumak önceliğimizdir."
      },
      {
        question: "3D baskı için hangi dosya formatlarını kabul ediyorsunuz?",
        answer: "Geniş bir 3D formatı yelpazesiyle çalışıyoruz. 3D baskı için genellikle STL, STEP, IGES ve OBJ dosyalarını kabul ediyoruz. Belgeleme için PDF ve ZIP arşivlerini de kabul ediyoruz."
      },
      {
        question: "Hangi 3D baskı teknolojilerini sunuyorsunuz?",
        answer: "FDM (Fused Deposition Modeling), SLA (Stereolithography) ve SLS (Seçici Lazer Sinterleme) teknolojileri sunuyoruz. Her teknolojinin hızlı prototiplemeden işlevsel son kullanım parçalarına kadar farklı uygulamalar için benzersiz faydaları vardır."
      },
      {
        question: "3D baskı için hangi malzemeleri kullanıyorsunuz?",
        answer: "ABS ve Naylon gibi yüksek dayanımlı plastikler, TPU gibi esnek malzemeler, Karbon Fiber takviyeli kompozit malzemeler ve SLA baskısı için özel reçineler dahil olmak üzere geniş bir malzeme yelpazesi sunuyoruz."
      },
      {
        question: "3D baskı projeleri için standart teslim süremiz nedir?",
        answer: "Hızlı prototipleme için 48 saat içinde teslim edebiliriz. Birden fazla parça içeren veya kapsamlı son işleme gerektiren daha karmaşık projeler genellikle 5-7 iş günü sürer. Proje kapsamınızı gözden geçirdikten sonra ayrıntılı bir zaman çizelgesi sunarız."
      },
      {
        question: "Uluslararası nakliye yapıyor musunuz?",
        answer: "Evet, dünya çapındaki müşterilerle çalışıyoruz ve 3D baskı yapılmış prototipleri ve bitmiş ürünleri küresel olarak gönderebiliriz. Donanımınızın güvenli ve zamanında ulaşmasını sağlamak için gerekli tüm lojistiği yönetiyoruz."
      }
    ]
  }
};

export const aboutPageContent: LocalizedContent<{
  title: string;
  subtitle: string;
  mission: { title: string; text: string; };
  vision: { title: string; text: string; };
  team: { title: string; text: string; };
}> = {
  en: {
    title: "Meet the Minds Behind the Machines",
    subtitle: "We are a passionate team of engineers, designers, and problem-solvers dedicated to bringing ambitious 3D printing ideas to life.",
    mission: {
      title: "Our Mission",
      text: "To be the most trusted and efficient 3D printing partner for innovators in the technology and aerospace industries, transforming complex challenges into market-ready products through advanced additive manufacturing."
    },
    vision: {
      title: "Our Vision",
      text: "To power the next generation of technology by making world-class 3D printing and additive manufacturing accessible, collaborative, and reliable."
    },
    team: {
      title: "Our Team",
      text: "LineTek was founded by veteran engineers who saw a need for a more integrated and agile approach to 3D manufacturing. Our team combines decades of experience from leading tech and aerospace firms with a passion for hands-on innovation. We are not just service providers; we are your dedicated development partners in 3D printing."
    }
  },
  tr: {
    title: "Makinelerin Arkasındaki Zihinlerle Tanışın",
    subtitle: "Biz, iddialı 3D baskı fikirlerini hayata geçirmeye adanmış tutkulu bir mühendis, tasarımcı ve problem çözücü ekibiyiz.",
    mission: {
      title: "Misyonumuz",
      text: "Teknoloji ve havacılık endüstrilerindeki yenilikçiler için en güvenilir ve verimli 3D baskı ortağı olmak, gelişmiş eklemeli imalat yoluyla karmaşık zorlukları pazara hazır ürünlere dönüştürmek."
    },
    vision: {
      title: "Vizyonumuz",
      text: "Birinci sınıf 3D baskı ve eklemeli imalatı erişilebilir, işbirlikçi ve güvenilir hale getirerek yeni nesil teknolojiye güç vermek."
    },
    team: {
      title: "Ekibimiz",
      text: "LineTek, 3D imalata daha entegre ve çevik bir yaklaşıma ihtiyaç olduğunu gören deneyimli mühendisler tarafından kuruldu. Ekibimiz, önde gelen teknoloji ve havacılık firmalarından gelen onlarca yıllık deneyimi, uygulamalı yenilik tutkusuyla birleştiriyor. Biz sadece hizmet sağlayıcı değiliz; biz sizin 3D baskıda adanmış geliştirme ortaklarınızıyız."
    }
  }
};

type MaterialContent = {
  name: string;
  description: string;
  bestFor: string[];
};

export const materialsPageContent: LocalizedContent<{
  title: string;
  subtitle: string;
  properties: {
    strength: string;
    heatResistance: string;
    flexibility: string;
    detail: string;
  };
  bestForTitle: string;
  cta: {
    title: string;
    subtitle: string;
    button: string;
  };
  materials: Record<string, MaterialContent>;
}> = {
  en: {
    title: "Engineering-Grade 3D Printing Materials & Capabilities",
    subtitle: "Select the perfect material for your 3D printing project's needs, from rapid prototypes to production-grade functional parts.",
    properties: {
      strength: "Strength",
      heatResistance: "Heat Resistance",
      flexibility: "Flexibility",
      detail: "Detail Resolution",
    },
    bestForTitle: "Best For",
    cta: {
      title: "Not sure which 3D printing material to pick?",
      subtitle: "Upload your file and our engineers will help you select the optimal 3D printing material for your specific application and budget.",
      button: "Get an Engineer's 3D Printing Recommendation",
    },
    materials: {
      'pla': {
        name: 'PLA (Polylactic Acid)',
        description: 'A biodegradable and easy-to-print filament, perfect for rapid prototyping, visual models, and low-stress applications. Offers good detail but has low heat and impact resistance.',
        bestFor: ['Visual Models', 'Concept Prototypes', 'Hobbyist Projects'],
      },
      'petg': {
        name: 'PETG (Polyethylene Terephthalate Glycol)',
        description: 'A durable and versatile material with excellent chemical resistance and layer adhesion. It\'s a good balance of strength and flexibility, making it suitable for functional parts.',
        bestFor: ['Functional Parts', 'Mechanical Components', 'Protective Covers'],
      },
      'abs-asa': {
        name: 'ABS / ASA',
        description: 'Known for high strength, impact resistance, and temperature resistance. ASA offers improved UV resistance, making it ideal for outdoor applications and parts exposed to the elements.',
        bestFor: ['Outdoor Parts', 'Automotive Components', 'Jigs & Fixtures'],
      },
      'tpu': {
        name: 'TPU (Thermoplastic Polyurethane)',
        description: 'A flexible, rubber-like material that is highly resistant to abrasion and impact. Perfect for creating parts that need to bend, stretch, and withstand wear and tear.',
        bestFor: ['Flexible Prototypes', 'Grips & Gaskets', 'Wearables'],
      },
      'pa-cf': {
        name: 'PA-CF (Carbon Fiber Nylon)',
        description: 'An industrial-grade composite material offering exceptional stiffness, strength, and heat resistance. Ideal for high-performance engineering applications and replacing metal parts.',
        bestFor: ['Industrial Tooling', 'High-Strength Jigs', 'End-Use Production Parts'],
      },
      'standard-resin': {
        name: 'Standard Resin',
        description: 'Provides extremely high detail and a smooth surface finish, making it perfect for visual models where aesthetics are key. Parts are relatively brittle.',
        bestFor: ['Figurines & Miniatures', 'Architectural Models', 'Showroom Prototypes'],
      },
      'tough-2000-resin': {
        name: 'Tough 2000 Resin',
        description: 'Simulates the strength and stiffness of ABS plastic. This resin is capable of withstanding high stress and strain, making it ideal for strong, functional prototypes.',
        bestFor: ['Sturdy Enclosures', 'Jigs & Fixtures', 'Snap-Fit Joints'],
      },
      'high-temp-resin': {
        name: 'High Temp Resin',
        description: 'Offers a high heat deflection temperature, making it suitable for applications that require stability under heat, such as mold prototyping and hot air/fluid flow tests.',
        bestFor: ['Injection Mold Prototypes', 'Hot Air & Fluid Fixtures', 'Heat-Resistant Mounts'],
      },
    },
  },
  tr: {
    title: "Mühendislik Seviyesi 3D Baskı Malzemeleri ve Yetenekler",
    subtitle: "Hızlı prototiplerden üretime hazır fonksiyonel parçalara kadar 3D baskı projenizin ihtiyaçları için mükemmel malzemeyi seçin.",
    properties: {
      strength: "Mukavemet",
      heatResistance: "Isı Direnci",
      flexibility: "Esneklik",
      detail: "Detay Çözünürlüğü",
    },
    bestForTitle: "En Uygun Olduğu Alanlar",
    cta: {
      title: "Hangi 3D baskı malzemesini seçeceğinizden emin değil misiniz?",
      subtitle: "Dosyanızı yükleyin, mühendislerimiz özel uygulamanız ve bütçeniz için en uygun 3D baskı malzemesini seçmenize yardımcı olacaktır.",
      button: "Mühendis 3D Baskı Tavsiyesi Alın",
    },
    materials: {
      'pla': {
        name: 'PLA (Polilaktik Asit)',
        description: 'Biyobozunur ve kolay basılabilen bir filament. Hızlı prototipleme, görsel modeller ve düşük stresli uygulamalar için mükemmeldir. İyi detay sunar ancak düşük ısı ve darbe direncine sahiptir.',
        bestFor: ['Görsel Modeller', 'Konsept Prototipleri', 'Hobi Projeleri'],
      },
      'petg': {
        name: 'PETG (Polietilen Tereftalat Glikol)',
        description: 'Mükemmel kimyasal direnç ve katman yapışması ile dayanıklı ve çok yönlü bir malzeme. Mukavemet ve esneklik arasında iyi bir denge kurar, bu da onu fonksiyonel parçalar için uygun hale getirir.',
        bestFor: ['Fonksiyonel Parçalar', 'Mekanik Bileşenler', 'Koruyucu Kapaklar'],
      },
      'abs-asa': {
        name: 'ABS / ASA',
        description: 'Yüksek mukavemet, darbe direnci ve sıcaklık direnci ile bilinir. ASA, geliştirilmiş UV direnci sunarak dış mekan uygulamaları ve elementlere maruz kalan parçalar için idealdir.',
        bestFor: ['Dış Mekan Parçaları', 'Otomotiv Bileşenleri', 'Jig ve Fikstürler'],
      },
      'tpu': {
        name: 'TPU (Termoplastik Poliüretan)',
        description: 'Aşınmaya ve darbeye karşı son derece dayanıklı, esnek, kauçuk benzeri bir malzeme. Bükülmesi, gerilmesi ve aşınmaya dayanması gereken parçalar oluşturmak için mükemmeldir.',
        bestFor: ['Esnek Prototipler', 'Tutamak ve Contalar', 'Giyilebilir Ürünler'],
      },
      'pa-cf': {
        name: 'PA-CF (Karbon Fiber Naylon)',
        description: 'Olağanüstü sertlik, mukavemet ve ısı direnci sunan endüstriyel sınıf bir kompozit malzeme. Yüksek performanslı mühendislik uygulamaları ve metal parçaların değiştirilmesi için idealdir.',
        bestFor: ['Endüstriel Takımlar', 'Yüksek Mukavemetli Jigler', 'Son Kullanım Üretim Parçaları'],
      },
      'standard-resin': {
        name: 'Standart Reçine',
        description: 'Son derece yüksek detay ve pürüzsüz bir yüzey kalitesi sağlar, bu da onu estetiğin önemli olduğu görsel modeller için mükemmel kılar. Parçalar nispeten kırılgandır.',
        bestFor: ['Figürinler ve Minyatürler', 'Mimari Modeller', 'Teşhir Prototipleri'],
      },
      'tough-2000-resin': {
        name: 'Tough 2000 Reçine',
        description: 'ABS plastiğin mukavemetini ve sertliğini simüle eder. Bu reçine, yüksek stres ve gerilime dayanabilir, bu da onu güçlü, fonksiyonel prototipler için ideal hale getirir.',
        bestFor: ['Sağlam Muhafazalar', 'Jig ve Fikstürler', 'Geçmeli Bağlantılar'],
      },
      'high-temp-resin': {
        name: 'Yüksek Sıcaklık Reçinesi',
        description: 'Yüksek bir ısı sapma sıcaklığı sunar, bu da onu kalıp prototipleme ve sıcak hava/sıvı akış testleri gibi ısı altında stabilite gerektiren uygulamalar için uygun hale getirir.',
        bestFor: ['Enjeksiyon Kalıp Prototipleri', 'Sıcak Hava ve Sıvı Fikstürleri', 'Isıya Dayanıklı Bağlantılar'],
      },
    },
  },
};