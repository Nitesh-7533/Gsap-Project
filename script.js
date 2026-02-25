function page1Animation() {
  var tl = gsap.timeline();

  tl.from("nav h1 , nav h4 , nav button", {
    y: -40,
    opacity: 0,
    delay: 0.5,
    duration: 0.7,
    stagger: 0.2,
  });

  tl.from(".center-part1 h1 ", {
    x: -300,
    opacity: 0,
    duration: 0.4,
  });

  tl.from(".center-part1 p ", {
    x: -200,
    opacity: 0,
    duration: 0.4,
  });

  tl.from(".center-part1 button ", {
    opacity: 0,
    duration: 0.4,
  });

  tl.from(
    ".center-part2 img ",
    {
      x: 500,
      opacity: 0,
      duration: 0.4,
    },
    "-=0.5",
  );

  tl.from(".section1bottom img ", {
    y: 200,
    opacity: 0,
    duration: 0.3,
    stagger: 0.15,
    scrollTrigger: {
      trigger: ".section1bottom ",
      scroller: "body",
      // markers: true,
      start: "top 70%",
      end: "bottom 60%",
      scrub: 0.1,
    },
  });
}
page1Animation();

function page2Animation() {
  var tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: ".section2",
      scroller: "body",
      // markers: true,
      start: "top 50%",
      scrub: 2,
      end: "top 0",
    },
  });

  tl2.from(".services", {
    y: 30,
    opacity: 0,
  });

  tl2.from(
    ".elem.line1.left",
    {
      x: -300,
      opacity: 0,
      duration: 0.8,
    },
    "elem",
  );

  tl2.from(
    ".elem.line1.right",
    {
      x: 300,
      opacity: 0,
      duration: 0.8,
    },
    "elem",
  );

  tl2.from(
    ".elem.line2.left",
    {
      x: -300,
      opacity: 0,
      duration: 0.8,
    },
    "right2",
  );

  tl2.from(
    ".elem.line2.right",
    {
      x: 300,
      opacity: 0,
      duration: 0.8,
    },
    "right2",
  );
}
page2Animation();
