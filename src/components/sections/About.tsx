import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import AnimatedTitle from "../ui/AnimatedTitle.tsx";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  useGSAP(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    clipAnimation.to(".mask-clip-parallel", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
    });
    clipAnimation.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
    });
  });

  return (
    <div id="about" className="min-h-screen w-screen">
      <div className="relative mb-8 mt-36 flex flex-col items-center gap-5">
        <h2 className="font-general text-sm uppercase md:text-[20px]">
          Welcome to MetaSwing
        </h2>

        <AnimatedTitle
          title="Disc<b>o</b>ver the world's <br /> largest shared <b>a</b>dventure"
          containerClass="mt-5 !text-black text-center"
        />

        <div className="about-subtext">
          <p className="font-circular-web font-bold">
            Swing into the Metaverse. Collect. Play. Conquer
          </p>
          <p>
            MetaSwing unites every player from countless games and platforms
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center absolute left-0 top-0 size-64 object-cover ">
        <img src="img/about-stone.webp" />
      </div>

      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-parallel mask-clip-path rounded-xl border-2 border-black about-image">
          <img
            src="img/about.webp"
            alt="Background"
            className="absolute left-0 top-0 size-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};
export default About;
