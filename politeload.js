(function() {
    function init() {
        addEventListeners();
    }

    function addEventListeners() {
        window.addEventListener('load', events.onWindowLoad);
    }

    function checkEnabler() {
        if (Enabler.isInitialized()) {
            initEnabler();
        } else {
            Enabler.addEventListener(studio.events.StudioEvent.INIT, initEnabler);
        }
    }
    
    function initEnabler() {
        if (Enabler.isPageLoaded()) {
            politeLoad();
        } else {
            Enabler.addEventListener(studio.events.StudioEvent.PAGE_LOADED, politeLoad);
        } 
    }

    function politeLoad() {
        var head = document.getElementsByTagName('head')[0];

    }

    var events = {
        onWindowLoad: function() {
            checkEnabler();
        }
    }

    document.addEventListener('DOMContentLoaded', function() {
        init();
    });
})();