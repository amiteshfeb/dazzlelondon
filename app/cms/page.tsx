'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useCmsAuth } from '@/components/cms/AuthProvider';
import { BlogEditor } from '@/components/cms/BlogEditor';
import { BLOG_CATEGORIES } from '@/data/blog';
import {
  deleteCmsBlog,
  fetchCmsBlogs,
  saveCmsBlog,
  seedStaticBlogsToFirestore,
  type CmsBlogRecord,
} from '@/lib/cms-blogs';
import type { BlogPost } from '@/types/blog';

export default function CmsDashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading, configured, signOut } = useCmsAuth();

  const [blogs, setBlogs] = useState<CmsBlogRecord[]>([]);
  const [loadingBlogs, setLoadingBlogs] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [editingPost, setEditingPost] = useState<BlogPost | null | 'new'>(null);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<CmsBlogRecord | null>(
    null
  );
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error' | 'warning';
    text: string;
  } | null>(null);

  const loadBlogs = useCallback(async () => {
    setLoadingBlogs(true);
    try {
      const list = await fetchCmsBlogs();
      setBlogs(list);
    } catch (err) {
      setFeedback({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'Failed to load blogs from Firestore.',
      });
    } finally {
      setLoadingBlogs(false);
    }
  }, []);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/cms/login');
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    if (user) {
      void loadBlogs();
    }
  }, [user, loadBlogs]);

  const filteredBlogs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return blogs.filter((post) => {
      const matchesCategory =
        categoryFilter === 'all' || post.category === categoryFilter;
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.slug.toLowerCase().includes(q) ||
        post.categoryLabel.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [blogs, search, categoryFilter]);

  async function handleSave(post: BlogPost, previousSlug?: string) {
    setSaving(true);
    setFeedback(null);
    try {
      await saveCmsBlog(post, previousSlug);
      setEditingPost(null);
      setFeedback({
        type: 'success',
        text: previousSlug
          ? `Updated "${post.title}".`
          : `Created "${post.title}".`,
      });
      await loadBlogs();
    } finally {
      setSaving(false);
    }
  }

  async function handleConfirmDelete() {
    if (!pendingDelete) return;
    setDeleting(true);
    setFeedback(null);
    try {
      await deleteCmsBlog(pendingDelete.slug);
      const deletedTitle = pendingDelete.title;
      setPendingDelete(null);
      setFeedback({
        type: 'success',
        text: `Deleted "${deletedTitle}".`,
      });
      await loadBlogs();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to delete blog.',
      });
    } finally {
      setDeleting(false);
    }
  }

  async function handleSeedStatic() {
    setSeeding(true);
    setFeedback(null);
    try {
      const count = await seedStaticBlogsToFirestore();
      setFeedback({
        type: 'success',
        text: `Imported ${count} existing blog posts into Firestore.`,
      });
      await loadBlogs();
    } catch (err) {
      setFeedback({
        type: 'error',
        text:
          err instanceof Error ? err.message : 'Failed to import existing blogs.',
      });
    } finally {
      setSeeding(false);
    }
  }

  async function handleSignOut() {
    await signOut();
    router.replace('/cms/login');
  }

  if (authLoading || !user) {
    return (
      <div className="cms-auth-wrap">
        <div className="cms-auth-card" style={{ textAlign: 'center' }}>
          <p style={{ margin: 0 }}>Checking authentication…</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <header className="cms-header">
        <Link href="/cms" className="cms-brand" onClick={() => setEditingPost(null)}>
          <span className="cms-brand-mark">D</span>
          <span className="cms-brand-text">
            <strong>Dazzle London</strong>
            <span>Blog CMS</span>
          </span>
        </Link>

        <div className="cms-header-actions">
          <Link href="/blog" className="cms-btn cms-btn-ghost cms-btn-sm">
            View Site Blog
          </Link>
          <span className="cms-user-pill">{user.email}</span>
          <button
            type="button"
            className="cms-btn cms-btn-ghost cms-btn-sm"
            onClick={handleSignOut}
          >
            Sign Out
          </button>
        </div>
      </header>

      <main className="cms-container">
        {!configured && (
          <div className="cms-alert cms-alert-warning">
            Firebase keys are missing in <code>.env.local</code>. Configure them
            to enable Firestore saving and deletion.
          </div>
        )}

        {feedback && (
          <div className={`cms-alert cms-alert-${feedback.type}`} role="status">
            {feedback.text}
          </div>
        )}

        {editingPost ? (
          <BlogEditor
            initialPost={editingPost === 'new' ? null : editingPost}
            saving={saving}
            onSave={handleSave}
            onCancel={() => setEditingPost(null)}
          />
        ) : (
          <>
            <div className="cms-page-head">
              <div>
                <h1>Blog Posts</h1>
                <p>Add, edit, and delete Dazzle London blog articles.</p>
              </div>
              <div className="cms-header-actions">
                <button
                  type="button"
                  className="cms-btn cms-btn-secondary"
                  onClick={handleSeedStatic}
                  disabled={seeding}
                >
                  {seeding ? 'Resetting…' : 'Reset Default Blogs'}
                </button>
                <button
                  type="button"
                  className="cms-btn cms-btn-primary"
                  onClick={() => setEditingPost('new')}
                >
                  + Add New Blog
                </button>
              </div>
            </div>

            <div className="cms-stats">
              <div className="cms-stat-card">
                <span>Total Blogs</span>
                <strong>{blogs.length}</strong>
              </div>
              <div className="cms-stat-card">
                <span>Filtered Results</span>
                <strong>{filteredBlogs.length}</strong>
              </div>
              <div className="cms-stat-card">
                <span>Categories</span>
                <strong>{BLOG_CATEGORIES.length}</strong>
              </div>
            </div>

            <div className="cms-toolbar">
              <input
                className="cms-input"
                type="search"
                placeholder="Search by title, slug, or category…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select
                className="cms-select"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="all">All Categories</option>
                {BLOG_CATEGORIES.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="cms-card">
              {loadingBlogs ? (
                <div className="cms-empty">Loading blog posts…</div>
              ) : filteredBlogs.length === 0 ? (
                <div className="cms-empty">
                  <h3>No blog posts found</h3>
                  <p>
                    {blogs.length === 0
                      ? 'Click "Add New Blog" to create your first post, or "Import Existing Blogs" to load existing articles into Firestore.'
                      : 'Try adjusting your search or category filter.'}
                  </p>
                </div>
              ) : (
                <div className="cms-table-wrap">
                  <table className="cms-table">
                    <thead>
                      <tr>
                        <th>Article</th>
                        <th>Category</th>
                        <th>Published</th>
                        <th>Read Time</th>
                        <th style={{ textAlign: 'right' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredBlogs.map((post) => (
                        <tr key={post.slug}>
                          <td>
                            <span className="cms-blog-title">{post.title}</span>
                            <span className="cms-blog-slug">/blogs/{post.slug}/</span>
                          </td>
                          <td>
                            <span className="cms-badge">
                              {post.categoryLabel}
                            </span>
                          </td>
                          <td>{post.dateDisplay || post.publishedAt}</td>
                          <td>{post.readTimeMinutes} min</td>
                          <td>
                            <div className="cms-row-actions">
                              <button
                                type="button"
                                className="cms-btn cms-btn-secondary cms-btn-sm"
                                onClick={() => setEditingPost(post)}
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                className="cms-btn cms-btn-danger cms-btn-sm"
                                onClick={() => setPendingDelete(post)}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </main>

      {pendingDelete && (
        <div
          className="cms-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cms-delete-title"
        >
          <div className="cms-modal">
            <h3 id="cms-delete-title">Delete blog post?</h3>
            <p>
              Are you sure you want to permanently delete{' '}
              <strong>&quot;{pendingDelete.title}&quot;</strong> from Firestore?
              This action cannot be undone.
            </p>
            <div className="cms-modal-actions">
              <button
                type="button"
                className="cms-btn cms-btn-secondary"
                onClick={() => setPendingDelete(null)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="cms-btn cms-btn-danger"
                onClick={handleConfirmDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting…' : 'Delete Permanently'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
