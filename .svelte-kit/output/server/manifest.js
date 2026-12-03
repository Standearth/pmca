export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set([".DS_Store",".htaccess","Bluesky_Logo_White.svg","CNAME","Prime Member Testimonials - TO BE PUBLISHED.csv","bg2.png","bg_video.mp4","bg_video_uk.mp4","favicon.ico","favicon.svg","fonts/AmsiPro-Ultra.woff","fonts/AmsiPro-Ultra.woff2","fonts/Carlito/Carlito-Bold.ttf","fonts/Carlito/Carlito-BoldItalic.ttf","fonts/Carlito/Carlito-Italic.ttf","fonts/Carlito/Carlito-Regular.ttf","fonts/Carlito/OFL.txt","gtag-testing-guide.md","hero-bg.webp","hero-india.webp","hero-uk.webp","logo_black.png","logo_black.svg","logo_white.png","logo_white.svg","manifest.json","marker.svg","mockup.jpg","pmca_og.jpg","robots.txt","sitemap.xml","stand_white.png","tape.png"]),
	mimeTypes: {".svg":"image/svg+xml",".csv":"text/csv",".png":"image/png",".mp4":"video/mp4",".woff":"font/woff",".woff2":"font/woff2",".ttf":"font/ttf",".txt":"text/plain",".md":"text/markdown",".webp":"image/webp",".json":"application/json",".jpg":"image/jpeg",".xml":"text/xml"},
	_: {
		client: {start:"_app/immutable/entry/start.B0e0J_4B.js",app:"_app/immutable/entry/app.Cr8r32h0.js",imports:["_app/immutable/entry/start.B0e0J_4B.js","_app/immutable/chunks/CfUkHSYq.js","_app/immutable/chunks/BlCR15Mu.js","_app/immutable/chunks/D0iwhpLH.js","_app/immutable/chunks/BShunDFq.js","_app/immutable/chunks/CTYOLUsO.js","_app/immutable/entry/app.Cr8r32h0.js","_app/immutable/chunks/Dp1pzeXC.js","_app/immutable/chunks/BlCR15Mu.js","_app/immutable/chunks/Bzak7iHL.js","_app/immutable/chunks/BidIl7d-.js","_app/immutable/chunks/pr_Y6-5W.js","_app/immutable/chunks/BShunDFq.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js'))
		],
		remotes: {
			
		},
		routes: [
			
		],
		prerendered_routes: new Set(["/","/__data.json","/diary/","/organizing-call/","/learn-more/","/stories/","/cancel-prime/","/ca/","/eu/","/get-started/","/in/","/join/","/organizing-call-zoom/","/texas-gas-plant/","/uk/","/updates/","/updates/seattle-action/","/updates/organizing-call/","/updates/may-reportback/","/updates/meeting-may-20th/","/updates/origin-story/","/updates/amazon-aims-to-set-a-record-for-pollution/","/updates/pmca-update-for-july-2026/","/updates/whole-foods/","/updates/employees/"]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
