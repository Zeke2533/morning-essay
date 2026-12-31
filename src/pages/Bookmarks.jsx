import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleBookmark } from '../store/bookmarkSlice';

function Bookmarks() {
  const bookmarkedItems = useSelector((state) => state.bookmarks.items);
  const dispatch = useDispatch();

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px' }}>
      <header style={{ borderBottom: '1px solid #eee', paddingBottom: '20px', marginBottom: '32px' }}>
        <Link to="/" style={{ display: 'inline-block', marginBottom: '12px', color: '#666', textDecoration: 'none', fontSize: '14px' }}>
          ← 목록으로 돌아가기
        </Link>
        <h1 style={{ fontSize: '28px', margin: '0 0 8px 0' }}>북마크한 글</h1>
        <p style={{ color: '#666', margin: 0 }}>총 {bookmarkedItems.length}편이 저장되어 있습니다.</p>
      </header>

      <main>
        {bookmarkedItems.length === 0 ? (
          <p style={{ color: '#888', padding: '40px 0', textAlign: 'center' }}>
            아직 북마크한 글이 없습니다. 마음에 드는 묵상글을 저장해 보세요.
          </p>
        ) : (
          bookmarkedItems.map((post) => (
            <article
              key={post.id}
              style={{
                padding: '24px 0',
                borderBottom: '1px solid #f0f0f0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '16px',
              }}
            >
              <Link
                to={`/post/${post.id}`}
                style={{ textDecoration: 'none', color: 'inherit', flex: 1 }}
              >
                <span style={{ fontSize: '13px', color: '#00a86b', fontWeight: 'bold' }}>
                  {post.category}
                </span>
                <h2 style={{ fontSize: '20px', margin: '8px 0' }}>{post.title}</h2>
                <p style={{ color: '#555', lineHeight: '1.6', margin: '0 0 8px 0', fontSize: '15px' }}>
                  {post.summary}
                </p>
                <div style={{ fontSize: '13px', color: '#999' }}>
                  {post.date} · {post.readTime}
                </div>
              </Link>

              <button
                onClick={() => dispatch(toggleBookmark(post))}
                style={{
                  padding: '6px 12px',
                  borderRadius: '16px',
                  border: '1px solid #ddd',
                  backgroundColor: '#fff',
                  color: '#666',
                  fontSize: '13px',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                해제
              </button>
            </article>
          ))
        )}
      </main>
    </div>
  );
}

export default Bookmarks;