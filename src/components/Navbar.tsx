import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import Lenis from "lenis";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger);

export let smoother: {
  paused: (state?: boolean) => boolean | void;
  scrollTop: (val?: number) => number | void;
  scrollTo: (target: any, smooth?: boolean, position?: string) => void;
};

const Navbar = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const rafHandler = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafHandler);
    gsap.ticker.lagSmoothing(0);

    let isPaused = true;
    lenis.stop(); // Start paused

    smoother = {
      paused: (state?: boolean) => {
        if (state !== undefined) {
          isPaused = state;
          if (state) {
            lenis.stop();
          } else {
            lenis.start();
          }
        } else {
          return isPaused;
        }
      },
      scrollTop: (val?: number) => {
        if (val !== undefined) {
          lenis.scrollTo(val, { immediate: true });
        } else {
          return lenis.scroll;
        }
      },
      scrollTo: (target: any, smooth?: boolean, _position?: string) => {
        lenis.scrollTo(target, { immediate: !smooth });
      },
    };

    smoother.scrollTop(0);

    let links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      let element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          let elem = e.currentTarget as HTMLAnchorElement;
          let section = elem.getAttribute("data-href");
          if (section) {
            smoother.scrollTo(section, true, "top top");
          }
        }
      });
    });

    const resizeHandler = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", resizeHandler);

    return () => {
      gsap.ticker.remove(rafHandler);
      lenis.destroy();
      window.removeEventListener("resize", resizeHandler);
    };
  }, []);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          Ashwin Raj
        </a>
        <a
          href="mailto:ar6936376@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          ar6936376@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
