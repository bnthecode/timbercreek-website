
jQuery(window).on("load resize", function () {
  jQuery('iframe[src*="facebook.com"]').each(function () {
    /* get width of parent element */
    var width = Math.round(jQuery(this).parent().width());



    /* replace width value in iframe src */
    var src = new URL(jQuery(this).attr("src"));
    src.searchParams.set("width", width);

    /* append new width */
    jQuery(this).attr("src", src);
    jQuery(this).attr("width", width);
  });
});





(function ($) {

  
  var $window = $(window),
    $body = $("body"),
    $wrapper = $("#page-wrapper"),
    $banner = $("#banner"),
    $header = $("#header");

  // Breakpoints.
  breakpoints({
    xlarge: ["1281px", "1680px"],
    large: ["981px", "1280px"],
    medium: ["737px", "980px"],
    small: ["481px", "736px"],
    xsmall: [null, "480px"],
  });

  // Play initial animations on page load.
  $window.on("load", function () {
    window.setTimeout(function () {
      $body.removeClass("is-preload");
    }, 100);
  });

  // Mobile?
  if (browser.mobile) $body.addClass("is-mobile");
  else {
    breakpoints.on(">medium", function () {
      $body.removeClass("is-mobile");
    });

    breakpoints.on("<=medium", function () {
      $body.addClass("is-mobile");
    });
  }

  // Scrolly.
  $(".scrolly").scrolly({
    speed: 1500,
    offset: $header.outerHeight(),
  });

  // Menu.
  $("#menu")
    .append('<a href="#menu" class="close"></a>')
    .appendTo($body)
    .panel({
      delay: 500,
      hideOnClick: true,
      hideOnSwipe: true,
      resetScroll: true,
      resetForms: true,
      side: "left",
      target: $body,
      visibleClass: "is-menu-visible",
    });

  // Header.
  if ($banner.length > 0 && $header.hasClass("alt")) {
    $window.on("resize", function () {
      $window.trigger("scroll");
    });

    $banner.scrollex({
      bottom: $header.outerHeight() + 1,
      terminate: function () {
        $header.removeClass("alt");
      },
      enter: function () {
        $header.addClass("alt");
      },
      leave: function () {
        $header.removeClass("alt");
      },
    });
  }

  // 	// /mail/timbercreek
  // 	const handleForm = () => {
  // const category = $( "select#category" ).val();
  // const name = $( "input#name" ).val();
  // const email = $( "input#email" ).val();
  // const number = $( "input#number" ).val();
  // const message = $( "textarea#message" ).val();
  // const service = $( "select#service" ).val();
  // if(category === 'Default') {
  // 	Swal.fire({
  // 		icon: "error",
  // 		title: "Missing fields",
  // 		html: "Please choose a category for your request.",

  // 	  customClass: {
  // 		confirmButton: 'button',
  // 	  },
  // 	  })
  // }

  // if(name === '' || name.length === 0) {
  // 	Swal.fire({
  // 		icon: "error",
  // 		title: "Missing fields",
  // 		html: 'Please enter your name before submitting your request. ',
  // 	  customClass: {
  // 		confirmButton: 'button',
  // 	  },
  // 	  })
  // 	return;
  // }

  // if(email === '' || email.length === 0 || !email.includes('@')) {
  // 	Swal.fire({
  // 		icon: "error",
  // 		title: "Missing fields",
  // 		html: "Please enter a valid phone number before submitting your request.' ",

  // 	  customClass: {
  // 		confirmButton: 'button',
  // 	  },
  // 	  })
  // 	  return;
  // }

  // if(number === '' || number.length === 0) {
  // 	Swal.fire({
  // 		icon: "error",
  // 		title: "Missing fields",
  // 		html: "Please enter a valid phone number before submitting your request.' ",

  // 	  customClass: {
  // 		confirmButton: 'button',
  // 	  },
  // 	  })
  // 	return;
  // }

  // if(message === '' || message.length === 0) {
  // 	Swal.fire({
  // 		icon: "error",
  // 		title: "Missing fields",
  // 		html: "Please enter a description for your request.' ",

  // 	  customClass: {
  // 		confirmButton: 'button',
  // 	  },
  // 	  })
  // 	  return
  // }

  // if(service === 'Default') {
  // 	Swal.fire({
  // 		icon: "error",
  // 		title: "Missing fields",
  // 		html: "Please choose a service category for your request.' ",

  // 	  customClass: {
  // 		confirmButton: 'button',
  // 	  },
  // 	  })
  // 	return;
  // }

  // try {

  // fetch("https://b89ed75c9b8c.ngrok-free.app/mail", {
  // 	method: "POST",
  // 	body: JSON.stringify({
  // 	  name: name,
  // 	  email: email,
  // 	  category: category,
  // 	  	  message: message,
  // 		  number: number,
  // 		  service: service
  // 	}),
  // 	headers: {
  // 	  "Content-type": "application/json; charset=UTF-8"
  // 	}

  //   });

  // // $("#message-success").show();
  // Swal.fire({
  // 	icon: 'success',
  // 	title: "Your message was sent.",
  // 	html: `
  // 	We have received your inquiry <br/>
  // 	<p>We will be in contact with you shortly.</p>
  //   `,
  //   customClass: {
  // 	confirmButton: 'button',
  //   },
  // 	// confirmButtonText: `<div style="color: white; font-weight: 600;">Exit</div>`,
  // 	// confirmButtonColor: "#ff2626",
  //   })

  // $( "select#category" ).val('Default');
  // $( "input#name" ).val('');
  //  $( "input#email" ).val('');
  //  $( "input#number" ).val('');
  //  $( "textarea#message" ).val('');

  // 		}
  // 		catch(err) {
  // 			Swal.fire({
  // 				title: "There was an issue sending your message.",
  // 				html: `
  // 				Please try again later.
  // 			  `,
  // 			  customClass: {
  // 				confirmButton: 'button',
  // 			  },
  // 			  })
  // 		}

  // }
})(jQuery);

const showError = () => {
  Swal.fire({
    icon: "error",
    title: "There was an issue sending your request.",
    html: `

	<p>Please try again later.</p>
  `,
    customClass: {
      confirmButton: "button",
    },
  });
};

const handleForm = async () => {
  const name = $("input#name").val();
  const email = $("input#email").val();
  const message = $("textarea#message").val();
  const category = $("select#category").val();
  const number = $("input#number").val();
  if (name === "" || name.length === 0) {
    Swal.fire({
      icon: "error",
      title: "Missing fields",
      html: "Please enter your name before submitting your request.",
      customClass: {
        confirmButton: "button-dialog",
      },
    });
    return;
  }

  if (email === "" || email.length === 0 || !email.includes("@")) {
    Swal.fire({
      icon: "error",
      title: "Missing fields",
      html: "Please enter a valid email before submitting your request.",
      customClass: {
        confirmButton: "button-dialog",
      },
   
    });
    return;
  }

  if (message === "" || message.length === 0) {
    Swal.fire({
      icon: "error",
      title: "Missing fields",
      html: "Please enter a description for your request.' ",

      customClass: {
        confirmButton: "button-dialog",
      },
    });
    return;
  }

  if (category === "" || category.length === 0) {
    Swal.fire({
      icon: "error",
      title: "Missing fields",
      html: "Please choose a category for your request.",

      customClass: {
        confirmButton: "button-dialog",
      },
    });
    return;
  }

  if (number === "" || number.length === 0) {
    Swal.fire({
      icon: "error",
      title: "Missing fields",
      html: "Please add a phone number.",

      customClass: {
        confirmButton: "button-dialog",
      },
    });
    return;
  }
  try {
    const response = await fetch(
      "https://website-apis-nu9e.vercel.app/company/timbercreek/contact-form",
      {
        method: "POST",
        body: JSON.stringify({
          name,
          email,
          message,
          category, number
        }),
        headers: {
          "Content-type": "application/json; charset=UTF-8",
        },
      },
    );

    if (response.status === 201) {
      Swal.fire({
        icon: "success",
        title: "Your message was sent.",
        html: `
			We have received your inquiry <br/> 
			<p>We will be in contact with you shortly.</p>
		  `,
      customClass: {
        confirmButton: "button-dialog",
      },
      });
    } else {
      showError();
    }
  } catch (err) {
    showError();
  }
};

const fadeElements = document.querySelectorAll('.fade-in-element');

const observerOptions = {
  root: null, // Use the viewport as the root
  rootMargin: '0px', // No margin around the root
  threshold: 0.3 // Trigger when 50% of the element is visible
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target); // Stop observing once visible
    }
  });
}, observerOptions);

fadeElements.forEach(element => {
  observer.observe(element);
});
