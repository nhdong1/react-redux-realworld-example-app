import home from './home';
import {
  APPLY_TAG_FILTER,
  CHANGE_TAB,
  HOME_PAGE_UNLOADED,
  SET_PAGE,
  TOP_ARTICLES_LOADED
} from '../constants/actionTypes';

const a1 = { slug: 'a1', title: 'A1', favoritesCount: 5 };
const a2 = { slug: 'a2', title: 'A2', favoritesCount: 3 };

describe('reducers/home', () => {
  it('TC-11: TOP_ARTICLES_LOADED success sets topArticles and clears error', () => {
    const state = home({ tags: ['x'] }, {
      type: TOP_ARTICLES_LOADED,
      payload: { articles: [a1, a2] }
    });
    expect(state.topArticles).toEqual([a1, a2]);
    expect(state.topArticlesError).toBe(false);
    expect(state.tags).toEqual(['x']);
  });

  it('TC-11: TOP_ARTICLES_LOADED with empty list keeps empty array (not error)', () => {
    const state = home({}, { type: TOP_ARTICLES_LOADED, payload: { articles: [] } });
    expect(state.topArticles).toEqual([]);
    expect(state.topArticlesError).toBe(false);
  });

  it('TC-11: TOP_ARTICLES_LOADED error sets topArticles null and topArticlesError true', () => {
    const state = home({ tags: ['x'], topArticles: [a1] }, {
      type: TOP_ARTICLES_LOADED,
      error: true,
      payload: { errors: { network: ['unavailable'] } }
    });
    expect(state.topArticles).toBeNull();
    expect(state.topArticlesError).toBe(true);
    expect(state.tags).toEqual(['x']);
  });

  it('TC-11: APPLY_TAG_FILTER, CHANGE_TAB, SET_PAGE do not change topArticles', () => {
    const initial = { tags: ['x'], topArticles: [a1, a2], topArticlesError: false };
    const actions = [
      { type: APPLY_TAG_FILTER, tag: 'x', payload: { articles: [], articlesCount: 0 } },
      { type: CHANGE_TAB, tab: 'feed', payload: { articles: [], articlesCount: 0 } },
      { type: SET_PAGE, page: 2, payload: { articles: [], articlesCount: 0 } }
    ];
    actions.forEach(action => {
      const next = home(initial, action);
      expect(next).toBe(initial);
      expect(next.topArticles).toEqual([a1, a2]);
      expect(next.topArticlesError).toBe(false);
    });
  });

  it('TC-11: HOME_PAGE_UNLOADED resets state to {}', () => {
    const state = home(
      { tags: ['x'], topArticles: [a1, a2], topArticlesError: false },
      { type: HOME_PAGE_UNLOADED }
    );
    expect(state).toEqual({});
  });
});
