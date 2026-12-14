import {
  HOME_PAGE_LOADED,
  HOME_PAGE_UNLOADED,
  TOP_ARTICLES_LOADED
} from '../constants/actionTypes';

export default (state = {}, action) => {
  switch (action.type) {
    case HOME_PAGE_LOADED:
      return {
        ...state,
        tags: action.payload[0].tags
      };
    case TOP_ARTICLES_LOADED:
      if (action.error) {
        return { ...state, topArticles: null, topArticlesError: true };
      }
      return {
        ...state,
        topArticles: action.payload.articles,
        topArticlesError: false
      };
    case HOME_PAGE_UNLOADED:
      return {};
    default:
      return state;
  }
};
