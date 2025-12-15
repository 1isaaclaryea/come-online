import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import matter from 'gray-matter';

interface PostMeta {
  title: string;
  excerpt: string;
  slug: string;
}

export function BlogSection() {
  const [posts, setPosts] = useState<PostMeta[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch('/posts/index.json');
        const postSlugs = await response.json();
        const latestPosts: PostMeta[] = [];

        // Only get the 2 most recent posts
        for (let i = 0; i < Math.min(2, postSlugs.length); i++) {
          const slug = postSlugs[i];
          const postRes = await fetch(`/posts/${slug}.md`);
          const text = await postRes.text();
          const { data } = matter(text);
          
          latestPosts.push({
            title: data.title,
            excerpt: data.excerpt,
            slug
          });
        }

        setPosts(latestPosts);
      } catch (error) {
        console.error('Error loading posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return null;

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Electrical Insights & Tips</h2>
          <Link to="/blog" className="text-[#f97316] font-medium hover:underline">
            View all articles →
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {posts.map(post => (
            <article key={post.slug} className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
              <p className="text-gray-600 mb-4">{post.excerpt}</p>
              <Link 
                to={`/blog/${post.slug}`}
                className="text-[#f97316] hover:underline"
              >
                Read more →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
