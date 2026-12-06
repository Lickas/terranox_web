(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();


    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.sticky-top').addClass('shadow-sm').css('top', '0px');
        } else {
            $('.sticky-top').removeClass('shadow-sm').css('top', '-100px');
        }
    });
    
    
    // Back to top button
    $(document).ready(function() {
        // Mostrar/esconder o botão "back-to-top" ao rolar
        $(window).scroll(function() {
            if ($(this).scrollTop() > 300) {
                $('.back-to-top').fadeIn();
            } else {
                $('.back-to-top').fadeOut();
            }
        });

        // Rolagem suave ao clicar no botão "back-to-top"
        $('.back-to-top').click(function(e) {
            e.preventDefault(); // Impede o comportamento padrão do link
            $('html, body').animate({
                scrollTop: 0
            }, 600); // Tempo de rolagem ajustado para 600ms (0.6 segundos)
        });
    });


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });


    // Portfolio isotope and filter
    var portfolioIsotope = $('.portfolio-container').isotope({
        itemSelector: '.portfolio-item',
        layoutMode: 'fitRows'
    });
    $('#portfolio-flters li').on('click', function () {
        $("#portfolio-flters li").removeClass('active');
        $(this).addClass('active');

        portfolioIsotope.isotope({filter: $(this).data('filter')});
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        items: 1,
        dots: false,
        loop: true,
        nav: true,
        navText : [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ]
    });


    // Gallery carousel
    $(".gallery-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        margin: 25,
        dots: false,
        loop: true,
        nav: true,
        navText : [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ],
        responsive: {
            0:{
                items:1
            },
            576:{
                items:2
            },
            768:{
                items:3
            },
            992:{
                items:4
            },
            1200:{
                items:6
            }
        }
    });
    
})(jQuery);


(function () {
    var displays = document.querySelectorAll('.agency-display');
    if (!displays.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var messages = [
        { text: 'Feito por Oxira.Agency', highlight: 'Oxira.Agency', className: 'agency-name' },
        { text: 'Websites desde 25€/mês', highlight: '25€/mês', className: 'agency-price' }
    ];
    var characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    var current = 0;

    function show(message) {
        displays.forEach(function (display) {
            display.textContent = '';
            var start = message.text.indexOf(message.highlight);
            Array.from(message.text).forEach(function (character, index) {
                var letter = document.createElement('span');
                letter.className = 'agency-letter';
                if (index >= start && index < start + message.highlight.length) letter.classList.add(message.className);
                letter.textContent = character === ' ' ? ' ' : characters[Math.floor(Math.random() * characters.length)];
                display.appendChild(letter);
                if (character === ' ') return;
                var ticks = 0;
                var timer = window.setInterval(function () {
                    letter.classList.remove('flipping');
                    void letter.offsetWidth;
                    letter.classList.add('flipping');
                    letter.textContent = ++ticks > 3 ? character : characters[Math.floor(Math.random() * characters.length)];
                    if (ticks > 3) window.clearInterval(timer);
                }, 70 + index * 6);
            });
        });
    }
    window.setInterval(function () {
        current = (current + 1) % messages.length;
        show(messages[current]);
    }, 5000);
})();
