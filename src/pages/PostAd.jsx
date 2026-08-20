import React from 'react';
import Navbar from '../components/Navbar';
import PostAdComponent from '../components/PostAd';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';

export default function PostAdPage() {
  const navigate = useNavigate();

  function handleAdPosted() {
    navigate('/');
  }

  function handleBack() {
    navigate('/');
  }

  return (
    <div>
      <Navbar />
      <PostAdComponent onBack={handleBack} onAdPosted={handleAdPosted} />
      <Footer />
    </div>
  );
}
