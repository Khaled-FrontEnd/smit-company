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
    $("#main-slider").owlCarousel({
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
      nav: false,
      animateOut: "zoomOut",
      animateIn: "zoomIn",
      smartSpeed: 500,
      margin: 0,
      responsive: {
        0: {
          items: 1
        }
      }
    });
  });

  $(window).on("load", function() {
    $("#service-slider").owlCarousel({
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
      nav: false,
      animateOut: "zoomOut",
      animateIn: "zoomIn",
      smartSpeed: 500,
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

    Accordion.prototype.dropdown = function(e) {
      var $el = e.data.el;
      ($this = $(this)), ($next = $this.next());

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

function initMap() {
  var uluru = { lat: 24.705008, lng: 46.675411 };
  var map = new google.maps.Map(document.getElementById("map"), {
    zoom: 10,
    center: uluru
  });
  var marker = new google.maps.Marker({
    position: uluru,
    map: map,
    animation: google.maps.Animation.BOUNCE
  });
}

$(document).on("click", ".header .fa-search", function() {
  $(".search").slideToggle();
});

/*<script async defer
	  src="https://maps.googleapis.com/maps/api/js?key=AIzaSyDqET1nIDZzMGEieGANkEF_xB1RSCkJTjk&callback=initMap">
	</script>*/

var TxtType = function(el, toRotate, period) {
  this.toRotate = toRotate;
  this.el = el;
  this.loopNum = 0;
  this.period = parseInt(period, 10) || 2000;
  this.txt = "";
  this.tick();
  this.isDeleting = false;
};

TxtType.prototype.tick = function() {
  var i = this.loopNum % this.toRotate.length;
  var fullTxt = this.toRotate[i];

  if (this.isDeleting) {
    this.txt = fullTxt.substring(0, this.txt.length - 1);
  } else {
    this.txt = fullTxt.substring(0, this.txt.length + 1);
  }

  this.el.innerHTML = '<span class="wrap">' + this.txt + "</span>";

  var that = this;
  var delta = 100 - Math.random() * 200;

  if (this.isDeleting) {
    delta /= 2;
  }

  if (!this.isDeleting && this.txt === fullTxt) {
    delta = this.period;
    this.isDeleting = true;
  } else if (this.isDeleting && this.txt === "") {
    this.isDeleting = false;
    this.loopNum++;
    delta = 500;
  }

  setTimeout(function() {
    that.tick();
  }, delta);
};

window.onload = function() {
  var elements = document.getElementsByClassName("typewrite");
  for (var i = 0; i < elements.length; i++) {
    var toRotate = elements[i].getAttribute("data-type");
    var period = elements[i].getAttribute("data-period");
    if (toRotate) {
      new TxtType(elements[i], JSON.parse(toRotate), period);
    }
  }
  // INJECT CSS
  /* var css = document.createElement("style");
	 css.type = "text/css";
	 css.innerHTML = ".typewrite > .wrap { border-right: 0.08em solid #fff}";
	 document.body.appendChild(css);*/
};

setTimeout(function() {
  $(".preloader").addClass("hideopacity");
}, 4500);

setTimeout(function() {
  $(".preloader").addClass("hide");
}, 5500);

setTimeout(function() {
  $(".preloader .img2").addClass("newopacity");
}, 2500);

$(function() {
  $(".gblock")
    .slice(0, 8)
    .show();

  $(".loading").click(function(e) {
    e.preventDefault();
    //--- get all divs
    var divs = $("div.tab-pane.active .gblock:hidden");
    $(".gblock:hidden")
      .slice(0, 4)
      .slideDown();
    if (divs.length <= 1) $(".loading").hide();

    //--- show the first hidden
    $(divs)
      .eq(0)
      .show();
  });

  $(".nav-tabs li").click(function() {
    $(".gblock")
      .slice(0, 8)
      .show();
    $(".loading").show();
    $(".gblock:hidden")
      .slice(0, 4)
      .slideDown();
  });
});

(function() {
  // Vertical Timeline - by CodyHouse.co
  function VerticalTimeline(element) {
    this.element = element;
    this.blocks = this.element.getElementsByClassName("js-cd-block");
    this.images = this.element.getElementsByClassName("js-cd-img");
    this.contents = this.element.getElementsByClassName("js-cd-content");
    this.offset = 0.8;
    this.hideBlocks();
  }

  VerticalTimeline.prototype.hideBlocks = function() {
    //hide timeline blocks which are outside the viewport
    if (!"classList" in document.documentElement) {
      return;
    }
    var self = this;
    for (var i = 0; i < this.blocks.length; i++) {
      (function(i) {
        if (
          self.blocks[i].getBoundingClientRect().top >
          window.innerHeight * self.offset
        ) {
          self.images[i].classList.add("cd-is-hidden");
          self.contents[i].classList.add("cd-is-hidden");
        }
      })(i);
    }
  };

  VerticalTimeline.prototype.showBlocks = function() {
    if (!"classList" in document.documentElement) {
      return;
    }
    var self = this;
    for (var i = 0; i < this.blocks.length; i++) {
      (function(i) {
        if (
          self.contents[i].classList.contains("cd-is-hidden") &&
          self.blocks[i].getBoundingClientRect().top <=
            window.innerHeight * self.offset
        ) {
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
  if (verticalTimelines.length > 0) {
    for (var i = 0; i < verticalTimelines.length; i++) {
      (function(i) {
        verticalTimelinesArray.push(new VerticalTimeline(verticalTimelines[i]));
      })(i);
    }

    //show timeline blocks on scrolling
    window.addEventListener("scroll", function(event) {
      if (!scrolling) {
        scrolling = true;
        !window.requestAnimationFrame
          ? setTimeout(checkTimelineScroll, 250)
          : window.requestAnimationFrame(checkTimelineScroll);
      }
    });
  }

  function checkTimelineScroll() {
    verticalTimelinesArray.forEach(function(timeline) {
      timeline.showBlocks();
    });
    scrolling = false;
  }
})();

$(window).on("load", function() {
  $("#client-slider").owlCarousel({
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
    nav: false,
    smartSpeed: 500,
    margin: 0,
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

$(".plan-price a.main-btn").click(function(e) {
    e.preventDefault();

    $(".plan-price .main").removeClass("opacity0");
    $(".plan-price .order-plan").removeClass("opacity1");
    $(".plan-price a.main-btn").removeClass("opacity0");
    $(this).addClass("opacity0");
    $(this).prev(".main").addClass("opacity0");
    $(this).next(".order-plan").addClass("opacity1");

  });



setTimeout(function(){document.getElementById("bubble-image").style.display="block"},3500);