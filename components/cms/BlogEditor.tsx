'use client';

import { useState, type FormEvent } from 'react';
import { RichTextEditor } from '@/components/cms/RichTextEditor';
import { BLOG_CATEGORIES } from '@/data/blog';
import { formatDisplayDate, slugifyTitle } from '@/lib/cms-blogs';
import type {
  BlogCategorySlug,
  BlogContentSection,
  BlogHeadingLevel,
  BlogPost,
} from '@/types/blog';

interface BlogEditorProps {
  initialPost?: BlogPost | null;
  saving: boolean;
  onSave: (post: BlogPost, previousSlug?: string) => Promise<void>;
  onCancel: () => void;
}

type EditableSection =
  | {
      type: 'paragraph';
      id: string;
      heading: string;
      headingLevel: BlogHeadingLevel;
      bodyText: string;
    }
  | {
      type: 'list';
      id: string;
      heading: string;
      headingLevel: BlogHeadingLevel;
      ordered: boolean;
      intro: string;
      itemsText: string;
    }
  | { type: 'checklist'; id: string; heading: string; itemsText: string }
  | {
      type: 'callout';
      id: string;
      eyebrow: string;
      title: string;
      body: string;
      ctaLabel: string;
      ctaHref: string;
    };

function toEditableSections(sections: BlogContentSection[]): EditableSection[] {
  if (!sections.length) {
    return [
      {
        type: 'paragraph',
        id: 'section-1',
        heading: '',
        headingLevel: 'h2',
        bodyText: '',
      },
    ];
  }

  return sections.map((sec, index) => {
    const id = sec.id || `section-${index + 1}`;
    if (sec.type === 'paragraph') {
      return {
        type: 'paragraph',
        id,
        heading: sec.heading || '',
        headingLevel: sec.headingLevel || 'h2',
        bodyText: sec.body.join('\n\n'),
      };
    }
    if (sec.type === 'list') {
      return {
        type: 'list',
        id,
        heading: sec.heading,
        headingLevel: sec.headingLevel || 'h2',
        ordered: Boolean(sec.ordered),
        intro: sec.intro || '',
        itemsText: sec.items
          .map((item) => (item.title ? `${item.title}: ${item.text}` : item.text))
          .join('\n'),
      };
    }
    if (sec.type === 'checklist') {
      return {
        type: 'checklist',
        id,
        heading: sec.heading,
        itemsText: sec.items.join('\n'),
      };
    }
    return {
      type: 'callout',
      id,
      eyebrow: sec.eyebrow,
      title: sec.title,
      body: sec.body,
      ctaLabel: sec.ctaLabel || '',
      ctaHref: sec.ctaHref || '',
    };
  });
}

function fromEditableSections(sections: EditableSection[]): BlogContentSection[] {
  return sections
    .map((sec, index): BlogContentSection | null => {
      const id = sec.id.trim() || `section-${index + 1}`;
      if (sec.type === 'paragraph') {
        const body = sec.bodyText
          .split(/\n{2,}/)
          .map((p) => p.trim())
          .filter(Boolean);
        if (!body.length && !sec.heading.trim()) return null;
        if (sec.heading.trim()) {
          return {
            type: 'paragraph',
            id,
            heading: sec.heading.trim(),
            headingLevel: sec.headingLevel,
            body,
          };
        }
        return {
          type: 'paragraph',
          id,
          body,
        };
      }

      if (sec.type === 'list') {
        const items = sec.itemsText
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean)
          .map((line) => {
            const sep = line.indexOf(':');
            if (sep > 0 && sep < 60) {
              return {
                title: line.slice(0, sep).trim(),
                text: line.slice(sep + 1).trim(),
              };
            }
            return { text: line };
          });
        if (!items.length) return null;
        return {
          type: 'list',
          id,
          heading: sec.heading.trim() || 'Key Points',
          headingLevel: sec.headingLevel,
          ordered: sec.ordered,
          ...(sec.intro.trim() ? { intro: sec.intro.trim() } : {}),
          items,
        };
      }

      if (sec.type === 'checklist') {
        const items = sec.itemsText
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean);
        if (!items.length) return null;
        return {
          type: 'checklist',
          id,
          heading: sec.heading.trim() || 'Checklist',
          items,
        };
      }

      if (!sec.title.trim() && !sec.body.trim()) return null;
      return {
        type: 'callout',
        id,
        eyebrow: sec.eyebrow.trim() || 'Note',
        title: sec.title.trim(),
        body: sec.body.trim(),
        ...(sec.ctaLabel.trim() ? { ctaLabel: sec.ctaLabel.trim() } : {}),
        ...(sec.ctaHref.trim() ? { ctaHref: sec.ctaHref.trim() } : {}),
      };
    })
    .filter((item): item is BlogContentSection => item !== null);
}

export function BlogEditor({
  initialPost,
  saving,
  onSave,
  onCancel,
}: BlogEditorProps) {
  const isEditing = Boolean(initialPost);
  const today = new Date().toISOString().slice(0, 10);

  const [title, setTitle] = useState(initialPost?.title || '');
  const [shortTitle, setShortTitle] = useState(initialPost?.shortTitle || '');
  const [slug, setSlug] = useState(initialPost?.slug || '');
  const [slugTouched, setSlugTouched] = useState(isEditing);
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt || '');
  const [category, setCategory] = useState<BlogCategorySlug>(
    initialPost?.category || 'office-cleaning'
  );
  const [tagsText, setTagsText] = useState(
    initialPost?.tags?.join(', ') || ''
  );
  const [publishedAt, setPublishedAt] = useState(
    initialPost?.publishedAt || today
  );
  const [readTimeMinutes, setReadTimeMinutes] = useState(
    initialPost?.readTimeMinutes || 5
  );
  const [authorName, setAuthorName] = useState(
    initialPost?.author?.name || 'Dazzle Editorial Team'
  );
  const [authorRole, setAuthorRole] = useState(
    initialPost?.author?.role || 'Workplace Operations Specialists'
  );
  const [authorBio, setAuthorBio] = useState(
    initialPost?.author?.bio ||
      'Commercial cleaning and ESG compliance experts serving London offices since 2011.'
  );
  const [authorAvatar, setAuthorAvatar] = useState(
    initialPost?.author?.avatarSrc || '/assets/img_e88a280c.webp'
  );
  const [heroSrc, setHeroSrc] = useState(
    initialPost?.heroImage?.src || '/assets/img_e88a280c.webp'
  );
  const [heroAlt, setHeroAlt] = useState(initialPost?.heroImage?.alt || '');
  const [takeawaysText, setTakeawaysText] = useState(
    initialPost?.keyTakeaways?.join('\n') || ''
  );
  const [sections, setSections] = useState<EditableSection[]>(
    toEditableSections(initialPost?.sections || [])
  );
  const [metaTitle, setMetaTitle] = useState(initialPost?.metaTitle || '');
  const [metaDescription, setMetaDescription] = useState(
    initialPost?.metaDescription || ''
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  function moveSection(from: number, to: number) {
    if (from === to || from < 0 || to < 0) return;
    setSections((prev) => {
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      if (!moved) return prev;
      next.splice(to, 0, moved);
      return next;
    });
  }

  function handleImageUpload(
    file: File | undefined,
    onLoad: (dataUrl: string) => void
  ) {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setFormError('Please select a valid image file (PNG, JPG, WebP, etc.).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFormError(null);
        onLoad(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  function handleTitleChange(value: string) {
    setTitle(value);
    if (!slugTouched) {
      setSlug(slugifyTitle(value));
    }
    if (!shortTitle) {
      setShortTitle(value);
    }
  }

  function addSection(type: EditableSection['type']) {
    const id = `section-${sections.length + 1}`;
    if (type === 'paragraph') {
      setSections((prev) => [
        ...prev,
        { type: 'paragraph', id, heading: '', headingLevel: 'h2', bodyText: '' },
      ]);
    } else if (type === 'list') {
      setSections((prev) => [
        ...prev,
        {
          type: 'list',
          id,
          heading: '',
          headingLevel: 'h2',
          ordered: false,
          intro: '',
          itemsText: '',
        },
      ]);
    } else if (type === 'checklist') {
      setSections((prev) => [
        ...prev,
        { type: 'checklist', id, heading: '', itemsText: '' },
      ]);
    } else {
      setSections((prev) => [
        ...prev,
        {
          type: 'callout',
          id,
          eyebrow: 'Pro Tip',
          title: '',
          body: '',
          ctaLabel: 'Get a Free Quote',
          ctaHref: '/contactus/',
        },
      ]);
    }
  }

  function updateSection(index: number, patch: Partial<EditableSection>) {
    setSections((prev) =>
      prev.map((sec, i) =>
        i === index ? ({ ...sec, ...patch } as EditableSection) : sec
      )
    );
  }

  function removeSection(index: number) {
    setSections((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(null);

    const cleanTitle = title.trim();
    const cleanSlug = slugifyTitle(slug || title);

    if (!cleanTitle) {
      setFormError('Blog title is required.');
      return;
    }
    if (!cleanSlug) {
      setFormError('A valid URL slug is required.');
      return;
    }

    const catObj = BLOG_CATEGORIES.find((c) => c.slug === category);
    const parsedTags = tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    const parsedTakeaways = takeawaysText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    const parsedSections = fromEditableSections(sections);

    const post: BlogPost = {
      slug: cleanSlug,
      title: cleanTitle,
      shortTitle: shortTitle.trim() || cleanTitle,
      excerpt: excerpt.trim(),
      category,
      categoryLabel: catObj?.label || category,
      tags: parsedTags,
      publishedAt: publishedAt || today,
      dateDisplay: formatDisplayDate(publishedAt || today),
      readTimeMinutes: Math.max(1, Number(readTimeMinutes) || 5),
      author: {
        name: authorName.trim() || 'Dazzle Editorial Team',
        role: authorRole.trim() || 'Workplace Operations Specialists',
        bio: authorBio.trim(),
        avatarSrc: authorAvatar.trim() || '/assets/img_e88a280c.webp',
      },
      heroImage: {
        src: heroSrc.trim() || '/assets/img_e88a280c.webp',
        alt: heroAlt.trim() || cleanTitle,
      },
      keyTakeaways: parsedTakeaways,
      sections: parsedSections,
      relatedSlugs: initialPost?.relatedSlugs || [],
      metaTitle: metaTitle.trim() || `${cleanTitle} | Dazzle London`,
      metaDescription: metaDescription.trim() || excerpt.trim(),
    };

    try {
      await onSave(post, initialPost?.slug);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'Failed to save blog post.'
      );
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="cms-page-head">
        <div>
          <h1>{isEditing ? 'Edit Blog Post' : 'Create New Blog Post'}</h1>
          <p>
            {isEditing
              ? `Editing /blogs/${initialPost?.slug}/`
              : 'Fill in the details below and save to publish in Firestore.'}
          </p>
        </div>
        <div className="cms-header-actions">
          <button
            type="button"
            className="cms-btn cms-btn-secondary"
            onClick={onCancel}
            disabled={saving}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="cms-btn cms-btn-primary"
            disabled={saving}
          >
            {saving ? 'Saving…' : isEditing ? 'Update Blog' : 'Publish Blog'}
          </button>
        </div>
      </div>

      {formError && (
        <div className="cms-alert cms-alert-error" role="alert">
          {formError}
        </div>
      )}

      <div className="cms-editor-card">
        <h2>Basic Details</h2>
        <div className="cms-field">
          <label htmlFor="cms-title">Blog Title *</label>
          <input
            id="cms-title"
            className="cms-input"
            type="text"
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="e.g. Office Cleaning Costs in London (2026 Guide)"
            required
          />
        </div>

        <div className="cms-editor-grid">
          <div className="cms-field">
            <label htmlFor="cms-slug">URL Slug *</label>
            <input
              id="cms-slug"
              className="cms-input"
              type="text"
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(e.target.value);
              }}
              placeholder="office-cleaning-costs-london"
              required
            />
            <span className="cms-field-hint">
              Will appear as /blogs/{slugifyTitle(slug) || 'your-slug'}/
            </span>
          </div>

          <div className="cms-field">
            <label htmlFor="cms-short-title">Short Title (Breadcrumb)</label>
            <input
              id="cms-short-title"
              className="cms-input"
              type="text"
              value={shortTitle}
              onChange={(e) => setShortTitle(e.target.value)}
              placeholder="Office Cleaning Costs"
            />
          </div>
        </div>

        <div className="cms-field">
          <label htmlFor="cms-excerpt">Excerpt</label>
          <textarea
            id="cms-excerpt"
            className="cms-textarea"
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Brief summary shown on the blog listing card..."
          />
        </div>

        <div className="cms-editor-grid">
          <div className="cms-field">
            <label htmlFor="cms-category">Category</label>
            <select
              id="cms-category"
              className="cms-select"
              value={category}
              onChange={(e) => setCategory(e.target.value as BlogCategorySlug)}
            >
              {BLOG_CATEGORIES.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div className="cms-field">
            <label htmlFor="cms-tags">Tags (comma separated)</label>
            <input
              id="cms-tags"
              className="cms-input"
              type="text"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              placeholder="london, office-cleaning, esg"
            />
          </div>
        </div>

        <div className="cms-editor-grid">
          <div className="cms-field">
            <label htmlFor="cms-date">Publish Date</label>
            <input
              id="cms-date"
              className="cms-input"
              type="date"
              value={publishedAt}
              onChange={(e) => setPublishedAt(e.target.value)}
            />
          </div>

          <div className="cms-field">
            <label htmlFor="cms-read-time">Read Time (minutes)</label>
            <input
              id="cms-read-time"
              className="cms-input"
              type="number"
              min={1}
              max={60}
              value={readTimeMinutes}
              onChange={(e) => setReadTimeMinutes(Number(e.target.value))}
            />
          </div>
        </div>
      </div>

      <div className="cms-editor-card">
        <h2>Hero Image &amp; Author</h2>
        <div className="cms-editor-grid">
          <div className="cms-field">
            <label htmlFor="cms-hero-src">Hero Image</label>
            <div className="cms-upload-row">
              <input
                id="cms-hero-src"
                className="cms-input"
                type="text"
                value={heroSrc}
                onChange={(e) => setHeroSrc(e.target.value)}
                placeholder="/assets/img_e88a280c.webp"
              />
              <label className="cms-btn cms-btn-secondary cms-btn-sm cms-upload-btn">
                Upload
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => {
                    handleImageUpload(e.target.files?.[0], setHeroSrc);
                    e.target.value = '';
                  }}
                />
              </label>
            </div>
            {heroSrc && (
              <img
                src={heroSrc}
                alt={heroAlt || 'Hero preview'}
                className="cms-upload-preview"
              />
            )}
          </div>
          <div className="cms-field">
            <label htmlFor="cms-hero-alt">Hero Image Alt Text</label>
            <input
              id="cms-hero-alt"
              className="cms-input"
              type="text"
              value={heroAlt}
              onChange={(e) => setHeroAlt(e.target.value)}
              placeholder="Modern London office cleaning team"
            />
          </div>
        </div>

        <div className="cms-editor-grid">
          <div className="cms-field">
            <label htmlFor="cms-author-name">Author Name</label>
            <input
              id="cms-author-name"
              className="cms-input"
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
            />
          </div>
          <div className="cms-field">
            <label htmlFor="cms-author-role">Author Role</label>
            <input
              id="cms-author-role"
              className="cms-input"
              type="text"
              value={authorRole}
              onChange={(e) => setAuthorRole(e.target.value)}
            />
          </div>
        </div>

        <div className="cms-editor-grid">
          <div className="cms-field">
            <label htmlFor="cms-author-avatar">Author Avatar</label>
            <div className="cms-upload-row">
              <input
                id="cms-author-avatar"
                className="cms-input"
                type="text"
                value={authorAvatar}
                onChange={(e) => setAuthorAvatar(e.target.value)}
              />
              <label className="cms-btn cms-btn-secondary cms-btn-sm cms-upload-btn">
                Upload
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => {
                    handleImageUpload(e.target.files?.[0], setAuthorAvatar);
                    e.target.value = '';
                  }}
                />
              </label>
            </div>
            {authorAvatar && (
              <img
                src={authorAvatar}
                alt={authorName || 'Author avatar preview'}
                className="cms-upload-preview cms-upload-preview--avatar"
              />
            )}
          </div>
          <div className="cms-field">
            <label htmlFor="cms-author-bio">Author Bio</label>
            <input
              id="cms-author-bio"
              className="cms-input"
              type="text"
              value={authorBio}
              onChange={(e) => setAuthorBio(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="cms-editor-card">
        <h2>Key Takeaways</h2>
        <div className="cms-field">
          <label htmlFor="cms-takeaways">One takeaway per line</label>
          <textarea
            id="cms-takeaways"
            className="cms-textarea"
            value={takeawaysText}
            onChange={(e) => setTakeawaysText(e.target.value)}
            placeholder={'London offices typically budget £15–£22/sq ft annually\nDaytime porters reduce visible wear during peak hours'}
          />
        </div>
      </div>

      <div className="cms-editor-card">
        <div className="cms-section-head">
          <h2 style={{ margin: 0 }}>Article Content Sections</h2>
          <div className="cms-header-actions">
            <button
              type="button"
              className="cms-btn cms-btn-secondary cms-btn-sm"
              onClick={() => addSection('paragraph')}
            >
              + Paragraph
            </button>
            <button
              type="button"
              className="cms-btn cms-btn-secondary cms-btn-sm"
              onClick={() => addSection('list')}
            >
              + List
            </button>
            <button
              type="button"
              className="cms-btn cms-btn-secondary cms-btn-sm"
              onClick={() => addSection('checklist')}
            >
              + Checklist
            </button>
            <button
              type="button"
              className="cms-btn cms-btn-secondary cms-btn-sm"
              onClick={() => addSection('callout')}
            >
              + Callout
            </button>
          </div>
        </div>

        {sections.map((sec, idx) => (
          <div
            key={sec.id || idx}
            className={`cms-section-box${dragOverIndex === idx && dragIndex !== idx ? ' is-drag-over' : ''}${dragIndex === idx ? ' is-dragging' : ''}`}
            draggable
            onDragStart={(e) => {
              setDragIndex(idx);
              e.dataTransfer.effectAllowed = 'move';
            }}
            onDragOver={(e) => {
              e.preventDefault();
              e.dataTransfer.dropEffect = 'move';
              if (dragOverIndex !== idx) setDragOverIndex(idx);
            }}
            onDragLeave={() => {
              if (dragOverIndex === idx) setDragOverIndex(null);
            }}
            onDrop={(e) => {
              e.preventDefault();
              if (dragIndex !== null && dragIndex !== idx) {
                moveSection(dragIndex, idx);
              }
              setDragIndex(null);
              setDragOverIndex(null);
            }}
            onDragEnd={() => {
              setDragIndex(null);
              setDragOverIndex(null);
            }}
          >
            <div className="cms-section-head">
              <div className="cms-section-title-row">
                <span className="cms-drag-handle" title="Drag to reorder" aria-label="Drag to reorder">
                  ⋮⋮
                </span>
                <strong style={{ textTransform: 'capitalize' }}>
                  {idx + 1}. {sec.type} Section
                </strong>
              </div>
              <button
                type="button"
                className="cms-btn cms-btn-danger cms-btn-sm"
                onClick={() => removeSection(idx)}
              >
                Remove
              </button>
            </div>

            {sec.type === 'paragraph' && (
              <>
                <div className="cms-editor-grid">
                  <div className="cms-field">
                    <label>Heading (optional)</label>
                    <input
                      className="cms-input"
                      type="text"
                      value={sec.heading}
                      onChange={(e) =>
                        updateSection(idx, { heading: e.target.value })
                      }
                      placeholder="Section heading"
                    />
                  </div>
                  <div className="cms-field">
                    <label>Heading Level</label>
                    <select
                      className="cms-input"
                      value={sec.headingLevel}
                      onChange={(e) =>
                        updateSection(idx, {
                          headingLevel: e.target.value as BlogHeadingLevel,
                        })
                      }
                    >
                      <option value="h2">H2 (Section Heading)</option>
                      <option value="h3">H3 (Subheading)</option>
                      <option value="h4">H4 (Small Heading)</option>
                      <option value="h5">H5 (Minor Heading)</option>
                      <option value="h6">H6 (Tiny Heading)</option>
                    </select>
                  </div>
                </div>
                <div className="cms-field" style={{ marginBottom: 0 }}>
                  <label>Body Paragraphs</label>
                  <RichTextEditor
                    value={sec.bodyText}
                    mode="paragraph"
                    onChange={(next) => updateSection(idx, { bodyText: next })}
                    placeholder="Write paragraph text here..."
                  />
                </div>
              </>
            )}

            {sec.type === 'list' && (
              <>
                <div className="cms-editor-grid">
                  <div className="cms-field">
                    <label>Heading</label>
                    <input
                      className="cms-input"
                      type="text"
                      value={sec.heading}
                      onChange={(e) =>
                        updateSection(idx, { heading: e.target.value })
                      }
                    />
                  </div>
                  <div className="cms-field">
                    <label>Heading Level</label>
                    <select
                      className="cms-input"
                      value={sec.headingLevel}
                      onChange={(e) =>
                        updateSection(idx, {
                          headingLevel: e.target.value as BlogHeadingLevel,
                        })
                      }
                    >
                      <option value="h2">H2 (Section Heading)</option>
                      <option value="h3">H3 (Subheading)</option>
                      <option value="h4">H4 (Small Heading)</option>
                      <option value="h5">H5 (Minor Heading)</option>
                      <option value="h6">H6 (Tiny Heading)</option>
                    </select>
                  </div>
                  <div className="cms-field">
                    <label>Intro (optional)</label>
                    <input
                      className="cms-input"
                      type="text"
                      value={sec.intro}
                      onChange={(e) =>
                        updateSection(idx, { intro: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="cms-field">
                  <label>
                    Items (one per line; optional &quot;Title: description&quot;
                    format)
                  </label>
                  <RichTextEditor
                    value={sec.itemsText}
                    mode="list"
                    onChange={(next) => updateSection(idx, { itemsText: next })}
                    placeholder="Daily desks: Wipe and sanitise high-touch surfaces"
                  />
                </div>
                <label style={{ display: 'inline-flex', gap: 8, fontSize: '0.85rem' }}>
                  <input
                    type="checkbox"
                    checked={sec.ordered}
                    onChange={(e) =>
                      updateSection(idx, { ordered: e.target.checked })
                    }
                  />
                  Numbered list
                </label>
              </>
            )}

            {sec.type === 'checklist' && (
              <>
                <div className="cms-field">
                  <label>Heading</label>
                  <input
                    className="cms-input"
                    type="text"
                    value={sec.heading}
                    onChange={(e) =>
                      updateSection(idx, { heading: e.target.value })
                    }
                  />
                </div>
                <div className="cms-field" style={{ marginBottom: 0 }}>
                  <label>Checklist Items (one per line)</label>
                  <textarea
                    className="cms-textarea"
                    value={sec.itemsText}
                    onChange={(e) =>
                      updateSection(idx, { itemsText: e.target.value })
                    }
                  />
                </div>
              </>
            )}

            {sec.type === 'callout' && (
              <>
                <div className="cms-editor-grid">
                  <div className="cms-field">
                    <label>Eyebrow</label>
                    <input
                      className="cms-input"
                      type="text"
                      value={sec.eyebrow}
                      onChange={(e) =>
                        updateSection(idx, { eyebrow: e.target.value })
                      }
                    />
                  </div>
                  <div className="cms-field">
                    <label>Title</label>
                    <input
                      className="cms-input"
                      type="text"
                      value={sec.title}
                      onChange={(e) =>
                        updateSection(idx, { title: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="cms-field">
                  <label>Body</label>
                  <textarea
                    className="cms-textarea"
                    value={sec.body}
                    onChange={(e) =>
                      updateSection(idx, { body: e.target.value })
                    }
                  />
                </div>
                <div className="cms-editor-grid">
                  <div className="cms-field" style={{ marginBottom: 0 }}>
                    <label>Button Label</label>
                    <input
                      className="cms-input"
                      type="text"
                      value={sec.ctaLabel}
                      onChange={(e) =>
                        updateSection(idx, { ctaLabel: e.target.value })
                      }
                    />
                  </div>
                  <div className="cms-field" style={{ marginBottom: 0 }}>
                    <label>Button Link</label>
                    <input
                      className="cms-input"
                      type="text"
                      value={sec.ctaHref}
                      onChange={(e) =>
                        updateSection(idx, { ctaHref: e.target.value })
                      }
                    />
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="cms-editor-card">
        <h2>SEO Metadata</h2>
        <div className="cms-field">
          <label htmlFor="cms-meta-title">Meta Title</label>
          <input
            id="cms-meta-title"
            className="cms-input"
            type="text"
            value={metaTitle}
            onChange={(e) => setMetaTitle(e.target.value)}
            placeholder="Defaults to Blog Title | Dazzle London"
          />
        </div>
        <div className="cms-field" style={{ marginBottom: 0 }}>
          <label htmlFor="cms-meta-desc">Meta Description</label>
          <textarea
            id="cms-meta-desc"
            className="cms-textarea"
            value={metaDescription}
            onChange={(e) => setMetaDescription(e.target.value)}
            placeholder="Defaults to excerpt..."
          />
        </div>
      </div>

      <div className="cms-header-actions" style={{ justifyContent: 'flex-end' }}>
        <button
          type="button"
          className="cms-btn cms-btn-secondary"
          onClick={onCancel}
          disabled={saving}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="cms-btn cms-btn-primary"
          disabled={saving}
        >
          {saving ? 'Saving…' : isEditing ? 'Update Blog' : 'Publish Blog'}
        </button>
      </div>
    </form>
  );
}
