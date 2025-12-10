import React from "react";
import { useParams } from "react-router-dom";
import image1 from "../assets/image1.png";
import image2 from "../assets/image2.png";
import image3 from "../assets/image3.png";
import chevron from "../assets/chevron-right.png";
import bowl from "../assets/bowl.png";
import "./ProductDetails.css";
import Header from "../components/Header";
import Tools from "../components/Tools";
import SearchBox from "../components/SearchBox";
import imageShatavari from "../assets/shatavar.png";
import voice from "../assets/voice.png";
import ReviewsAndRatings from "../components/ReviewsAndRatings";
import MeetOurExperts from "../components/MeetOurExperts";
import DownloadApp from "../components/DownloadApp";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();

  const products = [
    {
      img: image1,
      title: "Amrutam Kuntal Care Hair Spa",
      price: "₹649",
      rating: 4.5,
      reviews: 204,
      description: `Amrutam's Kuntal Care Do-It-Yourself Hair Spa is an ayurvedic marvel filled to the brim with revitalizing herbs and essential oils like Eucalyptus oil, Triphala, Balchhad and Bhringraj.
These Ayurvedic ingredients when fused together make a potent dollop that nourishes dry and frizzy hair making it soft and bouncy!
This spa treatment revitalizes the roots, promotes growth, provides shine, coats hair with a moisturizing layer and is the best stress reliever!
It's time to bring spa home and unwind.`,
      highlights: [
        "Helps with dry, frizzy hair",
        "Revives the scalp",
        "Makes hair shiny",
        "Reduces hairfall",
      ],
      ingredients: [
        {
          name: "Shatavar",
          desc: "Enhances brain and relieves pain",
          img: imageShatavari,
        },
        {
          name: "Shatavar",
          desc: "Strengthens the scalp roots",
          img: imageShatavari,
        },
        {
          name: "Shatavar",
          desc: "Strengthens the scalp roots",
          img: imageShatavari,
        },
        {
          name: "Shatavar",
          desc: "Strengthens the scalp roots",
          img: imageShatavari,
        },
      ],
    },
    {
      img: image2,
      title: "Amrutam Face Cleanser",
      price: "₹499",
      rating: 4.2,
      reviews: 150,
      description: `Ayurvedic face cleanser...Amrutam's Kuntal Care Do-It-Yourself Hair Spa is an ayurvedic marvel filled to the brim with revitalizing herbs and essential oils like Eucalyptus oil, Triphala, Balchhad and Bhringraj.
These Ayurvedic ingredients when fused together make a potent dollop that nourishes dry and frizzy hair making it soft and bouncy!
This spa treatment revitalizes the roots, promotes growth, provides shine, coats hair with a moisturizing layer and is the best stress reliever!
It's time to bring spa home and unwind.`,
      highlights: ["Soft skin", "Hydrates"],
      ingredients: [
        {
          name: "Shatavar",
          desc: "Enhances brain and relieves pain",
          img: imageShatavari,
        },
        {
          name: "Shatavar",
          desc: "Strengthens the scalp roots",
          img: imageShatavari,
        },
        {
          name: "Shatavar",
          desc: "Strengthens the scalp roots",
          img: imageShatavari,
        },
        {
          name: "Shatavar",
          desc: "Strengthens the scalp roots",
          img: imageShatavari,
        },
      ],
    },
    {
      img: image3,
      title: "Amrutam Body Lotion",
      price: "₹599",
      rating: 4.7,
      reviews: 300,
      description: `Natural nourishing lotion...Amrutam's Kuntal Care Do-It-Yourself Hair Spa is an ayurvedic marvel filled to the brim with revitalizing herbs and essential oils like Eucalyptus oil, Triphala, Balchhad and Bhringraj.
These Ayurvedic ingredients when fused together make a potent dollop that nourishes dry and frizzy hair making it soft and bouncy!
This spa treatment revitalizes the roots, promotes growth, provides shine, coats hair with a moisturizing layer and is the best stress reliever!
It's time to bring spa home and unwind.`,
      highlights: ["Long-lasting moisture", "Soft skin"],
      ingredients: [
        {
          name: "Shatavar",
          desc: "Enhances brain and relieves pain",
          img: imageShatavari,
        },
        {
          name: "Shatavar",
          desc: "Strengthens the scalp roots",
          img: imageShatavari,
        },
        {
          name: "Shatavar",
          desc: "Strengthens the scalp roots",
          img: imageShatavari,
        },
        {
          name: "Shatavar",
          desc: "Strengthens the scalp roots",
          img: imageShatavari,
        },
      ],
    },
  ];

  const product = products[id];

  return (
    <div className="bg-cream main-container pt-5">
      <Header />
      <SearchBox />
      <Tools />

      <div className="product-details-container container">
      <div className="row flex-lg-row flex-column w-100 justify-content-center mx-0">
        {/* Left side Images */}
        <div className="col-12 col-lg-6 mb-4 mb-lg-0 d-flex flex-column align-items-center ">
          <img src={product.img} className="big-img w-100 mx-auto" alt={product.title} />

          <div className="thumb-row d-flex gap-2 mt-2 justify-content-center w-100">
            <img src={image1} alt="1" className="flex-fill" />
            <img src={image2} alt="2" style={{ opacity: 0.5 }} className="flex-fill" />
            <img src={image3} alt="3" style={{ opacity: 0.5 }} className="flex-fill" />
          </div>
        </div>

        {/* Right side info */}
        <div className="col-12 col-lg-6 d-flex flex-column align-items-center align-items-lg-start">
          <h2 className="product-name text-center text-lg-start">{product.title}</h2>

          <div className="rating-line text-center text-lg-start">
            ⭐⭐⭐⭐⭐ {product.rating} <span>({product.reviews} reviews)</span>
          </div>

          <div className="h6 text-center text-lg-start">{product.price}</div>

          <div className="options d-flex flex-wrap gap-2 my-3 justify-content-center justify-content-lg-start">
            <button className="active">200 ml</button>
            <button>100 ml</button>
            <button className="inactive">Pack of 3</button>
          </div>

          <div className="qty-add-row d-flex gap-2 w-100 mb-3 flex-wrap justify-content-center justify-content-lg-start">
            <div className="counter flex-grow-1 rounded d-flex justify-content-between px-2 py-1">
              <button>-</button>
              <div>1</div>
              <button>+</button>
            </div>

            <button className="add-cart-btn flex-grow-1 rounded">Add to cart</button>
          </div>

          <p className="description text-center text-lg-start">{product.description}</p>

          <p className="sub-title d-flex align-items-center justify-content-center justify-content-lg-start">
            <img src={bowl} alt="bowl" style={{ width: "35px" }} />
            <h4 className="mx-2 pt-1">Product Highlights</h4>
          </p>

          <div className="highlights-box d-flex flex-wrap gap-2 justify-content-center">
            {product.highlights.map((h, i) => (
              <div className="highlight-card bg-peach p-3 pt-5" key={i}>
                {h}
              </div>
            ))}
          </div>

          {/* Ingredients */}
          <p className="sub-title d-flex align-items-center justify-content-between mt-4 flex-column flex-lg-row text-center text-lg-start">
            <h4 className="mx-2 pt-1 d-flex align-items-center justify-content-center justify-content-lg-start">
              <img src={bowl} alt="bowl" style={{ width: "35px" }} /> Key Ingredients
            </h4>
            <span>
              <a href="/" className="view-all float-end">View All Ingredients</a>
            </span>
          </p>

          <div className="ingredients-grid d-flex flex-column gap-2 mt-3 align-items-center align-items-lg-start w-100">
            {product.ingredients.map((ing, i) => (
              <Link
                to={`/ingredient/${ing.name}`}
                key={i}
                className="text-decoration-none text-dark w-100"
              >
                <div className="ingredient-card d-flex justify-content-between p-2 bg-peach rounded flex-column flex-lg-row align-items-center align-items-lg-start">
                  <img src={ing.img} alt={ing.name} className="ing-photo mb-2 mb-lg-0" />

                  <div className="ing-info px-2 flex-grow-1 text-center text-lg-start">
                    <h4>{ing.name}</h4>
                    <p>{ing.desc}</p>
                  </div>

                  <span className="arrow1 d-flex align-items-center mt-2 mt-lg-0">
                    <img src={chevron} alt="chevron" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* How to Use */}
          <h4 className="py-2 text-center text-lg-start">How to Use</h4>
          <p className="bg-peach p-3 rounded text-center text-lg-start">
            Mix one or two tablespoons of Herbal Child Care Malt with milk or
            100-200ml warm water and then consume twice a day or consult our
            Ayurvedic Expert to find the right Ayurvedic recipe for you.
          </p>

          {/* FAQs */}
          <h4 className="py-2 text-center text-lg-start">Commonly Asked Questions</h4>
          <p className="bg-peach p-3 rounded text-center text-lg-start">
            <span className="fw-bold">
              Who should be using Amrutam Child Care Malt | Herbal Supplement for Child Care
            </span>
            <p>This product is ideal for growing babies and kids to nurture their health in a holistic manner</p>
          </p>

          <p className="bg-peach p-3 rounded text-center text-lg-start">
            <span className="fw-bold">
              Why choose Amrutam Child Care Malt | Herbal Supplement for Child Care
            </span>
            <p>
              Amrutam's Child Care Malt helps improve immunity and is useful in
              enhancing vitality and vigor in children. This 100% natural Ayurvedic jam is extremely effective in fighting chronic diseases...
            </p>
          </p>

          {/* Voice */}
          <h4 className="py-2 text-center text-lg-start">Trust the voice</h4>
          <img src={voice} alt="voice" className="img-fluid rounded mx-auto" />
        </div>
      </div>
    </div>


      {/* Reviews and Ratings  */}
      <ReviewsAndRatings />

      <MeetOurExperts />
      <DownloadApp />
      <Footer />
    </div>
  );
}

export default ProductDetails;
