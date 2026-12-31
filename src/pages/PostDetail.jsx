import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleBookmark } from '../store/bookmarkSlice';

function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const dispatch = useDispatch();
  const bookmarkedItems = useSelector((state) => state.bookmarks.items);

  useEffect(() => {
    fetch(`${process.env.PUBLIC_URL}/db/posts.json`)
      .then((res) => res.json())
      .then((data) => {
        const foundPost = data.find((item) => String(item.id) === id);
        setPost(foundPost);
      })
      .catch((err) => console.error('데이터 로딩 에러:', err));
  }, [id]);

  if (!post) {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px' }}>
        <p>글을 불러오는 중입니다...</p>
      </div>
    );
  }

  const isBookmarked = bookmarkedItems.some((item) => item.id === post.id);

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '40px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <Link to="/" style={{ color: '#666', textDecoration: 'none' }}>
          ← 목록으로 돌아가기
        </Link>

        <button
          onClick={() => dispatch(toggleBookmark(post))}
          style={{
            padding: '8px 16px',
            borderRadius: '20px',
            border: '1px solid #00a86b',
            backgroundColor: isBookmarked ? '#00a86b' : '#fff',
            color: isBookmarked ? '#fff' : '#00a86b',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          {isBookmarked ? '★ 북마크됨' : '☆ 북마크 저장'}
        </button>
      </div>

      <article>
        <span style={{ fontSize: '14px', color: '#00a86b', fontWeight: 'bold' }}>
          {post.category}
        </span>
        <h1 style={{ fontSize: '30px', lineHeight: '1.4', margin: '12px 0' }}>
          {post.title}
        </h1>
        <div style={{ fontSize: '14px', color: '#999', paddingBottom: '24px', borderBottom: '1px solid #eee' }}>
          {post.date} · {post.readTime}
        </div>

        <div
          style={{
            marginTop: '32px',
            fontSize: '17px',
            lineHeight: '1.8',
            color: '#333',
            whiteSpace: 'pre-line',
          }}
        >
          {post.image && (
  <img
    src={
      post.image.startsWith('http')
        ? post.image
        : `${process.env.PUBLIC_URL}${post.image}`
    }
    alt={post.title}
    style={{
      width: '100%',
      maxHeight: '420px',
      objectFit: 'cover',
      borderRadius: '10px',
      marginTop: '24px',
    }}
  />
)}
          {post.content}
        </div>

        <div style={{ marginTop: '40px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {post.tags.map((tag, index) => (
            <span
              key={index}
              style={{
                fontSize: '13px',
                color: '#555',
                backgroundColor: '#f5f5f5',
                padding: '6px 12px',
                borderRadius: '20px',
              }}
            >
              #{tag}
            </span>
          ))}
        </div>
      </article>
    </div>
  );
}

export default PostDetail;