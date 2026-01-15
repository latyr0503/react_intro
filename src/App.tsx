import logo from "../public/images/logo-white.svg";
import logoGreen from "../public/images/logo-green.svg";
import leaf from "../public/images/leaf.jpg";
import service_1 from "../public/images/service-1.jpg";
import service_2 from "../public/images/service-2.jpg";
import service_3 from "../public/images/service-3.jpg";
import { FaQuoteLeft } from "react-icons/fa";

const menu = [
  { title: "Home", link: "#" },
  { title: "About", link: "#" },
  { title: "Services", link: "#" },
  { title: "Contact", link: "#" },
];

const services = [
  {
    title: "Tree Planting",
    description:
      "Focus on how you can help and benefit your user. Use simple words so that you don't confuse people.",
    image: service_1,
  },
  {
    title: "Wildlife Conservation",
    description:
      "Our wildlife conservation programs aim to protect endangered species and preserve biodiversity.",
    image: service_2,
  },
  {
    title: "Environmental",
    description:
      "We offer educational programs to raise awareness about environmental issues and promote sustainable practices.",
    image: service_3,
  },
];

function App() {
  return (
    <body className="">
      <header className="bg-[url(/images/header-hero.jpg)] min-h-[70vh] w-full bg-center bg-cover">
        <div className="bg-black/30 backdrop-grayscale-0 h-full w-full ">
          <div className="flex items-center justify-between max-w-[70vw] mx-auto py-6">
            <img src={logo} alt="logo" className="size-20 object-contain" />
            <div className="flex items-center gap-10">
              <div>
                {menu.map((item, index) => (
                  <a
                    key={index}
                    href={item.link}
                    className="text-white hover:text-yellow-300 mx-4 text-xl"
                  >
                    {item.title}
                  </a>
                ))}
              </div>
              <button className="border border-white hover:bg-yellow-400  cursor-pointer text-white py-3 px-9 rounded">
                +221 76 124 10 31
              </button>
            </div>
          </div>
          <div className="space-y-5 flex flex-col items-center justify-center text-center mt-20">
            <h1 className="text-5xl flex flex-col text-white">
              <span>we all love</span>{" "}
              <span className="text-[120px] font-medium">nature</span>
            </h1>
            <p className="text-white">
              Look deep into nature, and you will <br /> understand everything
              better.
            </p>
            <button className="bg-yellow-300 mt-5 hover:bg-yellow-400 cursor-pointer text-black py-3 px-9 rounded">
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* section Services */}
      <section className="my-25 max-w-[70vw] mx-auto">
        
        <div className="space-y-6">
          <h2 className="text-5xl text-green-800 text-center">Our Services</h2>
          <div className="w-28 h-1 bg-amber-300 mx-auto" />
        </div>



        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg overflow-hidden">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-150 object-cover"
              />
              <div className="p-6">
                <h3 className="text-5xl text-green-800 zeyada-regular">{service.title}</h3>
                <p className="mt-2 text-gray-600 leading-7">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* section testimonials */}
      <section className="my-25 bg-yellow-50  py-25">
        <div className="max-w-4xl mx-auto text-center space-y-8 px-6">
          <div className="flex justify-center">
            <FaQuoteLeft className="text-5xl text-gray-300" />
          </div>

          <p className="text-6xl leading-20 font-light text-green-800 zeyada-regular">
            “Original and with an innate understanding of their customer’s
            needs, the team at Love Nature are always a pleasure to work with.”
          </p>
          <div className="">
            <div className="size-16 mb-3 bg-black rounded-full mx-auto" />
            <h4 className="text-xl  font-semibold">Latyr SENE</h4>
            <p>Web Developper</p>
          </div>
        </div>
      </section>

      {/* section about */}
      <section className="my-25 max-w-[70vw] mx-auto flex justify-between gap-16 items-center">
        <div className="space-y-5 w-1/2">
          <h3 className="text-2xl font-light capitalize">about</h3>
          <h2 className="text-5xl text-green-800 leading-14 zeyada-regular">
            Tell website visitors who you are and why they should choose your
            business.
          </h2>
          <p className="leading-8">
            Lorem ipsum dolor sit amet consectetur adipiscing elit urna lacus
            blandit fames, et himenaeos scelerisque purus ridiculus nunc orci
            lacinia proin class hac, congue platea conubia leo mi diam nullam
            tortor risus pellentesque. Dui suscipit accumsan ad aenean mi metus
            praesent risus, curabitur lacinia auctor magna quisque maecenas
            eleifend, bibendum nulla ante habitasse enim vehicula inceptos.
            Ligula condimentum fames blandit enim tempor eu, facilisis mauris
            curae malesuada class dapibus, nunc cursus venenatis orci faucibus.
            Donec gravida fermentum euismod ultricies convallis vivamus hac
            vehicula, netus sociosqu diam curae porttitor sodales neque primis,
            feugiat enim aptent varius nam .
          </p>
          <button className="border hover:border-yellow-400 hover:text-yellow-400 cursor-pointer py-3 px-9 rounded">
            Find Out More
          </button>
        </div>

        <img
          className="w-1/2 h-full object-cover rounded-lg"
          src={leaf}
          alt="about"
        />
      </section>

      {/* section question */}

      <section className="bg-[url(/images/footer-hero-big.jpg)] h-[50vh] w-full bg-center bg-cover">
        <div className="bg-white/20 backdrop-grayscale-0 h-full w-full gap-8 flex flex-col text-center items-center justify-center ">
          <h1 className="text-7xl flex flex-col text-green-800">QUESTIONS ?</h1>
          <p className="text-green-800">
            Whether you’re curious about features, a free trial, <br /> or even
            press, we’re here to answer any questions.
          </p>
          <button className="bg-yellow-300 hover:bg-yellow-400 cursor-pointer text-black py-3 px-9 rounded">
            Let's Talk Now
          </button>
        </div>
      </section>

      {/* section contact */}
      <section className="my-5 max-w-[70vw] mx-auto flex items-center justify-between">
        <div>
          {menu.map((item, index) => (
            <a
              key={index}
              href={item.link}
              className=" hover:text-yellow-300 mx-4"
            >
              {item.title}
            </a>
          ))}
        </div>
        <img src={logoGreen} alt="logo" className="size-16 object-contain" />
        <p>Love Nature by Latyr</p>
      </section>
    </body>
  );
}

export default App;
