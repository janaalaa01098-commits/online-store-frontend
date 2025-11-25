(function ($) {
  // USE STRICT
  "use strict";

  /* Disable Slick ADA handling to avoid errors when dots container missing */
  if (typeof $.fn.slick === 'function' && $.fn.slick.defaults) {
      $.fn.slick.defaults.accessibility = false;
  }

  // Wait for DOM to be ready
  $(document).ready(function() {
      
      /*==================================================================
      [ Slick1 ]*/
      $('.wrap-slick1').each(function(){
          var wrapSlick1 = $(this);
          var slick1 = $(this).find('.slick1');

          // Check if slick1 element exists
          if (slick1.length === 0) {
              console.warn('Slick1 element not found in wrap-slick1');
              return;
          }

          var itemSlick1 = $(slick1).find('.item-slick1');
          var layerSlick1 = $(slick1).find('.layer-slick1');
          var actionSlick1 = [];
          
          $(slick1).on('init', function(){
              var layerCurrentItem = $(itemSlick1[0]).find('.layer-slick1');

              for(var i=0; i<actionSlick1.length; i++) {
                  clearTimeout(actionSlick1[i]);
              }

              $(layerSlick1).each(function(){
                  $(this).removeClass($(this).data('appear') + ' visible-true');
              });

              for(var i=0; i<layerCurrentItem.length; i++) {
                  actionSlick1[i] = setTimeout(function(index) {
                      if (layerCurrentItem[index]) {
                          $(layerCurrentItem[index]).addClass($(layerCurrentItem[index]).data('appear') + ' visible-true');
                      }
                  },$(layerCurrentItem[i]).data('delay') || 0, i); 
              }        
          });

          // Ensure required containers exist
          var dotsContainer = $(wrapSlick1).find('.wrap-slick1-dots');
          if(dotsContainer.length === 0){
              dotsContainer = $('<div class="wrap-slick1-dots"></div>').appendTo(wrapSlick1);
          }
          
          // Ensure arrows container exists
          var arrowsContainer = $(wrapSlick1).find('.wrap-slick1-arrows');
          if(arrowsContainer.length === 0){
              arrowsContainer = wrapSlick1; // Use the main wrapper if no specific container
          }

          var showDot = itemSlick1.length > 1; // Only show dots if multiple slides

          try {
              $(slick1).slick({
                  accessibility: false, // Disable accessibility to prevent ADA errors
                  pauseOnFocus: false,
                  pauseOnHover: false,
                  slidesToShow: 1,
                  slidesToScroll: 1,
                  fade: true,
                  speed: 1000,
                  infinite: true,
                  autoplay: true,
                  autoplaySpeed: 6000,
                  arrows: true,
                  appendArrows: arrowsContainer,
                  prevArrow:'<button class="arrow-slick1 prev-slick1"><i class="zmdi zmdi-caret-left"></i></button>',
                  nextArrow:'<button class="arrow-slick1 next-slick1"><i class="zmdi zmdi-caret-right"></i></button>',
                  dots: showDot,
                  appendDots: dotsContainer,
                  dotsClass:'slick1-dots',
                  customPaging: function(slick, index) {
                      var slide = slick.$slides[index];
                      var linkThumb = $(slide).data('thumb') || '';
                      var caption = $(slide).data('caption') || '';
                      // return  '<img src="' + linkThumb + '" alt="Slide thumbnail">' +
                      //         '<span class="caption-dots-slick1">' + caption + '</span>';
                  },
              });

              $(slick1).on('afterChange', function(event, slick, currentSlide){ 
                  var layerCurrentItem = $(itemSlick1[currentSlide]).find('.layer-slick1');

                  for(var i=0; i<actionSlick1.length; i++) {
                      clearTimeout(actionSlick1[i]);
                  }

                  $(layerSlick1).each(function(){
                      $(this).removeClass($(this).data('appear') + ' visible-true');
                  });

                  for(var i=0; i<layerCurrentItem.length; i++) {
                      actionSlick1[i] = setTimeout(function(index) {
                          if (layerCurrentItem[index]) {
                              $(layerCurrentItem[index]).addClass($(layerCurrentItem[index]).data('appear') + ' visible-true');
                          }
                      },$(layerCurrentItem[i]).data('delay') || 0, i); 
                  }
              });
          } catch (error) {
              console.error('Error initializing Slick1:', error);
          }
      });

      /*==================================================================
      [ Slick2 ]*/
      $('.wrap-slick2').each(function(){
          var slick2 = $(this).find('.slick2');
          
          if (slick2.length === 0) {
              console.warn('Slick2 element not found in wrap-slick2');
              return;
          }

          try {
              slick2.slick({
                  accessibility: false, // Disable accessibility
                  slidesToShow: 4,
                  slidesToScroll: 4,
                  infinite: false,
                  autoplay: false,
                  autoplaySpeed: 6000,
                  arrows: true,
                  appendArrows: $(this),
                  prevArrow:'<button class="arrow-slick2 prev-slick2"><i class="fa fa-angle-left" aria-hidden="true"></i></button>',
                  nextArrow:'<button class="arrow-slick2 next-slick2"><i class="fa fa-angle-right" aria-hidden="true"></i></button>',  
                  responsive: [
                      {
                          breakpoint: 1200,
                          settings: {
                              slidesToShow: 4,
                              slidesToScroll: 4
                          }
                      },
                      {
                          breakpoint: 992,
                          settings: {
                              slidesToShow: 3,
                              slidesToScroll: 3
                          }
                      },
                      {
                          breakpoint: 768,
                          settings: {
                              slidesToShow: 2,
                              slidesToScroll: 2
                          }
                      },
                      {
                          breakpoint: 576,
                          settings: {
                              slidesToShow: 1,
                              slidesToScroll: 1
                          }
                      }
                  ]    
              });
          } catch (error) {
              console.error('Error initializing Slick2:', error);
          }
      });

      // Handle tab changes with error checking
      $('a[data-toggle="tab"]').on('shown.bs.tab', function (e) {
          try {
              var nameTab = $(e.target).attr('href'); 
              var slick2InTab = $(nameTab).find('.slick2');
              if (slick2InTab.length > 0 && slick2InTab.hasClass('slick-initialized')) {
                  slick2InTab.slick('reinit');
              }
          } catch (error) {
              console.error('Error reinitializing Slick2 on tab change:', error);
          }
      });      
      
      /*==================================================================
      [ Slick3 ]*/
      $('.wrap-slick3').each(function(){
          var slick3 = $(this).find('.slick3');
          
          if (slick3.length === 0) {
              console.warn('Slick3 element not found in wrap-slick3');
              return;
          }

          // Ensure required containers exist
          var arrowsContainer = $(this).find('.wrap-slick3-arrows');
          if(arrowsContainer.length === 0){
              arrowsContainer = $('<div class="wrap-slick3-arrows"></div>').appendTo(this);
          }
          
          var dotsContainer = $(this).find('.wrap-slick3-dots');
          if(dotsContainer.length === 0){
              dotsContainer = $('<div class="wrap-slick3-dots"></div>').appendTo(this);
          }

          try {
              slick3.slick({
                  accessibility: false, // Disable accessibility
                  slidesToShow: 1,
                  slidesToScroll: 1,
                  fade: true,
                  infinite: true,
                  autoplay: false,
                  autoplaySpeed: 6000,
                  arrows: true,
                  appendArrows: arrowsContainer,
                  prevArrow:'<button class="arrow-slick3 prev-slick3"><i class="fa fa-angle-left" aria-hidden="true"></i></button>',
                  nextArrow:'<button class="arrow-slick3 next-slick3"><i class="fa fa-angle-right" aria-hidden="true"></i></button>',
                  dots: true,
                  appendDots: dotsContainer,
                  dotsClass:'slick3-dots',
                  customPaging: function(slick, index) {
                      var slide = slick.$slides[index];
                      var portrait = $(slide).data('thumb') || '';
                      return '<img src="' + portrait + '" alt="Slide thumbnail"/><div class="slick3-dot-overlay"></div>';
                  },  
              });
          } catch (error) {
              console.error('Error initializing Slick3:', error);
          }
      });
  });

})(jQuery);