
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

    // RESEARCH PROJECT DETAILS
    $(function(){
      var projects = {
        'biometric-yes-no': {
          paperUrl: 'https://econjournals.com/index.php/irmm/article/view/18817',
          authors: ['Marta Hustava Sipulova', 'Janka Taborecka', 'Henrieta Valova'],
          summary: 'This draft overview explores the situations in which customers may welcome biometric technology, alongside the concerns that can make them hesitate. It considers how convenience, trust, privacy, and the context of use can shape acceptance. The final summary will be updated with the paper’s methods and findings.'
        },
        'biometric-pros-cons': {
          paperUrl: 'https://czasopisma.uksw.edu.pl/index.php/seb/article/view/14196',
          authors: ['Barbora Baďurová', 'Marta Húšťava Šipulová'],
          summary: 'This draft overview looks at biometric technology from a customer perspective, balancing potential benefits such as speed and ease of use with questions around privacy, security, and control over personal data. The final summary will be updated with the paper’s methods and findings.'
        },
        'sustainable-fashion': {
          paperUrl: 'https://www.economics-sociology.eu/?1084,en_consumers-preferences-for-clothing-purchases-in-the-context-of-the-circular-economy-principles',
          authors: ['Simona Bartosova', 'Zlatica Fulajtarova', 'Zdenka Musova', 'Marta Hustava Sipulova', 'Gabriela Pajtinkova Bartakova'],
          summary: 'This draft overview considers the motivations and barriers that may influence people’s choices around sustainable clothing. It introduces questions about values, perceived quality, price, and everyday shopping habits. The final summary will be updated with the paper’s methods and findings.'
        }
      };
      var dialog = document.getElementById('project-dialog');

      if (!dialog) {
        return;
      }

      var title = document.getElementById('project-dialog-title');
      var authors = document.getElementById('project-dialog-authors');
      var authorsDisclosure = dialog.querySelector('.project-authors');
      var readingTime = document.getElementById('project-dialog-reading-time');
      var paperLink = document.getElementById('project-dialog-paper-link');
      var paperPlaceholder = document.getElementById('project-dialog-paper-placeholder');
      var summary = document.getElementById('project-dialog-summary');
      var closeButton = dialog.querySelector('.project-dialog-close');
      var previouslyFocused;

      document.querySelectorAll('.projects-card').forEach(function(card){
        card.addEventListener('click', function(){
          var project = projects[card.dataset.projectId];

          if (!project) {
            return;
          }

          previouslyFocused = card;
          title.textContent = card.querySelector('.projects-title').textContent;
          authors.textContent = project.authors.join(', ');
          authorsDisclosure.open = false;
          readingTime.textContent = '4 min read (estimated)';
          summary.textContent = project.summary;
          paperLink.hidden = !project.paperUrl;
          paperPlaceholder.hidden = Boolean(project.paperUrl);
          if (project.paperUrl) {
            paperLink.href = project.paperUrl;
          } else {
            paperLink.removeAttribute('href');
          }
          dialog.showModal();
        });
      });

      closeButton.addEventListener('click', function(){
        dialog.close();
      });

      dialog.addEventListener('keydown', function(event){
        if (event.key === 'Escape') {
          event.preventDefault();
          dialog.close();
        }
      });

      dialog.addEventListener('click', function(event){
        if (event.target === dialog) {
          dialog.close();
        }
      });

      dialog.addEventListener('close', function(){
        if (previouslyFocused) {
          previouslyFocused.focus();
        }
      });
    });
    
  })(window.jQuery);


