(function() {
  // Default to the local version.
  var path = '../node_modules/jquery/dist/jquery.js';
  // Get any jquery=___ param from the query string.
  var jqversion = location.search.match(/[?&]jquery=([0-9]+\.[0-9]+\.[0-9]+)(?=&|$)/);
  // A specified version is loaded from a local test fixture.
  if (jqversion) {
    path = '../test/fixtures/jquery-' + jqversion[1] + '.js';
  }
  // This is the only time I'll ever use document.write, I promise!
  document.write('<script src="' + path + '"></script>');
}());
