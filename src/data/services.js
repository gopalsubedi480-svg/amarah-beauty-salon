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
          en: 'Seamless root touch-up coverage paired with a deeply nourishing hair mask for vibrant, healthy shine.',
          ar: 'تغطية مثالية لجذور الشعر مع ماسك مغذي بعمق لمنح شعرك لمعاناً وحيوية صحية.'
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
          en: 'Rich, even full-length hair colour refreshed with a restorative hair mask and neat ends trim.',
          ar: 'صبغة كاملة غنية ومتجانسة للشعر مع ماسك مرمم وقص أطراف الشعر لإطلالة متجددة.'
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
          en: 'Our signature all-in-one beauty makeover combining full hair colour, restorative mask, precision haircut, and eyebrow threading.',
          ar: 'باقتنا المتكاملة للتألق: صبغة شعر كاملة، ماسك مغذي، قص شعر احترافي، وحف الحواجب بالخيط.'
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
          en: 'Sleek, pin-straight hair transformation enriched with a keratin mask, eyebrow threading, and precision trim.',
          ar: 'تحول متكامل لشعر أملس وناعم مع ماسك الكيراتين المغذي وحف الحواجب وقص أطراف الشعر.'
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
          en: 'Intensive protein infusion that tames frizz, strengthens strands, adds sleek straightening, and finishes with a trim.',
          ar: 'علاج مكثف بالبروتين يقوي الشعر ويمنحه نعومة وانسيابية فائقة مع قص الأطراف.'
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
          en: 'Revitalizing caviar scalp & hair therapy designed to reduce hair fall and nourish roots, paired with full colour and haircut.',
          ar: 'علاج الكافيار لتغذية فروة الرأس والحد من تساقط الشعر، يشمل صبغة شعر كاملة وقص الشعر.'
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
          en: 'Refreshing hair wash followed by voluminous blow-dry or glamorous curly styling for any hair length.',
          ar: 'غسيل منعش للشعر يتبعه سشوار احترافي أو تصفيف كيرلي جذاب لجميع أطوال الشعر.'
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
          en: 'Gentle, hygienic full-body waxing performed at home for silky-smooth, radiant skin.',
          ar: 'إزالة شعر الجسم بالكامل بلطف ونظافة تامة في منزلك لبشرة ناعمة كالحرير.'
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
          en: 'Discreet, comfortable, and hygienic bikini waxing using gentle salon-grade wax.',
          ar: 'خدمة مريحة وخاصة باستخدام شمع لطيف وعالي الجودة لبشرة ناعمة.'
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
          en: 'Complete nail shaping, cuticle care, exfoliating foot spa scrub, and classic polish for soft hands and feet.',
          ar: 'تشكيل الأظافر، العناية بالجلد المحيط، تقشير وسبا مريح للقدمين، وطلاء أظافر أنيق.'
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
          en: 'High-gloss, chip-resistant UV gel colour applied with precision for both hands and feet.',
          ar: 'طلاء جل لامع ومقاوم للتقشر يدوم طويلاً لليدين والقدمين بدقة عالية.'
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
          en: 'Tailored haircuts, layers, trims, and occasion styling customized to suit your face shape and hair texture.',
          ar: 'قصات شعر عصرية، مدرجات، وتصفيف للمناسبات مصمم خصيصاً ليناسب ملامحك ونوع شعرك.'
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
          en: 'Dimensional highlights, balayage, lowlights, and custom colour shades tailored to your hair length and desired tone.',
          ar: 'هايلايت، بالياج، وألوان شعر مخصصة حسب طول شعرك والدرجة المطلوبة.'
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
          en: 'Smooth and Shiny Hair. Deep restorative keratin and protein therapy customized by hair length and volume.',
          ar: 'شعر ناعم ولامع. علاج عميق بالكيراتين والبروتين مخصص حسب طول وكثافة الشعر.'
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
          en: 'Cleanse, Rejuvenate and Glow. Purifying and hydrating facial care tailored to your skin type.',
          ar: 'تنظيف وتجديد ونضارة. جلسات عناية وتنظيف عميق للبشرة تناسب نوع بشرتك.'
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
          en: 'Hand and Foot Care. Complete nail grooming, cuticle conditioning, and polish options at home.',
          ar: 'عناية متكاملة باليدين والقدمين وتشذيب الأظافر في راحة منزلك.'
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
          en: 'Smooth and Long-Lasting. Custom area waxing (arms, legs, face, or half-body) tailored to your preference.',
          ar: 'نعومة تدوم طويلاً. خدمات إزالة الشعر بالشمع لمناطق محددة حسب رغبتك.'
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
          en: 'Precision brow shaping, threading, and natural tinting to frame and enhance your features.',
          ar: 'تحديد وتشذيب الحواجب بدقة مع صبغة طبيعية لإبراز جمال عينيك.'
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
          en: 'Traditional Moroccan hammam exfoliation with authentic black soap and soothing body massage at home.',
          ar: 'حمام مغربي تقليدي بالصابون البلدي لتقشير وتنعيم الجسم مع مساج مريح في منزلك.'
        },
        includes: { en: [], ar: [] }
      }
    ];