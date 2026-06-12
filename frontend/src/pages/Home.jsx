import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/posts');
        setPosts(response.data);
      } catch (error) {
        console.error('Error fetching posts feed:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) {
    return <div style={{ color: 'var(--clr-primary)', textAlign: 'center', marginTop: '40px', fontFamily: 'Cinzel, serif', fontWeight: '700' }}>Loading Feed...</div>;
  }

  return (
    <main style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '40px 24px' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '40px', fontFamily: 'system-ui, sans-serif', color: 'var(--clr-primary)', letterSpacing: '2px' }}>
        ARTWORK FEED
      </h1>

      {posts.length === 0 ? (
        <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No posts published yet.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '32px' }}>
          {posts.map((post) => (
            <article key={post._id} className="japanese-card" style={{ padding: '20px' }}>
              <div style={{ width: '100%', height: '300px', overflow: 'hidden', borderRadius: '2px', marginBottom: '16px', border: '1px solid rgba(188, 0, 45, 0.15)' }}>
                <img 
                  src={`http://localhost:3000${post.imageUrl}`} 
                  alt={post.caption} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <p style={{ fontWeight: '600', color: 'var(--text-main)', lineHeight: '1.4' }}>{post.caption}</p>
              <small style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '8px', display: 'block' }}>
                {new Date(post.createdAt).toLocaleDateString()}
              </small>
            </article>
          ))}
        </div>
      )}
    </main>
  );
};

export default Home;
