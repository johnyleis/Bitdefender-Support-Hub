
import React from 'react';
import { Shield, Download, Lock, Wifi, Monitor, UserCheck, PlayCircle } from 'lucide-react';
import { Service, BlogPost } from './types';

export const SUPPORT_PHONE = "+1 (510)-370-1986";

export const SERVICES: Service[] = [
  {
    id: 'download',
    title: 'Bitdefender Download',
    description: 'Struggling to install? Get professional assistance with downloading and installing Bitdefender Total Security across all your devices seamlessly.',
    icon: 'Download'
  },
  {
    id: 'login',
    title: 'Bitdefender Login Support',
    description: 'Help with accessing your Bitdefender My Account. We resolve password resets, locked accounts, and two-factor authentication issues.',
    icon: 'Lock'
  },
  {
    id: 'vpn',
    title: 'Bitdefender VPN Setup',
    description: 'Ensure your privacy with Bitdefender VPN. We assist with configuration, server selection, and troubleshooting connection drops.',
    icon: 'Wifi'
  },
  {
    id: 'win11',
    title: 'Windows 11 Installation',
    description: 'Specifically optimized help for Windows 11 users. We ensure compatibility and resolve OS-specific installation errors.',
    icon: 'Monitor'
  },
  {
    id: 'free-av',
    title: 'Free Antivirus Features',
    description: 'Learn about the features and limitations of the free version. Our experts help you upgrade or optimize your free protection.',
    icon: 'Shield'
  },
  {
    id: 'my-account',
    title: 'My Account Management',
    description: 'Complete management of your subscriptions, devices, and profile settings within the Bitdefender ecosystem.',
    icon: 'UserCheck'
  },
  {
    id: 'free-trial',
    title: 'Free Trial Activation',
    description: 'Assistance with activating your Bitdefender Total Security Free Trial and getting the most out of your 30-day protection.',
    icon: 'PlayCircle'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    slug: 'bitdefender-download-guide',
    title: 'Bitdefender Download: How to Install on Any Device',
    description: 'Learn the correct steps to download and install Bitdefender Total Security on Windows, macOS, and mobile devices.',
    date: 'Oct 24, 2023',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80',
    content: 'Downloading security software should be straightforward, but version conflicts or system requirements can often get in the way. Our guide covers the pre-requisites for a successful Bitdefender Download...'
  },
  {
    id: '2',
    slug: 'bitdefender-login-troubleshooting',
    title: 'Bitdefender Login: Resolving My Account Issues',
    description: 'Can\'t log into your Bitdefender Central? Follow these steps to recover your account or fix login loops.',
    date: 'Oct 26, 2023',
    image: 'https://images.unsplash.com/photo-1584908192305-6453186835a7?auto=format&fit=crop&w=800&q=80',
    content: 'Issues with Bitdefender Login can prevent you from managing your subscriptions. Whether it is an "incorrect password" error or a synchronization issue with Central, our support team can help you regain access.'
  },
  {
    id: '3',
    slug: 'bitdefender-vpn-configuration',
    title: 'Bitdefender VPN: Setup and Performance Optimization',
    description: 'Boost your online privacy. Learn how to configure Bitdefender VPN for maximum speed and anonymity.',
    date: 'Oct 28, 2023',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
    content: 'A VPN is only useful if it is working correctly. If you are experiencing slow speeds or failed connections with Bitdefender VPN, check your protocol settings or call our support line for a configuration audit.'
  },
  {
    id: '4',
    slug: 'bitdefender-download-windows-11',
    title: 'Optimizing Bitdefender Total Security for Windows 11',
    description: 'Windows 11 brings new security features. Ensure Bitdefender Total Security is configured correctly for the latest OS.',
    date: 'Nov 02, 2023',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
    content: 'Microsoft\'s latest operating system has specific security requirements. Installing Bitdefender on Windows 11 requires checking secure boot settings and core isolation. We provide step-by-step remote support for this.'
  }
];
