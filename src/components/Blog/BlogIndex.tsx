import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import matter from 'gray-matter';

interface PostMeta {
  title: string;
  date: string;
  excerpt: string;
  slug: string;
}

export function BlogIndex() {
  const [posts, setPosts] = useState<PostMeta[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch('/posts/index.json');
        const postSlugs = await response.json();
        const postsData: PostMeta[] = [];

        for (const slug of postSlugs) {
          const postRes = await fetch(`/posts/${slug}.md`);
          const text = await postRes.text();
          const { data } = matter(text);
          
          postsData.push({
            title: data.title,
            date: data.date,
            excerpt: data.excerpt,
            slug
          });
        }

        // Sort by date (newest first)
        postsData.sort((a, b) => 
          new Date(b.date).getTime() - new Date(a.date).getTime()
        );

        setPosts(postsData);
      } catch (error) {
        console.error('Error loading posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <div>Loading posts...</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Electrical Insights & Tips</h1>
      <div className="space-y-8">
        {posts.map(post => (
          <article key={post.slug} className="border-b pb-8">
            <h2 className="text-2xl font-semibold mb-2">
              <Link to={`/blog/${post.slug}`} className="hover:text-[#f97316]">
                {post.title}
              </Link>
            </h2>
            <p className="text-gray-600 mb-2">
              {new Date(post.date).toLocaleDateString('en-GH', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
            <p className="text-gray-700 mb-4">{post.excerpt}</p>
            <Link 
              to={`/blog/${post.slug}`}
              className="text-[#f97316] font-medium hover:underline"
            >
              Read full article →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
