import {
  categoryRobotsContent,
  faqAnswerPlainText,
  shouldEmitCategoryItemListSchema,
} from './category-api.helpers';

describe('faqAnswerPlainText', () => {
  it('strips HTML for JSON-LD', () => {
    expect(faqAnswerPlainText('<p>Hello <a href="/x">link</a></p>')).toBe('Hello link');
  });
});

describe('categoryRobotsContent (Kanjivaram SEO)', () => {
  const base = {
    page: 1,
    sortValue: 'latest',
    tagList: [],
    priceFiltered: false,
  };

  it('indexes a stocked Kanjivaram hub', () => {
    expect(
      categoryRobotsContent({
        ...base,
        pageUrl: '/category/kanjivaram-silk-sarees',
        productTotal: 327,
      })
    ).toBe('index, follow');
  });

  it('indexes small Kanjivaram categories with 1-3 products', () => {
    expect(
      categoryRobotsContent({
        ...base,
        pageUrl: '/category/kanjivaram-pattu-silk-sarees',
        productTotal: 2,
      })
    ).toBe('index, follow');
  });

  it('indexes former forced-list pages when they have products', () => {
    expect(
      categoryRobotsContent({
        ...base,
        pageUrl: '/category/dark-neutral-colour-kanjivaram-silk-sarees',
        productTotal: 82,
      })
    ).toBe('index, follow');
  });

  it('noindexes former forced-list pages when empty', () => {
    expect(
      categoryRobotsContent({
        ...base,
        pageUrl: '/category/simple-kanjivaram-silk-sarees',
        productTotal: 0,
      })
    ).toBe('noindex, follow');
  });

  it('noindexes price-filtered and sorted views', () => {
    const p = { ...base, pageUrl: '/category/kanjivaram-silk-sarees', productTotal: 327 };
    expect(categoryRobotsContent({ ...p, priceFiltered: true })).toBe('noindex, follow');
    expect(categoryRobotsContent({ ...p, sortValue: 'price_low' })).toBe('noindex, follow');
  });

  it('noindexes paginated views', () => {
    expect(
      categoryRobotsContent({
        ...base,
        page: 2,
        pageUrl: '/category/kanjivaram-silk-sarees',
        productTotal: 327,
      })
    ).toBe('noindex, follow');
  });

  it('respects API force noindex flag', () => {
    expect(
      categoryRobotsContent({
        ...base,
        pageUrl: '/category/soft-silk',
        productTotal: 80,
        forceNoindex: true,
      })
    ).toBe('noindex, follow');
  });

  it('noindexes any empty collection (0 products)', () => {
    expect(
      categoryRobotsContent({ ...base, pageUrl: '/category/ajrakh', productTotal: 0 })
    ).toBe('noindex, follow');
  });

  it('does not noindex when the product count is unknown (API failed / still loading)', () => {
    expect(
      categoryRobotsContent({ ...base, pageUrl: '/category/kanjivaram-silk-sarees', productTotal: null })
    ).toBe('index, follow');
  });

  it('indexes a non-Kanjivaram collection with even 1 product', () => {
    expect(
      categoryRobotsContent({ ...base, pageUrl: '/category/ajrakh', productTotal: 1 })
    ).toBe('index, follow');
  });

  it('does not apply the empty rule to non-category listing pages', () => {
    expect(
      categoryRobotsContent({ ...base, pageUrl: '/new-arrivals', productTotal: 0 })
    ).toBe('index, follow');
  });

  it('does not emit item list schema when noindex', () => {
    expect(
      shouldEmitCategoryItemListSchema({
        ...base,
        pageUrl: '/category/daily-wear-kanjivaram-silk-sarees',
        productTotal: 0,
      })
    ).toBe(false);
  });
});
