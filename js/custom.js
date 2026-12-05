
  (function ($) {
  
  "use strict";

    // PRE LOADER
    $(window).load(function(){
      $('.preloader').fadeOut(1000); // set duration in brackets    
    });

    // CUSTOM LINK
    $('.custom-link').click(function(){
    var el = $(this).attr('href');
    var elWrapped = $(el);
    var header_height = $('.navbar').height() + 10;

    scrollToDiv(elWrapped,header_height);
    return false;

    function scrollToDiv(element,navheight){
      var offset = element.offset();
      var offsetTop = offset.top;
      var totalScroll = offsetTop-navheight;

      $('body,html').animate({
      scrollTop: totalScroll
      }, 300);
  }
});

    // ROTATING INSIGHTS
    $(function(){
      var insights = [
        {
          title: 'Know what customers value',
          text: 'Research reveals the needs, motivations, and barriers behind customer choices, helping you make decisions with confidence.'
        },
        {
          title: 'Make better adoption decisions',
          text: 'Understand what encourages people to try new technology, what holds them back, and what helps adoption last.'
        },
        {
          title: 'Turn AI use into insight',
          text: 'See how employees use AI in their daily work and identify the opportunities, concerns, and support they need.'
        },
        {
          title: 'Find the story in your data',
          text: 'Bring customer research and behavioral data together to uncover practical opportunities for growth.'
        }
      ];
      var insightIndex = 0;
      var insightBody = document.getElementById('insight-body');
      var insightCounter = document.getElementById('insight-counter');
      var previousButton = document.getElementById('insight-previous');
      var nextButton = document.getElementById('insight-next');
      var rotationTimer;

      if (!insightBody) {
        return;
      }

      function showInsight(index) {
        insightIndex = index;
        var insight = insights[insightIndex];

        document.getElementById('insight-title').textContent = insight.title;
        document.getElementById('insight-text').textContent = insight.text;
        insightCounter.textContent = (insightIndex + 1) + ' / ' + insights.length;
        insightBody.classList.remove('is-changing');
        void insightBody.offsetWidth;
        insightBody.classList.add('is-changing');
      }

      function restartRotation() {
        window.clearInterval(rotationTimer);
        rotationTimer = window.setInterval(function(){
          showInsight((insightIndex + 1) % insights.length);
        }, 10000);
      }

      previousButton.addEventListener('click', function(){
        showInsight((insightIndex + insights.length - 1) % insights.length);
        restartRotation();
      });

      nextButton.addEventListener('click', function(){
        showInsight((insightIndex + 1) % insights.length);
        restartRotation();
      });

      restartRotation();
    });
    
  })(window.jQuery);


