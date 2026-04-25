const config = {
    // ==========================================
    // 1. المعلومات الأساسية واللوجو (Header)
    // ==========================================
    personal: {
        englishName: "MOHAMED AMIN", // الاسم بالإنجليزية في الشريط العلوي
        title: "Creative Designer & Motion Artist",
        logoImage: "https://i.postimg.cc/jLtHvg8z/IMG-20260424-WA0021.jpg", // مسار اللوجو (ضعه في مجلد assets)
        profileImage: "https://i.postimg.cc/jLtHvg8z/IMG-20260424-WA0021.jpg", // صورتك الشخصية (ضعها في مجلد assets)
whatsappNumber: "201028407671", // رقم الواتساب بصيغة دولية
        callNumber: "01028407617", // رقم الاتصال
        copyright: "جميع الحقوق محفوظة لمحمد أمين © 2026" // حقوق الملكية في الأسفل
    },

    // ==========================================
    // 2. قسم "من نحن" (About Me)
    // ==========================================
    about: {
        title: "من هو محمد أمين؟",
        description: "هساعدك توصل بالمحتوى اللي حابب تقدّمه بشكل مثالي. ولو بتقدّم خدمة أو منتج، هساعدك تزود مبيعاتك بأفضل طريقة ممكنة.عندي خبرة في الـ Editing لأكتر من 4 سنوات، وده يخلّيني أفهم فكرتك والهدف من الفيديو بشكل واضح، علشان نقدر نحقق أكبر نجاح سوا..",
        image: "https://i.postimg.cc/3kLFkXZ7/All-features-is-included-contact-us-For-full.jpg", // الصورة التي ستظهر بجانب النص
        stats: [
            { label: "مشروع ناجح", value: 300 },
            { label: "سنوات خبرة", value: 5 }
        ]
    },

    // ==========================================
    // 3. البرامج التي أتقنها (Software Skills)
    // ==========================================
    // يمكنك إضافة أو حذف أي برنامج من هنا بسهولة
   software: [
  { 
    name: "Adobe Photoshop", 
    icon: "fas fa-image", 
    color: "#31a8ff", 
  },
  { 
    name: "Adobe Premiere Pro", 
    icon: "fas fa-video", 
    color: "#9999ff", 
  },
  { 
    name: "Adobe After Effects", 
    icon: "fas fa-magic", 
    color: "#d291ff", 
  },
  { 
    name: "Adobe Illustrator", 
    icon: "fas fa-pencil-alt", 
    color: "#ff9a00", 
  }
],


    // ==========================================
    // 4. معرض الأعمال المطور (Portfolio)
    // ==========================================
    portfolio: {
        // --- تعديل الفلتر (الأقسام) ---
        // يمكنك تغيير الأسماء هنا أو إضافة أقسام جديدة تماماً (مثل: "أعراس", "إعلانات", "يوتيوب")
        // ملاحظة: قسم "الكل" يجب أن يظل موجوداً ليظهر كل شيء
categories: [
    "الكل",
    "مونتاج التداول والمجالات المالية",
    "الريلز ومحتوى السوشيال ميديا",
    "مونتاج قنوات اليوتيوب",
    "المحتوى التسويقي والإعلاني",
    "مونتاج الجيمينج الاحترافي",
],
        
        // --- إضافة الأعمال ---
        // لكل عمل تضيفه، تأكد أن الـ category تطابق تماماً أحد الأسماء التي وضعتها في الأعلى
        items: [
            { 
               title: "مونتاج الريلز", 
                category: "الريلز ومحتوى السوشيال ميديا", // القسم الذي ينتمي إليه
                type: "youtube", // نوع العمل: youtube أو image
                url: "https://youtube.com/shorts/TrBe1zkRTzU?feature=shared", // رابط الفيديو أو الصورة
                thumb: "https://i.postimg.cc/DJn3p3RC/1777073510066.png" // صورة الغلاف
            },
            { 
               title: "مونتاج الريلز", 
                category: "الريلز ومحتوى السوشيال ميديا", // القسم الذي ينتمي إليه
                type: "youtube", // نوع العمل: youtube أو image
                url: "https://youtube.com/shorts/3vecRu5KHbk?feature=shared", // رابط الفيديو أو الصورة
                thumb: "https://i.postimg.cc/DJn3p3RC/1777073510066.png" // صورة الغلاف
            },
            { 
               title: "مونتاج الريلز", 
                category: "الريلز ومحتوى السوشيال ميديا", // القسم الذي ينتمي إليه
                type: "youtube", // نوع العمل: youtube أو image
                url: "https://youtube.com/shorts/PcbFFR7wB30?si=UtbizDGgFDnVSO-y", // رابط الفيديو أو الصورة
                thumb: "https://i.postimg.cc/DJn3p3RC/1777073510066.png" // صورة الغلاف
            },
            { 
               title: "مونتاج الريلز", 
                category: "الريلز ومحتوى السوشيال ميديا", // القسم الذي ينتمي إليه
                type: "youtube", // نوع العمل: youtube أو image
                url: "https://youtube.com/shorts/GKpqDPc5H30?feature=shared", // رابط الفيديو أو الصورة
                thumb: "https://i.postimg.cc/DJn3p3RC/1777073510066.png" // صورة الغلاف
            },

            { 
                title: "مونتاج التداول", 
                category: "مونتاج التداول والمجالات المالية", 
                type: "youtube", 
                url: "https://youtube.com/shorts/80Dt_MiwuEc?feature=shared", 
                thumb: "https://i.postimg.cc/7GmdBG3z/1777073594444.png" 
            },
       
        ]
    },

    // ==========================================
    // 5. الخدمات (Services)
    // ==========================================
    services: [
       {
  title: "مونتاج قنوات اليوتيوب",
  description: "إعداد وتحرير فيديوهات مخصصة لليوتيوب بجودة عالية وجذب المشاهدين.",
  icon: "fas fa-play-circle",
  tags: ["يوتيوب", "احترافي", ]
},
{
  title: "الريلز ومحتوى السوشيال ميديا",
  description: "تصميم ومونتاج محتوى قصير جذاب يناسب إنستجرام وفيسبوك وتيك توك.",
  icon: "fas fa-mobile-alt",
  tags: ["سوشيال", "سريع", ]
},
{
  title: "مونتاج التداول والمجالات المالية",
  description: "تحرير فيديوهات تعليمية ومالية بدقة عالية مع رسومات بيانية.",
  icon: "fas fa-chart-line",
  tags: ["مالي", "تحليلي", ]
},
{
  title: "مونتاج الجيمينج الاحترافي",
  description: "إنتاج فيديوهات ألعاب بجودة عالية مع مؤثرات بصرية مشوقة.",
  icon: "fas fa-gamepad",
  tags: ["جيمينج", "احترافي", ]
},
{
  title: "المحتوى التسويقي والإعلاني",
  description: "إعداد فيديوهات دعائية وتسويقية مبتكرة لزيادة التفاعل والمبيعات.",
  icon: "fas fa-bullhorn",
  tags: ["تسويق", "إعلان", ]
}

    ],

    // ==========================================
    // 6. روابط التواصل الاجتماعي
    // ==========================================
    social: {
        instagram: "https://www.instagram.com/mohamed_editor2020?igsh=czQ4NXJoYXcxN3du",
        telegram: "https://t.me/Mo_dy16",

    }
};
