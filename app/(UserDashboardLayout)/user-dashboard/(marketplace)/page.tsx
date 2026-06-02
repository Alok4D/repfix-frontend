"use client"

import React, { useState, useMemo } from 'react';
import { Clock, Search, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { useDebounce } from '@/lib/hooks/use-debounce';
import { DashboardPagination } from '@/components/common/DashboardPagination';

const Marketplace = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Select Categorie");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  const ITEMS_PER_PAGE = 3;

  const categories = [
    'Press Releases',
    'Social Media Services',
    'Instagram',
    'Facebook',
    'TikTok',
    'YouTube',
    'SEO'
  ];

  // We memoize the services array itself as it's static in this component, 
  // though typically this would come from an API or props.
  const services = useMemo(() => [
    {
      id: "art-rem",
      title: "Article Removal",
      description: "Professional removal of negative articles, blog posts, and press releases from news websites and online publications.",
      price: "$299",
      delivery: "7-14 business days",
      category: "Press Releases",
      orderId: "ORD-1001",
      url: "news.com/negative-story"
    },
    {
      id: "rev-dis",
      title: "Review Dispute & Removal",
      description: "Challenge and remove false or defamatory reviews from platforms like Google, Yelp, Trustpilot, and industry-specific sites.",
      price: "$199",
      delivery: "5-10 business days",
      category: "SEO",
      orderId: "ORD-1002",
      url: "yelp.com/biz/bad-review"
    },
    {
      id: "img-rem",
      title: "Image Removal",
      description: "Remove unauthorized or damaging images from search results, websites, and social media platforms.",
      price: "$249",
      delivery: "7-14 business days",
      category: "Social Media Services",
      orderId: "ORD-1003",
      url: "images.google.com/bad-photo"
    },
    {
      id: "url-rem",
      title: "URL Removal",
      description: "Permanently remove specific URLs from search engine results and prevent indexing of harmful content.",
      price: "$349",
      delivery: "10-14 business days",
      category: "Facebook",
      orderId: "ORD-1004",
      url: "facebook.com/harmful-post"
    },
    {
      id: "seo-sup",
      title: "SEO Suppression",
      description: "Strategic content creation and SEO optimization to push negative search results to later pages.",
      price: "$799",
      delivery: "30-45 business days",
      category: "Instagram",
      orderId: "ORD-1005",
      url: "instagram.com/negative-content"
    },
    {
      id: "cus-orm",
      title: "Custom ORM Strategy",
      description: "Tailored reputation management solution for complex cases requiring multi-platform coordination.",
      price: "$1,499",
      delivery: "Varies by scope",
      category: "TikTok",
      orderId: "ORD-1006",
      url: "tiktok.com/@negative-user"
    }
  ], []);

  const filteredServices = useMemo(() => {
    const query = debouncedSearchQuery.toLowerCase().trim();
    return services.filter(service => {
      const matchesSearch =
        service.title.toLowerCase().includes(query) ||
        service.description.toLowerCase().includes(query) ||
        service.orderId.toLowerCase().includes(query) ||
        service.url.toLowerCase().includes(query);

      const matchesCategory = selectedCategory === "Select Categorie" || service.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [debouncedSearchQuery, selectedCategory, services]);

  // Reset page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchQuery, selectedCategory]);

  const totalPages = Math.ceil(filteredServices.length / ITEMS_PER_PAGE);
  const displayedServices = filteredServices.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );
  return (
    <div className="text-slate-300 font-sans">
      <div className="w-full">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-1">Marketplace</h1>
          <p className="text-slate-400 text-sm">Browse reputation management services</p>
        </div>

        {/* Filter and Search Section */}
        <div className="flex flex-col md:flex-row gap-6 mb-8 mt-10">
          {/* Search Section */}
          <div className="flex-1">
            <label className="block text-slate-400 text-sm mb-2 ml-1">Search</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Search size={18} className="text-slate-500 group-focus-within:text-blue-400 transition-colors" />
              </div>
              <input
                type="text"
                placeholder="Search by Order ID or URL"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#1e293b]/50 border border-slate-800 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50 transition-all text-sm shadow-inner"
              />
            </div>
          </div>

          {/* Categories Section */}
          <div className="w-full md:w-[320px]">
            <label className="block text-slate-400 text-sm mb-2 ml-1">Service Categories</label>
            <div className="relative">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full bg-[#1e293b]/50 border border-slate-800 rounded-xl py-3.5 px-5 flex items-center justify-between text-slate-400 hover:border-slate-700 transition-all text-sm group"
              >
                <span className={selectedCategory !== "Select Categorie" ? "text-white" : ""}>{selectedCategory}</span>
                <ChevronDown size={18} className={`text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>

              {isOpen && (
                <div className="absolute z-20 w-full mt-2 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-xl p-3 shadow-2xl animate-in fade-in zoom-in duration-200">
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => {
                        setSelectedCategory("Select Categorie");
                        setIsOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-all border ${selectedCategory === "Select Categorie"
                        ? 'bg-blue-500/20 text-blue-400 border-blue-500/30'
                        : 'text-slate-300 border-transparent hover:bg-white/10 hover:text-white'
                        }`}
                    >
                      All Categories
                    </button>
                    {categories.map((cat, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setSelectedCategory(cat);
                          setIsOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-all border ${selectedCategory === cat
                          ? 'bg-blue-500/20 text-blue-400 border-blue-500/30'
                          : 'text-slate-300 border-transparent hover:bg-white/10 hover:text-white'
                          }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedServices.length > 0 ? (
            displayedServices.map((service) => (
              <div
                key={service.id}
                className="bg-[#1e293b]/40 border border-slate-800 rounded-2xl p-6 flex flex-col h-full hover:border-slate-700/50 hover:bg-[#1e293b]/60 transition-all group"
              >
                <h2 className="text-xl font-bold text-white mb-4 leading-tight group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h2>

                <p className="text-sm text-slate-400 leading-relaxed mb-8 line-clamp-3">
                  {service.description}
                </p>

                <div className="mt-auto space-y-6 pt-4 border-t border-slate-800/50">
                  <div className="flex justify-between items-end">
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-white">Price</p>
                      <div className="flex items-center gap-2 text-blue-400">
                        <Clock size={14} className="text-slate-500" />
                        <span className="text-xs text-slate-500">{service.delivery}</span>
                      </div>
                    </div>
                    <span className="text-3xl font-bold text-blue-500 tracking-tight">
                      {service.price}
                    </span>
                  </div>

                  <Link href={`/user-dashboard/marketplace/${service.id}`}>
                    <button className="w-full bg-[#3b82f6] hover:bg-blue-600 text-white py-3 rounded-xl font-bold text-sm transition-all shadow-lg shadow-blue-500/10 active:scale-[0.98]">
                      View Details
                    </button>
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <p className="text-slate-500">No services found matching your criteria.</p>
            </div>
          )}
        </div>

        {/* Pagination */}
        <DashboardPagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
};

export default Marketplace;