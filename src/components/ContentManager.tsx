import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FileText, Settings, Briefcase, Save, Plus, Edit, Trash2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const ContentManager: React.FC = () => {
  const [blogPosts, setBlogPosts] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [siteSettings, setSiteSettings] = useState({});
  const [editingPost, setEditingPost] = useState(null);
  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    excerpt: '',
    category: '',
    status: 'draft'
  });

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      // Load blog posts
      const { data: posts } = await supabase
        .from('blog_posts')
        .select('*')
        .order('created_at', { ascending: false });
      setBlogPosts(posts || []);

      // Load jobs
      const { data: jobsData } = await supabase
        .from('jobs')
        .select('*')
        .order('created_at', { ascending: false });
      setJobs(jobsData || []);

      // Load site settings
      const { data: settings } = await supabase
        .from('site_settings')
        .select('*');
      const settingsObj = {};
      settings?.forEach(setting => {
        settingsObj[setting.setting_key] = setting.setting_value;
      });
      setSiteSettings(settingsObj);
    } catch (error) {
      console.error('Error loading content:', error);
    }
  };

  const saveBlogPost = async () => {
    try {
      if (editingPost) {
        await supabase
          .from('blog_posts')
          .update(newPost)
          .eq('id', editingPost.id);
      } else {
        await supabase
          .from('blog_posts')
          .insert([{ ...newPost, slug: newPost.title.toLowerCase().replace(/\s+/g, '-') }]);
      }
      setNewPost({ title: '', content: '', excerpt: '', category: '', status: 'draft' });
      setEditingPost(null);
      loadContent();
    } catch (error) {
      console.error('Error saving blog post:', error);
    }
  };

  const updateSiteSetting = async (key: string, value: string) => {
    try {
      await supabase
        .from('site_settings')
        .upsert({ setting_key: key, setting_value: value });
      setSiteSettings(prev => ({ ...prev, [key]: value }));
    } catch (error) {
      console.error('Error updating setting:', error);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Content Management</h1>
        <p className="text-gray-600">Manage site content, blog posts, and settings</p>
      </div>

      <Tabs defaultValue="blogs" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="blogs">Blog Posts</TabsTrigger>
          <TabsTrigger value="jobs">Jobs</TabsTrigger>
          <TabsTrigger value="settings">Site Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="blogs" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  {editingPost ? 'Edit Blog Post' : 'Create New Blog Post'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  placeholder="Post title"
                  value={newPost.title}
                  onChange={(e) => setNewPost(prev => ({ ...prev, title: e.target.value }))}
                />
                <Input
                  placeholder="Category"
                  value={newPost.category}
                  onChange={(e) => setNewPost(prev => ({ ...prev, category: e.target.value }))}
                />
                <Textarea
                  placeholder="Post excerpt"
                  value={newPost.excerpt}
                  onChange={(e) => setNewPost(prev => ({ ...prev, excerpt: e.target.value }))}
                  rows={2}
                />
                <Textarea
                  placeholder="Post content"
                  value={newPost.content}
                  onChange={(e) => setNewPost(prev => ({ ...prev, content: e.target.value }))}
                  rows={6}
                />
                <Select value={newPost.status} onValueChange={(value) => setNewPost(prev => ({ ...prev, status: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex gap-2">
                  <Button onClick={saveBlogPost} className="bg-green-500 hover:bg-green-600">
                    <Save className="w-4 h-4 mr-2" />
                    {editingPost ? 'Update' : 'Create'} Post
                  </Button>
                  {editingPost && (
                    <Button variant="outline" onClick={() => {
                      setEditingPost(null);
                      setNewPost({ title: '', content: '', excerpt: '', category: '', status: 'draft' });
                    }}>
                      Cancel
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Existing Posts ({blogPosts.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 max-h-96 overflow-y-auto">
                {blogPosts.map((post: any) => (
                  <div key={post.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium">{post.title}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant={post.status === 'published' ? 'default' : 'secondary'}>
                          {post.status}
                        </Badge>
                        {post.category && <Badge variant="outline">{post.category}</Badge>}
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setEditingPost(post);
                        setNewPost({
                          title: post.title,
                          content: post.content,
                          excerpt: post.excerpt || '',
                          category: post.category || '',
                          status: post.status
                        });
                      }}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="jobs" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                Job Listings ({jobs.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {jobs.map((job: any) => (
                  <div key={job.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{job.title}</h4>
                      <p className="text-sm text-gray-600">{job.company}</p>
                    </div>
                    <Badge variant={job.status === 'approved' ? 'default' : 'secondary'}>
                      {job.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Site Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Site Title</label>
                <Input
                  value={siteSettings.site_title || ''}
                  onChange={(e) => updateSiteSetting('site_title', e.target.value)}
                  placeholder="Graduate Jobs Portal"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Hero Title</label>
                <Input
                  value={siteSettings.hero_title || ''}
                  onChange={(e) => updateSiteSetting('hero_title', e.target.value)}
                  placeholder="Find Your Dream Graduate Job"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Hero Subtitle</label>
                <Textarea
                  value={siteSettings.hero_subtitle || ''}
                  onChange={(e) => updateSiteSetting('hero_subtitle', e.target.value)}
                  placeholder="Connect with top employers..."
                  rows={2}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Contact Email</label>
                <Input
                  type="email"
                  value={siteSettings.contact_email || ''}
                  onChange={(e) => updateSiteSetting('contact_email', e.target.value)}
                  placeholder="admin@graduatejobs.com"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ContentManager;