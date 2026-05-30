import { writeFileSync } from "fs";

const candidates = [
  "https://www.tcs.com/etc.clientlibs/tcscom/clientlibs/clientlib-site/resources/images/tcs-logo.svg",
  "https://www.tcs.com/content/dam/global-tcs/en/images/home/tcs-logo.svg",
  "https://www.tcs.com/favicon.ico",
  "https://www.google.com/s2/favicons?domain=tcs.com&sz=128",
  "https://companieslogo.com/img/orig/TCS.NS-big.png",
  "https://logo.svgcdn.com/logos/tata-consultancy-services.svg",
];

for (const url of candidates) {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0" },
    });
    console.log(url, res.status, res.headers.get("content-type"));
    if (res.ok) {
      const buf = Buffer.from(await res.arrayBuffer());
      const ext = url.includes(".svg")
        ? "svg"
        : url.includes(".ico")
          ? "ico"
          : "png";
      const out = `public/logos/tcs.${ext}`;
      writeFileSync(out, buf);
      console.log("Saved", out, buf.length);
      break;
    }
  } catch (e) {
    console.log(url, e.message);
  }
}
