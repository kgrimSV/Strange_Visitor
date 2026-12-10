// Include sticky menu
// ----------------------------------------------------------------------------
// var sticky = document.getElementsByClassName('js-sticky');
// if (sticky.length > 0) {
// 	var sticky_menu = new StickyMenu({ });
// 	sticky_menu.init();
// }




// Include drop downs
// ----------------------------------------------------------------------------
var dropdownsHover = document.getElementsByClassName('js-drop');
var dropdownsClick = document.getElementsByClassName('js-drop-click');

if (dropdownsHover.length > 0) {
	var menus = [];

	Array.prototype.forEach.call(dropdownsHover, function(el) {
		menus.push(new Dropdown({'hook': el.id, 'menu': el.dataset.menu}));	
	});

	Array.prototype.forEach.call(menus, function(m) {
		m.init();
	}); 
}

if (dropdownsClick.length > 0) {
	var menus = [];

	Array.prototype.forEach.call(dropdownsClick, function(el) {
		menus.push(new Dropdown({'hook': el.id, 'menu': el.dataset.menu, 'event': 'click'}));	
	});

	Array.prototype.forEach.call(menus, function(m) {
		m.init();
	}); 
}



// Include accordion
// ----------------------------------------------------------------------------
var acc = document.getElementsByClassName("accordion");
var i;

for (i = 0; i < acc.length; i++) {
  acc[i].getElementsByTagName('h2')[0].addEventListener("click", function() {
    this.classList.toggle("active");
    var panel = this.nextElementSibling;
    if (panel.style.maxHeight) {
      panel.style.maxHeight = null;
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
    } 
  });
} 





// Swing the contact form's "Sorry" sign each time it scrolls into view
// ----------------------------------------------------------------------------
var swingers = document.getElementsByClassName('js-swing');

if (swingers.length > 0 && 'IntersectionObserver' in window) {
	var swingObserver = new IntersectionObserver(function(entries) {
		entries.forEach(function(entry) {
			if (entry.intersectionRatio >= 0.5) {
				// Half the sign is on screen: swing (the CSS animation restarts each time the class is re-added)
				entry.target.classList.add('is-swinging');
			} else if (!entry.isIntersecting) {
				// Fully off screen: reset so it swings again next time
				entry.target.classList.remove('is-swinging');
			}
		});
	}, { threshold: [0, 0.5] });

	Array.prototype.forEach.call(swingers, function(el) {
		swingObserver.observe(el);
	});
}
