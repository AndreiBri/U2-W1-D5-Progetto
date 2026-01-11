const main = () => {
  addEventNavbarScroll();
  addProperNavbarAnimation();
};

window.addEventListener("load", main);

let lastScrollTimeout = null;
const scrollDelayMs = 100;

const handleScrollOnFinishDelay = () => {
  const hero = document.querySelector("header > .hero"); // La tua .StayCurious
  const heroCoordinates = hero.getBoundingClientRect();

  if (heroCoordinates.bottom >= getHeaderHeight()) {
    if (existsToWhiteNavbarAnimation()) {
      removeNavbarAnimationState2();
      addNavbarAnimationState1();
    }
  } else {
    if (!existsAnyNavbarAnimation()) {
      addNavbarAnimationState2();
    } else if (existsToYellowNavbarAnimation()) {
      removeNavbarAnimationState1();
      addNavbarAnimationState2();
    }
  }
};

const handleScroll = () => {
  clearTimeout(lastScrollTimeout);
  lastScrollTimeout = setTimeout(handleScrollOnFinishDelay, scrollDelayMs);
};

const addEventNavbarScroll = () => {
  window.addEventListener("scroll", handleScroll);
};

const addProperNavbarAnimation = () => {
  const hero = document.querySelector("header > .hero");
  const heroCoordinates = hero.getBoundingClientRect();

  if (heroCoordinates.bottom < getHeaderHeight()) {
    addNavbarAnimationState2();
  }
};

const getHeaderHeight = () => {
  return document.querySelector("header > .navbar").offsetHeight;
};

// STATE 1: Hero visibile = Navbar gialla + bottone nero
const addNavbarAnimationState1 = () => {
  addToYellowNavbarAnimation();
  addToBlackButtonNavbarAnimation();
};

const removeNavbarAnimationState1 = () => {
  removeToYellowNavbarAnimation();
  removeToBlackButtonNavbarAnimation();
};

// STATE 2: Hero nascosto = Navbar bianca + bottone verde
const addNavbarAnimationState2 = () => {
  addToWhiteNavbarAnimation();
  addToGreenButtonNavbarAnimation();
};

const removeNavbarAnimationState2 = () => {
  removeToWhiteNavbarAnimation();
  removeToGreenButtonNavbarAnimation();
};

// ADD ANIMAZIONI
const addToYellowNavbarAnimation = () => {
  document.querySelector("header > .navbar").classList.add("navbar-animate-to-yellow");
};

const addToWhiteNavbarAnimation = () => {
  document.querySelector("header > .navbar").classList.add("navbar-animate-to-white");
};

const addToBlackButtonNavbarAnimation = () => {
  document.querySelector("header > .navbar button").classList.add("button-navbar-animate-to-black");
};

const addToGreenButtonNavbarAnimation = () => {
  document.querySelector("header > .navbar button").classList.add("button-navbar-animate-to-green");
};

// REMOVE ANIMAZIONI
const removeToYellowNavbarAnimation = () => {
  document.querySelector("header > .navbar").classList.remove("navbar-animate-to-yellow");
};

const removeToWhiteNavbarAnimation = () => {
  document.querySelector("header > .navbar").classList.remove("navbar-animate-to-white");
};

const removeToBlackButtonNavbarAnimation = () => {
  document.querySelector("header > .navbar button").classList.remove("button-navbar-animate-to-black");
};

const removeToGreenButtonNavbarAnimation = () => {
  document.querySelector("header > .navbar button").classList.remove("button-navbar-animate-to-green");
};

// CHECK ANIMAZIONI
const existsToWhiteNavbarAnimation = () => {
  return document.querySelector("header > .navbar").classList.contains("navbar-animate-to-white");
};

const existsToYellowNavbarAnimation = () => {
  return document.querySelector("header > .navbar").classList.contains("navbar-animate-to-yellow");
};

const existsAnyNavbarAnimation = () => {
  return existsToWhiteNavbarAnimation() || existsToYellowNavbarAnimation();
};
