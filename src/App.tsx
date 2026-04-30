/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Users, 
  Play, 
  MessageSquare, 
  Bell, 
  Mic2, 
  Info, 
  ChevronRight, 
  Search,
  Menu,
  X,
  ExternalLink,
  Plus,
  Send,
  Heart
} from 'lucide-react';
import { 
  GROUPS, 
  VIDEOS, 
  ANNOUNCEMENTS, 
  MOCK_COMMENTS, 
  Group, 
  Member 
} from './types.ts';

// --- Components ---

const Navbar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (tab: string) => void }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'groups', icon: Users, label: 'Label' },
    { id: 'videos', icon: Play, label: 'Videos' },
    { id: 'community', icon: MessageSquare, label: 'Fans' },
    { id: 'more', icon: Menu, label: 'More' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-brand-light border-t-2 border-brand-dark px-4 py-2 z-50 md:max-w-md md:mx-auto">
      <div className="flex justify-between items-center max-w-lg mx-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center p-2 transition-all duration-200 ${
              activeTab === tab.id ? 'text-brand-dark scale-110' : 'text-gray-400'
            }`}
          >
            <tab.icon size={24} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
            <span className="text-[10px] font-display font-bold uppercase mt-1 tracking-tighter">
              {tab.label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
};

const Header = () => (
  <header className="sticky top-0 bg-brand-light z-40 border-b-2 border-brand-dark p-4 flex justify-between items-center">
    <div className="flex items-center gap-2">
      <div className="bg-brand-dark text-brand-blue p-1 flex items-center justify-center street-border-sm">
        <span className="font-display font-black text-xl italic uppercase px-1 leading-none">OMG</span>
      </div>
      <h1 className="font-display font-black text-2xl tracking-tighter italic uppercase">LABS</h1>
    </div>
    <div className="flex gap-4">
      <button className="p-1"><Search size={24} /></button>
      <button className="p-1 relative">
        <Bell size={24} />
        <span className="absolute top-0 right-0 w-2 h-2 bg-brand-blue border border-brand-dark rounded-full"></span>
      </button>
    </div>
  </header>
);

const ScreenWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="pb-24 pt-4 px-4 min-h-screen bg-brand-light font-sans"
  >
    {children}
  </motion.div>
);

// --- Individual Screens ---

const HomeScreen = () => (
  <ScreenWrapper>
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="relative h-64 street-border overflow-hidden rounded-lg">
        <img 
          src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800" 
          alt="Street Vibe" 
          className="w-full h-full object-cover grayscale brightness-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-brand-dark/80 to-transparent">
          <motion.h2 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="text-white font-display font-black text-3xl italic uppercase leading-none"
          >
            Welcome to <span className="text-brand-blue underline">OMG Label</span>
          </motion.h2>
          <p className="text-gray-300 mt-2 text-sm max-w-[80%] font-medium">
            Elevating global talent through the modern K-pop sound.
          </p>
        </div>
      </div>

      {/* Marquee */}
      <div className="marquee-container bg-brand-dark text-white py-3 -mx-4 street-border-sm border-x-0 rotate-1">
        <div className="marquee-content font-display font-black uppercase text-lg italic tracking-widest">
          NEW DEBUT COMING SOON • JOIN THE AUDITION • GLOBAL K-POP COMMUNITY • OMG LABS • STAY SWAG • 
          NEW DEBUT COMING SOON • JOIN THE AUDITION • GLOBAL K-POP COMMUNITY • OMG LABS • STAY SWAG • 
        </div>
      </div>

      {/* About Brief */}
      <div className="bg-brand-blue/20 p-6 street-border rounded-lg space-y-4">
        <h3 className="font-display font-black uppercase italic text-xl">The Online Vision</h3>
        <p className="text-brand-dark text-sm leading-relaxed">
          OMG Label is a global online K-pop cover label hosting multiple aesthetic groups. 
          We bridge the gap between passion and performance, connecting artists from every corner of the world 
          under one swag, street-style umbrella.
        </p>
        <button className="bg-brand-dark text-white px-4 py-2 font-display font-bold uppercase italic text-sm street-border-sm flex items-center gap-2">
          Read Story <ChevronRight size={16} />
        </button>
      </div>

      {/* Trending Section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-display font-black uppercase italic text-xl">Featured Groups</h3>
          <span className="text-xs font-bold uppercase underline">View All</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {GROUPS.slice(0, 2).map((group) => (
            <div key={group.id} className="relative aspect-[3/4] street-border overflow-hidden rounded-lg group">
              <img 
                src={group.image} 
                alt={group.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-2 left-2 bg-brand-blue p-1 px-2 street-border-sm">
                <span className="font-display font-black text-[10px] uppercase italic">{group.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </ScreenWrapper>
);

const GroupsScreen = ({ onGroupSelect }: { onGroupSelect: (g: Group) => void }) => (
  <ScreenWrapper>
    <div className="space-y-8">
      {/* Label Info Section */}
      <div className="space-y-4">
        <h2 className="font-display font-black uppercase italic text-3xl underline decoration-brand-blue">
          The Roster
        </h2>
        <div className="p-4 bg-white street-border-sm rounded-md">
          <div className="flex items-center gap-3 mb-2">
            <Info className="text-brand-blue" size={20} />
            <h4 className="font-display font-bold uppercase italic">Global Label Info</h4>
          </div>
          <p className="text-xs text-gray-600 leading-relaxed">
            OMGLABS manages a select roster of virtual and online-based groups. Each member contributes remotely, creating high-quality covers and original concepts that define the modern aesthetic.
          </p>
        </div>
      </div>

      {/* Groups List */}
      <div className="space-y-4">
        {GROUPS.map((group) => (
          <motion.div 
            key={group.id}
            whileTap={{ scale: 0.98 }}
            onClick={() => onGroupSelect(group)}
            className="flex gap-4 p-3 bg-white street-border rounded-lg items-center cursor-pointer hover:bg-brand-blue/10 transition-colors"
          >
            <div className="w-24 h-24 street-border-sm shrink-0 overflow-hidden rounded-md">
              <img src={group.image} alt={group.name} className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex justify-between items-start">
                <h3 className="font-display font-black uppercase italic text-xl leading-none">{group.name}</h3>
                <span className="bg-brand-dark text-[8px] text-white px-2 py-0.5 font-bold uppercase italic rounded-full">ACTIVE</span>
              </div>
              <p className="text-[10px] font-bold text-brand-blue uppercase">{group.style}</p>
              <p className="text-xs text-gray-500 line-clamp-2">{group.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </ScreenWrapper>
);

const MembersScreen = ({ group, onBack }: { group: Group, onBack: () => void }) => (
  <ScreenWrapper>
    <div className="space-y-6">
      <button onClick={onBack} className="text-xs font-bold uppercase italic flex items-center gap-1 mb-4">
        <ChevronRight className="rotate-180" size={16} /> Back to Groups
      </button>

      <div className="relative h-48 street-border overflow-hidden rounded-lg">
        <img src={group.image} alt={group.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-brand-dark/40 flex items-center justify-center">
          <h2 className="text-white font-display font-black uppercase italic text-4xl tracking-tighter drop-shadow-lg">{group.name}</h2>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="font-display font-black uppercase italic text-2xl">Members</h3>
        <div className="grid grid-cols-1 gap-6">
          {group.members.map((member) => (
            <div key={member.id} className="flex gap-4 items-start border-b border-gray-200 pb-6">
              <div className="w-20 h-20 rounded-full street-border overflow-hidden shrink-0">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="space-y-1">
                <h4 className="font-display font-black uppercase italic text-xl leading-none">{member.name}</h4>
                <div className="inline-block bg-brand-blue/30 px-2 py-0.5 rounded text-[10px] font-bold uppercase">
                  {member.position}
                </div>
                <p className="text-xs text-brand-dark/70 italic leading-snug pt-1">
                  "{member.bio}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </ScreenWrapper>
);

const VideosScreen = () => {
  const [videos, setVideos] = useState(VIDEOS);
  const [showUpload, setShowUpload] = useState(false);
  const [newVideo, setNewVideo] = useState({
    title: '',
    group: GROUPS[0].name,
    type: 'DANCE' as const,
    url: ''
  });

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVideo.title || !newVideo.url) return;

    const video: Video = {
      id: `v-${Date.now()}`,
      ...newVideo,
      thumbnail: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=600' // Default thumbnail for new uploads
    };

    setVideos([video, ...videos]);
    setShowUpload(false);
    setNewVideo({ title: '', group: GROUPS[0].name, type: 'DANCE', url: '' });
  };

  return (
    <ScreenWrapper>
      <div className="space-y-8">
        <div className="flex justify-between items-end">
          <h2 className="font-display font-black uppercase italic text-3xl underline decoration-brand-blue">
            Performances
          </h2>
          <button 
            onClick={() => setShowUpload(true)}
            className="bg-brand-dark text-white px-3 py-1 text-[10px] font-black uppercase italic street-border-sm flex items-center gap-1"
          >
            <Plus size={14} /> Upload
          </button>
        </div>

        <AnimatePresence>
          {showUpload && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <form onSubmit={handleUpload} className="bg-white p-4 street-border rounded-lg space-y-3 mb-6">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-display font-bold uppercase italic text-sm">Upload New Video</h4>
                  <button type="button" onClick={() => setShowUpload(false)}><X size={16} /></button>
                </div>
                <input 
                  type="text" 
                  placeholder="Video Title" 
                  className="w-full p-2 bg-gray-50 border-2 border-brand-dark text-xs font-bold"
                  value={newVideo.title}
                  onChange={e => setNewVideo({...newVideo, title: e.target.value})}
                  required
                />
                <div className="flex gap-2">
                  <select 
                    className="flex-1 p-2 bg-gray-50 border-2 border-brand-dark text-[10px] font-black uppercase"
                    value={newVideo.group}
                    onChange={e => setNewVideo({...newVideo, group: e.target.value})}
                  >
                    {GROUPS.map(g => <option key={g.id} value={g.name}>{g.name}</option>)}
                  </select>
                  <select 
                    className="flex-1 p-2 bg-gray-50 border-2 border-brand-dark text-[10px] font-black uppercase"
                    value={newVideo.type}
                    onChange={e => setNewVideo({...newVideo, type: e.target.value as any})}
                  >
                    <option value="DANCE">DANCE</option>
                    <option value="VOCAL">VOCAL</option>
                    <option value="COVER">COVER</option>
                  </select>
                </div>
                <input 
                  type="url" 
                  placeholder="Video URL (YouTube/Drive)" 
                  className="w-full p-2 bg-gray-50 border-2 border-brand-dark text-xs font-bold"
                  value={newVideo.url}
                  onChange={e => setNewVideo({...newVideo, url: e.target.value})}
                  required
                />
                <button type="submit" className="w-full bg-brand-blue py-2 font-display font-black uppercase italic text-sm street-border-sm">
                  Post Performance
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tabs Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 no-scrollbar">
          {['ALL', 'DANCE', 'VOCAL', 'COVER'].map(tag => (
            <button key={tag} className={`px-4 py-1 rounded-full text-[10px] font-black uppercase italic border-2 border-brand-dark ${tag === 'ALL' ? 'bg-brand-dark text-white' : 'bg-white'}`}>
              {tag}
            </button>
          ))}
        </div>

        <div className="space-y-6">
          {videos.map((video) => (
            <div key={video.id} className="group cursor-pointer">
              <div className="relative aspect-video street-border overflow-hidden rounded-lg transition-transform hover:scale-[1.02]">
                <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover brightness-75 transition-all group-hover:brightness-100" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 flex items-center justify-center opacity-80 group-hover:opacity-100">
                  <div className="bg-brand-blue p-4 rounded-full street-border-sm">
                    <Play size={24} fill="currentColor" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-brand-dark text-white px-2 py-0.5 text-[8px] font-bold uppercase italic rounded">
                  03:45
                </div>
              </div>
              <div className="mt-3 space-y-1">
                <p className="text-[10px] font-black italic text-brand-blue uppercase">{video.group} • {video.type}</p>
                <h4 className="font-display font-black uppercase text-sm leading-tight line-clamp-1">{video.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ScreenWrapper>
  );
};

const FanCommunityScreen = () => {
  const [comment, setComment] = useState('');
  
  return (
    <ScreenWrapper>
      <div className="space-y-6 h-full flex flex-col">
        <h2 className="font-display font-black uppercase italic text-3xl underline decoration-brand-blue">
          Fan Center
        </h2>

        {/* Comment Input */}
        <div className="bg-white p-4 street-border rounded-lg flex gap-3">
          <div className="w-10 h-10 rounded-full street-border-sm bg-brand-blue shrink-0 flex items-center justify-center font-display font-black uppercase">
            U
          </div>
          <div className="flex-1 flex gap-2">
            <input 
              type="text" 
              placeholder="Write a message to members..." 
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="flex-1 text-xs border-none focus:ring-0 font-medium"
            />
            <button className="bg-brand-dark text-white p-2 rounded-md street-border-sm">
              <Send size={16} />
            </button>
          </div>
        </div>

        {/* Feed */}
        <div className="space-y-4 pt-4">
          {MOCK_COMMENTS.map((c) => (
            <div key={c.id} className={`p-4 rounded-lg space-y-2 ${c.isMember ? 'bg-brand-blue/10 border-2 border-brand-blue street-border-sm' : 'bg-white street-border-sm'}`}>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase italic">
                   <span className={c.isMember ? 'text-brand-dark' : 'text-gray-500'}>{c.author}</span>
                   {c.isMember && <span className="bg-brand-dark text-white px-1 text-[8px] rounded uppercase">ARTIST</span>}
                </div>
                <span className="text-[8px] text-gray-400 uppercase font-bold">{c.timestamp}</span>
              </div>
              <p className="text-sm font-medium">{c.text}</p>
              <div className="flex gap-4 pt-2">
                <button className="flex items-center gap-1 text-[10px] font-bold text-gray-500 uppercase"><Heart size={12} /> Like</button>
                <button className="flex items-center gap-1 text-[10px] font-bold text-gray-500 uppercase"><MessageSquare size={12} /> Reply</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ScreenWrapper>
  );
};

const AuditionScreen = () => {
  const [showForm, setShowForm] = useState(false);
  
  if (showForm) {
    return (
      <ScreenWrapper>
        <div className="space-y-6">
          <button onClick={() => setShowForm(false)} className="text-xs font-bold uppercase italic flex items-center gap-1 mb-4">
            <X size={16} /> Cancel Audition
          </button>
          
          <div className="bg-white p-6 street-border rounded-lg space-y-4">
            <h3 className="font-display font-black uppercase italic text-xl">Audition Form</h3>
            <div className="space-y-4">
              {['Full Name', 'Age', 'Country', 'Experience'].map(field => (
                <div key={field} className="space-y-1">
                  <label className="text-[10px] font-black uppercase italic">{field}</label>
                  <input type="text" className="w-full p-2 bg-gray-50 border-2 border-brand-dark text-sm font-medium focus:ring-brand-blue rounded-none" placeholder={`Your ${field}...`} />
                </div>
              ))}
              
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase italic">Position</label>
                <div className="flex gap-2">
                  {['VOCAL', 'RAP', 'DANCE'].map(pos => (
                    <button key={pos} className="flex-1 p-2 bg-white border-2 border-brand-dark text-[10px] font-black uppercase italic hover:bg-brand-blue">
                      {pos}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase italic">Video Link (YouTube/Drive)</label>
                <input type="text" className="w-full p-2 bg-gray-50 border-2 border-brand-dark text-sm font-medium" placeholder="https://..." />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase italic">Why OMGLABS?</label>
                <textarea className="w-full p-2 bg-gray-50 border-2 border-brand-dark text-sm font-medium min-h-[100px]" placeholder="Tell us your motivation..." />
              </div>

              <button className="w-full bg-brand-dark text-white py-4 font-display font-black uppercase italic text-lg street-border-sm hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                Submit Application
              </button>
            </div>
          </div>
        </div>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper>
      <div className="space-y-10">
        <div className="text-center space-y-4">
          <div className="bg-brand-blue inline-block p-4 rounded-full street-border mx-auto">
            <Mic2 size={48} className="text-brand-dark" />
          </div>
          <h2 className="font-display font-black uppercase italic text-4xl leading-tight">Apply to<br/><span className="bg-brand-dark text-brand-blue px-2">OMGLABS</span></h2>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div className="p-4 bg-white street-border-sm rounded-lg flex items-start gap-4">
            <div className="w-10 h-10 bg-brand-dark text-white flex items-center justify-center font-display font-black italic rounded-full shrink-0">01</div>
            <div>
              <h4 className="font-display font-bold uppercase italic">Global Applicants</h4>
              <p className="text-xs text-gray-500">Artists from any country are welcome to apply online.</p>
            </div>
          </div>
          <div className="p-4 bg-white street-border-sm rounded-lg flex items-start gap-4">
            <div className="w-10 h-10 bg-brand-dark text-white flex items-center justify-center font-display font-black italic rounded-full shrink-0">02</div>
            <div>
              <h4 className="font-display font-bold uppercase italic">No Age Limit</h4>
              <p className="text-xs text-gray-500">Passion has no age. We value talent above all else.</p>
            </div>
          </div>
          <div className="p-4 bg-white street-border-sm rounded-lg flex items-start gap-4">
            <div className="w-10 h-10 bg-brand-dark text-white flex items-center justify-center font-display font-black italic rounded-full shrink-0">03</div>
            <div>
              <h4 className="font-display font-bold uppercase italic">Online Only</h4>
              <p className="text-xs text-gray-500">Submissions and auditions are conducted entirely digitally.</p>
            </div>
          </div>
        </div>

        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowForm(true)}
          className="w-full bg-brand-blue text-brand-dark py-6 font-display font-black uppercase italic text-2xl street-border flex items-center justify-center gap-3"
        >
          Join OMGLABS Audition <Plus size={32} />
        </motion.button>
      </div>
    </ScreenWrapper>
  );
};

const AnnouncementsScreen = () => (
  <ScreenWrapper>
    <div className="space-y-8">
      <h2 className="font-display font-black uppercase italic text-3xl underline decoration-brand-blue">
        Latest News
      </h2>
      <div className="space-y-6">
        {ANNOUNCEMENTS.map((a) => (
          <div key={a.id} className="group relative bg-white p-6 street-border-sm rounded-lg hover:bg-brand-blue/5 transition-colors">
            <div className="absolute -top-3 left-6 bg-brand-dark text-white px-3 py-1 text-[10px] font-black uppercase italic rounded-full street-border-sm border-white">
              {a.category}
            </div>
            <div className="pt-2 space-y-2">
              <span className="text-[10px] font-bold text-gray-400 uppercase">{a.date}</span>
              <h3 className="font-display font-black uppercase text-lg leading-tight">{a.title}</h3>
              <p className="text-xs text-gray-600 font-medium">{a.content}</p>
              <button className="text-[10px] font-black uppercase italic flex items-center gap-1 text-brand-blue">
                Read More <ExternalLink size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </ScreenWrapper>
);

const MoreScreen = ({ setActiveTab }: { setActiveTab: (t: string) => void }) => (
  <ScreenWrapper>
    <div className="space-y-10">
      <h2 className="font-display font-black uppercase italic text-3xl underline decoration-brand-blue">
        Explore
      </h2>
      
      <div className="grid grid-cols-1 gap-4">
        {[
          { id: 'audition', label: 'Audition Center', icon: Mic2, color: 'bg-brand-blue', action: () => setActiveTab('audition') },
          { id: 'announcements', label: 'News & Updates', icon: Bell, action: () => setActiveTab('announcements') },
          { id: 'about', label: 'Label Info', icon: Info, action: () => setActiveTab('label') }
        ].map(item => (
          <motion.button 
            key={item.id}
            whileTap={{ x: 5 }}
            onClick={item.action}
            className={`w-full flex items-center justify-between p-6 bg-white street-border rounded-xl group`}
          >
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-full street-border-sm ${item.color || 'bg-gray-100'}`}>
                <item.icon size={24} />
              </div>
              <span className="font-display font-black uppercase italic text-xl">{item.label}</span>
            </div>
            <ChevronRight size={24} className="transition-transform group-hover:translate-x-1" />
          </motion.button>
        ))}
      </div>

      <div className="pt-10 border-t-2 border-brand-dark/10 space-y-4">
        <h4 className="font-display font-bold uppercase italic text-xs text-gray-400">Socials</h4>
        <div className="flex gap-6">
          {['Instagram', 'YouTube', 'TikTok', 'X'].map(s => (
             <span key={s} className="text-xs font-black uppercase italic underline decoration-2 decoration-brand-blue">{s}</span>
          ))}
        </div>
        <p className="text-[9px] font-bold text-gray-400 pt-4">© 2024 OMG LABEL • BEYOND THE STAGE</p>
      </div>
    </div>
  </ScreenWrapper>
);

const LabelScreen = ({ onBack }: { onBack: () => void }) => (
  <ScreenWrapper>
    <div className="space-y-8">
      <button onClick={onBack} className="text-xs font-bold uppercase italic flex items-center gap-1 mb-4">
        <ChevronRight className="rotate-180" size={16} /> Back to explore
      </button>

      <div className="space-y-4">
        <h2 className="font-display font-black uppercase italic text-4xl leading-tight">Defining the<br/><span className="text-brand-blue">Digital K-pop</span> Era</h2>
        <p className="text-sm font-medium leading-relaxed italic">
          OMG Label is more than just a production house; it's a global hub for online stars.
        </p>
      </div>

      <div className="relative aspect-video street-border overflow-hidden rounded-lg">
        <img src="https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?auto=format&fit=crop&q=80&w=800" alt="Label" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <h4 className="font-display font-black uppercase italic text-lg">Online First</h4>
          <p className="text-xs text-gray-600 leading-relaxed font-medium">
            We are an entirely digital label. Our members audition, train, and debut without physical boundaries. We leverage cutting-edge technology to bring studio-quality visuals and audio to our fans.
          </p>
        </div>
        <div className="space-y-2">
          <h4 className="font-display font-black uppercase italic text-lg">Global Members</h4>
          <p className="text-xs text-gray-600 leading-relaxed font-medium">
            From Seoul to Seattle, London to Tokyo, our roster is a melting pot of cultures. We celebrate diversity and the universal language of music.
          </p>
        </div>
      </div>
    </div>
  </ScreenWrapper>
);

// --- Main App Implementation ---

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab, selectedGroup]);

  const renderContent = () => {
    // Priority screens
    if (activeTab === 'label') return <LabelScreen onBack={() => setActiveTab('more')} />;
    if (activeTab === 'audition') return <AuditionScreen />;
    if (activeTab === 'announcements') return <AnnouncementsScreen />;
    if (selectedGroup) return <MembersScreen group={selectedGroup} onBack={() => setSelectedGroup(null)} />;

    switch (activeTab) {
      case 'home': return <HomeScreen />;
      case 'groups': return <GroupsScreen onGroupSelect={setSelectedGroup} />;
      case 'videos': return <VideosScreen />;
      case 'community': return <FanCommunityScreen />;
      case 'more': return <MoreScreen setActiveTab={setActiveTab} />;
      default: return <HomeScreen />;
    }
  };

  return (
    <div className="max-w-md mx-auto bg-brand-light min-h-screen shadow-2xl relative overflow-x-hidden select-none">
      <Header />
      <main className="relative">
        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>
      </main>
      <Navbar activeTab={activeTab === 'audition' || activeTab === 'announcements' || activeTab === 'label' ? 'more' : activeTab} setActiveTab={(t) => {
        setSelectedGroup(null);
        setActiveTab(t);
      }} />
    </div>
  );
}
