// Canonical production identity, including on preview deployments.
export const siteUrl = "https://www.tedmalanda.com";
export const absoluteUrl = (path: string) => new URL(path, siteUrl + "/").href;
