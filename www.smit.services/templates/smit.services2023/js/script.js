// JavaScript Document


function openNav() {
    $("#myNav").addClass("open"), $("#body-overlay").addClass("show"), $("#body-overlay").removeClass("opacity");
}
function closeNav() {
    $("#myNav").removeClass("open"), $("#body-overlay").removeClass("show");
}


$(document).ready(function() { 

	$(".language").click(function () {
        $(".sub-lang").slideToggle();
    });
    /*
     function isEmpty( el ){
      return !$.trim(el.html())
  }
  if (isEmpty($('.panel-footer'))) {
      $(this).addClass("hide");
  }
  */
	new WOW().init();

	$("#main_slider").owlCarousel({
            autoplay: !0,
            autoplayTimeout: 5e3,
            autoplayHoverPause: !0,
            dots: !1,
            navText: ["<i class='fa fa-angle-left'></i>", "<i class='fa fa-angle-right '></i>"],
            loop: !0,
            lazyLoad: !1,
            rtl: !0,
            nav: !1,
            smartSpeed: 2e3,
            animateIn: "fadeIn",
            animateOut: "fadeOut",
            mouseDrag: !1,
            touchDrag: !1,
            pullDrag: !1,
            autoplayHoverPause: !1,
            margin: 0,
            responsive: { 0: { items: 1 } },
        }),
        $("#opinion_slider").owlCarousel({
            autoplay: !0,
            autoplayTimeout: 5e3,
            autoplayHoverPause: !0,
            dots: !0,
            navText: ["<i class='fa fa-angle-left'></i>", "<i class='fa fa-angle-right '></i>"],
            loop: !0,
            lazyLoad: !1,
            rtl: !0,
            nav: !1,
            smartSpeed: 2e3,
            margin: 50,
            responsive: { 0: { items: 1 }, 640: { items: 2, margin: 10 }, 991: { items: 2 } },
        }),
        $("#client_slider").owlCarousel({
            autoplay: !0,
            autoplayTimeout: 5e3,
            autoplayHoverPause: !0,
            dots: !1,
            navText: ["<i class='fa fa-angle-left'></i>", "<i class='fa fa-angle-right '></i>"],
            loop: !0,
            lazyLoad: !1,
            rtl: !0,
            nav: !1,
            smartSpeed: 2e3,
            margin: 20,
            responsive: { 0: { items: 2 }, 460: { items: 3 }, 640: { items: 4 }, 768: { items: 5 }, 991: { items: 6 } },
        });
    $("#gallery_slider").owlCarousel({
        autoplay: !0,
        autoplayTimeout: 4e3,
        autoplayHoverPause: !0,
        dots: !1,
        navText: ["<i class='fa fa-angle-left'></i>", "<i class='fa fa-angle-right '></i>"],
        loop: !0,
        lazyLoad: !1,
        rtl: !0,
        nav: !1,
        smartSpeed: 2e3,
        margin: 20,
        responsive: { 0: { items: 1 }, 330: { items: 2 }, 600: { items: 3 }, 768: { items: 4 }, 991: { items: 5 } },
    });
    $("#main_slider").on("changed.owl.carousel", function (a) {
        var e = a.item.index;
        $(".hero_img").removeClass("animated fadeInLeft"),
            $(".hero_text").removeClass("animated fadeInRight"),
            $(".owl-item").eq(e).find(".hero_img").addClass("animated fadeInLeft"),
            $(".owl-item").eq(e).find(".hero_text").addClass("animated fadeInRight");
    }),
	
	
	$(window).on('load', function () {
		$('#service-slider').owlCarousel({
			autoplay: true,
			autoplayTimeout: 3000,
			autoplayHoverPause: true,
			dots: true,
			navText: ["<i class='fa fa-angle-left'></i>", "<i class='fa fa-angle-right '></i>"],
			loop: true,
			lazyLoad: false,
			rtl: true,
			nav: false,
			animateOut: 'zoomOut',
			animateIn: 'zoomIn',
			smartSpeed:500,
			margin: 0,
			responsive: {
				0: {
					items: 1
				}
			}
		});
		});

$(function() {
	  var Accordion = function(el, multiple) {
		this.el = el || {};
		this.multiple = multiple || false;

		// Variables privadas
		var links = this.el.find('.link');
		// Evento
		links.on('click', {el: this.el, multiple: this.multiple}, this.dropdown)
	  }

	  Accordion.prototype.dropdown = function(e) {
		var $el = e.data.el;
		  $this = $(this),
		  $next = $this.next();

		$next.slideToggle();
		$this.parent().toggleClass('open');

		if (!e.data.multiple) {
		  $el.find('.row').not($next).slideUp().parent().removeClass('open');
		};
	  } 

	  var accordion = new Accordion($('.accordion'), false);
	});  

	
$(document).mouseup(function(e) 
{
    var container = $(".sub-lang");
    var container2 = $("#myNav, .clicker");
    // var container3 = $(".modal-dialog, #myBtn");

    // if the target of the click isn't the container nor a descendant of the container
    if (!container.is(e.target) && container.has(e.target).length === 0) 
    {   
        container.slideUp();
    }
		
	 if (!container2.is(e.target) && container2.has(e.target).length === 0) 
    {
        $("#myNav").removeClass("open");
        $("#body-overlay").removeClass("show");
        

    }

	
    
//     if (!container3.is(e.target) && container3.has(e.target).length === 0) 
//     {
//         $(".modal-dialog").addClass("modal-hide");
//         $("#usageModal, #video_modal").removeClass("in");
// 		$(".modal-overlay").removeClass("show");
//     }
        

});
	/*
		$(window).scroll(function () {
        if ($(this).scrollTop() > 700) {
            $(".toTop").css("right", "20px");
        } else {
            $(".toTop").css("right", "-60px");
        }
    });

    $(".toTop").click(function () {
        $("html,body").animate({
            scrollTop: 0
        }, 500);
        return false;
    });
*/
	
$(".fancybox").fancybox();
$(".fancybox").click(function (e) {
	e.preventDefault();
});

setTimeout(function () {
    $(".wrap_loader").fadeOut();
    $("header").css("z-index", "9999999999");
    $("#main_slider").css("display", "block");
}, 1500);
	
});

document.addEventListener("DOMContentLoaded", function () {
        yall({ observeChanges: !0 });
    });


	function initMap() {
			var uluru = {lat: 24.705008, lng:  46.675411};
			var map = new google.maps.Map(document.getElementById('map'), {
			  zoom: 10,
			  center: uluru
			});
			var marker = new google.maps.Marker({
			  position: uluru,
			  map: map,
			  animation:google.maps.Animation.BOUNCE
			});
		  }


$(function () {
$(".gblock").slice(0, 8).show();
	
$(".loading").click(function (e) {
	e.preventDefault();
    //--- get all divs
    var divs = $("div.tab-pane.active .gblock:hidden");
	$(".gblock:hidden").slice(0, 4).slideDown();
    if (divs.length <= 1) $(".loading").hide();

    //--- show the first hidden
    $(divs).eq(0).show();
	
});

$(".nav-tabs li").click(function () {
	$(".gblock").slice(0, 8).show();
    $(".loading").show();
	$(".gblock:hidden").slice(0, 4).slideDown();
});

	});


(function(){
    // Vertical Timeline - by CodyHouse.co
	function VerticalTimeline( element ) {
		this.element = element;
		this.blocks = this.element.getElementsByClassName("js-cd-block");
		this.images = this.element.getElementsByClassName("js-cd-img");
		this.contents = this.element.getElementsByClassName("js-cd-content");
		this.offset = 0.8;
		this.hideBlocks();
	};

	VerticalTimeline.prototype.hideBlocks = function() {
		//hide timeline blocks which are outside the viewport
		if ( !"classList" in document.documentElement ) {
			return;
		}
		var self = this;
		for( var i = 0; i < this.blocks.length; i++) {
			(function(i){
				if( self.blocks[i].getBoundingClientRect().top > window.innerHeight*self.offset ) {
					self.images[i].classList.add("cd-is-hidden"); 
					self.contents[i].classList.add("cd-is-hidden"); 
				}
			})(i);
		}
	};

	VerticalTimeline.prototype.showBlocks = function() {
		if ( ! "classList" in document.documentElement ) {
			return;
		}
		var self = this;
		for( var i = 0; i < this.blocks.length; i++) {
			(function(i){
				if( self.contents[i].classList.contains("cd-is-hidden") && self.blocks[i].getBoundingClientRect().top <= window.innerHeight*self.offset ) {
					// add bounce-in animation
					self.images[i].classList.add("cd-timeline__img--bounce-in");
					self.contents[i].classList.add("cd-timeline__content--bounce-in");
					self.images[i].classList.remove("cd-is-hidden");
					self.contents[i].classList.remove("cd-is-hidden");
				}
			})(i);
		}
	};

	var verticalTimelines = document.getElementsByClassName("js-cd-timeline"),
		verticalTimelinesArray = [],
		scrolling = false;
	if( verticalTimelines.length > 0 ) {
		for( var i = 0; i < verticalTimelines.length; i++) {
			(function(i){
				verticalTimelinesArray.push(new VerticalTimeline(verticalTimelines[i]));
			})(i);
		}

		//show timeline blocks on scrolling
		window.addEventListener("scroll", function(event) {
			if( !scrolling ) {
				scrolling = true;
				(!window.requestAnimationFrame) ? setTimeout(checkTimelineScroll, 250) : window.requestAnimationFrame(checkTimelineScroll);
			}
		});
	}

	function checkTimelineScroll() {
		verticalTimelinesArray.forEach(function(timeline){
			timeline.showBlocks();
		});
		scrolling = false;
	};
})();


$(window).on('load', function () {
		$('#client-slider').owlCarousel({
			autoplay: true,
			autoplayTimeout: 3000,
			autoplayHoverPause: true,
			dots: true,
			navText: ["<i class='fa fa-angle-left'></i>", "<i class='fa fa-angle-right '></i>"],
			loop: true,
			lazyLoad: false,
			rtl: true,
			nav: false,
			smartSpeed:500,
			margin: 10,
			responsive: {
				0: {
					items: 1
				},
				
				460: {
					items: 2
				},
				640: {
					items: 3
				},
				768: {
					items: 4
				},
				991: {
					items: 6
				}
			}
		});
		});
		
		$(window).on('load', function () {
		$('#team_slider').owlCarousel({
			autoplay: true,
			autoplayTimeout: 3000,
			autoplayHoverPause: true,
			dots: true,
			navText: ["<i class='fa fa-angle-left'></i>", "<i class='fa fa-angle-right '></i>"],
			loop: true,
			lazyLoad: false,
			rtl: true,
			nav: false,
			smartSpeed:500,
			margin: 10,
			responsive: {
				0: {
					items: 1
				},
				
				460: {
					items: 2
				},
				640: {
					items: 3
				},
				991: {
					items: 4
				}
			}
		});
		});
		
		$(window).on('load', function () {
		$('#logo-slider').owlCarousel({
			autoplay: true,
			autoplayTimeout: 3000,
			autoplayHoverPause: true,
			dots: false,
			navText: ["<i class='fa fa-angle-left'></i>", "<i class='fa fa-angle-right '></i>"],
			loop: true,
			lazyLoad: false,
			rtl: true,
			nav: false,
			animateOut: 'zoomOut',
			animateIn: 'zoomIn',
			smartSpeed:500,
			margin: 0,
			responsive: {
				0: {
					items: 1
				}
			}
		});
		});
		
// 		$(document).ready(function(){
//     $("#myBtn").click(function(e){
//         e.preventDefault();
//         $("#usageModal").addClass("in");
//         $(".modal-overlay").addClass("show");
//     });
    
//     $("#usageModal .close").click(function(){
//         $("#usageModal").removeClass("in");
//         $(".modal-overlay").removeClass("show");
//     });
    
    
// });


$( "p:contains('Powered')" ).hide();

window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());

gtag('config', 'AW-971182859');















