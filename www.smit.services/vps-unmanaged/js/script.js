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


  $(window).on("load", function() {
    $("#vps-slider").owlCarousel({
      autoplay: true,
      autoplayTimeout: 3000,
      autoplayHoverPause: true,
      dots: true,
      navText: [
        "<i class='fa fa-angle-left'></i>",
        "<i class='fa fa-angle-right '></i>"
      ],
      loop: true,
      lazyLoad: false,
      rtl: true,
      nav: true,
      smartSpeed: 1000,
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
      var links = this.el.find(".link");
      // Evento
      links.on(
        "click",
        { el: this.el, multiple: this.multiple },
        this.dropdown
      );
    };

Accordion.prototype.dropdown = function (e) {
    var $el = e.data.el;
    $this = $(this),
    $next = $this.next();

      $next.slideToggle();
      $this.parent().toggleClass("open");

      if (!e.data.multiple) {
        $el
          .find(".row")
          .not($next)
          .slideUp()
          .parent()
          .removeClass("open");
      }
    };

    var accordion = new Accordion($(".accordion"), false);
  });

   $(document).mouseup(function(e) {
    var container = $(".sub-menu");
    var container2 = $("#myNav, .clicker");
    var container3 = $(".order-plan");

    // if the target of the click isn't the container nor a descendant of the container
    if (!container.is(e.target) && container.has(e.target).length === 0) {
      container.removeClass("show");
    }

    if (!container2.is(e.target) && container2.has(e.target).length === 0) {
      container2.addClass("width");
      $("#body-overlay").addClass("opacity");
    }

    if (!container3.is(e.target) && container2.has(e.target).length === 0) {
      $(".plan-price .main").removeClass("opacity0");
      $(".plan-price .order-plan").removeClass("opacity1");
      $(".plan-price a.main-btn").removeClass("opacity0");
    }
  });

  $("html").niceScroll({
    cursorcolor: "#8b1a1c",
    cursorwidth: "7px",
    cursorborder: "none",
    autohidemode: true,
    zindex: "9999",
    scrollspeed: 30
  });

  $(window).scroll(function() {
    if ($(this).scrollTop() > 700) {
      $(".toTop").css("right", "20px");
    } else {
      $(".toTop").css("right", "-60px");
    }
  });

  $(".toTop").click(function() {
    $("html,body").animate(
      {
        scrollTop: 0
      },
      500
    );
    return false;
  });

  $(".search-btn").click(function(e) {
    e.preventDefault();
    $(".mysearch").slideToggle();
  });

  $(".close-btn").click(function() {
    $(".mysearch").slideToggle();
  });
});


$(document).on("click", ".header .fa-search", function() {
  $(".search").slideToggle();
});

setTimeout(function() {
  $(".preloader").addClass("hideopacity");
}, 4500);

setTimeout(function() {
  $(".preloader").addClass("hide");
}, 5500);

setTimeout(function() {
  $(".preloader .img2").addClass("newopacity");
}, 2500);



/* Javascript code for pricing tables */
var e = document.getElementById("filt-monthly"),
    d = document.getElementById("filt-date"),
    t = document.getElementById("switcher"),
    m = document.getElementsByClassName("dollar"),
    y = document.getElementsByClassName("sar");

e.addEventListener("click", function() {
    t.checked = false;
    e.classList.add("toggler--is-active");
    d.classList.remove("toggler--is-active");
    $(m).removeClass("hide");
    $(y).addClass("hide");
});

d.addEventListener("click", function() {
    t.checked = true;
    d.classList.add("toggler--is-active");
    e.classList.remove("toggler--is-active");
    $(m).addClass("hide");
    $(y).removeClass("hide");
});

t.addEventListener("click", function() {
    d.classList.toggle("toggler--is-active");
    e.classList.toggle("toggler--is-active");
    $(m).toggleClass("hide");
    $(y).toggleClass("hide");
})


/* end */
/*
$(".plan-price a.main-btn").click(function(e) {
    e.preventDefault();

    $(".plan-price .main").removeClass("opacity0");
    $(".plan-price .order-plan").removeClass("opacity1");
    $(".plan-price a.main-btn").removeClass("opacity0");
    $(this).addClass("opacity0");
    $(this).prev(".main").addClass("opacity0");
    $(this).next(".order-plan").addClass("opacity1");

  });
*/
function show_p() {
  $(".div_mazen").removeClass("hide");
  $(".div_mazen").addClass("show");
}

function hide_p() {
  $(".div_mazen").removeClass("show");
  $(".div_mazen").addClass("hide");
}

setTimeout(function(){document.getElementById("bubble-image").style.display="block"},3500);