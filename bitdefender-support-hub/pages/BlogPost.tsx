
import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { BLOG_POSTS, SUPPORT_PHONE } from '../constants';
import { ChevronLeft, Phone, Share2, Printer, Bookmark } from 'lucide-react';

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return <Navigate to="/blog" />;
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Link to="/blog" className="inline-flex items-center text-sm font-semibold text-gray-500 hover:text-red-600 mb-8 transition-colors">
          <ChevronLeft className="h-4 w-4 mr-1" /> Back to Blog
        </Link>

        <header className="mb-12">
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-gray-500 mb-8">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-full bg-slate-200 flex-shrink-0"></div>
              <div>
                <p className="text-sm font-bold text-slate-900">Security Team</p>
                <p className="text-xs">Published on {post.date}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 ml-auto">
              <button className="p-2 hover:text-red-600 transition-colors"><Share2 className="h-5 w-5" /></button>
              <button className="p-2 hover:text-red-600 transition-colors"><Bookmark className="h-5 w-5" /></button>
              <button className="p-2 hover:text-red-600 transition-colors"><Printer className="h-5 w-5" /></button>
            </div>
          </div>
          <img src={post.image} alt={post.title} className="w-full h-auto rounded-3xl shadow-xl mb-12" />
        </header>

        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
          <p className="text-xl font-medium text-slate-700 italic border-l-4 border-red-500 pl-6 mb-10">
            {post.description}
          </p>
          <div className="whitespace-pre-line">
            {post.content}
          </div>
          <p>
            When dealing with advanced software like <strong>Bitdefender Total Security</strong>, small configuration errors can lead to major vulnerabilities. Whether you're installing for the first time on <strong>Windows 11</strong> or troubleshooting a persistent login loop in <strong>Bitdefender My Account</strong>, our experts are here to help.
          </p>
          
          <div className="my-16 bg-slate-900 rounded-3xl p-8 md:p-12 text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">Having issues with this topic?</h3>
            <p className="text-slate-300 mb-10 text-lg">Our technicians are available 24/7 to provide remote assistance for all Bitdefender related products.</p>
            <div className="flex flex-col items-center gap-4">
              <a href={`tel:${SUPPORT_PHONE}`} className="bg-red-600 text-white px-8 py-4 rounded-2xl text-2xl font-black flex items-center gap-4 hover:scale-105 transition-transform shadow-lg shadow-red-900/40">
                <Phone className="h-7 w-7" />
                {SUPPORT_PHONE}
              </a>
              <span className="text-slate-400 text-sm uppercase tracking-widest font-bold">Priority Support Line</span>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 pt-8">Common Troubleshooting Steps</h2>
          <ul className="list-disc pl-6 space-y-4">
            <li>Ensure no other antivirus software is running on your system.</li>
            <li>Verify your internet connection if the Bitdefender Download is failing.</li>
            <li>Reset your password via the official Bitdefender My Account recovery page.</li>
            <li>Check if your Bitdefender VPN subscription is active within the Central dashboard.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BlogPost;
