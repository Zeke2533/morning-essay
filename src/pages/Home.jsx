import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Home() {
  const [posts, setPosts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [searchQuery, setSearchQuery] = useState(''); // 검색어 상태 추가

  const bookmarkedCount = useSelector((state) => state.bookmarks.items.length);
  const categories = ['전체', '일상의 묵상', '신학·인문', '내러티브', '공동체·사역'];

  useEffect(() => {
    fetch(`${process.env.PUBLIC_URL}/db/posts.json`)
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.error('데이터 로딩 에러:', err));
  }, []);

  // 1) 카테고리 필터링 + 2) 검색어 필터링 (제목, 요약, 본문, 태그)
  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      selectedCategory === '전체' || post.category === selectedCategory;

    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      post.title.toLowerCase().includes(query) ||
      post.summary.toLowerCase().includes(query) ||
      post.content.toLowerCase().includes(query) ||
      post.tags.some((tag) => tag.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="container">
      <header className="site-header">
        <div>
          <h1 className="site-title">Morning Essay</h1>
          <p className="site-subtitle">사유와 묵상을 기록하는 공간</p>
        </div>
        <Link to="/bookmarks" className="bookmark-nav-btn">
          ★ 북마크 ({bookmarkedCount})
        </Link>
      </header>

      {/* 검색창 영역 */}
      <div className="search-box">
        <input
          type="text"
          className="search-input"
          placeholder="제목, 본문, 태그로 글 검색 (예: 루이스, AI, 공감)"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button
            className="search-clear-btn"
            onClick={() => setSearchQuery('')}
            aria-label="검색어 지우기"
          >
            ✕
          </button>
        )}
      </div>

      {/* 카테고리 탭 버튼 영역 */}
      <nav className="category-nav">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
          >
            {cat}
          </button>
        ))}
      </nav>

      <p className="post-count">총 {filteredPosts.length}편의 글</p>

      <main>
        {filteredPosts.length === 0 ? (
          <p className="empty-message">
            '{searchQuery}'에 대한 검색 결과가 없습니다.
          </p>
        ) : (
          filteredPosts.map((post) => (
            <Link
              key={post.id}
              to={`/post/${post.id}`}
              className="post-card-link"
            >
              <article className="post-card">
  <div className="post-card-text">
    <span className="post-category">{post.category}</span>
    <h2 className="post-title">{post.title}</h2>
    <p className="post-summary">{post.summary}</p>
    <div className="post-meta">
      {post.date} · {post.readTime}
    </div>
  </div>
  {post.image && (
    <img
      src={
        post.image.startsWith('http')
          ? post.image
          : `${process.env.PUBLIC_URL}${post.image}`
      }
      alt={post.title}
      className="post-thumbnail"
    />
  )}
</article>
            </Link>
          ))
        )}
      </main>
    </div>
  );
}

export default Home;