'use client';

import { useEffect } from 'react';

interface JobAnnouncementProps {
  lang: string;
}

function JobAnnouncement({ lang }: JobAnnouncementProps) {
  // Handle hash navigation on page load
  useEffect(() => {
    const handleHashNavigation = () => {
      if (window.location.hash === '#job-announcement') {
        const element = document.getElementById('job-announcement');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    // Try immediately
    handleHashNavigation();

    // Try again after a short delay to ensure component is rendered
    const timeout = setTimeout(handleHashNavigation, 100);

    // Also listen for hash changes
    window.addEventListener('hashchange', handleHashNavigation);

    return () => {
      clearTimeout(timeout);
      window.removeEventListener('hashchange', handleHashNavigation);
    };
  }, []);
  const translations = {
    de: {
      title: 'Karriere bei Best of You',
      subtitle: 'Mini-Job: Empfang & Organisation (w/m/d)',
      location: 'Für unsere ästhetische Praxis in Bonn – Best of You Aesthetics',
      startDate: 'Wir suchen dich – ab Oktober!',
      description:
        'Du bist organisiert, freundlich und zuverlässig? Du liebst schöne Räume, klare Abläufe und einen stilvollen Umgang mit Menschen? Dann werde Teil unseres Praxisstarts im Bereich ästhetische Medizin (Botox, Hyaluron, später Laser und mehr).',
      tasks: {
        title: 'Deine Aufgaben:',
        items: [
          'Empfang unserer Patientinnen (vor Ort)',
          'Terminplanung',
          'Anrufe & Nachrichten beantworten',
          'Dokumentation und Unterstützung im Praxisalltag',
        ],
      },
      requirements: {
        title: 'Du bringst mit:',
        items: [
          'Erfahrung im Empfang, Büro oder Praxis – oder die Motivation, dich schnell und sicher einzuarbeiten',
          'Deutsch auf muttersprachlichem Niveau',
          'Sicherer Umgang mit PC & Telefon',
          'Freundliches, gepflegtes Auftreten',
          'Diskretion & Organisationstalent',
        ],
      },
      benefits: {
        title: 'Was dich erwartet:',
        items: [
          'Stilvolles Arbeitsumfeld in Bonn-Bad Godesberg',
          'Flexible Mini-Job-Zeiten mit überdurchschnittlichen Stundenlohn',
          'Teilweise Remote- oder mobiles Arbeiten möglich',
          'Direkte Zusammenarbeit mit der Praxisleitung',
          'Ein moderner Arbeitsplatz im Aufbau – mit klarer Vision',
        ],
      },
      apply: {
        title: 'Bewirb dich in 1 Minute:',
        qrText: 'QR-Code scannen und Lebenslauf hochladen',
        email: 'Oder per E-Mail an: info@bestofyou-aesthetic.de',
        address: '📍 Adresse: Am Michaelshof 4A, 3. OG, 53177 Bonn',
        website: '🌐 www.bestofyou-aesthetic.de',
      },
    },
    en: {
      title: 'Career at Best of You',
      subtitle: 'Mini-Job: Reception & Organization (m/f/d)',
      location: 'For our aesthetic practice in Bonn – Best of You Aesthetics',
      startDate: "We're looking for you – starting October!",
      description:
        'Are you organized, friendly and reliable? Do you love beautiful spaces, clear processes and stylish interaction with people? Then become part of our practice launch in aesthetic medicine (Botox, Hyaluron, later laser and more).',
      tasks: {
        title: 'Your tasks:',
        items: [
          'Reception of our patients (on-site)',
          'Appointment scheduling',
          'Answering calls & messages',
          'Documentation and support in daily practice',
        ],
      },
      requirements: {
        title: 'You bring:',
        items: [
          'Experience in reception, office or practice – or the motivation to quickly and safely familiarize yourself',
          'German at native level',
          'Confident handling of PC & phone',
          'Friendly, well-groomed appearance',
          'Discretion & organizational talent',
        ],
      },
      benefits: {
        title: 'What awaits you:',
        items: [
          'Stylish work environment in Bonn-Bad Godesberg',
          'Flexible mini-job hours with above-average hourly wage',
          'Partial remote or mobile work possible',
          'Direct collaboration with practice management',
          'A modern workplace in development – with clear vision',
        ],
      },
      apply: {
        title: 'Apply in 1 minute:',
        qrText: 'Scan QR code and upload CV',
        email: 'Or by email to: info@bestofyou-aesthetic.de',
        address: '📍 Address: Am Michaelshof 4A, 3rd floor, 53177 Bonn',
        website: '🌐 www.bestofyou-aesthetic.de',
      },
    },
    ar: {
      title: 'الوظائف في Best of You',
      subtitle: 'وظيفة صغيرة: الاستقبال والتنظيم (ذكور/إناث/أخرى)',
      location: 'لعيادتنا التجميلية في بون – Best of You Aesthetics',
      startDate: 'نبحث عنك – بداية من أكتوبر!',
      description:
        'هل أنت منظم وودود وموثوق؟ هل تحب المساحات الجميلة والعمليات الواضحة والتفاعل الأنيق مع الناس؟ إذن انضم إلى انطلاق عيادتنا في الطب التجميلي (البوتوكس، الهيالورون، لاحقاً الليزر والمزيد).',
      tasks: {
        title: 'مهامك:',
        items: [
          'استقبال مريضاتنا (في الموقع)',
          'جدولة المواعيد',
          'الإجابة على المكالمات والرسائل',
          'التوثيق والدعم في العمل اليومي للعيادة',
        ],
      },
      requirements: {
        title: 'ما تحتاجه:',
        items: [
          'خبرة في الاستقبال أو المكتب أو العيادة – أو الدافع للتعلم السريع والآمن',
          'الألمانية بمستوى اللغة الأم',
          'استخدام واثق للكمبيوتر والهاتف',
          'مظهر ودود ومهذب',
          'السرية والموهبة التنظيمية',
        ],
      },
      benefits: {
        title: 'ما ينتظرك:',
        items: [
          'بيئة عمل أنيقة في بون-باد جودسبيرغ',
          'ساعات عمل مرنة براتب ساعي أعلى من المتوسط',
          'إمكانية العمل عن بُعد أو متنقل جزئياً',
          'تعاون مباشر مع إدارة العيادة',
          'مكان عمل حديث قيد التطوير – برؤية واضحة',
        ],
      },
      apply: {
        title: 'تقدم في دقيقة واحدة:',
        qrText: 'امسح رمز QR وارفع السيرة الذاتية',
        email: 'أو عبر البريد الإلكتروني إلى: info@bestofyou-aesthetic.de',
        address: '📍 العنوان: Am Michaelshof 4A، الطابق الثالث، 53177 بون',
        website: '🌐 www.bestofyou-aesthetic.de',
      },
    },
  };

  const t = translations[lang as keyof typeof translations] || translations.de;

  return (
    <section id="job-announcement" className="bg-gray-50 py-16 scroll-mt-48">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.title}</h2>
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">{t.subtitle}</h3>
            <p className="text-lg text-gray-700 mb-2">{t.location}</p>
            <p className="text-xl font-medium text-gray-700">{t.startDate}</p>
          </div>

          {/* Description */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <p className="text-lg text-gray-700 leading-relaxed">{t.description}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Tasks */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h4 className="text-xl font-semibold text-gray-900 mb-4">{t.tasks.title}</h4>
              <ul className="space-y-2">
                {t.tasks.items.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-gray-600 mr-2">•</span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Requirements */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h4 className="text-xl font-semibold text-gray-900 mb-4">{t.requirements.title}</h4>
              <ul className="space-y-2">
                {t.requirements.items.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-gray-600 mr-2">•</span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Benefits */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h4 className="text-xl font-semibold text-gray-900 mb-4">{t.benefits.title}</h4>
            <ul className="space-y-2">
              {t.benefits.items.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-amber-600 mr-2">•</span>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Apply Section */}
          <div className="bg-gray-100 rounded-lg shadow-lg p-8">
            <h4 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
              {t.apply.title}
            </h4>

            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              {/* QR Code */}
              <div className="text-center">
                <div className="bg-white p-4 rounded-lg shadow-md mb-4">
                  <a
                    href="https://www.dropbox.com/request/Znh7phScSOvDkWpVWCA5"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <img
                      src="/bestofyou_minijob_cvs_qrcode.png"
                      alt="QR Code for CV upload"
                      className="w-32 h-32 mx-auto hover:opacity-80 transition-opacity"
                    />
                  </a>
                </div>
                <p className="text-sm text-gray-700 font-medium">{t.apply.qrText}</p>
              </div>

              {/* Contact Info */}
              <div className="text-center md:text-left">
                <p className="text-gray-700 mb-2">{t.apply.email}</p>
                <p className="text-gray-700 mb-2">{t.apply.address}</p>
                <p className="text-gray-700">{t.apply.website}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default JobAnnouncement;
