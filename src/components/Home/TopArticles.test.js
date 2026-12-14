import React from 'react';
import ReactDOM from 'react-dom';
import { MemoryRouter } from 'react-router-dom';
import TopArticles from './TopArticles';

let container;

const render = props => {
  ReactDOM.render(
    <MemoryRouter>
      <TopArticles {...props} />
    </MemoryRouter>,
    container
  );
  return container;
};

beforeEach(() => {
  container = document.createElement('div');
  document.body.appendChild(container);
});

afterEach(() => {
  ReactDOM.unmountComponentAtNode(container);
  document.body.removeChild(container);
  container = null;
});

const longTitle =
  'A very long article title that should be truncated on one line with an ellipsis in the sidebar';

const articles = [
  { slug: 'first-slug', title: longTitle, favoritesCount: 12, author: { username: 'alice' } },
  { slug: 'second-slug', title: 'Second', favoritesCount: 7, author: { username: 'bob' } },
  { slug: 'third-slug', title: 'Third', favoritesCount: 1, author: { username: 'carol' } }
];

describe('components/Home/TopArticles', () => {
  it('TC-13: shows loading state when articles is undefined and no error', () => {
    const el = render({});
    expect(el.textContent).toContain('Loading articles...');
    expect(el.querySelectorAll('li').length).toBe(0);
  });

  it('TC-13: shows loading state when articles is null and error is false', () => {
    const el = render({ articles: null, error: false });
    expect(el.textContent).toContain('Loading articles...');
    expect(el.querySelectorAll('li').length).toBe(0);
  });

  it('TC-14: shows empty state for empty array', () => {
    const el = render({ articles: [] });
    expect(el.textContent).toContain('No favorited articles yet.');
    expect(el.textContent).not.toContain('Loading articles...');
    expect(el.querySelectorAll('li').length).toBe(0);
  });

  it('TC-15: shows error state and not loading', () => {
    const el = render({ articles: null, error: true });
    expect(el.textContent).toContain('Could not load top articles.');
    expect(el.textContent).not.toContain('Loading articles...');
    expect(el.querySelectorAll('li').length).toBe(0);
  });

  it('TC-15: error takes precedence even when stale articles exist', () => {
    const el = render({ articles, error: true });
    expect(el.textContent).toContain('Could not load top articles.');
    expect(el.querySelectorAll('li').length).toBe(0);
  });

  it('TC-16: renders ranked list with links, heart + count, tooltip, ellipsis, no avatar/button', () => {
    const el = render({ articles, error: false });
    const items = el.querySelectorAll('li');
    expect(items.length).toBe(3);

    articles.forEach((article, i) => {
      const li = items[i];
      expect(li.querySelector('.top-article-rank').textContent).toBe(`${i + 1}.`);

      const titleLink = li.querySelector(`a[href="/article/${article.slug}"]`);
      expect(titleLink).not.toBeNull();
      expect(titleLink.getAttribute('title')).toBe(article.title);
      expect(titleLink.textContent).toBe(article.title);
      expect(titleLink.style.whiteSpace).toBe('nowrap');
      expect(titleLink.style.overflow).toBe('hidden');
      expect(titleLink.style.textOverflow).toBe('ellipsis');

      const authorLink = li.querySelector(`a[href="/@${article.author.username}"]`);
      expect(authorLink).not.toBeNull();
      expect(authorLink.textContent).toBe(article.author.username);

      const heart = li.querySelector('i.ion-heart');
      expect(heart).not.toBeNull();
      expect(heart.parentNode.textContent).toContain(String(article.favoritesCount));
    });

    expect(el.querySelector('img')).toBeNull();
    expect(el.querySelector('button')).toBeNull();
    expect(el.textContent).not.toContain('Loading articles...');
    expect(el.textContent).not.toContain('No favorited articles yet.');
  });
});
