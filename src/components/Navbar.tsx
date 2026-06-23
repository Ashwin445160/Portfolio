import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger);

export let smoother: {
  paused: (state?: boolean) => boolean | void;
  scrollTop: (val?: number) => number | void;
  scrollTo: (target: any, smooth?: boolean, position?: string) => void;
};

const Navbar = () => {
  useEffect(() => {
    let isPaused = true;
    document.body.style.overflowY = "hidden"; // Start paused

    smoother = {
      paused: (state?: boolean) => {
        if (state !== undefined) {
          isPaused = state;
          if (state) {
            document.body.style.overflowY = "hidden";
          } else {
            document.body.style.overflowY = "auto";
          }
        } else {
          return isPaused;
        }
      },
      scrollTop: (val?: number) => {
        if (val !== undefined) {
          window.scrollTo({ top: val });
        } else {
          return window.scrollY;
        }
      },
      scrollTo: (target: any, smooth?: boolean, _position?: string) => {
        if (typeof target === "number") {
          window.scrollTo({ top: target, behavior: smooth ? "smooth" : "auto" });
          return;
        }
        let targetEl: HTMLElement | null = null;
        if (typeof target === "string") {
          targetEl = document.querySelector(target);
        } else if (target instanceof HTMLElement) {
          targetEl = target;
        }
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
        }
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
      document.body.style.overflowY = "auto";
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
