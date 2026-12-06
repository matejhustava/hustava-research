$(function(){
    var $navLinks = $('.navbar-nav .nav-item .click-scroll');
    var $scrollLinks = $('.click-scroll');
    var headerOffset = 0;
    var isProgrammaticScroll = false;
    var scrollRequestId = 0;

    function setActiveLink($link) {
        $navLinks.removeClass('active').addClass('inactive');
        $link.addClass('active').removeClass('inactive');
    }

    $navLinks.addClass('inactive');
    setActiveLink($navLinks.first());

    $scrollLinks.on('click', function(e){
        var target = document.getElementById(this.hash.slice(1));
        var $link = $(this);

        if (!target) {
            return;
        }

        e.preventDefault();
        var requestId = ++scrollRequestId;
        isProgrammaticScroll = true;
        if ($link.closest('.navbar-nav').length) {
            setActiveLink($link);
        }
        $('html, body').stop(true).animate({
            scrollTop: Math.max($(target).offset().top - headerOffset, 0)
        }, 300).promise().done(function(){
            if (requestId !== scrollRequestId) {
                return;
            }

            isProgrammaticScroll = false;
            updateActiveLink();
        });
    });

    function updateActiveLink() {
        var scrollTop = $(window).scrollTop();
        var scrollPosition = scrollTop + headerOffset;
        var $activeLink = $navLinks.first();

        if (scrollTop + $(window).height() >= $(document).height() - 1) {
            setActiveLink($navLinks.last());
            return;
        }

        $navLinks.each(function(){
            var target = document.getElementById(this.hash.slice(1));

            if (target && $(target).offset().top <= scrollPosition + 1) {
                $activeLink = $(this);
            }
        });

        setActiveLink($activeLink);
    }

    $(window).on('scroll', function(){
        if (!isProgrammaticScroll) {
            updateActiveLink();
        }
    });
    updateActiveLink();
});
