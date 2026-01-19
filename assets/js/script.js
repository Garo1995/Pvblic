$(document).ready(function () {
    $(".phone").mask('+7 (999)-999-99-99');
    $(".mas-data").mask('99.99.9999');


    function hoverSliderImages() {
        let sliders = document.getElementsByClassName('P-hover-slider-js')
        if(sliders.length){
            for(let i = 0; i<sliders.length; i++){

                const imageShowBlock = sliders[i].querySelector('.P-show-image-block-js')
                const imageShowBlockImage = sliders[i].querySelector('.P-show-image-block-js img')
                const dotsBlock = sliders[i].querySelector('.P-showed-images-dots')
                const hiddenImages = sliders[i].querySelectorAll('.hidden-photo-list img')
                imageShowBlockImage.src = hiddenImages[0].src

                for(let j = 0; j<hiddenImages.length; j++){
                    const hovered_tag = document.createElement('div')
                    const dots_tag = document.createElement('span')
                    dots_tag.classList.add('p-dots-images')
                    hovered_tag.classList.add('P-hovered-tag')
                    hovered_tag.style.width = 100/ hiddenImages.length + '%'


                    dotsBlock.append(dots_tag)
                    imageShowBlock.append(hovered_tag)


                    hovered_tag.addEventListener('mouseover', ()=>{
                        for(let k = 0; k< dotsBlock.children.length; k++){
                            dotsBlock.children[k].classList.remove('P-active-dot')
                        }
                        dotsBlock.children[j].classList.add('P-active-dot')

                        imageShowBlockImage.src = hiddenImages[j].src
                    })
                }
                imageShowBlock.addEventListener('mouseleave', ()=>{
                    for(let k = 0; k< dotsBlock.children.length; k++){
                        dotsBlock.children[k].classList.remove('P-active-dot')
                    }
                    imageShowBlockImage.src = hiddenImages[0].src
                    dotsBlock.children[0].classList.add('P-active-dot')
                })
                dotsBlock.children[0].classList.add('P-active-dot')
            }

        }
    }


    hoverSliderImages()

});

//  ================ -menu-click-start- ================


$(document).ready(function () {
    var time = 0;
    $('.open-menu').on('click', function () {
        $(this).toggleClass('close-menu');
        if ($(this).hasClass('close-menu')) {
            $('.menu-cnt').addClass('transition-menu');
            $('.menu-header-mobile').css({'width': '100%', transition: '0.3s'});
            $('body').addClass('body_fix');
        } else {
            $('.menu-cnt').addClass('menu-width');
            $('body').removeClass('body_fix');
            $('.menu-cnt').removeClass('transition-menu');
            time = 0;
        }

    });
    $('.for-mobile-bg').on('click', function () {
        if ($('.open-menu').hasClass('close-menu')) {
            $('.open-menu').removeClass('close-menu')
        }
        $('.menu-cnt').removeClass('transition-menu');
        $('.menu-cnt').css({width: '0%!important'});
        $('body').removeClass('body_fix');
        time = 0;
    })
});

//  ================ -menu-click-end- ================

$('.open_modal').on('click', function (e) {
    $('body').css({"overflow": "hidden"});

    var attr = $(this).attr('data-val');
    var modal = $('#' + attr);
    let isCopyText = $(this).attr('data-is-copy-text');
    if (isCopyText) {
        $('.add-text-btn')[0].innerText = $(this)[0].innerText;
    }
    modal.removeClass('out');
    modal.fadeIn();
    e.stopPropagation()
})

$('.close').on('click', function () {
    $('body').css({"overflow": "unset"});
    var prt = $(this).parents('.modal');
    prt.addClass('out')
    setTimeout(function () {
        prt.fadeOut();
    }, 100);

});
$('.close_this').on('click', function () {
    $('body').css({"overflow": "unset"});

    var prt = $(this).parents('.modal');
    prt.addClass('out');
    setTimeout(function () {
        prt.fadeOut();
    }, 100)

});
$(window).on('click', function (event) {
    $('body').css({"overflow": "unset"});
    $('.modal').each(function () {
        var gtattr = $(this).attr('id');
        var new_mod = $('#' + gtattr);
        var md_cnt = $(new_mod).find('.modal-content');

        if (event.target === $(md_cnt)[0]) {
            setTimeout(function () {
                $(new_mod).addClass('out');
                $(new_mod).fadeOut()

            }, 100)
        }
        if (event.target === this) {
            setTimeout(function () {
                $(new_mod).addClass('out');
                $(new_mod).fadeOut()

            }, 100)

        }
    })
});

$('.open-submenu>a').on('click', function (e) {
    $(this).parent().toggleClass('submenu__active');
    e.stopPropagation();
});

$('.submenu').on('click', function (e) {
    e.stopPropagation();
});

$('.go-back').on('click', function () {
    $('.open-submenu').removeClass('submenu__active');
});

$(window).on('click', function (e) {
    let menuSort = $('.open-submenu');
    if (e.target !== menuSort) {
        menuSort.removeClass('submenu__active');
    }
});

$(document).ready(function () {
    $('.popup-youtube, .popup-vimeo, .popup-gmaps').magnificPopup({
        disableOn: 700,
        type: 'iframe',
        mainClass: 'mfp-fade',
        removalDelay: 160,
        preloader: false,
        fixedContentPos: false
    });
});


var swiper = new Swiper(".collection__slider", {
    slidesPerView: 1,
    loop: true,
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});




$('.cont__cifr').on('click', function () {
    $(this).toggleClass('cont-cifr__fon');
});



$('.pers__proc').on('click', function () {
    $(this).parent().toggleClass('pers__proc__active');
    $('.pers__processing').addClass('pers__processing__act');
});

$('.open__inp__card').on('click', function () {
    $(this).parent().toggleClass('open__card__active');
});


$('.load__more__op').on('click', function () {
    $(this).addClass('load__more__remove');
    $('.inspiration__photo').removeClass('open__click');
});

$('.block-table-size span').on('click', function (e) {
    $(this).parent().toggleClass('show-catalog-sort-act');
    e.stopPropagation()
});

$('.table-size-drop ul li').on('click', function () {
    var text_in = $('.show-catalog-sort-act span').html();
    let selected_text = $(this).html();
    $('.show-catalog-sort-act span').html(selected_text);
    $(this).html(text_in)
    $('.block-table-size').removeClass('show-catalog-sort-act');
});

$(window).on('click', function (e) {
    let menuSort = $('.block-table-size');
    if (e.target !== menuSort) {
        menuSort.removeClass('show-catalog-sort-act')
    }
});


$('.insp__icon').on('click', function (e) {
    $('.insp__mark').removeClass('insp__act');
    $(this).parent().toggleClass('insp__act');
    e.stopPropagation()
});
$('.insp__mark').on('click', function (e) {
    e.stopPropagation()
});

$(window).on('click', function (e) {
    let menuSort = $('.insp__mark');
    if (e.target !== menuSort) {
        menuSort.removeClass('insp__act')
    }
});




$('.open_checkout').on('click', function (e) {
    $('.popup-checkout').toggleClass('popup-checkout__open');
    $('body').toggleClass('fon__body');
    e.stopPropagation()
});

$('.close__popup').on('click', function () {
    $('.popup-checkout__width').parent().removeClass('popup-checkout__open');
    $('body').removeClass('fon__body');

});
$('body').on('click', function () {
    $('.popup-checkout').removeClass('popup-checkout__open');
    $('body').removeClass('fon__body');

});
$('.popup-checkout').on('click', function (e) {
    e.stopPropagation()
});

$(window).on('click', function (e) {
    let menuSort = $('.popup-checkout');
    if (e.target !== menuSort) {
        menuSort.removeClass('popup-checkout__open')
    }
});





$('.open__addisson').on('click', function (e) {
    $('.pop-addisson').toggleClass('popup-checkout__open');
    $('body').toggleClass('fon__body');
    e.stopPropagation()
});
$('.op__for__bod').on('click', function (e) {
    $('body').toggleClass('fon__body');
});


$('body').on('click', function () {
    $('.pop-addisson').removeClass('popup-checkout__open');
    $('body').removeClass('fon__body');
});
$('.pop-addisson').on('click', function (e) {
    e.stopPropagation()
});

$(window).on('click', function (e) {
    let menuSort = $('.pop-addisson');
    if (e.target !== menuSort) {
        menuSort.removeClass('popup-checkout__open')
    }
});



$('.open-collection').on('click', function (e) {
    $('.popup-checkout').toggleClass('popup-checkout__open');
    $('body').toggleClass('fon__body');
    e.stopPropagation()

});

$('.plus__mod').on('click', function (e) {
    $('.popup-vent').toggleClass('popup-checkout__open');
    $('body').toggleClass('fon__body');
    e.stopPropagation()

});
$('.popup-vent').on('click', function (e) {
    e.stopPropagation()
});
$('body').on('click', function () {
    $('.popup-vent').removeClass('popup-checkout__open');
    $('body').removeClass('fon__body');

});


$('.open__cnt').on('click', function (e) {
    $('.popup-tkn').toggleClass('popup-checkout__open');
    $('body').toggleClass('fon__body');
    e.stopPropagation()

});
$('.popup-tkn').on('click', function (e) {
    e.stopPropagation()
});
$('body').on('click', function () {
    $('.popup-tkn').removeClass('popup-checkout__open');
    $('body').removeClass('fon__body');

});

$(window).on('click', function (e) {
    let menuSort = $('.popup-vent');
    if (e.target !== menuSort) {
        menuSort.removeClass('popup-checkout__open')
    }
});



$('.edit-open').on('click', function (e) {
    $('.popup-pers').toggleClass('popup-checkout__open');
    $('body').toggleClass('fon__body');
    e.stopPropagation()
});

$('.popup-pers').on('click', function (e) {
    e.stopPropagation()
});
$('body').on('click', function () {
    $('.popup-pers').removeClass('popup-checkout__open');
    $('body').removeClass('fon__body');

});
$(window).on('click', function (e) {
    let menuSort = $('.popup-pers');
    if (e.target !== menuSort) {
        menuSort.removeClass('popup-checkout__open')
    }
});




$('.open__fields').on('click', function (e) {
    $('.popup-fields').toggleClass('popup-checkout__open');
    $('body').toggleClass('fon__body');
    e.stopPropagation()
});

$('.popup-fields').on('click', function (e) {
    e.stopPropagation()
});
$('body').on('click', function () {
    $('.popup-fields').removeClass('popup-checkout__open');
    $('body').removeClass('fon__body');
});
$(window).on('click', function (e) {
    let menuSort = $('.popup-fields');
    if (e.target !== menuSort) {
        menuSort.removeClass('popup-checkout__open')
    }
});



$('.open__successfully').on('click', function (e) {
    $('.successfully').toggleClass('popup-checkout__open');
    $('body').toggleClass('fon__body');
    e.stopPropagation()
});

$('.successfully').on('click', function (e) {
    e.stopPropagation()
});
$('body').on('click', function () {
    $('.successfully').removeClass('popup-checkout__open');
    $('body').removeClass('fon__body');
});
$(window).on('click', function (e) {
    let menuSort = $('.successfully');
    if (e.target !== menuSort) {
        menuSort.removeClass('popup-checkout__open')
    }
});


$('.open__pas').on('click', function (e) {
    $('.popup-wrong').toggleClass('popup-checkout__open');
    $('body').toggleClass('fon__body');
    e.stopPropagation()
});

$('.popup-wrong').on('click', function (e) {
    e.stopPropagation()
});
$('body').on('click', function () {
    $('.popup-wrong').removeClass('popup-checkout__open');
    $('body').removeClass('fon__body');
});
$(window).on('click', function (e) {
    let menuSort = $('.popup-wrong');
    if (e.target !== menuSort) {
        menuSort.removeClass('popup-checkout__open')
    }
});

var reviews = new Swiper(".reviews__slider", {
    slidesPerView: 1,
    loop: true,
    navigation: {
        nextEl: ".reviews-button-next",
        prevEl: ".reviews-button-prev",
    },
});

$('.open__filter').on('click', function () {
    $(this).toggleClass('open__filter__act');
    $('.block__filter').toggleClass('block__filter__act');
});

$('.open__valyur').on('click', function () {
    $(this).toggleClass('open__filter__act');
    $('.velutto__open').toggleClass('velutto__open__act');
});
$('.open__rek').on('click', function () {
    $(this).toggleClass('open__filter__act');
    $('.velutto__rek').toggleClass('velutto__rek__act');
});

$(function () {
    var Accordion = function (el, multiple) {
        this.el = el || {};
        this.multiple = multiple || false;
        var links = this.el.find('.link');
        links.on('click', {el: this.el, multiple: this.multiple}, this.dropdown)
    };
    Accordion.prototype.dropdown = function (e) {
        var $el = e.data.el;
        $this = $(this),
            $next = $this.next();
        $next.slideToggle();
        if (!e.data.multiple) {

            $el.find('.submenu').not($next).slideUp();
        }
        if (!$this.hasClass('open')) {
            $('.link').each(function () {
                $(this).removeClass('open')
            })
            $this.addClass('open')
        } else {
            $this.removeClass('open')
        }
    }
    var accordion = new Accordion($('#accordion'), false);
});





$(".asked-question-click").on('click',function () {
    $(this).parent().toggleClass('parameter-filter_close')
})


$('.close-filter-in-mob').on('click', function (e) {
    $('body').toggleClass('fon__body');
    $('.catalog__left').toggleClass('catalog-filter-active');
    e.stopPropagation()
});
$('.catalog-filter-close').on('click', function () {
    $('body').removeClass('fon__body')
    $('.catalog__left').removeClass('catalog-filter-active')
});
$('.catalog__left').on('click', function (e) {
    e.stopPropagation()
});
$(window).on('click', function (e) {
    let menuSort = $('.catalog__left');
    if (e.target !== menuSort) {
        menuSort.removeClass('catalog-filter-active')
    }
});


$('.material__pic').on('click', function () {
    $('.material__pic').removeClass('material__active');
    $(this).addClass('material__active');
});
$('.assemble__check').on('click', function () {
    $('.assemble__check').removeClass('assemble__check__active');
    $(this).addClass('assemble__check__active');
});



$('.calculator__rel ul li').on('click', function (e) {
    $('.calculator__rel ul li').removeClass('active__number');
    $(this).toggleClass('active__number');
});


$('.calculator__two ul li').on('click', function (e) {
    $('.calculator__two ul li').removeClass('active__two');
    $(this).toggleClass('active__two');
});

$('.calculator__tree ul li').on('click', function (e) {
    $('.calculator__tree ul li').removeClass('active__tree');
    $(this).toggleClass('active__tree');
});

$('.calculator__four ul li').on('click', function (e) {
    $('.calculator__four ul li').removeClass('active__four');
    $(this).toggleClass('active__four');
});

$('.calculator__five ul li').on('click', function (e) {
    $('.calculator__five ul li').removeClass('active__five');
    $(this).toggleClass('active__five');
});
$('.calculator__six ul li').on('click', function (e) {
    $('.calculator__six ul li').removeClass('active__six');
    $(this).toggleClass('active__six');
});
$('.calculator__seven ul li').on('click', function (e) {
    $('.calculator__seven ul li').removeClass('active__seven');
    $(this).toggleClass('active__seven');
});

$('.open__input').on('click', function () {
    $(this).parent().toggleClass('open__input__act');
});

$('.click__dast').on('click', function () {
    $(this).parent().toggleClass('click__dast__act');
});

$('.floor__op').on('click', function () {
    $('.ae').removeClass('on-stairs__active');
    $(this).toggleClass('on-stairs__active');
    $('.rises__none').removeClass('floor__ac__act');
    $('.floor__ac').addClass('floor__ac__act');

});
$('.op__rises').on('click', function () {
    $('.ae').removeClass('on-stairs__active');
    $(this).toggleClass('on-stairs__active');
    $('.floor__ac').removeClass('floor__ac__act');
    $('.rises__none').addClass('floor__ac__act');
});

$('.category__gall__box').on('click', function () {
    $('.category__gall__box').removeClass('category-gall__active');
    $(this).addClass('category-gall__active');
});

$('.category-gall__er').on('click', function () {
    $('.category-gall__er').removeClass('category-gall__active');
    $(this).addClass('category-gall__active');
});



$('.scrol__xar').click(function(e) {
    $(this).toggleClass('all__chara__active');

    if($('.characteristics__item').hasClass('chara__item__active')){
        $('.characteristics__item').toggleClass('chara__item__active');
        e.preventDefault()
    }else{
        $('.characteristics__item').toggleClass('chara__item__active');
        if (location.pathname.replace(/^\//,'') == this.pathname.replace(/^\//,'')
            && location.hostname == this.hostname) {
            var $target = $(this.hash);
            $target = $target.length && $target
                || $('[name=' + this.hash.slice(1) +']');
            if ($target.length) {
                var targetOffset = $target.offset().top-130;
                $('html,body')
                    .animate({scrollTop: targetOffset}, 1000);
                return false;
            }
        }
    }

});


var leaflet = new Swiper(".leaflet__small", {
    direction: "vertical",
    spaceBetween: 5,
    slidesPerView: 6,
    loop: true,
    breakpoints: {
        '1190': {
            slidesPerView: 6,
            slidesPerGroup: 1,
            spaceBetween: 3,
        },
        '991': {
            slidesPerView: 6,
            slidesPerGroup: 1,
        },
        '767': {
            slidesPerView: 4,
            slidesPerGroup: 1,
        },
        '760': {
            slidesPerView: 4,
            slidesPerGroup: 1,
            spaceBetween: 2,
            direction: "horizontal",
        },
        '320': {
            slidesPerView: 4,
            slidesPerGroup: 1,
            direction: "horizontal",

        },

    },

});

var leaflet2 = new Swiper(".leaflet__big", {
    slidesPerView: 1,
    loop: true,
    thumbs: {
        swiper: leaflet,
    },
    navigation: {
        nextEl: ".leaflet-button-next",
        prevEl: ".leaflet-button-prev",
    },
});




var leafletmod = new Swiper(".leaflet__small__mod", {
    direction: "vertical",
    spaceBetween: 5,
    slidesPerView: 6,
    loop: true,
    breakpoints: {
        '1190': {
            slidesPerView: 6,
            slidesPerGroup: 1,
            spaceBetween: 3,
        },
        '991': {
            slidesPerView: 6,
            slidesPerGroup: 1,
        },
        '767': {
            slidesPerView: 4,
            slidesPerGroup: 1,
        },
        '760': {
            slidesPerView: 4,
            slidesPerGroup: 1,
            spaceBetween: 2,
            direction: "horizontal",
        },
        '320': {
            slidesPerView: 4,
            slidesPerGroup: 1,
            direction: "horizontal",

        },

    },

});

var leaflebig = new Swiper(".leaflet__big__mod", {
    slidesPerView: 1,
    loop: true,
    thumbs: {
        swiper: leaflet,
    },
    navigation: {
        nextEl: ".leaflet-button-next",
        prevEl: ".leaflet-button-prev",
    },
});

$(document).ready(function () {

    $('.increment').on('click', incrementsVal);
    $('.decrement').on('click', decrementVal);

    function incrementsVal() {
        var parent_val = $(this).parents('.add-catalog-for-shop');
        var input_val = $(parent_val).find('input[type=text]').val();
        input_val++;
        $(parent_val).find('input[type=text]').val(input_val)
    }

    function decrementVal() {
        var parent_val = $(this).parents('.add-catalog-for-shop');
        var input_val = $(parent_val).find('input[type=text]').val();
        input_val--;
        if (input_val <= 1) {
            $(parent_val).find('input[type=text]').val('1')
        } else {
            $(parent_val).find('input[type=text]').val(input_val)

        }
    }

});


var similar = new Swiper(".similar__slid__cnt", {
    slidesPerView: 4,
    loop: true,
    breakpoints: {
        '1190': {
            slidesPerView: 4,
            slidesPerGroup: 1,
        },
        '991': {
            slidesPerView: 3,
            slidesPerGroup: 1,
        },
        '480': {
            slidesPerView: 3,
            slidesPerGroup: 1,
        },
        '320': {
            slidesPerView: 1,
            slidesPerGroup: 1,
        },

    },
    navigation: {
    nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },

});


$(document).ready(function () {
    addActiveClass('reviews-min-text-hrefs', 'active-href');
    changeCaseBlock(this, 'reviews-min-text-hrefs', 'reviews-min-info', 'active-href', 'click-reviews');
    $('.click-reviews').on('click', function () {
        changeActiveClassWithClick(this, 'reviews-min-text-hrefs', 'active-href')
        changeCaseBlock(this, 'reviews-min-text-hrefs', 'reviews-min-info', 'active-href', 'click-reviews');
    })
    function addActiveClass(parent_menu, active_class) {
        var prt = $('.' + parent_menu);
        var prt_childrens = $(prt).children();
        var prt_child_li = $(prt_childrens).children();
        var first_child = $(prt_child_li)[0]
        if (!$(first_child).hasClass(active_class)) {
            !$(first_child).addClass(active_class)
        }
    }
    function changeActiveClassWithClick($this, parent_block, active_class) {
        var prt = $($this).parents('.' + parent_block);
        var prt_child = $(prt).find('li');
        $(prt_child).each(function () {
            $(this).removeClass(active_class);
        })
        $($this).addClass(active_class);
    }
    function changeCaseBlock($this, case_menu, case_block, active_class, menu_link) {
        var case_menu_block = $('.' + case_menu);
        var case_block_sub = $('.' + case_block);
        var case_block_child = $(case_block_sub).children();
        $(case_block_child).each(function () {
            $(this).css({display: 'none', height: 0});
        })

        if ($($this).hasClass(menu_link)) {
            var this_attr = $($this).attr('data-catalog');
            $(case_block_child).each(function () {
                if ($(this).attr('data-catalog') == this_attr) {
                    $(this).css({display: 'block', height: '100%'});
                }
            })

        } else {
            var active_find = $(case_menu_block).find('.' + active_class);
            var active_find_attr = $(active_find).attr('data-catalog');
            $(case_block_child).each(function () {
                if ($(this).attr('data-catalog') == active_find_attr) {
                    $(this).css({display: 'block', height: '100%'});

                }
            })
        }
    }

});


$(document).ready(function () {
    addActiveClass('cat-reviews-min-text-hrefs', 'cat-active-href');
    changeCaseBlock(this, 'cat-reviews-min-text-hrefs', 'cat-reviews-min-info', 'cat-active-href', 'cat-click-reviews');
    $('.cat-click-reviews').on('click', function () {
        changeActiveClassWithClick(this, 'cat-reviews-min-text-hrefs', 'cat-active-href')
        changeCaseBlock(this, 'cat-reviews-min-text-hrefs', 'cat-reviews-min-info', 'cat-active-href', 'cat-click-reviews');
    })
    function addActiveClass(parent_menu, active_class) {
        var prt = $('.' + parent_menu);
        var prt_childrens = $(prt).children();
        var prt_child_li = $(prt_childrens).children();
        var first_child = $(prt_child_li)[0]
        if (!$(first_child).hasClass(active_class)) {
            !$(first_child).addClass(active_class)
        }
    }
    function changeActiveClassWithClick($this, parent_block, active_class) {
        var prt = $($this).parents('.' + parent_block);
        var prt_child = $(prt).find('li');
        $(prt_child).each(function () {
            $(this).removeClass(active_class);
        })
        $($this).addClass(active_class);
    }
    function changeCaseBlock($this, case_menu, case_block, active_class, menu_link) {
        var case_menu_block = $('.' + case_menu);
        var case_block_sub = $('.' + case_block);
        var case_block_child = $(case_block_sub).children();
        $(case_block_child).each(function () {
            $(this).css({display: 'none', height: 0});
        })

        if ($($this).hasClass(menu_link)) {
            var this_attr = $($this).attr('data-catalog');
            $(case_block_child).each(function () {
                if ($(this).attr('data-catalog') == this_attr) {
                    $(this).css({display: 'block', height: '100%'});
                }
            })

        } else {
            var active_find = $(case_menu_block).find('.' + active_class);
            var active_find_attr = $(active_find).attr('data-catalog');
            $(case_block_child).each(function () {
                if ($(this).attr('data-catalog') == active_find_attr) {
                    $(this).css({display: 'block', height: '100%'});

                }
            })
        }
    }

});

let sliders = document.getElementsByClassName('nonlinear');
for (let i = 0; i < sliders.length; i++) {
    let slid = sliders[i];
    noUiSlider.create(slid, {
        connect: true,
        behaviour: 'tap',
        start: [document.getElementById(slid.getAttribute('data-id') + '-lower-value').value, document.getElementById(slid.getAttribute('data-id') + '-upper-value').value],
        range: {
            'min': [parseInt(slid.getAttribute('data-min'))],
            'max': [parseInt(slid.getAttribute('data-max'))]
        },
    });
    document.getElementById(slid.getAttribute('data-id') + '-lower-value').addEventListener('change', function () {
        sliders[this.getAttribute('data-index')].noUiSlider.set([this.value, null]);
    });
    document.getElementById(slid.getAttribute('data-id') + '-upper-value').addEventListener('change', function () {
        sliders[this.getAttribute('data-index')].noUiSlider.set([null, this.value]);

    });
    slid.noUiSlider.on('slide', function (values, handle, unencoded, isTap, positions) {
        var nodes = [
            document.getElementById(this.target.getAttribute('data-id') + '-lower-value'), // 0
            document.getElementById(this.target.getAttribute('data-id') + '-upper-value'),  // 1
        ];
        nodes[handle].value = parseInt(values[handle]);
    });
    slid.noUiSlider.on('end', function (values, handle, unencoded, isTap, positions) {
        let data = $('form').serializeArray();
    });
}




