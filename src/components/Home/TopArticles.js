import React from 'react';
import { Link } from 'react-router-dom';

const rowStyle = {
  display: 'flex',
  alignItems: 'baseline'
};

const rankStyle = {
  marginRight: '0.3rem',
  flexShrink: 0
};

const titleStyle = {
  display: 'block',
  flex: '1 1 auto',
  minWidth: 0,
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  maxWidth: '100%'
};

const listStyle = {
  paddingLeft: 0,
  marginBottom: 0,
  listStyle: 'none'
};

const itemStyle = {
  marginBottom: '0.5rem'
};

const metaStyle = {
  fontSize: '0.8rem',
  color: '#bbb'
};

const TopArticles = props => {
  const { articles, error } = props;

  if (error) {
    return <div>Could not load top articles.</div>;
  }

  if (articles === undefined || articles === null) {
    return <div>Loading articles...</div>;
  }

  if (articles.length === 0) {
    return <div>No favorited articles yet.</div>;
  }

  return (
    <ol className="top-articles" style={listStyle}>
      {articles.map((article, index) => {
        const username = article.author ? article.author.username : '';
        return (
          <li key={article.slug} style={itemStyle}>
            <div style={rowStyle}>
              <span className="top-article-rank" style={rankStyle}>
                {index + 1}.
              </span>
              <Link
                to={`/article/${article.slug}`}
                title={article.title}
                style={titleStyle}>
                {article.title}
              </Link>
            </div>
            <div style={metaStyle}>
              <Link to={`/@${username}`}>{username}</Link>
              {' '}
              <span className="top-article-favorites">
                <i className="ion-heart"></i> {article.favoritesCount}
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
};

export default TopArticles;
