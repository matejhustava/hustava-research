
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
          summary: '<p>Fingerprint logins are now everyday, but would customers accept biometrics in your hospital, your office, or your store? We surveyed 615 adults in Slovakia (2023–2024) to find out which uses of biometrics they welcome and which they resist.</p><h3>Key findings</h3><ul><li><strong>Personal devices come first.</strong> Unlocking phones and computers is by far the most accepted use.</li><li><strong>Healthcare, travel, and the workplace come next.</strong> Respondents ranked patient identification, airport screening, and workplace attendance systems among the most acceptable uses.</li><li><strong>Retail is the hardest sell.</strong> Using biometrics in shopping malls for personalized ads was the least accepted of the 11 uses tested. Unlocking the front door at home and hotel services also ranked low.</li><li><strong>Banking sits in the middle.</strong> Biometric access to payments and mobile banking is neither embraced nor rejected.</li><li><strong>Customers know the basics.</strong> Fingerprints, facial recognition, and signatures are the methods people know and use most. Vein and iris methods are largely unfamiliar.</li></ul><h3>Before you invest in biometric solutions</h3><p>Whether customers accept biometrics depends on where you use it, not only on how good the technology is. Acceptance is highest where the benefit is personal and obvious, and perceived risk is low, like unlocking a phone. It is lowest where biometrics serves the business rather than the customer, like targeted advertising. Our study shows where acceptance is high or low. Research tailored to your customers can reveal why, and what it would take to win them over.</p><p><em>Selected findings from an extensive study of consumer behavior.</em></p><p class="project-dialog-source"><strong>Source:</strong> Hustava Sipulova, M., Taborecka, J., &amp; Valova, H. (2025). Exploring perceptions and utilization of biometric technologies from consumer perspective. <em>International Review of Management and Marketing, 15</em>(3), 391–397. <a href="https://doi.org/10.32479/irmm.18817" target="_blank" rel="noopener noreferrer">https://doi.org/10.32479/irmm.18817</a>. Licensed under CC BY 4.0. Summary written in my own words.</p>'
        },
        'biometric-pros-cons': {
          paperUrl: 'https://czasopisma.uksw.edu.pl/index.php/seb/article/view/14196',
          authors: ['Barbora Badurova', 'Marta Hustava Sipulova'],
          summary: '<p>Why do customers welcome biometrics, and what makes them hesitate? We asked 615 adults in Slovakia (2023–2024) what they see as the main benefits and drawbacks of biometric technology.</p><h3>Key findings</h3><ul><li><strong>Convenience wins, not security.</strong> The most valued benefits are convenience, no passwords to remember (64%), faster login (59%), and control over who gets access (57%). Better security ranks fifth (41%).</li><li><strong>The biggest worry is reliability, not privacy.</strong> The top concern is scanners that fail or make errors (46%). Theft and misuse of personal data come second (40%), followed by fear that the system will not recognize you if your body changes (38%).</li><li><strong>Cost is not the main barrier.</strong> About one in five respondents named high costs (22%); fewer mentioned limited use for people with disabilities (19%).</li><li><strong>The environmental picture is mixed.</strong> Biometrics can reduce paper, plastic cards, and keys, but devices, energy use, and data centers add to e-waste and emissions.</li></ul><h3>Before you invest in biometric solutions</h3><p>Customers judge biometrics mainly on whether they make life easier and whether they work every time. The central issue is reliability: a system that rejects a valid fingerprint at the door may damage trust more than privacy fears do. Before rollout, it pays to know what your own customers expect and what would put them off.</p><p><em>Selected findings from an extensive study of consumer behavior.</em></p><p class="project-dialog-source"><strong>Source:</strong> Húšťava Šipulová, M., &amp; Baďurová, B. (2025). Biometric technologies from the anthropocentric and nonanthropocentric perspective. <em>Studia Ecologiae et Bioethicae, 23</em>(1), 39–50. <a href="https://doi.org/10.21697/seb.5824" target="_blank" rel="noopener noreferrer">https://doi.org/10.21697/seb.5824</a>. Licensed under CC BY-ND 4.0. Summary written in my own words.</p>'
        },
        'sustainable-fashion': {
          paperUrl: 'https://www.economics-sociology.eu/?1084,en_consumers-preferences-for-clothing-purchases-in-the-context-of-the-circular-economy-principles',
          authors: ['Simona Bartosova', 'Zlatica Fulajtarova', 'Zdenka Musova', 'Marta Hustava Sipulova', 'Gabriela Pajtinkova Bartakova'],
          summary: '<p>Do people who care about the environment actually buy more sustainable clothing? In late 2022, we surveyed 743 adults in Slovakia (aged 18–65) about their attitudes toward the environment and how they buy and dispose of clothes.</p><h3>Key findings</h3><ul><li><strong>Good intentions, poor follow-through.</strong> Nearly 80% said they were willing to buy green or recycled products, and around 65% said they would pay more for them. Far fewer actually buy sustainable clothing: only about a quarter said they buy clothes with a sustainability label or certificate, and willingness to buy green products was only weakly linked to actually buying them.</li><li><strong>Interest in the environment goes with greener behavior.</strong> People who care about environmental issues are more likely to take part in eco-friendly activities, to be willing to buy green products, and to be willing to pay extra for them. The links with age and gender are much weaker.</li><li><strong>Income matters less than you might think.</strong> Household income had only a very weak link to willingness to buy or pay for green products. We found no link between income and actually buying certified sustainable clothing.</li><li><strong>Consumers do not look for information.</strong> About 39% say there is not enough information about eco-friendly textiles, the most common answer. Yet over 70% do not actively look for it. Lack of information (40%) and distrust of health and safety (38%) are the most common reasons people would hesitate to buy clothes made from recycled materials. Price was hardly mentioned (about 1%).</li><li><strong>Old clothes get a second life.</strong> Only a quarter of respondents throw clothes in the bin. Most pass them on to family and friends (65%) or donate them to charity (63%), and about a fifth sell them. Swapping, renting, and upcycling are still rare.</li></ul><h3>Why it matters</h3><p>The willingness is there, but the information is not. Clear communication about quality, durability, and health and safety could help turn good intentions into purchases.</p><p>That is how Slovak consumers see it. What about yours?</p><p><em>Selected findings from an extensive study of consumer behavior.</em></p><p class="project-dialog-source"><strong>Source:</strong> Bartosova, S., Fulajtarova, Z., Musova, Z., Hustava Sipulova, M., &amp; Pajtinkova Bartakova, G. (2025). Consumers’ preferences for clothing purchases in the context of the circular economy principles. <em>Economics and Sociology, 18</em>(1), 248–261. <a href="https://doi.org/10.14254/2071-789X.2025/18-1/13" target="_blank" rel="noopener noreferrer">https://doi.org/10.14254/2071-789X.2025/18-1/13</a>. Licensed under CC BY 4.0. Summary written in my own words.</p>'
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
      var contactButton = document.getElementById('project-dialog-cta');
      var contactForm = document.getElementById('project-dialog-form');
      var contactSection = dialog.querySelector('.project-dialog-contact');
      var contactStatus = document.getElementById('project-dialog-form-status');
      var thankYou = document.getElementById('project-dialog-thank-you');
      var contactHeading = contactSection.querySelector('h3');
      var previouslyFocused;

      contactButton.addEventListener('click', function(){
        contactButton.hidden = true;
        contactForm.hidden = false;
        var firstField = contactForm.querySelector('input[name="name"]');
        firstField.focus({ preventScroll: true });
        contactSection.querySelector('h3').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });

      contactForm.addEventListener('submit', async function(event){
        event.preventDefault();
        var submitButton = contactForm.querySelector('button[type="submit"]');
        submitButton.disabled = true;
        contactStatus.hidden = false;
        contactStatus.textContent = 'Sending…';

        try {
          var response = await fetch(contactForm.action, {
            method: 'POST',
            headers: { Accept: 'application/json' },
            body: new FormData(contactForm)
          });
          var result = await response.json();

          if (response.ok && result.ok) {
            contactForm.reset();
            contactForm.hidden = true;
            contactButton.hidden = true;
            contactStatus.hidden = true;
            thankYou.hidden = false;
            contactHeading.hidden = true;
            thankYou.querySelector('h3').focus();
          } else if (response.status === 429) {
            contactStatus.textContent = 'Too many messages were sent. Please wait a moment and try again.';
          } else if (response.status === 422 && result.error === 'consent_required') {
            contactStatus.textContent = 'Please provide the required consent and try again.';
          } else {
            contactStatus.textContent = 'We could not send your message. Please try again later.';
          }
        } catch (error) {
          contactStatus.textContent = 'We could not send your message. Please check your connection and try again.';
        } finally {
          submitButton.disabled = false;
        }
      });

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
          var previousSource = dialog.querySelector('.project-dialog-source');
          if (previousSource) {
            previousSource.remove();
          }
          summary.innerHTML = project.summary.replace(/<p><em>Selected findings from an extensive study of consumer behavior\.<\/em><\/p>/, '');
          var source = summary.querySelector('.project-dialog-source');
          if (source) {
            contactSection.after(source);
          }
          paperLink.hidden = !project.paperUrl;
          paperPlaceholder.hidden = Boolean(project.paperUrl);
          contactButton.hidden = false;
          contactForm.hidden = true;
          contactStatus.hidden = true;
          contactStatus.textContent = '';
          thankYou.hidden = true;
          contactHeading.hidden = false;
          if (project.paperUrl) {
            paperLink.href = project.paperUrl;
          } else {
            paperLink.removeAttribute('href');
          }
          dialog.scrollTop = 0;
          dialog.showModal();
          window.requestAnimationFrame(function(){
            dialog.scrollTop = 0;
          });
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


