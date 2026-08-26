import React, { useState } from 'react';
import {
  X,
  Heart,
  Star,
  MessageCircle,
  Share2,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Check,
  Smartphone,
} from 'lucide-react';
import { SlideCard } from './SlideCard';
import { XiaohongshuPost, AestheticTheme } from '../types';

interface PostPreviewModalProps {
  post: XiaohongshuPost;
  theme: AestheticTheme;
  isOpen: boolean;
  onClose: () => void;
}

export const PostPreviewModal: React.FC<PostPreviewModalProps> = ({
  post,
  theme,
  isOpen,
  onClose,
}) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isStarred, setIsStarred] = useState(false);
  const [likeCount, setLikeCount] = useState(1284);
  const [starCount, setStarCount] = useState(2530);

  if (!isOpen) return null;

  const currentTitle = post.titles[post.selectedTitleIndex]?.text || post.titles[0]?.text || '';

  const handleToggleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => (isLiked ? prev - 1 : prev + 1));
  };

  const handleToggleStar = () => {
    setIsStarred(!isStarred);
    setStarCount(prev => (isStarred ? prev - 1 : prev + 1));
  };

  const nextSlide = () => {
    if (currentSlideIndex < post.slides.length - 1) {
      setCurrentSlideIndex(currentSlideIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(currentSlideIndex - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-md bg-stone-900 border border-stone-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        {/* Header / Close */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-stone-800 bg-stone-950/80">
          <div className="flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-rose-500" />
            <span className="text-xs font-semibold text-stone-200 font-serif-sc">
              小红书真机效果预览
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mock Phone Body (Scrollable) */}
        <div className="overflow-y-auto flex-1 p-4 space-y-4 bg-stone-950">
          {/* Author Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-rose-500 to-amber-400 flex items-center justify-center text-white font-bold text-xs shadow-xs">
                RED
              </div>
              <div>
                <div className="text-xs font-bold text-stone-100">小红书美学主理人</div>
                <div className="text-[10px] text-stone-400">1小时前 · 关注生活美学</div>
              </div>
            </div>

            <button className="px-3 py-1 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold shadow-xs">
              + 关注
            </button>
          </div>

          {/* 3:4 Slide Display Area with Swipe Arrows */}
          <div className="relative flex items-center justify-center">
            {post.slides[currentSlideIndex] && (
              <SlideCard
                slide={post.slides[currentSlideIndex]}
                theme={theme}
                index={currentSlideIndex}
                totalSlides={post.slides.length}
                authorName="美学生活笔记"
              />
            )}

            {/* Navigation Overlay Buttons */}
            {currentSlideIndex > 0 && (
              <button
                onClick={prevSlide}
                className="absolute left-1 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center backdrop-blur-xs hover:bg-black/80 transition-colors z-20"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            {currentSlideIndex < post.slides.length - 1 && (
              <button
                onClick={nextSlide}
                className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center backdrop-blur-xs hover:bg-black/80 transition-colors z-20"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Carousel Dots */}
          <div className="flex items-center justify-center gap-1.5 py-1">
            {post.slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlideIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  currentSlideIndex === i
                    ? 'w-4 bg-rose-500'
                    : 'w-1.5 bg-stone-700 hover:bg-stone-500'
                }`}
              />
            ))}
          </div>

          {/* Title & Caption */}
          <div className="space-y-2 pt-2 border-t border-stone-800 text-stone-200 text-xs sm:text-sm font-sans-sc">
            <h2 className="text-sm sm:text-base font-bold text-stone-100 font-serif-sc leading-snug">
              {currentTitle}
            </h2>
            <div className="whitespace-pre-line leading-relaxed text-stone-300">
              {post.caption}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {post.tags.map((tag, i) => (
                <span key={i} className="text-rose-400 text-xs">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Interaction Footer (Like, Star, Comment, Share) */}
        <div className="p-3 border-t border-stone-800 bg-stone-900 flex items-center justify-between text-xs">
          <div className="flex-1 mr-4">
            <div className="bg-stone-800 rounded-full px-3 py-1.5 text-stone-400 text-[11px]">
              说点什么好听的...
            </div>
          </div>

          <div className="flex items-center gap-4 text-stone-300">
            {/* Like button */}
            <button
              onClick={handleToggleLike}
              className="flex items-center gap-1 hover:text-rose-400 transition-colors"
            >
              <Heart
                className={`w-4 h-4 ${isLiked ? 'fill-rose-500 text-rose-500' : 'text-stone-400'}`}
              />
              <span className="text-[11px] font-mono-code">{likeCount}</span>
            </button>

            {/* Star / Collect button */}
            <button
              onClick={handleToggleStar}
              className="flex items-center gap-1 hover:text-amber-400 transition-colors"
            >
              <Star
                className={`w-4 h-4 ${isStarred ? 'fill-amber-400 text-amber-400' : 'text-stone-400'}`}
              />
              <span className="text-[11px] font-mono-code">{starCount}</span>
            </button>

            {/* Comments */}
            <div className="flex items-center gap-1 text-stone-400">
              <MessageCircle className="w-4 h-4" />
              <span className="text-[11px] font-mono-code">189</span>
            </div>

            {/* Share */}
            <div className="flex items-center gap-1 text-stone-400">
              <Share2 className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
