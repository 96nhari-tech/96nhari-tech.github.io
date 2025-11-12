'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "a0d5cd4ed8b46131097174b2615e78ff",
"assets/AssetManifest.bin.json": "560828346e3efd66f92acaa2631324b9",
"assets/AssetManifest.json": "2de8c94c6ab53dcefca4528cc8a1ace7",
"assets/assets/banner/banner_1.png": "ad52f1e1b5b5a7df70d6114571ff6a77",
"assets/assets/banner/banner_2.png": "cfc6814cf6dfab987e5548e49f0bdca0",
"assets/assets/banner/banner_3.png": "03f6455189e4af0f73b00cdf87e16e92",
"assets/assets/banner/banner_4.png": "c034c0cbda742568b1729704bd74da1c",
"assets/assets/images/accessories/accessories1.jpeg": "1fb6784424b054c42dfa7643ec4c77be",
"assets/assets/images/accessories/accessories2.jpeg": "3f14a32fb6d3fb8374472c35dfc08bd5",
"assets/assets/images/accessories/accessories3.jpeg": "1a21fa30206f867a6efcf386c27ed0a0",
"assets/assets/images/accessories/accessories4.jpeg": "a30247367feb51b9d7e151269f0ef66e",
"assets/assets/images/books/books1.jpeg": "4e7337b300a0fb0f6d382190de460241",
"assets/assets/images/books/books2.jpeg": "f4205f2937b9315354d3f0c2f5bf744e",
"assets/assets/images/books/books3.jpeg": "9cc07120525bcba5020ecfbf6d8d9d21",
"assets/assets/images/books/books4.jpeg": "9bf6072c6a751bf4e0d3e46f378c08e1",
"assets/assets/images/buds/buds1.jpeg": "82b2d0a0d005313c382aea50d8f002c5",
"assets/assets/images/buds/buds2.jpeg": "b54ba88f19874ee54f78fcf2fe4c5a9f",
"assets/assets/images/buds/buds3.jpeg": "a2f9a638c5899958faef25b9f1087c67",
"assets/assets/images/buds/buds4.jpeg": "384ca083b9a7930b31b49a1cb479ca44",
"assets/assets/images/buds/buds5.jpeg": "d0e2b256b831f05937db455eccbc3975",
"assets/assets/images/buds/buds6.jpeg": "5f513ced7757e0e7435c56d46074d3dd",
"assets/assets/images/camera/camera1.jpeg": "fc1c9becd1957ce6f3d81488035c352a",
"assets/assets/images/camera/camera2.jpeg": "c1a469073ad13e20f5c0c952450fc60a",
"assets/assets/images/camera/camera3.jpeg": "69267ebc757d0c909d2241fdb21bb7a1",
"assets/assets/images/camera/camera4.jpeg": "d7e7d5962c8258fa92c41b75f2b783d4",
"assets/assets/images/camera/camera5.jpeg": "190edbfe54a38f748a63884bd6a07126",
"assets/assets/images/clothing/clothing1.jpeg": "c840a8137c6e4ed8d286ccad05fcfba3",
"assets/assets/images/clothing/clothing2.jpeg": "2501bf8fde0ceb44fdb8be4b20511e43",
"assets/assets/images/clothing/clothing3.jpeg": "d36ba4e24ddd2d52c85bca7122eb0564",
"assets/assets/images/clothing/clothing4.jpeg": "7a23d96a0a7ac93d3f67c41fcc784186",
"assets/assets/images/clothing/clothing5.jpeg": "939940c8fe78ece6c6372d06606ba24c",
"assets/assets/images/clothing/clothing6.jpeg": "18807811884e023843df37cac4ccf249",
"assets/assets/images/headphone/headphone1.jpeg": "0ee182274eba5385014ac6d2aa5cbee6",
"assets/assets/images/headphone/headphone10.jpeg": "601757f09da5f7699945a7a27f261b6c",
"assets/assets/images/headphone/headphone11.jpeg": "2d0a39b769fc57d4beca4387e09ef3e8",
"assets/assets/images/headphone/headphone12.jpeg": "3714c06f82db89c0a3ca6b14e7c9723a",
"assets/assets/images/headphone/headphone13.jpeg": "e74f6b68b8c590db15f471e8dcc84404",
"assets/assets/images/headphone/headphone2.jpeg": "931cd8ff6b0c37be3f163824a7b58ac8",
"assets/assets/images/headphone/headphone3.jpeg": "d037cbafc12c642b8b321f52ef252f3a",
"assets/assets/images/headphone/headphone4.jpeg": "22a73c8f8d0f5d6ead61331e512aee44",
"assets/assets/images/headphone/headphone5.jpeg": "3c3374b820307048f3209c3881b53ce4",
"assets/assets/images/headphone/headphone6.jpeg": "1362b2135de272cba2574a94ebde42da",
"assets/assets/images/headphone/headphone7.jpeg": "4b2964e589c930f70e1f25ca59a65fa8",
"assets/assets/images/headphone/headphone8.jpeg": "7efb1df3311ac8296fd88fb16f8995b6",
"assets/assets/images/iphone/iphone1.jpeg": "d0d806e01f2c9bdeeb5bae5ce1e9f570",
"assets/assets/images/iphone/iphone2.jpeg": "acd037f45c4af356a787474ec6fa23cb",
"assets/assets/images/iphone/iphone3.jpeg": "ef8d775e1fc311323fbcb9ec473916c8",
"assets/assets/images/iphone/iphone4.jpeg": "fc3d0b34488bc6cf1413dbcce8635f03",
"assets/assets/images/iphone/iphone5.jpeg": "0072cc16593646dce422b78c02a980d5",
"assets/assets/images/iphone/iphone6.jpeg": "ddd15010fc31c0270c86532f9baca84b",
"assets/assets/images/samsung/samsung1.jpeg": "54e50cbead9b24152cff6ce2e760e411",
"assets/assets/images/samsung/samsung2.jpeg": "267c26a320c5e09c13e5ea9e4ddd0bc5",
"assets/assets/images/samsung/samsung3.jpeg": "7b347921aae91b1fb12238834d6c4baf",
"assets/assets/images/samsung/samsung4.jpeg": "f94d061c594ec9946190c98c3fe45733",
"assets/assets/images/samsung/samsung5.jpeg": "2f55b40d15458b5ee1efa598a9afbce2",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "fe97b1d996a99d13c0c10dc424533bb7",
"assets/NOTICES": "9d0411d3965884effda5077ca4197ee2",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "5b7102a2cbf6e5f858ec30a2781404c1",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "42bf764d44b6c7c384ce8430b9cdebee",
"/": "42bf764d44b6c7c384ce8430b9cdebee",
"main.dart.js": "ad0174b23a51f2895716ae39fde8f35f",
"manifest.json": "62df53d42ede5db96e59613cc8e6d711",
"version.json": "b711a71ef91fc199c5c925a3637770ab"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
