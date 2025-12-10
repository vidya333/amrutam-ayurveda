import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

import hairImg from "../assets/haircare.png";
import skinImg from "../assets/skincare.png";
import digestionImg from "../assets/digestcare.png";
import bonesImg from "../assets/bonescare.png";
import immunityImg from "../assets/immunitycare.png";

import Header from "../components/Header";
import SearchBox from "../components/SearchBox";
import Tools from "../components/Tools";
import Footer from "../components/Footer";

function DetailsPage() {
  const { hash } = useLocation();

  useEffect(() => {
  if (hash) {
    const element = document.querySelector(hash);
    if (element) {
      setTimeout(() => {
        const headerOffset = 120; 
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }, 200);
    }
  }
}, [hash]);


  const SECTIONS = [
  {
    id: "hair",
    title: "Hair Care",
    img: hairImg,
    paragraphs: [
      `Our Ayurvedic hair solutions are crafted using traditional herbs like Bhringraj, Amla,
      Brahmi, and Neem—ingredients known for centuries to strengthen hair from the root.
      These formulations boost scalp health, reduce dandruff, control hair fall, and promote
      natural, healthy growth. Whether you are dealing with dryness, dullness, or thinning,
      our Ayurvedic blends restore vitality and nourishment from within. Many of these herbs
      are rich in antioxidants and essential nutrients that help repair damage caused by
      heat styling, pollution, and harsh chemical products.`,

      `With consistent use, you’ll notice improved hair texture, reduced breakage, and stronger
      roots. The formulations are gentle, chemical-free, and suitable for daily use. They work
      by balancing the scalp’s natural oil production, improving blood circulation, and
      supporting healthy follicle development. Over time, your hair becomes more voluminous,
      manageable, and naturally glossy—restoring its youthful strength and shine.`,
    ],
    reverse: false,
  },

  {
    id: "skin",
    title: "Skin Care",
    img: skinImg,
    paragraphs: [
      `Experience the power of herbal skincare enriched with ingredients like Aloe Vera,
      Sandalwood, Turmeric, and Saffron. These natural actives help reduce pigmentation,
      brighten dull skin, soothe irritation, and restore your skin’s natural glow. Along with
      cooling and anti-inflammatory properties, these herbs purify the skin from deep within,
      making them ideal for sensitive, acne-prone, or uneven skin types. Ayurvedic
      formulations focus on balancing the doshas to keep your skin consistently fresh and radiant.`,

      `Our formulations work in harmony with your skin’s ecosystem—balancing oil production,
      clearing impurities, and supporting natural cell renewal. The result is visibly smoother,
      healthier, and fresher-looking skin that feels nourished from deep within. Regular use
      helps reduce fine lines, minimize dark spots, and maintain a naturally bright complexion.
      Your skin begins to regain elasticity, softness, and the youthful glow that comes from
      long-term nourishment rather than temporary treatments.`,
    ],
    reverse: true,
  },

  {
    id: "digestion",
    title: "Digestive Health",
    img: digestionImg,
    paragraphs: [
      `Good digestion is the foundation of overall wellness. Our digestive formulations
      incorporate Ayurvedic herbs like Triphala, Fennel, Ginger, and Cumin to support gut
      balance, reduce bloating, and enhance nutrient absorption. These herbs help regulate
      digestive enzymes, reduce gas formation, and soothe the digestive tract. A balanced gut
      also contributes significantly to mental clarity, energy levels, and immune function,
      making digestive health an essential part of everyday wellbeing.`,

      `These blends help strengthen Agni (digestive fire), soothe discomfort, and regulate
      bowel movements. Perfect for people dealing with acidity, indigestion, constipation,
      or irregular digestive patterns. With continuous use, they help restore natural gut
      rhythm, improve metabolism, and provide long-term relief from digestive irritation.
      A healthy digestive system ensures that nutrients are absorbed efficiently, supporting
      overall vitality and strength.`,
    ],
    reverse: false,
  },

  {
    id: "bones",
    title: "Bone & Joint Health",
    img: bonesImg,
    paragraphs: [
      `Support your joints and bones with herbal formulations made from Guggul, Ashwagandha,
      Shatavari, and Hadjod. These ingredients are known to strengthen bones, reduce stiffness,
      and improve flexibility naturally. They also boost circulation, lubricate joints, and
      reduce oxidative stress that contributes to joint wear and inflammation. Ayurvedic
      herbs help maintain the natural cushioning of joints, making daily movement smoother
      and more comfortable.`,

      `Ideal for individuals dealing with weak bones, arthritis-like discomfort, or joint pain.
      Our blends help increase mobility, reduce inflammation, and nourish the musculoskeletal
      system over time. With regular use, they support bone density, muscle strength, and
      overall joint durability. These natural solutions are especially beneficial for people
      with sedentary lifestyles, aging adults, or anyone recovering from strain or stiffness.`,
    ],
    reverse: true,
  },

  {
    id: "immunity",
    title: "Immunity Boost",
    img: immunityImg,
    paragraphs: [
      `Strengthen your body’s natural defense system with immunity-enhancing herbs like
      Giloy, Tulsi, Amla, and Turmeric. These adaptogens help the body respond better to
      stress, fight infections, and maintain overall vitality. Their rich antioxidant content
      neutralizes free radicals and enhances the body’s innate ability to protect itself.
      Regular intake supports healthier respiratory function and strengthens the body’s
      natural resistance to seasonal changes.`,

      `Consistent use supports respiratory health, improves energy levels, and keeps the body
      protected from seasonal changes and external pathogens. A healthy immune system begins
      with natural nourishment. These herbs also promote detoxification, balance body
      temperature, and maintain long-term wellness. Over time, your body becomes more resilient,
      energetic, and better equipped to handle physical and environmental stress.`,
    ],
    reverse: false,
  },
];


  return (
    <div>
      <Header />
      <SearchBox />
      <Tools />

      <div className="container py-5">

        {SECTIONS.map((sec) => (
          <section key={sec.id} id={sec.id} className="mb-5">
            <div
              className={`row align-items-center ${
                sec.reverse ? "flex-md-row-reverse" : ""
              }`}
            >
              <div className="col-md-6">
                <img
                  src={sec.img}
                  alt={sec.title}
                  className="img-fluid rounded shadow"
                />
              </div>

              <div className="col-md-6">
                <h2 className="fw-bold mb-3">{sec.title}</h2>

                {sec.paragraphs.map((p, i) => (
                  <p key={i} className={i === 0 ? "lead" : ""}>
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </section>
        ))}

      </div>

      <Footer />
    </div>
  );
}

export default DetailsPage;
