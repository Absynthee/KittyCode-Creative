export const offer = {
  percent: 15,
  name: "Christmas offer",
  until: "1st February",
  lastDay: "2027-02-01",
  endsAt: "2027-02-02T00:00:00Z",
  postHref: "/blog/merry-christmas-from-kittycode-creative",
};

export const offerActive = () => Date.now() < Date.parse(offer.endsAt);

export const discounted = (price: number) =>
  Math.round(price * (100 - offer.percent)) / 100;

export const formatPrice = (price: number) =>
  `£${price.toLocaleString("en-GB", {
    minimumFractionDigits: Number.isInteger(price) ? 0 : 2,
  })}`;

export const offerPrice = (price: number) =>
  offerActive()
    ? { price: String(discounted(price)), priceValidUntil: offer.lastDay }
    : { price: String(price) };

export function expireOffers() {
  if (offerActive()) return;
  document
    .querySelectorAll<HTMLElement>("[data-offer]")
    .forEach((element) => {
      element.dataset.offer = "off";
    });
}
