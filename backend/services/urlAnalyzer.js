/*
This file is the security analysis engine for TrustNet.
It examines different characteristics of a URL, identifies
suspicious indicators, calculates a risk score, and returns
an understandable security result.

The purpose is not to declare a URL definitely safe or malicious.
Instead, TrustNet combines multiple warning signs to estimate
the level of risk.
*/

function analyzeURL(url) {
  const indicators = [];
  let riskScore = 0;

  // Convert the URL into lowercase for easier checking
  const lowerURL = url.toLowerCase();

  // Try to parse the URL
  let parsedURL;

  try {
    parsedURL = new URL(url);
  } catch (error) {
    return {
      riskScore: 100,
      riskLevel: "Critical",
      indicators: ["Invalid URL format"]
    };
  }

  const hostname = parsedURL.hostname;
  const pathname = parsedURL.pathname;

  // 1. Check HTTPS
  if (parsedURL.protocol !== "https:") {
    indicators.push("URL is not using HTTPS");
    riskScore += 20;
  }

  // 2. Check if the hostname is an IPv4 address
  const ipAddressPattern = /^(\d{1,3}\.){3}\d{1,3}$/;

  const isIPAddress = ipAddressPattern.test(hostname);

  if (isIPAddress) {
    indicators.push(
      "URL uses an IP address instead of a domain name"
    );
    riskScore += 25;
  }

  // 3. Check for @ symbol
  if (url.includes("@")) {
    indicators.push("URL contains an @ symbol");
    riskScore += 25;
  }

  // 4. Check URL length
  if (url.length > 100) {
    indicators.push("URL is unusually long");
    riskScore += 10;
  }

  // 5. Check number of subdomains
  const domainParts = hostname.split(".");

  if (domainParts.length > 4) {
    indicators.push(
      "URL contains an unusually high number of subdomains"
    );
    riskScore += 15;
  }

  // 6. Check suspicious ports
  const suspiciousPorts = [
    "21",
    "22",
    "23",
    "25",
    "445",
    "3389"
  ];

  if (
    parsedURL.port &&
    suspiciousPorts.includes(parsedURL.port)
  ) {
    indicators.push(
      `URL uses a potentially risky port (${parsedURL.port})`
    );
    riskScore += 15;
  }

  // 7. Check URL shortener services
  const shortenerDomains = [
    "bit.ly",
    "tinyurl.com",
    "t.co",
    "is.gd",
    "cutt.ly",
    "shorturl.at"
  ];

  if (shortenerDomains.includes(hostname)) {
    indicators.push(
      "URL uses a URL shortening service"
    );
    riskScore += 15;
  }

  // 8. Check suspicious security-related keywords
  const suspiciousWords = [
    "login",
    "verify",
    "account",
    "password",
    "update",
    "secure",
    "payment",
    "bank",
    "wallet",
    "claim",
    "reward",
    "urgent"
  ];

  const foundWords = suspiciousWords.filter((word) =>
    lowerURL.includes(word)
  );

  if (foundWords.length >= 2) {
    indicators.push(
      "URL contains multiple security-sensitive keywords"
    );
    riskScore += 15;
  }

  // 9. Check for encoded characters
  const encodedCharacters =
    (url.match(/%[0-9a-f]{2}/gi) || []).length;

  if (encodedCharacters >= 5) {
    indicators.push(
      "URL contains a high number of encoded characters"
    );
    riskScore += 15;
  }

  // 10. Check for suspicious URL obfuscation
  const suspiciousObfuscation =
    /0x[0-9a-f]+|%25|%2f|%5c/i.test(url);

  if (suspiciousObfuscation) {
    indicators.push(
      "URL may contain obfuscated or encoded characters used to hide its destination"
    );
    riskScore += 15;
  }

  // 11. Check for suspicious TLD
const suspiciousTLDs = [
  "xyz",
  "top",
  "click",
  "link",
  "buzz",
  "work",
  "support"
];

const domainPartsForTLD = hostname.split(".");
const tld =
  domainPartsForTLD[domainPartsForTLD.length - 1];

if (suspiciousTLDs.includes(tld)) {
  indicators.push(
    "Domain uses a potentially suspicious top-level domain"
  );
  riskScore += 10;
}

  // 11. Check for unusually deep URL paths
  const pathParts = pathname
    .split("/")
    .filter((part) => part.length > 0);

  if (pathParts.length >= 6) {
    indicators.push(
      "URL contains an unusually deep path"
    );
    riskScore += 10;
  }

  // 12. Check for suspiciously large query strings
  if (parsedURL.search.length > 150) {
    indicators.push(
      "URL contains an unusually large query string"
    );
    riskScore += 10;
  }

  // 13. Check for multiple hyphens in the hostname
  const hyphenCount =
    (hostname.match(/-/g) || []).length;

  if (hyphenCount >= 3) {
    indicators.push(
      "Domain contains an unusually high number of hyphens"
    );
    riskScore += 10;
  }

  // Keep the score between 0 and 100
  riskScore = Math.min(riskScore, 100);

  // Determine the risk level
  let riskLevel = "Safe";

  if (riskScore >= 70) {
    riskLevel = "Critical";
  } else if (riskScore >= 40) {
    riskLevel = "High";
  } else if (riskScore >= 20) {
    riskLevel = "Medium";
  } else if (riskScore > 0) {
    riskLevel = "Low";
  }

  // Explanations for security indicators
  const explanations = {
    "URL is not using HTTPS":
      "The connection does not use HTTPS, so information sent to the website may not be protected during transmission.",

    "URL uses an IP address instead of a domain name":
      "Using an IP address instead of a recognizable domain can make it harder to identify the actual website destination.",

    "URL contains an @ symbol":
      "The @ symbol can make a URL confusing and may hide or misrepresent the actual destination.",

    "URL is unusually long":
      "A very long URL can make important parts of the destination harder to inspect.",

    "URL contains an unusually high number of subdomains":
      "Multiple subdomains can sometimes be used to make a suspicious address appear related to a trusted website.",

    "URL uses a URL shortening service":
      "Shortened links can hide the final destination until the link is resolved.",

    "URL contains multiple security-sensitive keywords":
      "Account, password, verification, or payment-related words can be associated with phishing when combined with other warning signals.",

    "URL contains a high number of encoded characters":
      "Heavy URL encoding can make an address difficult for users to read and inspect.",

    "URL may contain obfuscated or encoded characters used to hide its destination":
      "Some encoded or hexadecimal patterns can make the actual destination harder to understand and may be used to disguise suspicious URLs.",

    "URL contains an unusually deep path":
      "A deeply nested URL path can make the destination more difficult to examine.",

    "URL contains an unusually large query string":
      "A large query string can hide additional information and make manual URL inspection difficult.",

    "Domain contains an unusually high number of hyphens":
      "Multiple hyphens can sometimes be used in misleading or look-alike domain names.",

    "Domain uses a potentially suspicious top-level domain":
       "Some domain extensions are frequently used in suspicious or disposable websites. However, the domain extension alone does not prove that a website is malicious." 
  };

  // Create detailed findings
  const findings = indicators.map((indicator) => ({
    indicator,
    explanation:
      explanations[indicator] ||
      "This characteristic was identified as a potential security indicator."
  }));

  // Generate recommendation
  let recommendation =
    "No major warning signals were detected. Still verify unfamiliar websites before sharing sensitive information.";

  if (riskLevel === "Low") {
    recommendation =
      "Review the website carefully before entering personal information.";
  } else if (riskLevel === "Medium") {
    recommendation =
      "Proceed carefully. Verify the website independently before entering passwords, payment details, or other sensitive information.";
  } else if (riskLevel === "High" || riskLevel === "Critical") {
    recommendation =
      "Avoid entering sensitive information until the website and destination can be independently verified.";
  }

  // Return final analysis result
  return {
    riskScore,
    riskLevel,
    indicators,
    findings,
    recommendation
  };
}

module.exports = analyzeURL;