export function buildGadgetSeo(productName: string, description: string, image?: string) {
  return {
    title: `${productName} | Gadget Galaxy`,
    description: description.slice(0, 160),
    openGraph: {
      title: productName,
      description,
      images: image ? [{ url: image }] : [],
    },
  };
}
