(function () {
   var scrollbar;
   var scrollbar_interval;
   var isi_scroll_interval;
   var is_isi_ready = false;

   function init() {
      showFullISI();
      events.onWindowLoad();
      addEventListeners();
      setUpScrollBar();
   }

   function addEventListeners() {
      var isi_expand_button = document.getElementById('isi_expand_button');
      var isi = document.getElementById('isi');

      isi_expand_button.addEventListener('click', events.onISIExpandButtonClick);
      isi.addEventListener('transitionstart', events.onISITransitionStart);
      isi.addEventListener('transitionend', events.onISITransitionEnd);
      // isi.addEventListener('mousemove', events.onISIMouseMove);
   }

   function setUpScrollBar() {
      scrollbar = new PerfectScrollbar('#isi_container');
   }

   function startUpdatingScrollBar() {
      scrollbar_interval = setInterval(function () {
         scrollbar.update();
      }, 10);
   }

   function stopUpdatingScrollBar() {
      clearInterval(scrollbar_interval);
   }

   function startScrollingISI() {
      var prev_scroll_top = -1;

      isi_scroll_interval = setInterval(function () {
         var isi_container = document.getElementById('isi_container');

         prev_scroll_top = isi_container.scrollTop;
         isi_container.scrollTop += 1;

         if (prev_scroll_top == isi_container.scrollTop) {
            stopScrollingISI();
         }
      }, 90);

      is_isi_ready = true;
   }

   function stopScrollingISI() {
      clearInterval(isi_scroll_interval);
   }

   var events = {
      onWindowLoad: function () {
         var body = document.getElementsByTagName('body')[0];
         var main = document.getElementsByTagName('main')[0];
         setUpTimeouts();
         body.classList.remove('no-transition');
         main.classList.add('loaded');
      },
      onISIExpandButtonClick: function () {
         var isi = document.getElementById('isi');

         isi.classList.toggle('expand');
         stopScrollingISI();
      },
      onISITransitionStart() {
         startUpdatingScrollBar();
      },
      onISITransitionEnd() {
         setTimeout(stopUpdatingScrollBar, 10);
      },
      // onISIMouseMove() {
      //    if (is_isi_ready) {
      //       stopScrollingISI();
      //    }
      // }
   }

   function showFullISI() {
      var main = document.getElementById('main');
      var isi = document.getElementById('isi_container');
      const currentUrl = window.location.href;
      const hasQuery = hasParameter(currentUrl, 'isi');

      if (hasQuery == true) {
         main.classList.add('full-isi');
         isi.classList.add('full-isi');
      }

   }
   function setUpTimeouts() {
      var base = 0;

      setTimeout(function () {
         text1.classList.add('enter');
      }, base += 1000);

      setTimeout(function () {
         text2.classList.add('enter');
      }, base += 500);

      setTimeout(function () {
         text3.classList.add('enter');
      }, base += 500);

      setTimeout(function () { }, base += 2000);


      setTimeout(function () {
         text1_container.classList.add('exit');
      }, base += 500);

      setTimeout(function () {
         text2_container.classList.add('shift');
      }, base += 500);

      setTimeout(function () {
         text_bub1.classList.add('enter');
      }, base += 500);

      setTimeout(function () { }, base += 2000);

      setTimeout(function () {
         text_bub1.classList.add('exit');
         text_bub2.classList.add('enter');
      }, base += 500);

      setTimeout(function () {
         text_bub_container.classList.add('shift');
      }, base += 500);

      setTimeout(function () {
         text_disc.classList.add('enter');
      }, base += 500);

      setTimeout(function () { }, base += 2000);

      setTimeout(function () {
         text_disc.classList.add('exit');
      }, base += 500);


      setTimeout(function () {
         text_bub2.classList.add('exit');
         text_bub3.classList.add('enter');
      }, base += 500);

      //setTimeout(function () { }, base += 1000);



      setTimeout(function () {
         text_bub_container.classList.add('shift2');
      }, base += 500);

      setTimeout(function () { }, base += 2000);

      setTimeout(function () {
         text_bub3.classList.add('exit');
         text_bub4.classList.add('enter');
      }, base += 500);

      setTimeout(function () { }, base += 2000);

      setTimeout(function () {
         text2_container.classList.add('exit');
         text_bub_container.classList.add('exit');
         text_disc.classList.add('exit');
      }, base += 500);

      setTimeout(function () {
         text4.classList.add('enter');
      }, base += 500);

      setTimeout(function () {
         cta.classList.add('enter');
      }, base += 500);


      setTimeout(function () {
         startScrollingISI();
      }, base += 4000);


   }
   function hasParameter(url, parameterName) {
      const urlObj = new URL(url);
      const params = new URLSearchParams(urlObj.search);
      return params.has(parameterName);
   }

   setTimeout(init, 100);
})();