// JavaScript Document



function openNav() {
		document.getElementById("myNav").style.width = "250px";
		document.getElementById("body-overlay").style.display = "block";
		$("#myNav").removeClass("width");
		$("#body-overlay").removeClass("opacity");
	}

	function closeNav() {
		document.getElementById("myNav").style.width = "0";
		document.getElementById("body-overlay").style.display = "none";
	}

$(document).ready(function() { 

	

	new WOW().init();

		$('#gallery_slider').owlCarousel({
			autoplay: true,
			autoplayTimeout: 3000,
			autoplayHoverPause: true,
			dots: true,
			navText: ["<i class='fa fa-angle-left'></i>", "<i class='fa fa-angle-right '></i>"],
			loop: true,
			lazyLoad: false,
			rtl: true,
			nav: false,
			smartSpeed:2000,
			margin: 0,
			responsive: {
				0: {
					items: 3
				},
				640: {
					items: 4
				}
			}
		});

		$('#apps_slider').owlCarousel({
			autoplay: true,
			autoplayTimeout: 3000,
			autoplayHoverPause: true,
			dots: false,
			navText: ["<i class='fa fa-angle-left'></i>", "<i class='fa fa-angle-right '></i>"],
			loop: true,
			lazyLoad: false,
			rtl: true,
			nav: false,
			smartSpeed:2000,
			margin: 10,
			responsive: {
				0: {
					items: 2
				},
				360: {
					items: 3
				},
				768: {
					items: 5
				}
			}
		});


	$(document).mouseup(function(e){
	    var container = $(".sub-menu");
	    var container2 = $("#myNav, .clicker");

	    // if the target of the click isn't the container nor a descendant of the container
	    if (!container.is(e.target) && container.has(e.target).length === 0) 
	    {
	        container.removeClass("show");
	    }
			
		 if (!container2.is(e.target) && container2.has(e.target).length === 0) 
	    {
	        container2.addClass("width");
			$("#body-overlay").addClass("opacity");
	    }

	});
	
	
});


	$(document).on("click",".header .fa-search",function() {
			$('.search').slideToggle();
		});
