import React, { useState } from 'react';
import axios from 'axios';

const CreatePost = () => {
  // 1. Create state variables to hold your form inputs
  const [image, setImage] = useState(null);
  const [caption, setCaption] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // 2. Handle file selection change event
  const handleFileChange = (e) => {
    setImage(e.target.files[0]); // Grab the raw selected file
  };

  // 3. Handle form submission event
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevents browser from reloading the page
    setLoading(true);
    setMessage('');

    // Because we are uploading an image file, we must use FormData
    const formData = new FormData();
    formData.append('image', image);
    formData.append('caption', caption);

    try {
      // 4. Send the POST request to your backend server port (usually 5000 or 8000)
      const response = await axios.post('http://localhost:3000/api/posts', formData, {headers: {
    'Content-Type': 'multipart/form-data',
  },
});

      setMessage('Post published successfully!');
      // Optional: Clear form inputs after success
      setCaption('');
      e.target.reset(); 
    } catch (error) {
      console.error('Error uploading post:', error);
      setMessage(error.response?.data?.message || 'Failed to publish post.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container">
      <section className="japanese-card">
        <h2>Create Post</h2>
        
        <form onSubmit={handleSubmit}>  
          <div className="form-group">
            <label>Select Artwork</label>
            <input 
              type="file" 
              name="image" 
              accept="image/*" 
              onChange={handleFileChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Story Caption</label>
            <input 
              type="text" 
              name="caption" 
              placeholder="Enter your caption here..." 
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              required 
            />
          </div>

          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? 'Publishing...' : 'Publish Post'}
          </button>

          {message && (
            <p style={{ 
              textAlign: 'center', 
              marginTop: '16px', 
              color: message.includes('success') ? '#16a34a' : '#bc002d',
              fontWeight: '600'
            }}>
              {message}
            </p>
          )}
        </form>
      </section>
    </main>
  );
};

export default CreatePost;
