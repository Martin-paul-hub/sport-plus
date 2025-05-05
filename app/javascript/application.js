import "@hotwired/turbo-rails";
import "controllers";
import "bootstrap";
import WOW from 'wow.js';
import 'owl.carousel';

document.addEventListener('DOMContentLoaded', () => {
  new WOW().init();
  const owl = $("#owl-demo");
  if (owl.length > 0) {
    owl.owlCarousel({
      autoplay: true,
      autoplayTimeout: 3000,
      nav: true,
      slideSpeed: 300,
      paginationSpeed: 400,
      items: 1,
      loop: true
    });
  }
});import "bootstrap"
