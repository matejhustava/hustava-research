$(document).ready(function() {
  var magnifPopup = function() {
    $('.popup-image').magnificPopup({
      type: 'image',
      removalDelay: 300,
      mainClass: 'mfp-with-zoom',
      gallery:{
        enabled:true
      },
      zoom: {
        enabled: true,

        duration: 300,
        easing: 'ease-in-out',

        opener: function(openerElement) {
        return openerElement.is('img') ? openerElement : openerElement.find('img');
        }
      }
    });

    $('.popup-calendar').magnificPopup({
      type: 'iframe',
      removalDelay: 200,
      mainClass: 'mfp-calendar-popup',
      iframe: {
        markup: '<div class="mfp-iframe-scaler"><button title="%title%" type="button" class="mfp-close">&times;</button><iframe class="mfp-iframe" title="Book a call with Hustava Research" frameborder="0" allowfullscreen></iframe></div>',
        srcAction: 'iframe_src'
      }
    });
  };
  
  // Call the functions 
  magnifPopup();

});