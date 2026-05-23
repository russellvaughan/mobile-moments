export const postcodeCoordinates = {
  EH1: { lat: 55.9533, lng: -3.1883, label: "Edinburgh Old Town" },
  EH2: { lat: 55.9531, lng: -3.1996, label: "Edinburgh New Town" },
  EH3: { lat: 55.9563, lng: -3.2086, label: "Edinburgh West End" },
  EH4: { lat: 55.9604, lng: -3.2491, label: "Blackhall" },
  EH6: { lat: 55.9715, lng: -3.1723, label: "Leith" },
  EH7: { lat: 55.9601, lng: -3.1644, label: "Easter Road" },
  EH8: { lat: 55.9492, lng: -3.1687, label: "Holyrood" },
  EH9: { lat: 55.9336, lng: -3.1857, label: "Newington" },
  EH10: { lat: 55.9244, lng: -3.2095, label: "Morningside" },
  EH11: { lat: 55.9354, lng: -3.2445, label: "Gorgie" },
  EH12: { lat: 55.9434, lng: -3.2769, label: "Corstorphine" },
  EH14: { lat: 55.9107, lng: -3.2887, label: "Juniper Green" },
  EH15: { lat: 55.9535, lng: -3.1133, label: "Portobello" },
  EH16: { lat: 55.9149, lng: -3.1614, label: "Liberton" },
  EH20: { lat: 55.8791, lng: -3.1589, label: "Loanhead" },
  EH21: { lat: 55.941, lng: -3.049, label: "Musselburgh" },
  EH22: { lat: 55.893, lng: -3.068, label: "Dalkeith" },
  EH26: { lat: 55.831, lng: -3.224, label: "Penicuik" },
  EH29: { lat: 55.956, lng: -3.402, label: "Kirkliston" },
  EH30: { lat: 55.99, lng: -3.398, label: "South Queensferry" },
  EH32: { lat: 55.959, lng: -2.981, label: "Prestonpans" },
  KY1: { lat: 56.116, lng: -3.159, label: "Kirkcaldy" },
  KY2: { lat: 56.132, lng: -3.176, label: "Kirkcaldy north" },
  KY3: { lat: 56.068, lng: -3.176, label: "Burntisland" },
  KY4: { lat: 56.112, lng: -3.344, label: "Cowdenbeath" },
  KY6: { lat: 56.185, lng: -3.173, label: "Glenrothes south" },
  KY7: { lat: 56.212, lng: -3.161, label: "Glenrothes north" },
  KY8: { lat: 56.2, lng: -2.997, label: "Leven" },
  KY11: { lat: 56.071, lng: -3.452, label: "Dunfermline" },
  KY12: { lat: 56.076, lng: -3.48, label: "Dunfermline west" },
  KY16: { lat: 56.339, lng: -2.796, label: "St Andrews" },
};

export function getPostcodePrefix(postcode = "") {
  const compact = postcode.toUpperCase().replace(/\s+/g, "");
  const match = compact.match(/^[A-Z]{1,2}\d{1,2}/);
  return match ? match[0] : "";
}

export function lookupPostcode(postcode = "") {
  const prefix = getPostcodePrefix(postcode);
  return postcodeCoordinates[prefix] ?? null;
}
