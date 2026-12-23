// Shared by every game's challenge page: /<game>/challenge?...
// Opens that game's Play Store page and passes the link's values along as the install referrer,
// which the game reads on its first launch.
(function () {
  // Folder name in this repo -> Android package name.
  var games = {
    baseball: 'com.gamebee.baseball'
  };

  var game = location.pathname.split('/')[1].toLowerCase();
  if (!Object.prototype.hasOwnProperty.call(games, game)) {
    document.getElementById('store').textContent = 'Unknown game';
    return;
  }

  var url = 'https://play.google.com/store/apps/details?id=' + games[game];
  var values = [];
  new URLSearchParams(location.search).forEach(function (value, key) {
    // Skips utm_* (set below) and long tracking values that chat apps add, such as fbclid.
    if (/^[a-z]{1,10}$/.test(key) && value.length <= 40)
      values.push(key + '=' + encodeURIComponent(value));
  });
  if (values.length > 0)
    url += '&referrer=' + encodeURIComponent('utm_source=challenge&utm_medium=share&' + values.join('&'));

  document.getElementById('store').href = url;
  location.replace(url);
})();
