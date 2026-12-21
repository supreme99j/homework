export const productSlider = () => {
  new Swiper(".product__slider", {

    direction: "vertical",
    slidesPerView: "auto",
    centeredSlides: true,
    loop: false,
    mousewheel: {
      forceToAxis: true,
    },
    pagination: {
      el: '.product__slider-pagination',
      clickable: true,
      renderBullet: function (index, className) {
        return '<span class="' + className + '">' + (index + 1) + '</span>';
      },
    },
  });
};