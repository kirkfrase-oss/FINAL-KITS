/* Vercel Web Analytics initialization */
(function() {
  // Initialize the analytics queue
  window.va = window.va || function() {
    (window.vaq = window.vaq || []).push(arguments);
  };

  // Set mode based on environment
  window.vam = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' 
    ? 'development' 
    : 'production';

  // Load the analytics script
  var script = document.createElement('script');
  script.defer = true;
  
  // Use the appropriate script based on environment
  if (window.vam === 'development') {
    script.src = 'https://va.vercel-scripts.com/v1/script.debug.js';
  } else {
    script.src = '/_vercel/insights/script.js';
  }
  
  document.head.appendChild(script);
})();
