   
        //localStorage.removeItem('restaurantData');
        // Data Storage with LocalStorage support
        const restaurantData = {
            aboutText: [
                "✨ Welcome to Al-Mandi Corner – The Flavor of the South in the Heart of Marsa Alam! 📍 Our restaurant is where the aroma of spices meets warm hospitality, offering you an authentic dining experience with a unique Yemeni touch. 🍽️",
                "Why Choose Al-Mandi Corner? Authentic Mandi: Tender lamb or chicken steamed over fragrant rice, just the way you love it! Family Atmosphere: Comfortable decor and friendly service make you feel right at home. Perfect Location: In Marsa Alam. Affordable Prices and High Quality: Because great taste shouldn't be expensive. 🌟",
                "Whether you're a tourist looking for a local experience or a resident wanting to taste mandi like never before… Al-Mandi Corner is your destination."
            ],
                     menuItems: {
                mandi: [
                    {
                        id: 1,
                        name: { en: "Super Mandi", ar: " سوبر مندي " },
                        description: {
                            en: "Tender beef steamed with mandi rice and special spices.",
                            ar: "لحم بقري طري مطبوخ مع أرز المندي وتوابل خاصة"
                        },
                        price: 600,
                        image: "سوبر مندي.jpg"
                    },
                    {
                        id: 2,
                        name: { en: "Chicken Mandi", ar: "مندي دجاج" },
                        description: {
                            en: "Whole grilled chicken with mandi rice and secret spices.",
                            ar: "دجاج كامل مشوي مع أرز المندي وتوابل سرية"
                        },
                        price: 350,
                        image: "شوايه.jpg"
                    },
                    {
                        id: 3,
                        name: { en: "2Lamb Mandi", ar: "2مندي لحم ضأن" },
                        description: {
                            en: "Tender lamb pieces for two serving with mandi rice and special spices.",
                            ar: "قطع لحم ضأن طري وجبه لشخصين مع أرز المندي وتوابل خاصة"
                        },
                        price: 1000,
                        image: "نفرين مندي.jpg"
                    },
                    {
                        id: 4,
                        name: { en: "Lamb Mandi", ar: "مندي لحم ضأن" },
                        description: {
                            en: "Tender lamb pieces for one person  with mandi rice and special spices.",
                            ar: "قطع لحم ضأن طري وجبه لشخص مع أرز المندي وتوابل خاصة"
                        },
                        price: 480,
                        image: "نفر تيس.jpg"
                    },
                    {
                        id: 5,
                        name: { en: "1/2 Mandi", ar: "مندي لحم ضأن1/2" },
                        description: {
                            en: "Half a Goat with mandi rice and special spices.",
                            ar: " نصف تيس مع أرز المندي وتوابل خاصة"
                        },
                        price: 4000,
                        image: "نصف تيس.jpg"
                    },
                    {
                        id: 6,
                        name: { en: " Whole Lamb Mandi", ar: "مندي لحم ضأن تيس كامل " },
                        description: {
                            en: "Whole Goat with mandi rice and special spices.",
                            ar: " تيس كامل  مع أرز المندي وتوابل خاصة "
                        },
                        price: 8000,
                        image: " تيس كامل.jpg"
                    },
                    {
                        id: 7,
                        name: { en: "1/4Lamb Mandi", ar: " مندي لحم ضأن ربع تيس" },
                        description: {
                            en: " Quarter with mandi rice and special spices.",
                            ar: "ربع تيس مع أرز المندي وتوابل خاصة"
                        },
                        price: 2000,
                        image: "ربع تيس.jpg"
                    },
                    {
                        id: 8,
                        name: { en: "1/2 Chicken Mandi", ar: "مندي دجاج 1/2" },
                        description: {
                            en: "Half chicken with mandi rice and secret spices.",
                            ar: " نصف دجاج مشوي مع أرز المندي وتوابل سريه "
                        },
                        price: 280,
                        image: "نصف فرخه.jpg"
                    },
                    {
                        id: 9,
                        name: { en:"1/4 Chicken Mandi", ar: "مندي دجاج 1/4" },
                        description: {
                             en: "Quarter chicken with mandi rice and secret spices.",
                            ar: " ربع دجاج مشوي مع أرز المندي وتوابل سريه "
                        },
                        price: 150,
                        image: "ربع فرخه.jpg"
                    }

                ],
                grills: [
                    {
                        id: 10,
                        name: { en: "Grilled Kebabs", ar: "كباب مشوي" },
                        description: {
                            en: "Beef cubes grilled on charcoal with vegetables 1k/1000,1/2k/500,1/4k/250.",
                            ar: "مكعبات لحم بقري مشوية على الفحم مع خضروات الكيلوا 1000و النصف 500 والربع 250  "
                        },
                        price: 1000,
                        image: "كباب مشوي.jpg"
                    },
                    {
                        id: 11,
                        name: { en: "Tarab grilled", ar: "طرب مشوي" },
                        description: {
                            en: "Tarab grilled with special marinade 1k/1000,1/2k/500,1/4k/250 .",
                            ar: "طرب مشوي مع الخضروات مع تتبيله خاصه الكيلوا 1000 والنصف 500 و الربع 250 "
                        },
                        price: 1000,
                        image: "طرب.jpg"
                    },
                    {
                        id: 12,
                        name: { en: "Grilled Chicken ", ar: " دجاج مشوي " },
                        description: {
                            en: "Chicken pieces grilled with special marinade 1k/500,1/2k/250,1/4k/130",
                            ar: "قطع دجاج مشوية مع تتبيلة خاصة الكيلوا 500 والنصف 250 والربع 130"
                        },
                        price: 500,
                        image: "فراخ مشوي.jpg"
                    },
                    {
                        id: 13,
                        name: { en: "Grilled Liver", ar: "كبده مشوية" },
                        description: {
                            en: "Grilled Liver with special marinade 1k/1000,1/2k/500,1/4k/250 .",
                            ar: "  كبده مشوية مع تتبيلة خاصة الكيلوا 1000 و النصف 500 والربع 250 "
                        },
                        price: 1000,
                        image: "كبده مشويه.jpg"
                    },
                    {
                        id: 14,
                        name: { en: "Mixed Grilled", ar: "مكس جريل" },
                        description: {
                            en: "Mixed grilled with special marinade.",
                            ar: "  مكس جريل للفرد الواحد مع تتبيلة خاصة "
                        },
                        price: 350,
                        image: "مكس جريل.jpg"
                    },
                    {
                        id: 15,
                        name: { en: "Grilled Kofta", ar:"كفته مشويه" },
                        description: {
                            en: "Grilled kofta with special marinade  1k/800,1/2k/400,1/4k/200 .",
                            ar: " مشوية مع تتبيلة خاصة"
                        },
                        price: 800,
                        image: "كقته مشويه.jpg"
                    },
                    {
                        id: 16,
                        name: { en: "Lamb chops", ar: "ريش ضاني" },
                        description: {
                            en: " Lamb chops grilled with special marinade 1k/1000,1/2k/500,1/4k/250",
                            ar: "ريش ضاني مشوية مع تتبيلة خاصة الكيلو 1000 والنصف 500 والربع 250"
                        },
                        price: 1000,
                        image: "ريش ضان.jpg"
                    }
                   
                ],
               sandwiches: [
    {
        id: 17,
        name: { en: "liver Sandwich", ar: "ساندويتش كبده" },
        description: {
            en: "Grilled liver with spices in Arabic bread",
            ar: "كبده مشويه مع بهارات في خبز عربي"
        },
        price: 95,
        image: "ساندويتش كبده.jpg"
    },
    {
        id: 18,
        name: { en: "Kofta Sandwich", ar: "ساندويتش كفته" },
        description: {
            en: "Grilled kofta with tahini sauce in Arabic bread",
            ar: "كفته مشويه مع صلصة الطحينة في خبز عربي"
        },
        price: 90,
        image: "ساندويتش كفته.jpg"
    },
    {
        id: 19,
        name: { en: "Kebab Sandwich", ar: "ساندويتش كباب" },
        description: {
            en: "Grilled kebab with garlic sauce in Arabic bread",
            ar: "كباب مشوي مع صلصة ثوم في خبز عربي"
        },
        price: 95,
        image: "سانديويتش كباب.jpg"
    },
    {
        id: 20,
        name: { en: "Hawawshi Sandwich", ar: "ساندويتش حواوشي" },
        description: {
            en: "Traditional Egyptian meat pie in Arabic bread",
            ar: "حواوشي مصري تقليدي في خبز عربي"
        },
        price: 90,
        image: "حواوشي .jpg"
    },
    {
        id: 21,
        name: { en: "Chicken Shish Sandwich", ar: "ساندويتش دجاج شيش" },
        description: {
            en: "Grilled chicken skewers with garlic sauce in Arabic bread",
            ar: "دجاج شيش مشوي مع صلصة ثوم في خبز عربي"
        },
        price: 80,
        image: "سانديوتش شيش .jpg"
    }
],       
                         
 eastern: [
    {
        id: 22,
        name: { en: "Roasted Pigeon", ar: "حمام محمر" },
        description: {
            en: "Crispy roasted pigeon served with bread or rice",
            ar: "حمام محمر مقرمش يقدم مع الخبز أو الأرز"
        },
        price: 250,
        image: "حمام محمر.jpg"
    },
    {
        id: 23,
        name: { en: "Roasted Meat", ar: "لحمه محمره" },
        description: {
            en: "Tender roasted meat with aromatic spices",
            ar: "لحمة مشوية طرية مع بهارات عطرة"
        },
        price: 250,
        image: "لحم محمر.jpg"
    },
    {
        id: 24,
        name: { en: "Molokhia with Potatoes", ar: "ملوخيه وبطاطس" },
        description: {
            en: "Traditional Egyptian molokhia served with crispy potatoes",
            ar: "ملوخية على الطريقة المصرية مع بطاطس مقرمشة"
        },
        price: 60,
        image: "ملوخيه.jpg"
    },
    {
        id: 25,
        name: { en: "Stuffed Vegetables", ar: "محاشي" },
        description: {
            en: "Assorted vegetables stuffed with rice and minced meat",
            ar: "خضروات متنوعة محشية بالأرز واللحمة المفرومة"
        },
        price: 120,
        image: "محاشي.jpg"
    },
    {
        id: 26,
        name: { en: "Quarter Roasted Chicken", ar: "ربع دجاج محمر" },
        description: {
            en: "Juicy quarter chicken roasted to perfection",
            ar: "ربع دجاج محمر بطريقة مميزة وعصير"
        },
        price: 120,
        image: "ربع فراخ.jpg"
    },
    {
        id: 27,
        name: { en: "Lamb Shank", ar: "موزة ضاني" },
        description: {
            en: "Slow-cooked tender lamb shank with rice",
            ar: "موزة ضاني طرية مطهوة ببطء مع الأرز"
        },
        price: 250,
        image: "موزه ضاني.jpg"
    },
    {
        id: 28,
        name: { en: "Steak (by weight)", ar: "استيك حسب الوزن" },
        description: {
            en: "Premium quality steak (price per 100g)",
            ar: "ستيك عالي الجودة (السعر لكل 100 جرام)"
        },
        price: 100, // per 100g
        image: "استيك لحم.jpg"
    },
    {
        id: 29,
        name: { en: "Small Country Chicken", ar: "دجاج بلدي صغير" },
        description: {
            en: "Free-range country chicken with special seasoning",
            ar: "دجاج بلدي صغير بتتبيلة خاصة"
        },
        price: 300,
        image: "فراخ بلدي صغيره.jpg"
    }
],
                          pizza: [
    {
      id: 30,
      name: { en: "Margherita Pizza", ar: "بيتزا مارجريتا" },
      description: {
        en: "Classic pizza with tomato sauce, mozzarella, and basil",
        ar: "بيتزا كلاسيكية بصلصة الطماطم وموزاريلا وريحان"
      },
      price: 250,
      image: "مارجيريتا.jpg"
    },
    {
      id: 31,
      name: { en: "Neapolitan Pizza", ar: "بيتزا نابولي" },
      description: {
        en: "Pizza with tomato sauce, mozzarella, anchovies, and oregano",
        ar: "بيتزا بصلصة الطماطم وموزاريلا وأنشوجة وأوريجانو"
      },
      price: 400,
      image: "نابولي.jpg"
    },
    {
      id: 32,
      name: { en: "Shrimp Pizza", ar: "بيتزا جمبري" },
      description: {
        en: "Pizza with creamy sauce, shrimp, and garlic",
        ar: "بيتزا بصلصة كريمية وجمبري وثوم"
      },
      price: 500,
      image: "جمبري.jpg"
    },
    {
      id: 33,
      name: { en: "Salami Pizza", ar: "بيتزا سلامي" },
      description: {
        en: "Spicy pizza with tomato sauce, mozzarella, and salami",
        ar: "بيتزا حارة بصلصة الطماطم وموزاريلا وسلامي"
      },
      price: 350,
      image: "سلامي.jpg"
    },
    {
      id: 34,
      name: { en: "Porta Pizza", ar: "بيتزا بوارتا" },
      description: {
        en: "Mixed pizza with meat, vegetables, and cheese",
        ar: "بيتزا متنوعة باللحم والخضار والجبن"
      },
      price: 450,
      image: "بوارتا.jpg"
    },
    {
      id: 35,
      name: { en: "Quattro Formaggi", ar: "بيتزا كواترو فورمجو" },
      description: {
        en: "Pizza with four cheeses: mozzarella, gorgonzola, parmesan, ricotta",
        ar: "بيتزا بأربعة أجبان: موزاريلا وغورغونزولا وبارميزان وريكوتا"
      },
      price: 400,
      image: "كواترو.jpg"
    }
  ],
  pasta: [
    {
      id: 36,
      name: { en: "Penne with Dual Sauce", ar: "مكرونة قلم صوص أبيض وأحمر" },
      description: {
        en: "Penne pasta with creamy white sauce and tomato sauce",
        ar: "مكرونة قلم بصلصة بيضاء كريمية وصلصة طماطم"
      },
      price: 100,
      image: "مكرونه قلم احمر.jpg"
    },
    {
      id: 37,
      name: { en: "Spaghetti with Minced Meat", ar: "مكرونة اسباغيتي باللحم المفروم" },
      description: {
        en: "Spaghetti with rich Bolognese sauce and minced meat",
        ar: "اسباغيتي بصلصة بولونيز غنية باللحم المفروم"
      },
      price: 130,
      image: "اسباكيتي بالحم .jpg"
    },
    {
      id: 38,
      name: { en: "Pasta Bake with Bechamel", ar: "طاجن مكرونة بالبشاميل" },
      description: {
        en: "Baked pasta with bechamel sauce, minced meat, and cheese",
        ar: "مكرونة مخبوزة بصلصة البشاميل واللحم المفروم والجبن"
      },
      price:130,
      image: "باشيمل.jpg"
    },
    {
      id: 39,
      name: { en: "Negresco Pasta", ar: "مكرونة نجريسكو" },
      description: {
        en: "Pasta with creamy Negresco sauce (mushrooms, herbs, and cream)",
        ar: "مكرونة بصلصة نجريسكو الكريمية (فطر، أعشاب، وكريمة)"
      },
      price: 150,
      image: "نجرسكو.jpg"
    }
  ],

       
                salads: [
    {
        id: 40,
        name: { en: "Tahini Salad", ar: "سلطة طحينة" },
        description: {
            en: "Creamy salad made with tahini, lemon, and garlic.",
            ar: "سلطة كريمية مصنوعة من الطحينة والليمون والثوم"
        },
        price: 20,
        image: "طحينه.jpg"
    },
    {
        id: 41,
        name: { en: "Baba Ghanoush", ar: "سلطة باباغنوج" },
        description: {
            en: "Smoky eggplant salad with tahini and herbs.",
            ar: "سلطة الباذنجان المدخن مع الطحينة والأعشاب"
        },
        price: 25,
        image: "باباغنوج.jpg"
    },
    {
        id: 42,
        name: { en: "Caesar Salad", ar: "سلطة سيزر" },
        description: {
            en: "Classic Caesar with romaine, croutons and parmesan.",
            ar: "سلطة سيزر كلاسيكية مع الخس والكريتونات وجبن البارميزان"
        },
        price: 30,
        image: "IMG-20250808-WA0005.jpg"
    },
    {
        id: 43,
        name: { en: "Oriental Salad", ar: "سلطة اوينتال" },
        description: {
            en: "Fresh oriental salad with pomegranate and nuts.",
            ar: "سلطة شرقية طازجة مع الرمان والمكسرات"
        },
        price: 20,
        image: "سلطه اورينتا.jpg"
    },
    {
        id: 44,
        name: { en: "Caprese Salad", ar: "سلطة كابريزي" },
        description: {
            en: "Italian salad with mozzarella, tomatoes and basil.",
            ar: "سلطة إيطالية مع الموزاريلا والطماطم والريحان"
        },
        price: 130,
        image: "IMG-20250808-WA0004.jpg"
    },
    {
        id: 45,
        name: { en: "Pickles", ar: "مخللات" },
        description: {
            en: "Assorted Middle Eastern pickles.",
            ar: "مخللات شرقية متنوعة"
        },
        price: 20,
        image: "مخلل.jpg"
    }
    
],
  soup: [
    {
        id: 46,
        name: { en: "Lentil Soup", ar: "شوربة عدس" },
        description: {
            en: "Hearty lentil soup with Middle Eastern spices.",
            ar: "شوربة عدس دسمة مع توابل شرقية"
        },
        price: 40,
        image: "عدس.jpg"
    },
    {
        id: 47,
        name: { en: "Vermicelli Soup", ar: "شوربة اسنان عصفور" },
        description: {
            en: "Traditional soup with fine noodles in flavorful broth.",
            ar: "شوربة تقليدية مع شعيرية رفيعة في مرق لذيذ"
        },
        price: 35,
        image: "اسنان عصفور.jpg"
    },
    {
        id: 48,
        name: { en: "Vegetable Soup", ar: "شوربة خضار" },
        description: {
            en: "Healthy soup with fresh seasonal vegetables.",
            ar: "شوربة صحية مع خضار طازجة موسمية"
        },
        price: 40,
        image: "خضار.jpg"
    },
    {
        id: 49,
        name: { en: "Cream of Chicken Soup", ar: "شوربة فراخ كريمة" },
        description: {
            en: "Rich and creamy chicken soup with herbs.",
            ar: "شوربة دجاج كريمية غنية مع أعشاب"
        },
        price: 60,
        image: "فراخ كريمه.jpg"
    }

            
],
       },
   
 
            galleryImages: [
                {
                    url: "كواترو.jpg",
                    alt: { en: "Mandi Dish", ar: "طبق مندي" }
                },
                {
                    url: "gallery1.jpg",
                    alt: { en: "Restaurant Interior", ar: "داخل المطعم" }
                },
                {
                    url: "صوره.jpg",
                    alt: { en: "Food Preparation", ar: "تحضير الطعام" }
                },
                {
                    url: "صوور.jpg",
                    alt: { en: "Dining Area", ar: "منطقة الجلوس" }
                }
                
            ],
            cart: [],
            orders: [],
            reservations: [],
            reviews: [
                {
                    id: 1,
                    customer: "Ahmed Ali",
                    text: { en: "The best Mandi in town! The meat was so tender and flavorful.", ar: "أفضل مندي في المدينة! اللحم كان طريًا جدًا ومليئًا بالنكهة." },
                    rating: 5,
                    date: "2023-05-15"
                },
                {
                    id: 2,
                    customer: "Sarah Mohammed",
                    text: { en: "Great atmosphere and delicious food. Will definitely come back!", ar: "جو رائع وطعام لذيذ. سأعود بالتأكيد!" },
                    rating: 4,
                    date: "2023-06-02"
                }
            ],
            admin: {
                username: "admin",
                password: "mandi123"
            }
        };

        // Load data from localStorage
        function loadData() {
            const savedData = localStorage.getItem('restaurantData');
            if (savedData) {
                const parsedData = JSON.parse(savedData);
                Object.assign(restaurantData, parsedData);
            }
        }

        // Save data to localStorage
        function saveData() {
            localStorage.setItem('restaurantData', JSON.stringify(restaurantData));
        }

        // Translation system
        const translations = {
            en: {
                "home": "Home",
                "about": "About",
                "menu": "Menu",
                "gallery": "Gallery",
                "contact": "Contact",
                "cart": "Cart",
                "customer-service": "Customer Service",
                "tagline": "Mandi Corner - Restaurant that mixes Arabic & Eastern & Italian",
                "explore-menu": "Explore Our Menu",
                "your-order": "Your Order",
                "total": "Total",
                "checkout": "Checkout",
                "customer-dashboard": "Customer Service Dashboard",
                "recent-orders": "Recent Orders",
                "customer-reviews": "Customer Reviews",
                "add-review": "Add New Review",
                "customer-name": "Customer Name",
                "review-text": "Review Text",
                "add-review-btn": "Add Review",
                "about-us": "About EL-MANDI",
                "about-text-1": "✨ Welcome to Al-Mandi Corner – The Flavor of the South in the Heart of Marsa Alam! 📍 Our restaurant is where the aroma of spices meets warm hospitality, offering you an authentic dining experience with a unique Yemeni touch. 🍽️",
                "about-text-2": "Why Choose Al-Mandi Corner? Authentic Mandi: Tender lamb or chicken steamed over fragrant rice, just the way you love it! Family Atmosphere: Comfortable decor and friendly service make you feel right at home. Perfect Location: In Marsa Alam. Affordable Prices and High Quality: Because great taste shouldn't be expensive. 🌟",
                "about-text-3": "Whether you're a tourist looking for a local experience or a resident wanting to taste mandi like never before… Al-Mandi Corner is your destination.",
                "our-menu": "Our Menu",
                "mandi-corner": "Mandi Corner",
                "grills-corner": "Grills Corner",
                "sandwiches-corner": "Sandwiches Corner",
                "eastern-corner": "Eastern Corner",
                "pizza-corner": "Pizza Corner",
                "pasta-corner": "Pasta Corner",
                "salads-corner": "Salads Corner",
                "soup-corner": "Soup Corner",
                "contact-us": "Contact Us",
                "contact-info": "Contact Information",
                "address": "9th Street Red sea Hotel, next to the Cooperation Gas Station, Marsa Alam, Egypt",
                "working-hours": "Sunday - Thursday: 10 AM - 12 AM<br>Friday - Saturday: 1 PM - 1 AM",
                "book-table": "Book a Table",
                "full-name": "Full Name",
                "enter-name": "Enter your name",
                "phone-number": "Phone Number",
                "enter-phone": "Enter your phone number",
                "date": "Date",
                "time": "Time",
                "number-guests": "Number of Guests",
                "1-person": "1 person",
                "2-people": "2 people",
                "3-people": "3 people",
                "4-people": "4 people",
                "5-people": "5 people",
                "6-people": "6 people",
                "7-people": "7 people or more",
                "additional-notes": "Additional Notes (Optional)",
                "enter-notes": "Enter any special requests",
                "confirm-reservation": "Confirm Reservation",
                "copyright": "2023 EL-MANDI Restaurant. All Rights Reserved.",
                "admin-panel": "Admin Panel",
                "select-action": "Select Action",
                "add-menu-item": "Add Menu Item",
                "edit-about": "Edit About Text",
                "add-gallery": "Add Gallery Image",
                "manage-reviews": "Manage Reviews",
                "manage-orders": "Manage Orders",
                "manage-reservations": "Manage Reservations",
                "item-name": "Item Name",
                "item-price": "Price (EGP)",
                "image-url": "Image URL",
                "item-description": "Description",
                "add-item": "Add Item",
                "about-text": "About text content",
                "save-changes": "Save Changes",
                "image-description": "Image Description",
                "add-image": "Add Image",
                "refresh-reviews": "Refresh Reviews",
                "refresh-orders": "Refresh Orders",
                "admin-login": "Admin Login",
                "username": "Username",
                "password": "Password",
                "login": "Login"
            },
            ar: {
                "home": "الرئيسية",
                "about": "من نحن",
                "menu": "قائمة الطعام",
                "gallery": "معرض الصور",
                "contact": "اتصل بنا",
                "cart": "السلة",
                "customer-service": "خدمة العملاء",
                "tagline": "منتدي المندي - مطعم يجمع بين الأطباق العربية والشرقية والإيطالية",
                "explore-menu": "استكشف قائمتنا",
                "your-order": "طلبك",
                "total": "الإجمالي",
                "checkout": "الدفع",
                "customer-dashboard": "لوحة تحكم خدمة العملاء",
                "recent-orders": "الطلبات الحديثة",
                "customer-reviews": "تقييمات العملاء",
                "add-review": "إضافة تقييم جديد",
                "customer-name": "اسم العميل",
                "review-text": "نص التقييم",
                "add-review-btn": "إضافة التقييم",
                "about-us": "عن المندي",
                "about-text-1": "✨ مرحبًا بكم في مندي كورنر - نكهة الجنوب في قلب مرسى علم! 📍 مطعمنا هو المكان الذي تلتقي فيه رائحة التوابل بالضيافة الدافئة، مما يمنحك تجربة تناول طعام أصيلة بلمسة يمنية فريدة. 🍽️",
                "about-text-2": "لماذا تختار مندي كورنر؟ مندي أصيل: لحم ضأن أو دجاج طري مطبوخ على بخار الأرز المعطر، بالطريقة التي تحبها! جو عائلي: ديكور مريح وخدمة ودية تجعلك تشعر وكأنك في بيتك. موقع مثالي: في مرسى علم. أسعار معقولة وجودة عالية: لأن الطعم الرائع لا يجب أن يكون باهظ الثمن. 🌟",
                "about-text-3": "سواء كنت سائحًا تبحث عن تجربة محلية أو مقيمًا يريد تذوق المندي كما لم يذق من قبل... مندي كورنر هو وجهتك.",
                "our-menu": "قائمتنا",
                "mandi-corner": "ركن المندي",
                "grills-corner": "ركن المشويات",
                "sandwiches-corner": "ركن الساندويتشات",
                "eastern-corner": "ركن الأطباق الشرقية",
                "pizza-corner": "ركن البيتزا",
                "pasta-corner": "ركن المعكرونة",
                "salads-corner": "ركن السلطات",
                "soup-corner": "ركن الشورباتٍ",
                "contact-us": "اتصل بنا",
                "contact-info": "معلومات الاتصال",
                "address": "شارع 9 بجوار فندق ريد سي، بجوار محطة تعاون البترول، مرسى علم، مصر",
                "working-hours": "الأحد - الخميس: 10 صباحًا - 12 منتصف الليل<br>الجمعة - السبت: 1 ظهرًا - 1 منتصف الليل",
                "book-table": "حجز طاولة",
                "full-name": "الاسم بالكامل",
                "enter-name": "أدخل اسمك",
                "phone-number": "رقم الهاتف",
                "enter-phone": "أدخل رقم هاتفك",
                "date": "التاريخ",
                "time": "الوقت",
                "number-guests": "عدد الضيوف",
                "1-person": "شخص واحد",
                "2-people": "شخصين",
                "3-people": "3 أشخاص",
                "4-people": "4 أشخاص",
                "5-people": "5 أشخاص",
                "6-people": "6 أشخاص",
                "7-people": "7 أشخاص أو أكثر",
                "additional-notes": "ملاحظات إضافية (اختياري)",
                "enter-notes": "أدخل أي طلبات خاصة",
                "confirm-reservation": "تأكيد الحجز",
                "copyright": "2023 مطعم المندي. جميع الحقوق محفوظة.",
                "admin-panel": "لوحة التحكم",
                "select-action": "اختر إجراء",
                "add-menu-item": "إضافة عنصر للقائمة",
                "edit-about": "تعديل نص من نحن",
                "add-gallery": "إضافة صورة للمعرض",
                "manage-reviews": "إدارة التقييمات",
                "manage-orders": "إدارة الطلبات",
                "manage-reservations": "إدارة الحجوزات",
                "item-name": "اسم العنصر",
                "item-price": "السعر (ج.م)",
                "image-url": "رابط الصورة",
                "item-description": "الوصف",
                "add-item": "إضافة عنصر",
                "about-text": "محتوى نص من نحن",
                "save-changes": "حفظ التغييرات",
                "image-description": "وصف الصورة",
                "add-image": "إضافة صورة",
                "refresh-reviews": "تحديث التقييمات",
                "refresh-orders": "تحديث الطلبات",
                "admin-login": "تسجيل دخول المدير",
                "username": "اسم المستخدم",
                "password": "كلمة المرور",
                "login": "تسجيل الدخول"
            }
        };

        let currentLang = 'en';

        function switchLanguage(lang) {
            currentLang = lang;
            document.documentElement.lang = lang;
            document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
            
            // Translate all elements with data-translate attribute
            document.querySelectorAll('[data-translate]').forEach(el => {
                const key = el.getAttribute('data-translate');
                el.textContent = translations[lang][key] || translations['en'][key];
            });
            
            // Translate all elements with data-translate-placeholder attribute
            document.querySelectorAll('[data-translate-placeholder]').forEach(el => {
                const key = el.getAttribute('data-translate-placeholder');
                el.placeholder = translations[lang][key] || translations['en'][key];
            });
            
            // Re-render menu items with translated names and descriptions
            renderMenu();
            
            // Re-render reviews with translated text
            renderReviews();
            
            // Re-render gallery with translated alt text
            renderGallery();
            
            // Save language preference
            localStorage.setItem('preferredLang', lang);
        }

        // DOM Elements
        const menuCategoriesContainer = document.getElementById('menu-categories-container');
        const galleryContainer = document.getElementById('gallery-container');
        const aboutTextContainer = document.querySelector('.about-text');
        const cartContainer = document.getElementById('cart-container');
        const cartItemsContainer = document.getElementById('cart-items');
        const cartCount = document.getElementById('cart-count');
        const cartTotal = document.getElementById('cart-total');
        const viewCartBtn = document.getElementById('view-cart');
        const checkoutBtn = document.getElementById('checkout-btn');
        const dashboard = document.getElementById('dashboard');
        const closeDashboard = document.getElementById('close-dashboard');
        const customerServiceBtn = document.getElementById('customer-service');
        const ordersContainer = document.getElementById('orders-container');
        const reviewsContainer = document.getElementById('reviews-container');
        const addReviewBtn = document.getElementById('add-review-btn');
        const loginModal = document.getElementById('login-modal');
        const closeModalBtn = document.getElementById('close-modal');
        const loginBtn = document.getElementById('login-btn');

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            // Load saved data
            loadData();
            
            // Set language based on user preference or browser language
            const savedLang = localStorage.getItem('preferredLang');
            const browserLang = navigator.language.startsWith('ar') ? 'ar' : 'en';
            currentLang = savedLang || browserLang;
            switchLanguage(currentLang);
            
            // Render page components
            renderMenu();
            renderGallery();
            updateCartCount();
            setupEventListeners();
            renderReviews();
            
            // Set up language switcher
            document.getElementById('switch-to-ar').addEventListener('click', () => switchLanguage('ar'));
            document.getElementById('switch-to-en').addEventListener('click', () => switchLanguage('en'));
        });

        // Render Menu Items with translation support
        function renderMenu() {
            menuCategoriesContainer.innerHTML = '';
            
            for (const category in restaurantData.menuItems) {
                const categoryDiv = document.createElement('div');
                categoryDiv.className = 'menu-category';
                categoryDiv.id = category;
                
                if (category === 'mandi') {
                    categoryDiv.classList.add('active');
                }
                
                const menuItemsDiv = document.createElement('div');
                menuItemsDiv.className = 'menu-items';
                
                restaurantData.menuItems[category].forEach(item => {
                    const menuItem = document.createElement('div');
                    menuItem.className = 'menu-item';
                    
                    // Get translated name and description
                    const itemName = item.name[currentLang] || item.name['en'];
                    const itemDesc = item.description[currentLang] || item.description['en'];
                    
                    menuItem.innerHTML = `
                        <img src="${item.image}" alt="${itemName}">
                        <div class="menu-item-content">
                            <h3 class="menu-item-title">${itemName}</h3>
                            <p class="menu-item-description">${itemDesc}</p>
                            <p class="menu-item-price">${item.price} EGP</p>
                            <button class="add-to-cart" data-id="${item.id}">${translations[currentLang]['add-to-cart'] || 'Add to Cart'}</button>
                        </div>
                    `;
                    menuItemsDiv.appendChild(menuItem);
                });
                
                categoryDiv.appendChild(menuItemsDiv);
                menuCategoriesContainer.appendChild(categoryDiv);
            }
            
            // Setup tab switching
            const tabs = document.querySelectorAll('.menu-tab');
            const categories = document.querySelectorAll('.menu-category');
            
            tabs.forEach(tab => {
                tab.addEventListener('click', function() {
                    // Remove active class from all tabs and categories
                    tabs.forEach(t => t.classList.remove('active'));
                    categories.forEach(c => c.classList.remove('active'));
                    
                    // Add active class to clicked tab
                    this.classList.add('active');
                    
                    // Show corresponding category
                    const categoryId = this.getAttribute('data-category');
                    document.getElementById(categoryId).classList.add('active');
                });
            });
        }

        // Render Gallery with translated alt text
        function renderGallery() {
            galleryContainer.innerHTML = '';
            
            restaurantData.galleryImages.forEach(image => {
                const galleryItem = document.createElement('div');
                galleryItem.className = 'gallery-item';
                const altText = image.alt[currentLang] || image.alt['en'];
                galleryItem.innerHTML = `<img src="${image.url}" alt="${altText}">`;
                galleryContainer.appendChild(galleryItem);
            });
        }

        // Render Reviews with translated text
        function renderReviews() {
            reviewsContainer.innerHTML = '';
            
            restaurantData.reviews.forEach(review => {
                const reviewCard = document.createElement('div');
                reviewCard.className = 'review-card';
                
                let stars = '';
                for (let i = 0; i < 5; i++) {
                    stars += i < review.rating ? '★' : '☆';
                }
                
                // Get translated review text
                const reviewText = review.text[currentLang] || review.text['en'];
                
                reviewCard.innerHTML = `
                    <div class="review-header">
                        <h4>${review.customer}</h4>
                        <span class="review-rating">${stars}</span>
                    </div>
                    <p>${reviewText}</p>
                    <small>${review.date}</small>
                `;
                
                reviewsContainer.appendChild(reviewCard);
            });
        }

        // Render Orders in Dashboard
        function renderOrders() {
            ordersContainer.innerHTML = '';
            
            if (restaurantData.orders.length === 0) {
                ordersContainer.innerHTML = `<p>${translations[currentLang]['no-orders'] || 'No orders yet.'}</p>`;
                return;
            }
            
            restaurantData.orders.forEach(order => {
                const orderCard = document.createElement('div');
                orderCard.className = 'order-card';
                
                let itemsHtml = '';
                order.items.forEach(item => {
                    const menuItem = getMenuItemById(item.id);
                    const itemName = menuItem.name[currentLang] || menuItem.name['en'];
                    itemsHtml += `<p>${itemName} - ${item.price} EGP x ${item.quantity}</p>`;
                });
                
                const statusClass = order.status === 'pending' ? 'status-pending' : 'status-completed';
                const statusText = order.status === 'pending' ? 
                    (translations[currentLang]['pending'] || 'Pending') : 
                    (translations[currentLang]['completed'] || 'Completed');
                
                orderCard.innerHTML = `
                    <h4>${translations[currentLang]['order'] || 'Order'} #${order.id}</h4>
                    <p><strong>${translations[currentLang]['customer'] || 'Customer'}:</strong> ${order.customer}</p>
                    <p><strong>${translations[currentLang]['phone'] || 'Phone'}:</strong> ${order.phone}</p>
                    <p><strong>${translations[currentLang]['items'] || 'Items'}:</strong></p>
                    ${itemsHtml}
                    <p><strong>${translations[currentLang]['total'] || 'Total'}:</strong> ${order.total} EGP</p>
                    <p><strong>${translations[currentLang]['status'] || 'Status'}:</strong> 
                        <span class="order-status ${statusClass}">${statusText}</span>
                    </p>
                `;
                
                ordersContainer.appendChild(orderCard);
            });
        }

        // Update Cart Count
        function updateCartCount() {
            const count = restaurantData.cart.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = count;
        }

        // Render Cart Items with translated names
        function renderCart() {
            cartItemsContainer.innerHTML = '';
            
            if (restaurantData.cart.length === 0) {
                cartItemsContainer.innerHTML = `<p>${translations[currentLang]['empty-cart'] || 'Your cart is empty.'}</p>`;
                cartTotal.textContent = '0';
                return;
            }
            
            let total = 0;
            
            restaurantData.cart.forEach(item => {
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                
                const menuItem = getMenuItemById(item.id);
                const itemName = menuItem.name[currentLang] || menuItem.name['en'];
                const itemTotal = menuItem.price * item.quantity;
                total += itemTotal;
                
                cartItem.innerHTML = `
                    <div>
                        <p>${itemName}</p>
                        <small>${menuItem.price} EGP x ${item.quantity}</small>
                    </div>
                    <div>
                        <p>${itemTotal} EGP</p>
                    </div>
                `;
                
                cartItemsContainer.appendChild(cartItem);
            });
            
            cartTotal.textContent = total;
        }

        // Get Menu Item by ID
        function getMenuItemById(id) {
            for (const category in restaurantData.menuItems) {
                const item = restaurantData.menuItems[category].find(item => item.id === id);
                if (item) return item;
            }
            return null;
        }

        // Setup Event Listeners
        function setupEventListeners() {
            // View Cart Button
            viewCartBtn.addEventListener('click', function(e) {
                e.preventDefault();
                cartContainer.style.display = cartContainer.style.display === 'block' ? 'none' : 'block';
                renderCart();
            });
            
            // Close Cart when clicking outside
            document.addEventListener('click', function(e) {
                if (!cartContainer.contains(e.target) && e.target !== viewCartBtn) {
                    cartContainer.style.display = 'none';
                }
            });
            
            // Add to Cart buttons
            document.addEventListener('click', function(e) {
                if (e.target.classList.contains('add-to-cart')) {
                    const itemId = parseInt(e.target.getAttribute('data-id'));
                    addToCart(itemId);
                }
            });
            
            // Checkout Button
            checkoutBtn.addEventListener('click', function() {
                if (restaurantData.cart.length === 0) {
                    alert(translations[currentLang]['empty-cart-alert'] || 'Your cart is empty!');
                    return;
                }
                
                const customer = prompt(translations[currentLang]['enter-name-prompt'] || 'Please enter your name:');
                if (!customer) return;
                
                const phone = prompt(translations[currentLang]['enter-phone-prompt'] || 'Please enter your phone number:');
                if (!phone) return;
                
                const total = restaurantData.cart.reduce((sum, item) => {
                    const menuItem = getMenuItemById(item.id);
                    return sum + (menuItem.price * item.quantity);
                }, 0);
                
                const newOrder = {
                    id: restaurantData.orders.length + 1,
                    customer,
                    phone,
                    items: restaurantData.cart.map(item => {
                        const menuItem = getMenuItemById(item.id);
                        const itemName = menuItem.name[currentLang] || menuItem.name['en'];
                        return {
                            id: item.id,
                            name: itemName,
                            price: menuItem.price,
                            quantity: item.quantity
                        };
                    }),
                    total,
                    status: 'pending',
                    date: new Date().toISOString().split('T')[0]
                };
                
                restaurantData.orders.push(newOrder);
                restaurantData.cart = [];
                updateCartCount();
                renderCart();
                cartContainer.style.display = 'none';
                saveData();
                
                alert(`${translations[currentLang]['thank-you-order'] || 'Thank you for your order'}, ${customer}! ${translations[currentLang]['order-placed'] || 'Your order'} #${newOrder.id} ${translations[currentLang]['has-been-placed'] || 'has been placed'}.`);
            });
            
            // Customer Service Dashboard
            customerServiceBtn.addEventListener('click', function(e) {
                e.preventDefault();
                dashboard.style.display = 'block';
                renderOrders();
                renderReviews();
            });
            
            // Close Dashboard
            closeDashboard.addEventListener('click', function() {
                dashboard.style.display = 'none';
            });
            
            // Add Review
            addReviewBtn.addEventListener('click', function() {
                const customer = document.getElementById('review-customer').value;
                const text = document.getElementById('review-text').value;
                const rating = parseInt(document.getElementById('review-rating').value);
                
                if (!customer || !text) {
                    alert(translations[currentLang]['fill-all-fields'] || 'Please fill all fields');
                    return;
                }
                
                const newReview = {
                    id: restaurantData.reviews.length + 1,
                    customer,
                    text: { [currentLang]: text },
                    rating,
                    date: new Date().toISOString().split('T')[0]
                };
                
                restaurantData.reviews.push(newReview);
                renderReviews();
                saveData();
                
                document.getElementById('review-customer').value = '';
                document.getElementById('review-text').value = '';
                document.getElementById('review-rating').value = '5';
                
                alert(translations[currentLang]['thank-you-review'] || 'Thank you for your review!');
            });
            
            // Admin Panel Toggle
            document.getElementById('admin-toggle').addEventListener('click', function() {
                // Show login modal if not logged in
                if (!localStorage.getItem('adminLoggedIn')) {
                    loginModal.style.display = 'block';
                    return;
                }
                
                document.getElementById('admin-panel').style.display = 
                    document.getElementById('admin-panel').style.display === 'block' ? 'none' : 'block';
            });
            
            // Close Login Modal
            closeModalBtn.addEventListener('click', function() {
                loginModal.style.display = 'none';
            });
            
            // Admin Login
            loginBtn.addEventListener('click', function() {
                const username = document.getElementById('admin-username').value;
                const password = document.getElementById('admin-password').value;
                
                if (username === restaurantData.admin.username && password === restaurantData.admin.password) {
                    localStorage.setItem('adminLoggedIn', 'true');
                    loginModal.style.display = 'none';
                    document.getElementById('admin-panel').style.display = 'block';
                } else {
                    alert(translations[currentLang]['invalid-credentials'] || 'Invalid username or password');
                }
            });
            
            // Admin Action Selector
            document.getElementById('admin-action').addEventListener('change', function() {
                document.querySelectorAll('.admin-form').forEach(form => {
                    form.style.display = 'none';
                });
                
                switch(this.value) {
                    case 'add-menu':
                        document.getElementById('add-menu-form').style.display = 'block';
                        break;
                    case 'edit-about':
                        document.getElementById('edit-about-form').style.display = 'block';
                        document.getElementById('about-text-content').value = restaurantData.aboutText.join('\n\n');
                        break;
                    case 'add-gallery':
                        document.getElementById('add-gallery-form').style.display = 'block';
                        break;
                    case 'manage-reviews':
                        document.getElementById('manage-reviews-form').style.display = 'block';
                        renderAdminReviews();
                        break;
                    case 'manage-orders':
                        document.getElementById('manage-orders-form').style.display = 'block';
                        renderAdminOrders();
                        break;
                }
            });
            
            // Add Menu Item (Admin)
            document.getElementById('add-menu-item').addEventListener('click', function() {
                const name = document.getElementById('menu-item-name').value;
                const category = document.getElementById('menu-item-category').value;
                const price = parseFloat(document.getElementById('menu-item-price').value);
                const image = document.getElementById('menu-item-image').value;
                const description = document.getElementById('menu-item-description').value;
                
                if (name && category && price && image && description) {
                    const newId = Object.values(restaurantData.menuItems).flat().reduce((max, item) => 
                        Math.max(max, item.id), 0) + 1;
                    
                    restaurantData.menuItems[category].push({
                        id: newId,
                        name: { en: name, ar: name }, // Default Arabic name same as English (can be edited later)
                        description: { en: description, ar: description },
                        price,
                        image
                    });
                    
                    renderMenu();
                    clearAddMenuForm();
                    saveData();
                    alert(translations[currentLang]['item-added'] || 'Menu item added successfully!');
                } else {
                    alert(translations[currentLang]['fill-all-fields'] || 'Please fill all fields');
                }
            });
            
            // Save About Text (Admin)
            document.getElementById('save-about-text').addEventListener('click', function() {
                const newAboutText = document.getElementById('about-text-content').value;
                restaurantData.aboutText = newAboutText.split('\n\n');
                
                // Update about section
                aboutTextContainer.innerHTML = '';
                restaurantData.aboutText.forEach(paragraph => {
                    const p = document.createElement('p');
                    p.textContent = paragraph;
                    aboutTextContainer.appendChild(p);
                });
                
                saveData();
                alert(translations[currentLang]['about-updated'] || 'About text updated successfully!');
            });
            
            // Add Gallery Image (Admin)
            document.getElementById('add-gallery-image').addEventListener('click', function() {
                const url = document.getElementById('gallery-image-url').value;
                const alt = document.getElementById('gallery-image-alt').value;
                
                if (url && alt) {
                    restaurantData.galleryImages.push({
                        url,
                        alt: { en: alt, ar: alt }
                    });
                    
                    renderGallery();
                    clearAddGalleryForm();
                    saveData();
                    alert(translations[currentLang]['image-added'] || 'Gallery image added successfully!');
                } else {
                    alert(translations[currentLang]['fill-all-fields'] || 'Please fill all fields');
                }
            });
            
            // Refresh Reviews (Admin)
            document.getElementById('refresh-reviews').addEventListener('click', renderAdminReviews);
            
            // Refresh Orders (Admin)
            document.getElementById('refresh-orders').addEventListener('click', renderAdminOrders);
            
            // Contact Form Submission
            document.getElementById('reservationForm').addEventListener('submit', function(e) {
                e.preventDefault();
                
                const reservation = {
                    id: Date.now(),
                    name: document.getElementById('name').value,
                    phone: document.getElementById('phone').value,
                    date: document.getElementById('date').value,
                    time: document.getElementById('time').value,
                    guests: document.getElementById('guests').value,
                    message: document.getElementById('message').value,
                    status: 'pending',
                    dateCreated: new Date().toISOString()
                };
                
                restaurantData.reservations.push(reservation);
                saveData();
                
                alert(translations[currentLang]['reservation-success'] || 'Thank you for your reservation! We will contact you soon.');
                this.reset();
            });
        }

        // Add to Cart
        function addToCart(itemId) {
            const existingItem = restaurantData.cart.find(item => item.id === itemId);
            
            if (existingItem) {
                existingItem.quantity++;
            } else {
                restaurantData.cart.push({
                    id: itemId,
                    quantity: 1
                });
            }
            
            updateCartCount();
            saveData();
            alert(translations[currentLang]['item-added-cart'] || 'Item added to cart!');
        }

        // Render Admin Reviews
        function renderAdminReviews() {
            const adminReviewsList = document.getElementById('admin-reviews-list');
            adminReviewsList.innerHTML = '';
            
            if (restaurantData.reviews.length === 0) {
                adminReviewsList.innerHTML = `<p>${translations[currentLang]['no-reviews'] || 'No reviews yet.'}</p>`;
                return;
            }
            
            restaurantData.reviews.forEach(review => {
                const reviewDiv = document.createElement('div');
                reviewDiv.className = 'review-card';
                reviewDiv.style.marginBottom = '10px';
                
                let stars = '';
                for (let i = 0; i < 5; i++) {
                    stars += i < review.rating ? '★' : '☆';
                }
                
                const reviewText = review.text[currentLang] || review.text['en'] || '';
                
                reviewDiv.innerHTML = `
                    <div class="review-header">
                        <h4>${review.customer}</h4>
                        <span class="review-rating">${stars}</span>
                    </div>
                    <p>${reviewText}</p>
                    <small>${review.date}</small>
                    <button class="cta-button" style="padding: 5px 10px; margin-top: 5px;" 
                        onclick="deleteReview(${review.id})">${translations[currentLang]['delete'] || 'Delete'}</button>
                `;
                
                adminReviewsList.appendChild(reviewDiv);
            });
        }

        // Render Admin Orders
        function renderAdminOrders() {
            const adminOrdersList = document.getElementById('admin-orders-list');
            adminOrdersList.innerHTML = '';
            
            if (restaurantData.orders.length === 0) {
                adminOrdersList.innerHTML = `<p>${translations[currentLang]['no-orders'] || 'No orders yet.'}</p>`;
                return;
            }
            
            restaurantData.orders.forEach(order => {
                const orderDiv = document.createElement('div');
                orderDiv.className = 'order-card';
                orderDiv.style.marginBottom = '10px';
                
                let itemsHtml = '';
                order.items.forEach(item => {
                    const menuItem = getMenuItemById(item.id);
                    const itemName = menuItem.name[currentLang] || menuItem.name['en'];
                    itemsHtml += `<p>${itemName} - ${item.price} EGP x ${item.quantity}</p>`;
                });
                
                const statusClass = order.status === 'pending' ? 'status-pending' : 'status-completed';
                const statusText = order.status === 'pending' ? 
                    (translations[currentLang]['pending'] || 'Pending') : 
                    (translations[currentLang]['completed'] || 'Completed');
                
                orderDiv.innerHTML = `
                    <h4>${translations[currentLang]['order'] || 'Order'} #${order.id}</h4>
                    <p><strong>${translations[currentLang]['customer'] || 'Customer'}:</strong> ${order.customer}</p>
                    <p><strong>${translations[currentLang]['phone'] || 'Phone'}:</strong> ${order.phone}</p>
                    <p><strong>${translations[currentLang]['items'] || 'Items'}:</strong></p>
                    ${itemsHtml}
                    <p><strong>${translations[currentLang]['total'] || 'Total'}:</strong> ${order.total} EGP</p>
                    <p><strong>${translations[currentLang]['status'] || 'Status'}:</strong> 
                        <span class="order-status ${statusClass}">${statusText}</span>
                    </p>
                    <div style="margin-top: 10px;">
                        <button class="cta-button" style="padding: 5px 10px;" 
                            onclick="updateOrderStatus(${order.id}, 'completed')"
                            ${order.status === 'completed' ? 'disabled' : ''}>
                            ${translations[currentLang]['mark-completed'] || 'Mark as Completed'}
                        </button>
                        <button class="cta-button" style="padding: 5px 10px; background-color: #dc3545;" 
                            onclick="deleteOrder(${order.id})">
                            ${translations[currentLang]['delete-order'] || 'Delete Order'}
                        </button>
                    </div>
                `;
                
                adminOrdersList.appendChild(orderDiv);
            });
        }

        // Helper Functions
        function clearAddMenuForm() {
            document.getElementById('menu-item-name').value = '';
            document.getElementById('menu-item-price').value = '';
            document.getElementById('menu-item-image').value = '';
            document.getElementById('menu-item-description').value = '';
        }
        
        function clearAddGalleryForm() {
            document.getElementById('gallery-image-url').value = '';
            document.getElementById('gallery-image-alt').value = '';
        }

        // Global functions for admin actions
        window.deleteReview = function(reviewId) {
            if (confirm(translations[currentLang]['confirm-delete-review'] || 'Are you sure you want to delete this review?')) {
                restaurantData.reviews = restaurantData.reviews.filter(review => review.id !== reviewId);
                renderAdminReviews();
                renderReviews();
                saveData();
                alert(translations[currentLang]['review-deleted'] || 'Review deleted successfully!');
            }
        };

        window.updateOrderStatus = function(orderId, status) {
            const order = restaurantData.orders.find(o => o.id === orderId);
            if (order) {
                order.status = status;
                renderAdminOrders();
                renderOrders();
                saveData();
                alert(`${translations[currentLang]['order'] || 'Order'} #${orderId} ${translations[currentLang]['status-updated'] || 'status updated to'} ${status}!`);
            }
        };

        window.deleteOrder = function(orderId) {
            if (confirm(translations[currentLang]['confirm-delete-order'] || 'Are you sure you want to delete this order?')) {
                restaurantData.orders = restaurantData.orders.filter(order => order.id !== orderId);
                renderAdminOrders();
                renderOrders();
                saveData();
                alert(translations[currentLang]['order-deleted'] || 'Order deleted successfully!');
            }
        };
  