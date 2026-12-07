export const salonConfig = {
      whatsappNumber: '971501172954',
      displayPhone: '+971 50 117 2954',
      currencyCode: 'AED',
      currencyAr: 'د.إ'
    };

export const services = [
      // --- HAIR SERVICES & PACKAGES ---
      {
        id: 'hair-root-colour',
        category: 'hair',
        priceType: 'fixed',
        price: 99,
        featured: true,
        image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80',
        name: {
          en: 'Hair Root Colour with Hair Mask',
          ar: 'صبغة جذور الشعر مع ماسك للشعر'
        },
        description: {
          en: 'Root colour application followed by a nourishing hair mask.',
          ar: 'صبغة لجذور الشعر تتبعها عناية بقناع للشعر.'
        },
        includes: {
          en: ['Root Colour Application', 'Nourishing Hair Mask'],
          ar: ['تطبيق صبغة الجذور', 'ماسك مغذي للشعر']
        }
      },
      {
        id: 'full-hair-colour-trim',
        category: 'hair',
        priceType: 'fixed',
        price: 150,
        featured: true,
        image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
        name: {
          en: 'Full Hair Colour with Hair Mask and Hair Trim',
          ar: 'صبغة شعر كاملة مع ماسك وقص أطراف الشعر'
        },
        description: {
          en: 'Full-length hair colour with a conditioning mask and trim.',
          ar: 'صبغة كاملة للشعر مع ماسك وقص للأطراف.'
        },
        includes: {
          en: ['Full Hair Colour', 'Deep Conditioning Hair Mask', 'Hair Trim'],
          ar: ['صبغة شعر كاملة', 'ماسك ترطيب عميق', 'قص أطراف الشعر']
        }
      },
      {
        id: 'kera-magic-package',
        category: 'packages',
        priceType: 'fixed',
        price: 350,
        featured: true,
        image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80',
        name: {
          en: 'Kera Magic Package',
          ar: 'باقة كيرا ماجيك المتكاملة'
        },
        description: {
          en: 'A package with full hair colour, a hair mask, haircut and eyebrow threading.',
          ar: 'باقة تشمل صبغة كاملة وماسكاً للشعر وقصاً وحفاً للحواجب بالخيط.'
        },
        includes: {
          en: ['Full Hair Colour', 'Hair Mask', 'Hair Cut', 'Eyebrow Threading'],
          ar: ['صبغة شعر كاملة', 'ماسك للشعر', 'قص الشعر', 'حف الحواجب بالخيط']
        }
      },
      {
        id: 'hair-rebonding-package',
        category: 'packages',
        priceType: 'fixed',
        price: 399,
        featured: true,
        image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80',
        name: {
          en: 'Hair Rebonding with Keratin Mask, Threading and Hair Trim',
          ar: 'تمليس الشعر (ريبوندينج) مع ماسك الكيراتين وحف وقص الأطراف'
        },
        description: {
          en: 'Hair rebonding with a keratin mask, eyebrow threading and a trim.',
          ar: 'ريبوندينغ للشعر مع ماسك كيراتين وحف للحواجب بالخيط وقص للأطراف.'
        },
        includes: {
          en: ['Hair Rebonding', 'Keratin Mask', 'Threading', 'Hair Trim'],
          ar: ['تمليس الشعر (ريبوندينج)', 'ماسك الكيراتين', 'حف بالخيط', 'قص أطراف الشعر']
        }
      },
      {
        id: 'hair-protein-treatment',
        category: 'hair',
        priceType: 'starting',
        price: 350,
        featured: true,
        image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80',
        name: {
          en: 'Hair Protein Treatment with Straightening Effect and Hair Trim',
          ar: 'علاج البروتين للشعر مع تأثير التمليس وقص الأطراف'
        },
        description: {
          en: 'Protein treatment with a straightening effect, followed by a trim.',
          ar: 'علاج بروتين للشعر بتأثير التمليس يتبعه قص للأطراف.'
        },
        includes: {
          en: ['Protein Straightening Treatment', 'Hair Trim'],
          ar: ['علاج البروتين والتمليس', 'قص أطراف الشعر']
        }
      },
      {
        id: 'caviar-hair-treatment',
        category: 'packages',
        priceType: 'fixed',
        price: 200,
        featured: true,
        image: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=800&q=80',
        name: {
          en: 'Caviar Hair Treatment (For Hair Loss and Healthy Scalp)',
          ar: 'علاج الكافيار للشعر (لتساقط الشعر وصحة فروة الرأس)'
        },
        description: {
          en: 'Caviar hair and scalp treatment with full hair colour and a haircut.',
          ar: 'علاج للشعر وفروة الرأس بالكافيار مع صبغة كاملة وقص للشعر.'
        },
        includes: {
          en: ['Caviar Scalp & Hair Treatment', 'Full Hair Colour', 'Hair Cut'],
          ar: ['علاج الكافيار للشعر وفروة الرأس', 'صبغة شعر كاملة', 'قص الشعر']
        }
      },
      {
        id: 'hair-wash-blowdry',
        category: 'hair',
        priceType: 'fixed',
        price: 79,
        featured: false,
        image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=800&q=80',
        name: {
          en: 'Hair Wash and Blow-Dry',
          ar: 'غسيل الشعر وسشوار (لأي طول شعر)'
        },
        description: {
          en: 'Hair wash followed by a blow-dry, with curly styling available.',
          ar: 'غسل للشعر يتبعه سشوار، مع إمكانية اختيار التصفيف المجعد.'
        },
        includes: {
          en: ['Hair Wash', 'Blow-Dry (Any Hair Length)', 'Curly Styling Option'],
          ar: ['غسيل الشعر', 'سشوار لأي طول شعر', 'خيار تصفيف كيرلي']
        }
      },

      // --- WAXING SERVICES ---
      {
        id: 'full-body-waxing',
        category: 'waxing',
        priceType: 'fixed',
        price: 99,
        featured: false,
        image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
        name: {
          en: 'Full Body Waxing',
          ar: 'إزالة شعر الجسم بالكامل بالشمع (واكس)'
        },
        description: {
          en: 'At-home waxing for the arms, legs and underarms, with after-care.',
          ar: 'إزالة شعر الذراعين والساقين وتحت الإبطين بالشمع في المنزل، مع عناية بعد الجلسة.'
        },
        includes: {
          en: ['Full Arms & Legs', 'Underarms', 'Soothing After-Care'],
          ar: ['اليدين والساقين بالكامل', 'تحت الإبطين', 'عناية مهدئة بعد الشمع']
        }
      },
      {
        id: 'bikini-waxing',
        category: 'waxing',
        priceType: 'fixed',
        price: 50,
        featured: false,
        image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80',
        name: {
          en: 'Bikini Waxing',
          ar: 'إزالة شعر منطقة البكيني بالشمع'
        },
        description: {
          en: 'Bikini waxing with single-use supplies and wax for sensitive skin.',
          ar: 'إزالة شعر البكيني بالشمع باستخدام مستلزمات أحادية الاستخدام وشمع للبشرة الحساسة.'
        },
        includes: {
          en: ['Hygienic Single-Use Supplies', 'Gentle Sensitive-Skin Wax'],
          ar: ['أدوات صحية للاستخدام الواحد', 'شمع لطيف للبشرة الحساسة']
        }
      },

      // --- NAIL SERVICES ---
      {
        id: 'manicure-pedicure-footspa',
        category: 'nails',
        priceType: 'fixed',
        price: 60,
        featured: true,
        image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80',
        name: {
          en: 'Manicure, Pedicure and Foot Spa',
          ar: 'مانيكير وباديكير وسبا للقدمين'
        },
        description: {
          en: 'Nail shaping and cuticle care with a foot scrub, foot spa and classic polish.',
          ar: 'تشكيل الأظافر والعناية بالجلد المحيط مع تقشير القدمين وسبا وطلاء كلاسيكي.'
        },
        includes: {
          en: ['Classic Manicure', 'Classic Pedicure', 'Relaxing Foot Spa'],
          ar: ['مانيكير كلاسيكي', 'باديكير كلاسيكي', 'سبا مريح للقدمين']
        }
      },
      {
        id: 'gel-polish-hands-feet',
        category: 'nails',
        priceType: 'fixed',
        price: 150,
        featured: false,
        image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=800&q=80',
        name: {
          en: 'Gel Polish – Hands and Feet',
          ar: 'طلاء أظافر جل – لليدين والقدمين'
        },
        description: {
          en: 'UV gel polish for hands and feet, with nail preparation and shaping.',
          ar: 'طلاء جل لليدين والقدمين مع تحضير الأظافر وتشكيلها.'
        },
        includes: {
          en: ['Nail Prep & Shaping', 'Hands Gel Polish', 'Feet Gel Polish'],
          ar: ['تحضير وتشكيل الأظافر', 'طلاء جل لليدين', 'طلاء جل للقدمين']
        }
      },

      // --- ADDITIONAL SERVICES FROM FLYER 2 ---
      {
        id: 'haircut-and-styling',
        category: 'hair',
        priceType: 'quote',
        price: null,
        featured: false,
        image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80',
        name: {
          en: 'Haircut and Styling',
          ar: 'قص الشعر وتصفيفه'
        },
        description: {
          en: 'Haircuts, layers, trims and occasion styling suited to your requested look.',
          ar: 'قصات وطبقات وتشذيب وتصفيف للمناسبات بحسب الإطلالة التي تطلبينها.'
        },
        includes: { en: [], ar: [] }
      },
      {
        id: 'hair-colouring-highlights',
        category: 'hair',
        priceType: 'quote',
        price: null,
        featured: false,
        image: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=800&q=80',
        name: {
          en: 'Hair Colouring and Highlights',
          ar: 'صبغات الشعر والهايلايت'
        },
        description: {
          en: 'Highlights, balayage, lowlights and custom colour planned around your hair length and preferred tone.',
          ar: 'هايلايت وبالياج وخصلات داكنة وألوان مخصصة بحسب طول الشعر والدرجة المطلوبة.'
        },
        includes: { en: [], ar: [] }
      },
      {
        id: 'keratin-treatment-protein',
        category: 'hair',
        priceType: 'quote',
        price: null,
        featured: false,
        image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80',
        name: {
          en: 'Keratin Treatment and Protein',
          ar: 'علاج الكيراتين والبروتين'
        },
        description: {
          en: 'Keratin and protein treatment tailored to your hair length and volume.',
          ar: 'علاج بالكيراتين والبروتين يُختار بحسب طول الشعر وكثافته.'
        },
        includes: { en: [], ar: [] }
      },
      {
        id: 'facial-treatments',
        category: 'spa',
        priceType: 'quote',
        price: null,
        featured: true,
        image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
        name: {
          en: 'Facial Treatments',
          ar: 'علاجات تنظيف ونضارة البشرة (فيشل)'
        },
        description: {
          en: 'Cleansing and hydrating facial care suited to your skin type.',
          ar: 'تنظيف وترطيب للبشرة بحسب نوعها.'
        },
        includes: { en: [], ar: [] }
      },
      {
        id: 'manicure-and-pedicure',
        category: 'nails',
        priceType: 'quote',
        price: null,
        featured: false,
        image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=800&q=80',
        name: {
          en: 'Manicure and Pedicure',
          ar: 'مانيكير وباديكير'
        },
        description: {
          en: 'At-home nail care, cuticle conditioning and polish options.',
          ar: 'عناية بالأظافر والجلد المحيط وخيارات للطلاء في المنزل.'
        },
        includes: { en: [], ar: [] }
      },
      {
        id: 'waxing-general',
        category: 'waxing',
        priceType: 'quote',
        price: null,
        featured: false,
        image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80',
        name: {
          en: 'Waxing',
          ar: 'إزالة الشعر بالشمع (واكس)'
        },
        description: {
          en: 'Waxing for selected areas, including arms, legs, face or half-body.',
          ar: 'إزالة الشعر بالشمع لمناطق تختارينها، مثل الذراعين أو الساقين أو الوجه أو نصف الجسم.'
        },
        includes: { en: [], ar: [] }
      },
      {
        id: 'eyebrow-shaping-tinting',
        category: 'spa',
        priceType: 'quote',
        price: null,
        featured: false,
        image: 'https://images.unsplash.com/photo-1588006173527-686b8b0019b7?auto=format&fit=crop&w=800&q=80',
        name: {
          en: 'Eyebrow Shaping and Tinting',
          ar: 'تشكيل وصبغ الحواجب'
        },
        description: {
          en: 'Eyebrow shaping by threading and tinting.',
          ar: 'تشكيل الحواجب بالخيط مع صبغها.'
        },
        includes: { en: [], ar: [] }
      },
      {
        id: 'moroccan-bath-massage',
        category: 'spa',
        priceType: 'quote',
        price: null,
        featured: true,
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
        name: {
          en: 'Moroccan Bath and Massage',
          ar: 'الحمام المغربي والمساج الاسترخائي'
        },
        description: {
          en: 'Traditional Moroccan bath exfoliation with black soap, followed by a body massage at home.',
          ar: 'تقشير تقليدي للحمام المغربي بالصابون البلدي، يتبعه مساج للجسم في المنزل.'
        },
        includes: { en: [], ar: [] }
      }
    ];